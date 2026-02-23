import { kafka } from './client.js';

async function produceMessage() {
    const producer = kafka.producer();
    await producer.connect();
    console.log('Connected to Kafka Producer');
    await producer.send({
        topic: 'test',
        messages: [
            { value: 'Hello Kafka Producer 0', partition: 0 },    
            { value: 'reach to destination 1', partition: 1 },
            { value: 'reach to destination 2', partition: 0 },
            { value: 'reach to destination 3', partition: 1 },  
            { value: 'reach to destination 4', partition: 0 },
            { value: 'reach to destination 5', partition: 1 },
            { value: 'reach to destination 6', partition: 0 },
        ],
    });
    console.log('Message sent to Kafka');
    await producer.disconnect();
    console.log('Disconnected from Kafka Producer');
}

produceMessage().catch(console.error);