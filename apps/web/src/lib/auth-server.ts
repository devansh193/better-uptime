import { headers } from "next/headers";

export async function getServerSession() {
  try {
    const headersList = await headers();
    const response = await fetch(
      `${
        process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000"
      }/api/auth/get-session`,
      {
        headers: {
          cookie: headersList.get("cookie") || "",
        },
        credentials: "include",
        cache: "no-store",
      }
    );

    if (response.ok) {
      const data = await response.json();
      return data;
    }
    return null;
  } catch (error) {
    console.error("Server session check error:", error);
    return null;
  }
}
