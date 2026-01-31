// This file is to get & see the audoc_indexing queue messages
// that is supposed to be sent to the indexing pipeline service
import 'dotenv/config';
import { config, validateConfig } from './utils/config.js';
import Logger from './utils/logger.js';
import mqService from './services/mqService.js';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { documentation } = require('./generated/documentation_service_pb.cjs');

async function startTestConsumer() {
  try {
    validateConfig();
    
    await mqService.connect();
    Logger.success('Connected to RabbitMQ');
    
    // Consume from indexing queue
    await mqService.channel.consume(config.queues.indexing, async (msg) => {
      if (msg !== null) {
        Logger.info('\n========== RECEIVED MESSAGE FROM INDEXING QUEUE ==========\n');
        
        const taskWrapper = documentation.TaskWrapper.decode(msg.content);
        const data = documentation.TaskWrapper.toObject(taskWrapper, { longs: String, enums: String, bytes: String, defaults: true, arrays: true, objects: true, oneofs: true });
        console.log(JSON.stringify(data, null, 2));
        
        Logger.info('\n========== END OF MESSAGE ==========\n');
        mqService.channel.ack(msg);
      }
    });
    
    Logger.success(`Listening on queue: ${config.queues.indexing}`);
  } catch (error) {
    Logger.error('Test consumer error:', error);
    process.exit(1);
  }
}

startTestConsumer();
