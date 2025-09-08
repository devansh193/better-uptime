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
  if (!config.host || !config.port) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Host and port are required.",
    });
  }

  return new Promise((resolve) => {
    const startTime = Date.now();
    const socket = new net.Socket();

    const timeout = 5000; // 5 second timeout
    let isResolved = false;

    const cleanup = () => {
      if (!isResolved) {
        isResolved = true;
        socket.destroy();
      }
    };

    socket.setTimeout(timeout);

    socket.on("connect", () => {
      if (!isResolved) {
        isResolved = true;
        const responseTime = Date.now() - startTime;
        socket.destroy();
        resolve({
          host: config.host,
          port: config.port,
          isOpen: true,
          responseTime,
        });
      }
    });

    socket.on("timeout", () => {
      if (!isResolved) {
        isResolved = true;
        socket.destroy();
        resolve({
          host: config.host,
          port: config.port,
          isOpen: false,
          responseTime: timeout,
          error: "Connection timeout",
        });
      }
    });

    socket.on("error", (error) => {
      if (!isResolved) {
        isResolved = true;
        const responseTime = Date.now() - startTime;
        socket.destroy();
        resolve({
          host: config.host,
          port: config.port,
          isOpen: false,
          responseTime,
          error: error.message,
        });
      }
    });

    try {
      socket.connect(config.port, config.host);
    } catch (error) {
      if (!isResolved) {
        isResolved = true;
        const responseTime = Date.now() - startTime;
        resolve({
          host: config.host,
          port: config.port,
          isOpen: false,
          responseTime,
          error: error instanceof Error ? error.message : "Unknown error",
        });
      }
    }
  });
}
