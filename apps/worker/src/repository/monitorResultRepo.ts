import { initMongo, mongo } from "../lib/mongo";

interface MonitorResult {
  type: "http" | "ping" | "port" | "docker";
  metadata: {
    monitorId: string;
    [key: string]: any;
  };
  timeStamp: Date;
  result: any;
}

export async function saveMonitorResult(result: MonitorResult) {
  await initMongo();

  const doc = {
    type: result.type,
    metadata: result.metadata,
    timestamp: result.timeStamp,
    result: result.result,
  };

  const res = await mongo.monitorResults.insertOne(doc);
  console.log("Inserted into timeseries:", res.insertedId);
}
