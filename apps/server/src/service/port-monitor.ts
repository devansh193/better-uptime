import type { portMonitor } from "@/db/schema/port-monitor-config";
import { TRPCError } from "@trpc/server";
import net from "net";

export async function requestPort(config: portMonitor): Promise<{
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

  const startTime = Date.now();
  const timeout = 5000;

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

    const getResponseTime = () => Date.now() - startTime;
    const baseResult = { host, port };

    socket.setTimeout(timeout);

    socket.on("connect", () => {
      resolveOnce({
        ...baseResult,
        isOpen: true,
        responseTime: getResponseTime(),
      });
    });

    socket.on("timeout", () => {
      resolveOnce({
        ...baseResult,
        isOpen: false,
        responseTime: timeout,
        error: "Connection timeout",
      });
    });

    socket.on("error", (error) => {
      resolveOnce({
        ...baseResult,
        isOpen: false,
        responseTime: getResponseTime(),
        error: error.message,
      });
    });

    socket.connect(port, host);
  });
}
