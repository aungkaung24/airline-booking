import { MongoClient } from "mongodb";
const uri = process.env.MONGODB_URI!;
if (!uri) throw new Error("Missing MONGODB_URI");
declare global { var _mongoClientPromise: Promise<MongoClient> | undefined; }
const client = global._mongoClientPromise || new MongoClient(uri).connect();
global._mongoClientPromise = client;
export async function getDB() {
  const c = await client;
  return c.db(process.env.MONGODB_DB || "airline_booking");
}
