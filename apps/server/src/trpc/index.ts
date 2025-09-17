import { monitorRouter } from "./routes/monitor/procedure";
import { todoRouter } from "./routes/todo";
import { router } from "./trpc";

export const appRouter = router({
  monitor: monitorRouter,
  todo: todoRouter,
});
export type AppRouter = typeof appRouter;
