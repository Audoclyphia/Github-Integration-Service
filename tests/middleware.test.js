import { jest } from '@jest/globals';
import crypto from 'crypto';

jest.unstable_mockModule('../utils/logger.js', () => ({
  default: {
    info: jest.fn(),
    success: jest.fn(),
    error: jest.fn(),
    warning: jest.fn(),
    processing: jest.fn()
  }
}));

jest.unstable_mockModule('../utils/config.js', () => ({
  config: {
    githubWebhookSecret: 'test_secret'
  }
}));

const { filterAppGeneratedEvents, verifyRequest } = await import('../middlewares/middleware.js');
const Logger = (await import('../utils/logger.js')).default;

describe('Middlewares', () => {
  let req;
  let res;
  let next;

  beforeEach(() => {
    jest.clearAllMocks();
    req = {
      body: {},
      get: jest.fn(),
      rawBody: null
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis()
    };
    next = jest.fn();
  });

  describe('filterAppGeneratedEvents', () => {
    it('should pass if event is not bot-generated', () => {
      req.body = {
        sender: {
          type: 'User',
          login: 'someuser'
        }
      };

      filterAppGeneratedEvents(req, res, next);

      expect(next).toHaveBeenCalledTimes(1);
      expect(res.status).not.toHaveBeenCalled();
    });

    it('should filter if sender is bot with autodoc or audoclyphia', () => {
      req.body = {
        sender: {
          type: 'Bot',
          login: 'autodoc-bot'
        }
      };

      filterAppGeneratedEvents(req, res, next);

      expect(next).not.toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(202);
      expect(res.json).toHaveBeenCalledWith({ message: 'Event skipped (app-generated)' });
    });

    it('should filter if commit messages have Audoclyphia signature', () => {
      req.body = {
        commits: [
          { message: 'Some regular commit', author: { name: 'Dev' } },
          { message: 'Audoclyphia: Update README', author: { name: 'Dev' } }
        ]
      };

      filterAppGeneratedEvents(req, res, next);

      expect(next).not.toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(202);
    });

    it('should filter if commit author name contains [bot]', () => {
      req.body = {
        commits: [
          { message: 'Regular fix', author: { name: 'autodoc[bot]' } }
        ]
      };

      filterAppGeneratedEvents(req, res, next);

      expect(next).not.toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(202);
    });
  });

  describe('verifyRequest', () => {
    const secret = 'test_secret';

    it('should return 400 if payload (rawBody) is missing', () => {
      req.rawBody = null;
      req.get.mockReturnValue('sha256=somesig');

      verifyRequest(req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({ error: 'Invalid request body' });
      expect(next).not.toHaveBeenCalled();
    });

    it('should return 401 if X-Hub-Signature-256 header is missing', () => {
      req.rawBody = '{"foo":"bar"}';
      req.get.mockReturnValue(undefined);

      verifyRequest(req, res, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({ error: 'Unauthorized' });
      expect(next).not.toHaveBeenCalled();
    });

    it('should return 401 if signature verification fails', () => {
      req.rawBody = '{"foo":"bar"}';
      req.get.mockReturnValue('sha256=invalidsig');

      verifyRequest(req, res, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({ error: 'Unauthorized' });
      expect(next).not.toHaveBeenCalled();
    });

    it('should call next if signature is valid', () => {
      const payload = '{"foo":"bar"}';
      const signature = 'sha256=' + crypto.createHmac('sha256', secret).update(payload).digest('hex');
      req.rawBody = payload;
      req.get.mockReturnValue(signature);

      verifyRequest(req, res, next);

      expect(next).toHaveBeenCalledTimes(1);
      expect(res.status).not.toHaveBeenCalled();
    });
  });
});
