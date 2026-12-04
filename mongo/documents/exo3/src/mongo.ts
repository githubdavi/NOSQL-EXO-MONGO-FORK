import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL!);

await client.connect();

const products = client.db("marketplace").collection("products");

// Le seed n'a pas d'_id lisible : on cible "product-1" par son nom.
const filter = { name: "Laptop Pro 14" };

// Version du développeur : { $set: { stock: { quantity: 8 } } }
// -> remplace TOUT l'objet stock : on obtient stock: { quantity: 8 }
//    et on perd reserved et warehouse.

// Version corrigée : notation pointée, on ne modifie que stock.quantity
await products.updateOne(filter, { $set: { "stock.quantity": 8 } });

const result = await products.findOne(filter);

console.log(result);

await client.close();
