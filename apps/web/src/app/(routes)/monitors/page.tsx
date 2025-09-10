import { MonitorView } from "@/modules/monitors/ui/views/monitor-view";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { ErrorBoundary } from "react-error-boundary";
import { queryClient, trpc } from "@/utils/trpc";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Monitors | Better Uptime",
  description: "Monitor your websites and APIs with Better Uptime.",
};

const Page = async () => {
  void queryClient.prefetchQuery(trpc.monitor.getAll.queryOptions());
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ErrorBoundary fallback={<p>Error!</p>}>
        <Suspense fallback={<div>Loading...</div>}>
          <MonitorView />
        </Suspense>
      </ErrorBoundary>
    </HydrationBoundary>
  );
};

export default Page;
