import { initTRPC, TRPCError } from "@trpc/server";
import type { Context } from "../lib/context";
import { cache } from "react";
import { auth } from "../lib/auth";
import { headers } from "next/headers";
import superjson from "superjson";

export const t = initTRPC.context<Context>().create({ transformer: superjson });

export const createTRPCContext = cache(async () => {
  let requestHeaders: Headers;

  try {
    const nextHeaders = await headers();
    requestHeaders = new Headers();
    nextHeaders.forEach((value, key) => {
      requestHeaders.set(key, value);
    });
  } catch (error) {
    requestHeaders = new Headers();
  }

  const session = await auth.api.getSession({
    headers: requestHeaders,
  });
  return { session };
});
export const router = t.router;

export const publicProcedure = t.procedure;

const isAuthed = t.middleware(({ ctx, next }) => {
  if (!ctx.session?.session) {
    console.log("_____AUTHENTICATION_REQUIRED______");
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Authentication required",
      cause: "No session or user",
    });
  }
  return next({ ctx: { ...ctx, session: ctx.session } });
});

export const protectedProcedure = t.procedure.use(isAuthed);
