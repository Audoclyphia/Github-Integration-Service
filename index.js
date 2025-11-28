import 'dotenv/config';
import express from 'express';
import middlewares from './middlewares/middleware.js';
import { handleInstallationEvent, handlePushEvent } from './handlers/webhookHandlers.js';
import { handleCompletedJob } from './handlers/queueHandlers.js'; // Import queue handler
import mqService from './services/mqService.js'; // Import mqService
import Logger from './utils/logger.js';
import { config, validateConfig } from './utils/config.js';

// Validate configuration
try {
  validateConfig();
  Logger.success(`GitHub App initialized with ID: ${config.githubAppId}`);
} catch (error) {
  Logger.error('Configuration validation failed:', error.message);
  process.exit(1);
}

const app = express();

// Middleware
app.use(express.json());

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'AutoDoc GitHub App is running!', 
    timestamp: new Date().toISOString(),
    version: '2.0.0'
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
        await handleInstallationEvent(req.body);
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

// Error handling middleware
app.use((error, req, res, next) => {
  Logger.error('Unhandled error:', error);
  res.status(500).json({ error: 'Something went wrong!' });
});


const startServer = async () => {
  // 1. Connect to RabbitMQ
  await mqService.connect();

  // 2. Start Consumer (Listen for finished AI jobs)
  mqService.consumeResults(handleCompletedJob);

  // 3. Start Express Server
  if(config.nodeEnv === 'development' || config.nodeEnv === 'production') {
    app.listen(config.port, () => {
      Logger.success(`AutoDoc GitHub App server running on port ${config.port}`);
      Logger.info(`Webhook URL: http://localhost:${config.port}/webhook`);
      Logger.success('🚀 Queue System: Active');
    });
  }
};

startServer();

export default app;