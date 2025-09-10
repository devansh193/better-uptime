import { createAuthClient } from "better-auth/client";

const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000 ",
  fetchOptions: {
    credentials: "include",
  },
  plugins: [],
});

export const authProxy = {
  api: {
    getSession: async ({ headers }: { headers: Headers }) => {
      try {
        const session = await authClient.getSession({
          fetchOptions: { headers, credentials: "include" },
        });

        if (session.error) {
          console.error(`Failed to get session: ${session.error}`, session);
          return null;
        }

        return session.data;
      } catch (error) {
        console.error("Auth proxy error:", error);
        return null;
      }
    },
  },
};
