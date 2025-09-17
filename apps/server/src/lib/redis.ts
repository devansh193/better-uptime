import IORedis from "ioredis";

export const connection = new IORedis({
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
