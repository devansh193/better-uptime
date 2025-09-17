import { MonitorView } from "@/modules/monitors/views/monitor-view";
import { serverTrpc } from "@/utils/trpc-server";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Monitors | Better Uptime",
  description: "Monitor your websites and APIs with Better Uptime.",
};

const Page = async () => {
  try {
    await serverTrpc.monitor.getAll.query();
  } catch (error) {
    console.error("Server-side monitor fetch error:", error);
    // Let the client handle the data fetching if server-side fails
  }
  return <MonitorView />;
};

export default Page;
