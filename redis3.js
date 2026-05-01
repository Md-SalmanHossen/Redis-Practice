import { createClient } from "redis";

const client = createClient({
   url:"redis://localhost:6379"
});

client.on("error", (err) => console.log("Redis Client Error", err));

await client.connect();

let list =await client.lPush("city","rangpur");
let list2 =await client.lPush("city","kurigram");
let list3 =await client.lPush("city","ulipur");
console.log("lists",list);
console.log("lists2",list2);
console.log("lists3",list3);

let rpush=await client.rPush("animal",["cat","cow","zebra",]);
console.log(rpush);

const cities = await client.lRange("city", 0, -1);
console.log("All Cities:", cities);

const animals = await client.lRange("animal", 0, -1);
console.log("All Animals:", animals);

process.exit(0);