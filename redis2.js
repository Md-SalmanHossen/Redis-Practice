import { createClient } from 'redis';

const client = createClient({
    url:"redis://localhost:6379"
});

client.on('error', err => console.log('Redis Client Error', err));

await client.connect();

let storeName=await client.set("name","salman");
let lastName=await client.set("lname","hossen");
let getKey=await client.get("name");

console.log("storeName",storeName);
console.log("lname : ",lastName);

console.log("getKey :",getKey);


