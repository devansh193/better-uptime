import { pingMonitorConfig } from "@/db/schema/ping-monitor-config";
import { httpMonitorConfig } from "@/db/schema/http-monitor-config";
import { portMonitorConfig } from "@/db/schema/port-monitor-config";
import { createMonitorInput, type MonitorJob } from "@/types";
import { protectedProcedure, router } from "@/lib/trpc";
import { monitor } from "@/db/schema/monitor";
import { addMonitorJob } from "@/scheduler";
import { TRPCError } from "@trpc/server";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import z from "zod";

export const monitorRouter = router({
  getActive: protectedProcedure.query(async ({ ctx }) => {
    const { id: userId } = ctx.user;
    const activeMonitors = await db
      .select()
      .from(monitor)
      .where(and(eq(monitor.userId, userId), eq(monitor.isActive, true)));
    if (!activeMonitors) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "No active monitors found.",
      });
    }
    return activeMonitors;
  }),
  getOne: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input, ctx }) => {
      const { id: userId } = ctx.user;
      const this_monitor = await db
        .select()
        .from(monitor)
        .where(and(eq(monitor.userId, userId), eq(monitor.id, input.id)));
      if (!this_monitor) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: `Monitor with id ${input.id} not found`,
        });
      }
      return this_monitor;
    }),
  getAll: protectedProcedure.query(async ({ ctx }) => {
    const { id: userId } = ctx.user;
    const all_monitors = await db
      .select()
      .from(monitor)
      .where(eq(monitor.userId, userId));
    if (!all_monitors) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "No monitors found",
      });
    }
    return all_monitors;
  }),
  create: protectedProcedure
    .input(createMonitorInput)
    .mutation(async ({ ctx, input }) => {
      try {
        const { id: userId } = ctx.user;

        const [newMonitor] = await db
          .insert(monitor)
          .values({
            userId,
            name: input.name,
            monitorType: input.monitorType as any,
            intervalSeconds: input.intervalSecond,
            alertThreshold: input.alertThreshold,
            isActive: true,
          })
          .returning();

        let configInsert;
        switch (input.monitorType) {
          case "http":
            if (!input.url) {
              throw new TRPCError({
                code: "BAD_REQUEST",
                message: "URL is required for HTTP monitor",
              });
            }
            configInsert = db.insert(httpMonitorConfig).values({
              monitorId: newMonitor.id,
              url: input.url,
              ignoreTlsError: input.ignoreTlsError,
              jsonPath: input.jsonPath,
              expectedValue: input.expectedValue,
              matchMethod: input.matchMethod,
            });
            break;

          case "ping":
            if (!input.hostname) {
              throw new TRPCError({
                code: "BAD_REQUEST",
                message: "Hostname is required for Ping monitor",
              });
            }
            configInsert = db.insert(pingMonitorConfig).values({
              monitorId: newMonitor.id,
              hostname: input.hostname,
              packetCount: input.packetCount,
              timeoutSeconds: input.timeoutSeconds,
              responseTimeThresholdMs: input.responseTimeThresholdMs,
              packetLossThresholdPercent: input.packetLossThresholdPercent,
            });
            break;

          case "port":
            if (!input.host) {
              throw new TRPCError({
                code: "BAD_REQUEST",
                message: "Host is required for Port monitor",
              });
            }
            configInsert = db.insert(portMonitorConfig).values({
              monitorId: newMonitor.id,
              host: input.host,
              port: input.port,
            });
            break;

          default:
            throw new TRPCError({
              code: "METHOD_NOT_SUPPORTED",
              message: `Unsupported monitor type`,
            });
        }

        await Promise.all([configInsert]);

        let monitorJob: MonitorJob;
        const baseJob = {
          name: newMonitor.name,
          interval: newMonitor.intervalSeconds * 1000,
        };

        switch (input.monitorType) {
          case "http":
            const [httpConfig] = await db
              .select()
              .from(httpMonitorConfig)
              .where(eq(httpMonitorConfig.monitorId, newMonitor.id));
            if (httpConfig) {
              const { monitorId, ...httpData } = httpConfig;
              monitorJob = {
                ...baseJob,
                type: "http" as const,
                data: httpData,
              };
            } else {
              throw new TRPCError({
                code: "INTERNAL_SERVER_ERROR",
                message: "Failed to fetch HTTP monitor config",
              });
            }
            break;
          case "ping":
            const [pingConfig] = await db
              .select()
              .from(pingMonitorConfig)
              .where(eq(pingMonitorConfig.monitorId, newMonitor.id));
            if (pingConfig) {
              const { monitorId, ...pingData } = pingConfig;
              monitorJob = {
                ...baseJob,
                type: "ping" as const,
                data: pingData,
              };
            } else {
              throw new TRPCError({
                code: "INTERNAL_SERVER_ERROR",
                message: "Failed to fetch Ping monitor config",
              });
            }
            break;
          case "port":
            const [portConfig] = await db
              .select()
              .from(portMonitorConfig)
              .where(eq(portMonitorConfig.monitorId, newMonitor.id));
            if (portConfig) {
              const { monitorId, ...portData } = portConfig;
              monitorJob = {
                ...baseJob,
                type: "port" as const,
                data: portData,
              };
            } else {
              throw new TRPCError({
                code: "INTERNAL_SERVER_ERROR",
                message: "Failed to fetch Port monitor config",
              });
            }
            break;
          default:
            throw new TRPCError({
              code: "METHOD_NOT_SUPPORTED",
              message: "Unsupported monitor type",
            });
        }
        await addMonitorJob(monitorJob);
        return newMonitor;
      } catch (error) {
        console.error("Monitor creation error:", error);
        if (error instanceof TRPCError) {
          throw error;
        }
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: `Failed to create monitor: ${
            error instanceof Error ? error.message : "Unknown error"
          }`,
        });
      }
    }),
});
