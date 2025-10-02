import { createTRPCClient, httpBatchLink } from "@trpc/client";
import type { AppRouter } from "@better/server/trpc";
import { headers } from "next/headers";
import superjson from "superjson";

export const serverTrpc = createTRPCClient<AppRouter>({
  links: [
    httpBatchLink({
      url: `${
        process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000"
      }/trpc`,
      transformer: superjson,
      async fetch(url, options) {
        const requestHeaders = await headers();

        return fetch(url, {
          ...options,
          headers: {
            ...options?.headers,
            cookie: requestHeaders.get("cookie") || "",
          },
        });
      },
    }),
  ],
});
