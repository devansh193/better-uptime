import { createTRPCClient, httpBatchLink } from "@trpc/client";
import type { AppRouter } from "@better/server/trpc";
import { headers } from "next/headers";

export const serverTrpc = createTRPCClient<AppRouter>({
  links: [
    httpBatchLink({
      url: `${
        process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000"
      }/trpc`,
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
