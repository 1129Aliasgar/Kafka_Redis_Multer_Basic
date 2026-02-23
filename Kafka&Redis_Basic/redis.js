import client from './redis/client.js';

const stringType = async () =>{

    // string type
    await client.set('name:1', 'John');
    const result = await client.get('name:1');
    console.log("string type:",result);
};

const listType = async () =>{
    // list type
    await client.lpush('list:1', 'hello world');
    await client.lpush('list:2', 'hello how are you doing?');
    const list = await client.lrange('list:1', 0, -1);
    console.log("list type:",list);
};

// most used data type

const hashType = async () =>{
    // hash type
    await client.hset('hash:1', 'name', 'John');
    await client.hset('hash:1', 'age', '20');
    await client.hset('hash:1', 'city', 'New York');
    const hash = await client.hgetall('hash:1');
    console.log("hash type:",hash);
};

const setType = async () =>{
    // set type
    await client.sadd('set:1', 'hello world');
    await client.sadd('set:1', 'hello how are you doing?');
    const set = await client.smembers('set:1');
    console.log("set type:",set);
};

const streamType = async () => {
    await client.xadd(
      'stream:1',
      '*',
      'message',
      'hello world'
    );
  
    const stream = await client.xrange('stream:1', '-', '+');
    console.log("stream type:",stream);
  };

const sortedSetType = async () =>{
    // sorted set type
    await client.zadd('sortedSet:1', 1, 'hello world');
    await client.zadd('sortedSet:1', 2, 'hello how are you doing?');
    const sortedSet = await client.zrange('sortedSet:1', 0, -1);
    console.log("sorted set type:",sortedSet);
};

stringType().catch(console.error)
listType().catch(console.error)
hashType().catch(console.error)
setType().catch(console.error)
streamType().catch(console.error)
sortedSetType().catch(console.error)

// const cleardb = async () =>{
//     await client.flushdb();
//     console.log('Database cleared');
// };

// cleardb().catch(console.error)


// redis working 

/* Redis working 
1. Redis is a in-memory data structure store, used as a database, cache and message broker.
2. server -> redis -> database
3. if user query chat in chat application then it will be stored in redis and then it will be sent to the database.
4. use case :
    - caching
    - session management
    - real-time data processing
    - data streaming
5. example : in chat application for fetching msg form /get api it will be fetch form db and then stored in redis so if user again fetch msg form /get api it will be fetch form redis and then stored in db.
*/

/* Kafka working 
1. kafka is a distributed streaming platform.
2. kafka is a message broker.
3. usecase :
    - real-time data processing
    - data streaming 
4. example : in chat application for sending msg on /send api it will call kafka producer and then it will send the message to the kafka topic and then it will be consumed by the kafka consumer and then it will be stored in the redis database.
*/