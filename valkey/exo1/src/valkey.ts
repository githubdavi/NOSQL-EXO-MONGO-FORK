import { GlideClient } from "@valkey/valkey-glide";

const valkey = await GlideClient.createClient({
  addresses: [{
    host: process.env.VALKEY_HOST!,
    port: 6379,
  }],
});

await valkey.incr("counter:product:1:views");
console.log("1. String :", await valkey.get("counter:product:1:views"));

await valkey.hset("session:abc", {
  userId: "user:1",
  name: "Alice",
  country: "FR",
});
await valkey.expire("session:abc", 1800);
console.log("2. Hash :", await valkey.hgetall("session:abc"));

await valkey.lpush("recent:products:user:1", ["product:1", "product:4", "product:9"]);
await valkey.ltrim("recent:products:user:1", 0, 19);
console.log("3. List :", await valkey.lrange("recent:products:user:1", 0, -1));

await valkey.sadd("online:users", ["user:1", "user:2"]);
console.log("4. Set :", await valkey.sismember("online:users", "user:1"));

await valkey.zincrby("leaderboard:products:views", 1, "product:1");
await valkey.zincrby("leaderboard:products:views", 5, "product:2");
await valkey.zincrby("leaderboard:products:views", 3, "product:3");
console.log(
  "5. Sorted Set :",
  await valkey.zrangeWithScores("leaderboard:products:views", { start: 0, end: 9 }, { reverse: true }),
);

await valkey.set(
  "cache:product:1",
  JSON.stringify({ _id: "product-1", name: "Laptop Pro 14", price: 1499 }),
  {
    expiry: {
      type: "EX",
      count: 60,
    },
  },
);
console.log("6. String JSON :", JSON.parse((await valkey.get("cache:product:1")) as string));

valkey.close();
