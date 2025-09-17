import { integer, pgTable, uuid, varchar } from "drizzle-orm/pg-core";
import { monitor } from "./monitor";

export const portMonitorConfig = pgTable("port_monitor_config", {
  id: uuid("port_config_id").primaryKey().defaultRandom(),
  monitorId: uuid("monitor_id")
    .notNull()
    .references(() => monitor.id, { onDelete: "cascade" }),
  host: varchar("host", { length: 255 }).notNull(),
  port: integer("port").notNull(),
});

export type portMonitor = typeof portMonitorConfig.$inferSelect;
export type portMonitorInput = typeof portMonitorConfig.$inferInsert;
