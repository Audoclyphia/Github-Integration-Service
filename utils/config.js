export const config = {
  port: process.env.PORT || 3000,
  githubAppId: process.env.GITHUB_APP_ID,
  githubPrivateKey: process.env.GITHUB_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  githubWebhookSecret: process.env.GITHUB_WEBHOOK_SECRET,
  
  aiApiUrl: process.env.AI_API_URL || 'http://localhost:8000',
  aiApiKey: process.env.AI_API_KEY,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  rabbitMQUrl: process.env.CLOUDAMQP_URL || 'amqp://localhost',
  queues: {
    // Outbound queues (this service publishes)
    indexing: 'audoc_indexing',      // -> Indexing Pipeline (Python)
    generation: 'audoc_generation',   // -> Multi-Agent System (Python AI)
    
    // Inbound queues (this service consumes)
    results: 'audoc_results',         // <- AI results come back here
    
    // Dead letter queue for permanent failures
    deadLetter: 'audoc_dead_letter'
  }
};

export const validateConfig = () => {
  const required = ['githubAppId', 'githubPrivateKey', 'githubWebhookSecret', 'rabbitMQUrl'];
  const missing = required.filter(key => !config[key]);
  
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
};