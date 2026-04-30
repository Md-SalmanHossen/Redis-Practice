import { createClient } from 'redis';

const client = createClient({
    url:"redis://localhost:6379"
});

client.on('error', err => console.log('Redis Client Error', err));

await client.connect();

//get set
let storeName=await client.set("name","salman");
console.log("storeName",storeName);

console.log("getKey :",getKey);
let lastName=await client.set("lname","hossen");

let getKey=await client.get("name");
console.log("lname : ",lastName);



//MSET

let mset=await client.mSet({
    college:'rangpur govt. college',
    location:'rangpur'
});
console.log("mset",mset);

let allKeys=await client.keys("*");
console.log(allKeys);

const mget= await client.mGet(["mouse","laptop"]);
console.log("mget", mget);

const del=await client.del('address');
console.log(del);

const mDel=await client.del("college","lname");
console.log(mDel);

const exist=await client.exists("name");
console.log("exist",exist);

const setex=await client.set("course","cse101",{
    EX:20
});
console.log(setex);

const ttl=await client.TTL("course");
console.log("ttl",ttl);





