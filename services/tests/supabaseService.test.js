import { jest } from '@jest/globals';

const mockQueryBuilder = {
  select: jest.fn().mockReturnThis(),
  in: jest.fn().mockReturnThis(),
  eq: jest.fn().mockReturnThis(),
  is: jest.fn().mockReturnThis(),
  maybeSingle: jest.fn().mockResolvedValue({ data: null, error: null }),
  update: jest.fn().mockReturnThis(),
  insert: jest.fn().mockResolvedValue({ error: null }),
  delete: jest.fn().mockReturnThis(),
  lt: jest.fn().mockReturnThis(),
  error: null,
  data: null
};

const mockClient = {
  from: jest.fn().mockReturnValue(mockQueryBuilder)
};

jest.unstable_mockModule('@supabase/supabase-js', () => ({
  createClient: jest.fn().mockReturnValue(mockClient)
}));

jest.unstable_mockModule('../../utils/logger.js', () => ({
  default: {
    info: jest.fn(),
    success: jest.fn(),
    error: jest.fn(),
    warning: jest.fn(),
    processing: jest.fn()
  }
}));

jest.unstable_mockModule('../../utils/config.js', () => ({
  config: {
    supabaseUrl: 'https://test.supabase.co',
    supabaseKey: 'test-key'
  }
}));

const { createClient } = await import('@supabase/supabase-js');
const { config } = await import('../../utils/config.js');
const Logger = (await import('../../utils/logger.js')).default;
const supabaseService = (await import('../supabaseService.js')).default;

