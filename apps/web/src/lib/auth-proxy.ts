import { authClient } from "./auth-client";

export const authProxy = {
  api: {
    getSession: async ({ headers }: { headers: Headers }) => {
      try {
        const session = await authClient.getSession({
          fetchOptions: { headers, credentials: "include" },
        });
        return session.data;
      } catch (error) {
        console.error("Auth proxy error:", error);
        return null;
      }
    },
  },
};
