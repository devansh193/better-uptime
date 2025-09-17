import { TRPCError } from "@trpc/server";
import { and, eq } from "drizzle-orm";
import z from "zod";
import { createMonitorJob } from "./create-monitor-job";
import { protectedProcedure, router } from "@/trpc/trpc";
import { db } from "@/db";
import { monitor } from "@/db/schema/monitor";
import { createMonitorInput } from "@/types";
import { httpMonitorConfig } from "@/db/schema/http-monitor-config";
import { pingMonitorConfig } from "@/db/schema/ping-monitor-config";
import { portMonitorConfig } from "@/db/schema/port-monitor-config";
import { addMonitorJob } from "@/scheduler";

export const monitorRouter = router({
  getType: protectedProcedure
    .input(
      z.object({
        type: z.enum([
          "http",
          "ping",
          "port",
          "pagespeed",
          "hardware",
          "docker",
          "game",
        ]),
      })
    )
    .query(async ({ input, ctx }) => {
      const { id: userId } = ctx.session.user;
      const this_monitor = await db
        .select()
        .from(monitor)
        .where(
          and(
            eq(monitor.userId, userId),
            eq(monitor.monitorType, input.type as any)
          )
        );
      if (!this_monitor) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: `No ${input.type} monitor found.`,
        });
      }
      return this_monitor;
    }),
  getActive: protectedProcedure.query(async ({ ctx }) => {
    const { id: userId } = ctx.session.user;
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
      const { id: userId } = ctx.session.user;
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
    const { id: userId } = ctx.session.user;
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
        const { id: userId } = ctx.session.user;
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
        let config;
        switch (input.monitorType) {
          case "http":
            if (!input.url) {
              throw new TRPCError({
                code: "BAD_REQUEST",
                message: "URL is required for HTTP monitor",
              });
            }
            const [httpConfig] = await db
              .insert(httpMonitorConfig)
              .values({
                monitorId: newMonitor.id,
                url: input.url,
                ignoreTlsError: input.ignoreTlsError,
                jsonPath: input.jsonPath,
                expectedValue: input.expectedValue,
                matchMethod: input.matchMethod,
              })
              .returning();
            config = httpConfig;
            break;

          case "ping":
            if (!input.hostname) {
              throw new TRPCError({
                code: "BAD_REQUEST",
                message: "Hostname is required for Ping monitor",
              });
            }
            const [pingConfig] = await db
              .insert(pingMonitorConfig)
              .values({
                monitorId: newMonitor.id,
                hostname: input.hostname,
                packetCount: input.packetCount,
                timeoutSeconds: input.timeoutSeconds,
                responseTimeThresholdMs: input.responseTimeThresholdMs,
                packetLossThresholdPercent: input.packetLossThresholdPercent,
              })
              .returning();
            config = pingConfig;
            break;

          case "port":
            if (!input.host) {
              throw new TRPCError({
                code: "BAD_REQUEST",
                message: "Host is required for Port monitor",
              });
            }
            const [portConfig] = await db
              .insert(portMonitorConfig)
              .values({
                monitorId: newMonitor.id,
                host: input.host,
                port: input.port,
              })
              .returning();
            config = portConfig;
            break;

          default:
            throw new TRPCError({
              code: "METHOD_NOT_SUPPORTED",
              message: `Unsupported monitor type`,
            });
        }

        const monitorJob = createMonitorJob(
          newMonitor,
          newMonitor.monitorType,
          config
        );
        const addJob = await addMonitorJob(monitorJob);
        console.log(addJob);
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