describe('SupabaseService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    config.supabaseUrl = 'https://test.supabase.co';
    config.supabaseKey = 'test-key';
    supabaseService.client = null;
    
    // Setup default mock chaining responses
    mockQueryBuilder.select.mockReturnThis();
    mockQueryBuilder.in.mockResolvedValue({ data: [{ id: 10, full_name: 'owner/repo' }], error: null });
    mockQueryBuilder.eq.mockReturnThis();
    mockQueryBuilder.is.mockReturnThis();
    mockQueryBuilder.maybeSingle.mockResolvedValue({ data: null, error: null });
    mockQueryBuilder.update.mockReturnThis();
    mockQueryBuilder.insert.mockResolvedValue({ error: null });
    mockQueryBuilder.delete.mockReturnThis();
    mockQueryBuilder.lt.mockReturnThis();
  });

  describe('getClient', () => {
    it('should initialize and return the Supabase client when config is present', () => {
      const client = supabaseService.getClient();

      expect(client).toBe(mockClient);
      expect(createClient).toHaveBeenCalledWith(
        'https://test.supabase.co',
        'test-key',
        expect.any(Object)
      );
    });

    it('should return null if credentials are missing', () => {
      config.supabaseUrl = null;
      
      const client = supabaseService.getClient();

      expect(client).toBeNull();
      expect(Logger.warning).toHaveBeenCalledWith(
        expect.stringContaining('Supabase credentials are missing')
      );
    });
  });

  describe('insertDocumentationFiles', () => {
    it('should do nothing if documents array is empty', async () => {
      await supabaseService.insertDocumentationFiles([]);

      expect(mockClient.from).not.toHaveBeenCalled();
    });

    it('should resolve repositories, search for existing files, and insert if they do not exist', async () => {
      const docs = [
        {
          repositoryFullName: 'owner/repo',
          path: 'README.md',
          docType: 'README',
          outputFormat: 'markdown',
          content: 'Hello World',
          commitSha: 'sha-123'
        }
      ];

      await supabaseService.insertDocumentationFiles(docs);

      // Verify repo lookup
      expect(mockClient.from).toHaveBeenCalledWith('repositories');
      expect(mockQueryBuilder.select).toHaveBeenCalledWith('id, full_name');
      expect(mockQueryBuilder.in).toHaveBeenCalledWith('full_name', ['owner/repo']);

      // Verify file existence check
      expect(mockClient.from).toHaveBeenCalledWith('generated_documents');
      expect(mockQueryBuilder.select).toHaveBeenCalledWith('id');
      expect(mockQueryBuilder.eq).toHaveBeenCalledWith('repository_id', 10);
      expect(mockQueryBuilder.eq).toHaveBeenCalledWith('file_path', 'README.md');

      // Verify insert was called since existing record is null
      expect(mockQueryBuilder.insert).toHaveBeenCalledTimes(1);
      expect(mockQueryBuilder.insert).toHaveBeenCalledWith(
        expect.objectContaining({
          repository_id: 10,
          file_path: 'README.md',
          content: 'Hello World'
        })
      );
    });

    it('should update the document if it already exists', async () => {
      const docs = [
        {
          repositoryFullName: 'owner/repo',
          path: 'README.md',
          docType: 'README',
          outputFormat: 'markdown',
          content: 'New content'
        }
      ];

      // Simulate document already exists
      mockQueryBuilder.maybeSingle.mockResolvedValueOnce({
        data: { id: 42 },
        error: null
      });

      await supabaseService.insertDocumentationFiles(docs);

      // Verify update was called
      expect(mockQueryBuilder.update).toHaveBeenCalledTimes(1);
      expect(mockQueryBuilder.update).toHaveBeenCalledWith(
        expect.objectContaining({
          content: 'New content'
        })
      );
      expect(mockQueryBuilder.eq).toHaveBeenCalledWith('id', 42);
      expect(mockQueryBuilder.insert).not.toHaveBeenCalled();
    });

    it('should handle is(file_path, null) logic when document path is missing', async () => {
      const docs = [
        {
          repositoryFullName: 'owner/repo',
          docType: 'SUMMARY',
          outputFormat: 'markdown',
          content: 'No path content'
        }
      ];

      await supabaseService.insertDocumentationFiles(docs);

      expect(mockQueryBuilder.is).toHaveBeenCalledWith('file_path', null);
      expect(mockQueryBuilder.insert).toHaveBeenCalledTimes(1);
    });
  });

  describe('acquireCooldown', () => {
    const prKey = 'owner/repo#42';
    const cooldownMs = 30000;

    it('should return true if Supabase client is not available', async () => {
      config.supabaseUrl = null;
      const result = await supabaseService.acquireCooldown(prKey, cooldownMs);
      expect(result).toBe(true);
      expect(Logger.warning).toHaveBeenCalledWith(
        expect.stringContaining('Supabase client not available')
      );
    });

    it('should delete expired cooldown and insert new cooldown, returning true', async () => {
      mockQueryBuilder.insert.mockResolvedValueOnce({ error: null });

      const result = await supabaseService.acquireCooldown(prKey, cooldownMs);

      expect(result).toBe(true);
      expect(mockClient.from).toHaveBeenCalledWith('pr_regeneration_cooldowns');
      expect(mockQueryBuilder.delete).toHaveBeenCalledTimes(1);
      expect(mockQueryBuilder.eq).toHaveBeenCalledWith('pr_key', prKey);
      expect(mockQueryBuilder.lt).toHaveBeenCalledWith('expires_at', expect.any(String));
      expect(mockQueryBuilder.insert).toHaveBeenCalledWith(
        expect.objectContaining({
          pr_key: prKey,
          expires_at: expect.any(String)
        })
      );
    });

    it('should return false if insert fails with unique violation error code 23505', async () => {
      mockQueryBuilder.insert.mockResolvedValueOnce({
        error: { code: '23505', message: 'duplicate key value violates unique constraint' }
      });

      const result = await supabaseService.acquireCooldown(prKey, cooldownMs);

      expect(result).toBe(false);
      expect(mockQueryBuilder.insert).toHaveBeenCalledTimes(1);
    });

    it('should return false and log error if delete or insert fails with other errors', async () => {
      mockQueryBuilder.insert.mockResolvedValueOnce({
        error: { code: 'OTHER_ERR', message: 'something went wrong' }
      });

      const result = await supabaseService.acquireCooldown(prKey, cooldownMs);

      expect(result).toBe(false);
      expect(Logger.error).toHaveBeenCalledWith(
        expect.stringContaining('Failed to insert cooldown'),
        expect.any(Object)
      );
    });
  });
});
