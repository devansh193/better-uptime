import type { MonitorJob } from "../../types";

export function createMonitorJob<T extends MonitorJob["type"]>(
  monitor: { name: string; intervalSeconds: number },
  type: T,
  data: Extract<MonitorJob, { type: T }>["data"] // infer correct data type
): Extract<MonitorJob, { type: T }> {
  return {
    name: monitor.name,
    interval: monitor.intervalSeconds * 1000,
    type,
    data,
  } as Extract<MonitorJob, { type: T }>;
}
