import { MongoClient, Db, Collection } from "mongodb";

let client: MongoClient | null = null;
let db: Db | null = null;
let monitorResults: Collection | null = null;

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017";
const DB_NAME = process.env.MONGO_DB_NAME || "monitoring";

export async function initMongo() {
  if (client && db && monitorResults) {
    return { db, monitorResults };
  }

  client = new MongoClient(MONGO_URI, { maxPoolSize: 20 });
  await client.connect();
  db = client.db(DB_NAME);

  const collections = await db
    .listCollections({ name: "monitor_results" })
    .toArray();
  if (collections.length === 0) {
    await db.createCollection("monitor_results", {
      timeseries: {
        timeField: "timestamp",
        metaField: "metadata",
        granularity: "seconds",
      },
    });
    console.log("Created time-series collection: monitor_results");
  }

  monitorResults = db.collection("monitor_results");
  console.log("MongoDB connected");

  return { db, monitorResults };
}

export const mongo = {
  get db() {
    if (!db) throw new Error("Mongo not initialized. Call initMongo() first.");
    return db;
  },
  get monitorResults() {
    if (!monitorResults)
      throw new Error("Mongo not initialized. Call initMongo() first.");
    return monitorResults;
  },
};
