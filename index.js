import 'dotenv/config';
import express from 'express';
import middlewares from './middlewares/middleware.js';
import { handleInstallationEvent, handlePushEvent } from './handlers/webhookHandlers.js';
import Logger from './utils/logger.js';
import { config, validateConfig } from './utils/config.js';

// Validate configuration
try {
  validateConfig();
  Logger.success(`GitHub App initialized with ID: ${config.githubAppId}`);
} catch (error) {
  Logger.error('Configuration validation failed:', error.message);
  // process.exit(1);
}

const app = express();

// Middleware
app.use(express.json());

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'AutoDoc GitHub App is running!', 
    timestamp: new Date().toISOString(),
    version: '1.0.0'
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
    
    res.status(200).json({ message: 'Webhook received successfully' });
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


if(config.nodeEnv === 'development') {
  // Start the server
  app.listen(config.port, () => {
    Logger.success(`AutoDoc GitHub App server running on port ${config.port}`);
    Logger.info(`Webhook URL: http://localhost:${config.port}/webhook`);
    Logger.info(`AI API URL: ${config.aiApiUrl}`);
    Logger.success('Ready to receive GitHub webhooks!');
  });
}

export default app;