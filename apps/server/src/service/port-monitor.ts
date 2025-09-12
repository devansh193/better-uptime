import type { portMonitor } from "@/db/schema/port-monitor-config";
import { TRPCError } from "@trpc/server";
import net from "net";

export async function requestPort(
  config: portMonitor,
  timeout: number = 5000
): Promise<{
  host: string;
  port: number;
  isOpen: boolean;
  responseTime: number;
  error?: string;
}> {
  const host = config.host.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  const { port } = config;

  if (!host || !port) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Host and port are required.",
    });
  }

  if (port < 1 || port > 65535) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Invalid port number. Must be 1–65535.",
    });
  }

  const start = process.hrtime.bigint();
  const getResponseTime = () => Number(process.hrtime.bigint() - start) / 1e6;

  return new Promise((resolve) => {
    const socket = new net.Socket();
    let resolved = false;

    const resolveOnce = (result: {
      host: string;
      port: number;
      isOpen: boolean;
      responseTime: number;
      error?: string;
    }) => {
      if (resolved) return;
      resolved = true;
      socket.destroy();
      resolve(result);
    };

    socket.setTimeout(timeout);

    socket.on("connect", () => {
      resolveOnce({
        host,
        port,
        isOpen: true,
        responseTime: getResponseTime(),
      });
    });

    socket.on("timeout", () => {
      resolveOnce({
        host,
        port,
        isOpen: false,
        responseTime: getResponseTime(),
        error: "Connection timed out",
      });
    });

    socket.on("error", (error) => {
      resolveOnce({
        host,
        port,
        isOpen: false,
        responseTime: getResponseTime(),
        error: error.message,
      });
    });

    socket.connect(port, host);
  });
}
