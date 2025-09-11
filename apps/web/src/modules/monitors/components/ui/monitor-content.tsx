"use client";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ErrorBoundary } from "react-error-boundary";
import { Skeleton } from "@/components/ui/skeleton";
import { MonitorAbsent } from "./monitor-absent";
import { MonitorCount } from "./monitor-count";
import { MonitorTabs } from "./monitor-tabs";
import { trpc } from "@/utils/trpc";
import { Suspense } from "react";

export const MonitorContent = () => {
  return (
    <Suspense fallback={<MonitorContentSkeleton />}>
      <ErrorBoundary fallback={<MonitorContentError />}>
        <MonitorContentSuspense />
      </ErrorBoundary>
    </Suspense>
  );
};

const MonitorContentSuspense = () => {
  const { data: monitors } = useSuspenseQuery(
    trpc.monitor.getAll.queryOptions()
  );
  if (monitors.length === 0) {
    return <MonitorAbsent />;
  } else {
    return (
      <div className="space-y-4">
        <MonitorCount />
        <MonitorTabs />
      </div>
    );
  }
};

const MonitorContentSkeleton = () => {
  return (
    <div className="flex flex-col space-y-4">
      <div className="grid grid-cols-3 gap-4">
        <Skeleton className="w-full h-32 animate-pulse bg-neutral-900" />
        <Skeleton className="w-full h-32 animate-pulse bg-neutral-900" />
        <Skeleton className="w-full h-32 animate-pulse bg-neutral-900" />
      </div>
      <h1 className="text-xl text-neutral-400">Monitors</h1>
      <div>
        <Skeleton className="w-full h-120 animate-pulse  bg-neutral-900" />
      </div>
    </div>
  );
};

const MonitorContentError = () => (
  <div className="flex flex-col items-center justify-center py-10">
    <h2 className="text-2xl font-bold text-red-500/50">Something went wrong</h2>
    <p className="mb-4 text-neutral-700">Error loading monitors</p>
  </div>
);
