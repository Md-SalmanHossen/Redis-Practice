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

const lpop=await client.lPop("skill");
console.log("lpop",lpop);

const rpop=await client.rPop("skill");
console.log("rpop",rpop);

const blopo=await client.blPop("skill",0);
const blopo1=await client.blPop("skill",10);
console.log("blopo",blopo);
console.log("blopo1",blopo1);

const brpop=await client.brPop("skill",0);
const brpop1=await client.brPop("skill",10);
console.log("bropo",brpop);
console.log("bropo1",brpop1);


let lindex=await client.lIndex("city",3);
console.log(lindex);

let lset=await client.lSet("city",3,"rabbitmq");
console.log(lset);

let ltrim=await client.lTrim("num",2,1);
console.log(ltrim);

process.exit(0);