import { MonitorView } from "@/modules/monitors/views/monitor-view";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { queryClient, trpc } from "@/utils/trpc";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Monitors | Better Uptime",
  description: "Monitor your websites and APIs with Better Uptime.",
};

const Page = async () => {
  void queryClient.prefetchQuery(trpc.monitor.getAll.queryOptions());
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <MonitorView />
    </HydrationBoundary>
  );
};

export default Page;
