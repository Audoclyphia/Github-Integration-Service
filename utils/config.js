export const config = {
  port: process.env.PORT || 3000,
  githubAppId: process.env.GITHUB_APP_ID,
  githubPrivateKey: process.env.GITHUB_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  githubWebhookSecret: process.env.GITHUB_WEBHOOK_SECRET,
  
  aiApiUrl: process.env.AI_API_URL || 'http://localhost:8000',
  aiApiKey: process.env.AI_API_KEY,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  rabbitMQUrl: process.env.CLOUDAMQP_URL || 'amqp://localhost',

  supabaseUrl: process.env.SUPABASE_URL,
  supabaseKey: process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_KEY,

  platformBackendUrl: (process.env.PLATFORM_BACKEND_URL || 'http://localhost:3000').replace(/\/$/, ''),
  internalServiceToken: process.env.INTERNAL_SERVICE_TOKEN || '',
  languageSupportHelpUrl: process.env.LANGUAGE_SUPPORT_HELP_URL || '',

  queues: {
    // Outbound queues (this service publishes)
    platformSync: 'audoc_platform_sync', // -> Platform Backend sync tasks to save the initialized repo (node.js)
    indexing: 'audoc_indexing',      // -> Indexing Pipeline (Python)
    generation: 'audoc_generation',   // -> Multi-Agent System (Python AI)
    
    // Inbound queues (this service consumes)
    results: 'audoc_results',         // <- AI results come back here
    integration: 'audoc_integration', // <- platform backend project init tasks
    
    // Dead letter queue for permanent failures
    deadLetter: 'audoc_dead_letter'
  },
};

export const validateConfig = () => {
  const required = ['githubAppId', 'githubPrivateKey', 'githubWebhookSecret', 'rabbitMQUrl'];
  const missing = required.filter(key => !config[key]);
  
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
};