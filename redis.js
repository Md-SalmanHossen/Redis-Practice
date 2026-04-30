import { createClient } from 'redis';

const client = createClient({
    username: 'default',
    password: 'TxdI28Jlovh7q5j9tLC9NlNYM0cnSWdt',
    socket: {
        host: 'redis-18136.c3.eu-west-1-2.ec2.cloud.redislabs.com',
        port: 18136
    }
});

client.on('error', err => console.log('Redis Client Error', err));

await client.connect();

let storeName=await client.set("name","salman");

let getKey=await client.get("name");
console.log("storeName",storeName);
console.log("getKey :",getKey);

