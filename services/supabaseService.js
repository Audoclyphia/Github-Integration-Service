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
    

    const { error } = await client.from('generated_documents').upsert(rows, {
      onConflict: 'repository_id, doc_type, output_format, file_path'
    });

    if (error) {
      Logger.error('Failed to insert generated documents:', error);
    }
  }
}

export default new SupabaseService();
