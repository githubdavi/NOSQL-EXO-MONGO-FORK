import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL!);

await client.connect();

const products = client.db("marketplace").collection("products");

const filter = { name: "Laptop Pro 14" };

await products.updateOne(filter, { $set: { "stock.quantity": 8 } });

const result = await products.findOne(filter);

console.log(result);

await client.close();
