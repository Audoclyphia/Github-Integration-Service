class Logger {
  static info(message, ...args) {
    console.log(`ℹ️ ${message}`, ...args);
  }

  static success(message, ...args) {
    console.log(`✅ ${message}`, ...args);
  }

  static warning(message, ...args) {
    console.log(`⚠️ ${message}`, ...args);
  }

  static error(message, ...args) {
    console.error(`❌ ${message}`, ...args);
  }

  static webhook(eventType, deliveryId) {
    console.log(`📦 Received ${eventType} event (${deliveryId})`);
  }

  static processing(message, ...args) {
    console.log(`🔄 ${message}`, ...args);
  }

  static ai(message, ...args) {
    console.log(`🤖 ${message}`, ...args);
  }
}

export default Logger;