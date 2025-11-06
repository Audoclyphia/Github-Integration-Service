import crypto from 'crypto';
import Logger from '../utils/logger.js';
import { config } from '../utils/config.js';

function isAppGeneratedEvent(payload) {
  if (payload.sender && payload.sender.type === 'Bot') {
    return true;
  }
  
  if (payload.commits && payload.commits.length > 0) {
    return payload.commits.some(commit => 
      commit.message.includes('Update README with auto-generated') ||
      commit.message.includes('📝') ||
      commit.message.includes('🤖') ||
      commit.author.name.includes('[bot]')
    );
  }
  
  return false;
}

export function filterAppGeneratedEvents(req, res, next) {
  const payload = req.body;
  
  if (isAppGeneratedEvent(payload)) {
    Logger.info('Skipping processing for app-generated event to prevent infinite loop');
    return res.status(202).json({ message: 'Event skipped (app-generated)' });
  }
  
  next();
}

function verifySignature(payload, signature) {
  const expectedSignature = 'sha256=' + 
    crypto
      .createHmac('sha256', config.githubWebhookSecret)
      .update(payload, 'utf8')
      .digest('hex');
  
  return crypto.timingSafeEqual(
    Buffer.from(signature), 
    Buffer.from(expectedSignature)
  );
}

export var verifyRequest = (req, res, next) => {
    const signature = req.get('X-Hub-Signature-256');
    const payload = JSON.stringify(req.body);
    
    if (!signature || !verifySignature(payload, signature)) {
      Logger.error('Invalid webhook signature');
      return res.status(401).json({ error: 'Invalid signature' });
    }
    next();
}

const middlewares = [verifyRequest, filterAppGeneratedEvents];
export default middlewares;