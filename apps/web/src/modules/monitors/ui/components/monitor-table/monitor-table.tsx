import { MonitorDataTable } from "./table";

const monitorData = [
  {
    id: 1,
    name: "API Server",
    status: "UP",
    responseTime: "120ms",
    type: "HTTP",
  },
  {
    id: 2,
    name: "Database",
    status: "DOWN",
    responseTime: "-",
    type: "Postgres",
  },
  { id: 3, name: "Cache", status: "UP", responseTime: "5ms", type: "Redis" },

  // extra 15 mock entries
  {
    id: 4,
    name: "Auth Service",
    status: "UP",
    responseTime: "98ms",
    type: "HTTP",
  },
  {
    id: 5,
    name: "Payment Gateway",
    status: "UP",
    responseTime: "230ms",
    type: "HTTP",
  },
  {
    id: 6,
    name: "Message Queue",
    status: "UP",
    responseTime: "12ms",
    type: "Kafka",
  },
  {
    id: 7,
    name: "Worker Service",
    status: "DOWN",
    responseTime: "-",
    type: "Node.js",
  },
  {
    id: 8,
    name: "Search Engine",
    status: "UP",
    responseTime: "80ms",
    type: "Elasticsearch",
  },
  {
    id: 9,
    name: "Logging Service",
    status: "UP",
    responseTime: "45ms",
    type: "HTTP",
  },
  {
    id: 10,
    name: "Analytics",
    status: "UP",
    responseTime: "150ms",
    type: "HTTP",
  },
  {
    id: 11,
    name: "CDN",
    status: "UP",
    responseTime: "30ms",
    type: "Cloudflare",
  },
  {
    id: 12,
    name: "Email Service",
    status: "DOWN",
    responseTime: "-",
    type: "SMTP",
  },
  {
    id: 13,
    name: "Notification Service",
    status: "UP",
    responseTime: "25ms",
    type: "HTTP",
  },
  {
    id: 14,
    name: "File Storage",
    status: "UP",
    responseTime: "300ms",
    type: "S3",
  },
  {
    id: 15,
    name: "Backup Service",
    status: "UP",
    responseTime: "400ms",
    type: "CronJob",
  },
  {
    id: 16,
    name: "Monitoring Agent",
    status: "UP",
    responseTime: "15ms",
    type: "Prometheus",
  },
  {
    id: 17,
    name: "ML Service",
    status: "DOWN",
    responseTime: "-",
    type: "Python",
  },
  {
    id: 18,
    name: "DNS Resolver",
    status: "UP",
    responseTime: "10ms",
    type: "Bind",
  },
];

export const MonitorTable = () => {
  const typedMonitorData = monitorData.map((item) => ({
    ...item,
    status: item.status as "UP" | "DOWN",
  }));
  return <MonitorDataTable data={typedMonitorData} />;
};
