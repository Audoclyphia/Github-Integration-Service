import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';
import ws from 'ws';
import { config } from '../utils/config.js';
import Logger from '../utils/logger.js';

class SupabaseService {
  constructor() {
    this.client = null;
  }

  getClient() {
    if (!this.client) {
      if (!config.supabaseUrl || !config.supabaseKey) {
        Logger.warning('Supabase credentials are missing; client not initialized');
        return null;
      }
      this.client = createClient(config.supabaseUrl, config.supabaseKey, {
        auth: {
          persistSession: false
        },
        realtime: {
          transport: ws
        }
      });
    }

    return this.client;
  }

  async insertDocumentationFiles(documents) {
    const client = this.getClient();
    if (!client) {
      return;
    }

    if (!Array.isArray(documents) || documents.length === 0) {
      return;
    }

    const repositoryNames = Array.from(
      new Set(
        documents
          .map((doc) => doc.repositoryFullName)
          .filter((name) => typeof name === 'string' && name.length > 0)
      )
    );

    const repositoryIdByName = new Map();

    if (repositoryNames.length > 0) {
      const { data, error } = await client
        .from('repositories')
        .select('id, full_name')
        .in('full_name', repositoryNames);

      if (error) {
        Logger.error('Failed to resolve repositories for documentation insert:', error);
      } else if (Array.isArray(data)) {
        data.forEach((row) => {
          if (row?.full_name && row?.id) {
            repositoryIdByName.set(row.full_name, row.id);
          }
        });
      }
    }

    const rows = documents
      .map((doc) => {
        const content = doc.content || '';
        const contentHash = crypto.createHash('sha256').update(content).digest('hex');

        const repositoryId =
          doc.repositoryId || repositoryIdByName.get(doc.repositoryFullName) || null;

        if (!repositoryId) {
          Logger.warning(
            `Skipping document insert without a resolvable repository: ${doc.path || 'unknown path'}`
          );
          return null;
        }

        return {
          repository_id: repositoryId,
          doc_type: doc.docType,
          output_format: doc.outputFormat,
          file_path: doc.path || null,
          commit_sha: doc.commitSha || null,
          content_hash: contentHash,
          storage_url: doc.storageUrl || null,
          generation_started_at: doc.generationStartedAt || null,
          generation_completed_at: doc.generationCompletedAt || null,
          metadata: doc.metadata || null,
          content
        };
      })
      .filter(Boolean);

    if (rows.length === 0) {
      return;
    }

    const { error } = await client.from('generated_documents').upsert(rows, {
      onConflict: 'repository_id, doc_type, output_format, file_path'
    });

    if (error) {
      Logger.error('Failed to insert generated documents:', error);
    }
  }

  async insertGithubInstallation({ installationId, accountLogin, accountType, accountAvatarUrl }) {
    const client = this.getClient();
    if (!client) {
      return;
    }

    if (!installationId || !accountLogin) {
      Logger.warning('Missing installationId or accountLogin; skipping GitHub installation insert');
      return;
    }

    const row = {
      installation_id: installationId,
      user_id: null,
      account_login: accountLogin,
      account_type: accountType || 'User',
      account_avatar_url: accountAvatarUrl || null,
      suspended_at: null
    };

    const { error } = await client
      .from('github_installations')
      .upsert(row, { onConflict: 'installation_id' });

    if (error) {
      Logger.error('Failed to insert GitHub installation:', error);
    }
  }

  async insertRepositories({ repositories, installationId }) {
    const client = this.getClient();
    if (!client) {
      return;
    }

    if (!Array.isArray(repositories) || repositories.length === 0) {
      return;
    }

    const normalized = repositories
      .map((repo) => ({
        installation_id: installationId,
        github_repo_id: repo?.id,
        full_name: repo?.full_name,
        default_branch: repo?.default_branch || 'main',
        is_private: typeof repo?.private === 'boolean' ? repo.private : true,
        status: 'pending'
      }))
      .filter((repo) => repo.github_repo_id && repo.full_name);

    if (normalized.length === 0) {
      return;
    }

    const repoIds = normalized.map((repo) => repo.github_repo_id);

    const { data: existing, error: existingError } = await client
      .from('repositories')
      .select('github_repo_id')
      .eq('installation_id', installationId)
      .in('github_repo_id', repoIds);

    if (existingError) {
      Logger.error('Failed to resolve existing repositories:', existingError);
      return;
    }

    const existingIds = new Set(
      Array.isArray(existing) ? existing.map((row) => row.github_repo_id) : []
    );

    const rows = normalized.filter((repo) => !existingIds.has(repo.github_repo_id));

    if (rows.length === 0) {
      return;
    }

    const { error } = await client.from('repositories').insert(rows);

    if (error) {
      Logger.error('Failed to insert repositories:', error);
    }
  }
}

export default new SupabaseService();
