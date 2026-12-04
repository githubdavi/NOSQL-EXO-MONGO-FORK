import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL!);

await client.connect();

const products = client.db("marketplace").collection("products");

const filter = { "categories.id": "accessories" };

await products.createIndex({ "categories.id": 1 });

const result = await products.find(filter).toArray();

console.log(result);

const plan = await products.find(filter).explain("executionStats");

console.dir(plan.queryPlanner.winningPlan, { depth: null });
console.log({
  nReturned: plan.executionStats.nReturned,
  totalKeysExamined: plan.executionStats.totalKeysExamined,
  totalDocsExamined: plan.executionStats.totalDocsExamined,
});

await client.close();
