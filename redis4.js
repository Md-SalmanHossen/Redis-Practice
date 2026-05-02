import { createClient } from 'redis';

const client = createClient({
    url: "redis://localhost:6379"
});

client.on('error', err => console.log('Redis Client Error', err));

try {
    await client.connect();

    // Data Insert kora
    await client.sAdd("students", "rana");
    const sadd1 = await client.sAdd("students", ["raju", "babu", "amit"]);
    console.log("Added:", sadd1); // Koyti notun student add holo seta dekhabe

    // Member check kora
    const members = await client.sMembers("students");
    console.log("Current Members:", members);

    // Remove kora
    await client.sRem("students", "rana");
    await client.sRem("students", ['amit', 'babu']);

    // Check IsMember (Variable name change kora hoyeche)
    const isMongodbMember = await client.sIsMember("students", "Mongodb");
    console.log("Is Mongodb a member?", isMongodbMember);

    const isAMember = await client.sIsMember("students", "a");
    console.log("Is 'a' a member?", isAMember);

    await client.sAdd("class1", ["raju", "amit"]);
    await client.sAdd("class2", ["raju", "babu"]);
    const commonStudents = await client.sInter(["class1", "class2"]);
    console.log("Common in both classes:", commonStudents);


    let zadd=await client.zAdd("leaderboard",[
        {score:100,value:"salman"},
        {score:99,value:"hossen"}
    ]);
    console.log(zadd);
    
    let namesOnly=await client.zRange("leaderboard",0 ,-1);
    console.log(namesOnly);

    let fullData=await client.zRangeWithScores("leaderboard",0 ,-1);
    console.log(fullData);


    let zrank=await client.zRank("leaderboard","salman");
    console.log(zrank);
    
    

} catch (err) {
    console.error("Task failed:", err);
} finally {
    await client.quit(); 
}