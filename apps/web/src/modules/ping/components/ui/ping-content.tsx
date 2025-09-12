"use client";
import { MonitorAbsent } from "@/modules/monitors/components/ui/monitor-absent";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ErrorBoundary } from "react-error-boundary";
import { trpc } from "@/utils/trpc";
import { Suspense } from "react";

export const PingContent = () => {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <ErrorBoundary fallback={<p>Error.</p>}>
        <PingContentSuspense />
      </ErrorBoundary>
    </Suspense>
  );
};

const PingContentSuspense = () => {
  const { data: pings } = useSuspenseQuery(
    trpc.monitor.getType.queryOptions({ type: "ping" })
  );
  if (pings.length === 0) {
    return <MonitorAbsent />;
  } else {
    return (
      <div className="space-y-4">
        <h1>{pings.length}</h1>
      </div>
    );
  }
};
