import { saveMonitorResult } from "@/repository/monitorResultRepo";
import { requestHttp } from "@/service/http-monitor";
import { requestPort } from "@/service/port-monitor";
import { requestPing } from "@/service/ping";
import { Worker, Job } from "bullmq";
import IORedis from "ioredis";

const connection = new IORedis({
  maxRetriesPerRequest: null,
  lazyConnect: true,
});

connection.on("connect", () => {
  console.log("Worker: Connected to Redis");
});

connection.on("error", (error) => {
  console.error("Worker: Redis connection error:", error.message);
});

connection.on("reconnecting", () => {
  console.log("Worker: Reconnecting to Redis...");
});

const worker = new Worker(
  "monitor",
  async (job: Job) => {
    const { type, data } = job.data;
    console.log("Processing job:", { type, data, fullJobData: job.data });
    let result: any = null;
    switch (type) {
      case "http":
        {
          console.log("HTTP monitor data:", data);
          const httpResult = await requestHttp(data);
          result = httpResult;
        }
        break;
      case "ping":
        {
          const pingRequest = await requestPing(data);
          result = pingRequest;
        }
        break;
      case "port":
        {
          const portRequest = await requestPort(data);
          console.log(portRequest);
          result = portRequest;
        }
        break;
      case "docker":
        {
          // run docker request
        }
        break;
      default: {
        console.log("Unknown monitor type.");
      }
    }
    if (result) {
      await saveMonitorResult({
        type,
        metadata: {
          monitorId: data.monitorId ?? data.id,
        },
        timeStamp: new Date(),
        result,
      });
    }

    console.log(`Processed ${type} monitor job: ${job.id}`);
    return result;
  },
  { connection, concurrency: 10 }
);

worker.on("completed", (job) => {
  console.log(`Job ${job.id} completed successfully`);
});

worker.on("failed", (job, err) => {
  console.error(`Job ${job?.id} failed:`, err);
});

worker.on("error", (err) => {
  console.error("Worker error:", err);
});

console.log("Monitor worker started and listening for jobs...");

export default worker;
