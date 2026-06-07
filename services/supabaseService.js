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

  /**
   * Look up a repository row by its GitHub-level numeric ID.
   * @param {number|string} githubRepoId - The `repository.id` from a webhook payload.
   * @returns {Promise<{ id: string, project_id: string|null, full_name: string } | null>}
   */
  async getRepositoryByGithubId(githubRepoId) {
    const client = this.getClient();
    if (!client) {
      return null;
    }

    const { data, error } = await client
      .from('repositories')
      .select('id, project_id, full_name')
      .eq('github_repo_id', githubRepoId)
      .maybeSingle();

    if (error) {
      Logger.error(`Failed to look up repository by github_repo_id ${githubRepoId}:`, error);
      return null;
    }

    return data || null;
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

        Logger.info("Inserting Document: ", doc.path)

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
    

    for (const row of rows) {
      let query = client.from('generated_documents').select('id')
        .eq('repository_id', row.repository_id)
        .eq('doc_type', row.doc_type)
        .eq('output_format', row.output_format);
        
      if (row.file_path) {
        query = query.eq('file_path', row.file_path);
      } else {
        query = query.is('file_path', null);
      }
      
      const { data: existing, error: selectError } = await query.maybeSingle();

      if (selectError && selectError.code !== 'PGRST116') {
        Logger.error(`Failed to check existing document ${row.file_path}:`, selectError);
        continue;
      }

      if (existing) {
        const { error: updateError } = await client.from('generated_documents')
          .update(row)
          .eq('id', existing.id);
          
        if (updateError) {
          Logger.error(`Failed to update generated document ${row.file_path}:`, updateError);
        }
      } else {
        const { error: insertError } = await client.from('generated_documents')
          .insert(row);
          
        if (insertError) {
          Logger.error(`Failed to insert generated document ${row.file_path}:`, insertError);
        }
      }
    }
  }
}

export default new SupabaseService();
