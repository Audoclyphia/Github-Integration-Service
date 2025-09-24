export const config = {
  port: process.env.PORT || 3000,
  githubAppId: process.env.GITHUB_APP_ID,
  githubPrivateKeyPath: process.env.GITHUB_PRIVATE_KEY_PATH,
  githubWebhookSecret: process.env.GITHUB_WEBHOOK_SECRET,
  aiApiUrl: process.env.AI_API_URL || 'http://localhost:8000',
  aiApiKey: process.env.AI_API_KEY,
  nodeEnv: process.env.NODE_ENV || 'development'
};

export const validateConfig = () => {
  const required = ['githubAppId', 'githubPrivateKeyPath', 'githubWebhookSecret'];
  const missing = required.filter(key => !config[key]);
  
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
};