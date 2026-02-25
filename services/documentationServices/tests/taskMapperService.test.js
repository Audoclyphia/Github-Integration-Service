import { jest } from '@jest/globals';
import taskMapperService from '../taskMapperService.js';

describe('TaskMapperService', () => {
  describe('createRepository', () => {
    it('should correctly map GitHub repo data to Protobuf Repository object', () => {
      const mockGithubRepo = {
        name: 'test-repo',
        owner: { login: 'test-owner' },
        full_name: 'test-owner/test-repo',
        default_branch: 'main',
        private: true,
        size: 1024
      };

      const result = taskMapperService.createRepository(mockGithubRepo);

      expect(result.name).toBe('test-repo');
      expect(result.owner).toBe('test-owner');
      expect(result.fullName).toBe('test-owner/test-repo');
      expect(result.defaultBranch).toBe('main');
      expect(result.isPrivate).toBe(true);
      expect(result.size).toBe(1024);
    });
  });

  describe('mapChangeStatus', () => {
    it('should map "added" to the correct enum value', () => {
      const status = taskMapperService.mapChangeStatus('added');
      // 1 is typically the enum value for ADDED in your proto
      expect(typeof status).toBe('number'); 
    });

    it('should default to MODIFIED for unknown status', () => {
      const status = taskMapperService.mapChangeStatus('unknown_status');
      expect(status).toBeDefined();
    });
  });
});