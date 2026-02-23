import { kafka } from './client.js';

async function createTopic() {
    const admin = kafka.admin();
    await admin.connect();
    console.log('Connected to Kafka Admin');
    await admin.createTopics({
        topics: [
            {
                topic: 'test', numPartitions: 2, replicationFactor: 1
            }
        ],
    });
    console.log('Topic created');
    await admin.disconnect();
    console.log('Disconnected from Kafka Admin');
}

createTopic().catch(console.error);