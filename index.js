import 'dotenv/config';
import express from 'express';
import { config, validateConfig } from './utils/config.js';
import Logger from './utils/logger.js';
import mqService from './services/mqService.js';
import { initializeConsumers } from './handlers/queueHandlers.js';
import { 
  handlePushEvent, 
  handleInstallationEvent,
  handleInstallationRepositoriesEvent,
  handlePullRequestEvent,
  handlePullRequestReviewEvent,
  handleIssueCommentEvent
} from './handlers/webhookHandlers.js';
import middlewares from './middlewares/middleware.js';
import { getLanguageValidator } from './services/languageValidator.js';

// Validate configuration
try {
  validateConfig();
  Logger.success(`GitHub App initialized with ID: ${config.githubAppId}`);
  const langValidator = getLanguageValidator();
  Logger.info(
    { supportedLanguages: langValidator.getSupportedLanguages() },
    'Supported languages configuration loaded'
  );
} catch (error) {
  Logger.error('Configuration validation failed:', error.message);
  process.exit(1);
}

const app = express();

// Middleware
app.use(express.json({
  verify: (req, res, buf) => {
    req.rawBody = buf;
  }
}));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    message: 'Audoclyphia GitHub App is running!', 
    timestamp: new Date().toISOString(),
    version: '2.1.0'
  });
});

// Webhook endpoint
app.post('/webhook', middlewares, async (req, res) => {
  try {
    const eventType = req.get('X-GitHub-Event');
    const deliveryId = req.get('X-GitHub-Delivery');
    
    Logger.webhook(eventType, deliveryId);
    
    switch (eventType) {
      case 'push':
        await handlePushEvent(req.body);
        break;
      case 'installation':
        await handleInstallationEvent(req.body, { deliveryId });
        break;
      case 'installation_repositories':
        await handleInstallationRepositoriesEvent(req.body, { deliveryId });
        break;
      case 'pull_request':
        await handlePullRequestEvent(req.body);
        break;
      case 'pull_request_review':
        await handlePullRequestReviewEvent(req.body);
        break;
      case 'issue_comment':
        await handleIssueCommentEvent(req.body);
        break;
      default:
        Logger.info(`Unhandled event type: ${eventType}`);
    }
    
    res.status(200).json({ message: 'Webhook received and processing queued.' });
  } catch (error) {
    Logger.error('Error processing webhook:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Graceful shutdown
const shutdown = async () => {
  Logger.info('Shutting down gracefully...');
  await mqService.close();
  process.exit(0);
};

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

// Start server
const startServer = async () => {
  try {
    // Connect to RabbitMQ and start consumers
    await mqService.connect();
    await initializeConsumers(mqService);
    
    app.listen(config.port, () => {
      Logger.success(`🚀 Server running on port ${config.port}`);
    });
  } catch (error) {
    Logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

export default app;