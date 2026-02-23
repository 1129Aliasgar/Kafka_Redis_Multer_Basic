import { kafka } from './client.js';

async function consumeMessage() {
    const consumer = kafka.consumer({ groupId: '1-group' });
    await consumer.connect();
    console.log('Connected to Kafka Consumer');

    await consumer.subscribe({ topic: 'test', fromBeginning: true });
    await consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
            console.log({
                partition,
                offset: message.offset,
                value: message.value.toString(),
            });
        },
    });
    console.log('Message consumed from Kafka');
    await consumer.disconnect();
    console.log('Disconnected from Kafka Consumer');
}

consumeMessage().catch(console.error);