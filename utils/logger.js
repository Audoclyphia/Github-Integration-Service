import pino from 'pino';

const pinoLogger = pino({
  level: process.env.LOG_LEVEL || 'info',
  transport: process.env.NODE_ENV !== 'production' ? {
    target: 'pino-pretty',
    options: {
      colorize: true,
      translateTime: 'SYS:standard',
    }
  } : undefined,
});

class Logger {
  static info(message, ...args) {
    pinoLogger.info({ args }, `ℹ️ ${message}`);
  }

  static success(message, ...args) {
    pinoLogger.info({ args }, `✅ ${message}`);
  }

  static warning(message, ...args) {
    pinoLogger.warn({ args }, `⚠️ ${message}`);
  }

  static error(message, ...args) {
    const err = args.find(a => a instanceof Error);
    pinoLogger.error({ args, err }, `❌ ${message}`);
  }

  static webhook(eventType, deliveryId) {
    pinoLogger.info({ eventType, deliveryId }, `📦 Received ${eventType} event (${deliveryId})`);
  }

  static processing(message, ...args) {
    pinoLogger.info({ args }, `🔄 ${message}`);
  }

  static ai(message, ...args) {
    pinoLogger.info({ args }, `🤖 ${message}`);
  }
}

export default Logger;