"use client";
import { useSuspenseQuery } from "@tanstack/react-query";
import { MonitorAbsent } from "./monitor-absent";
import { MonitorCount } from "./monitor-count";
import { MonitorTabs } from "./monitor-tabs";
import { trpc } from "@/utils/trpc";
import { useSession } from "@/lib/auth-client";
import { Skeleton } from "@/components/ui/skeleton";

export const MonitorContent = () => {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return <Skeleton className="h-64 w-full" />;
  }

  if (!session) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">Please sign in to view monitors</p>
      </div>
    );
  }

  const { data: monitors } = useSuspenseQuery(
    trpc.monitor.getAll.queryOptions()
  );
  if (monitors.length === 0) {
    return (
      <>
        <MonitorAbsent />
      </>
    );
  } else {
    return (
      <div className="space-y-4">
        <MonitorCount />
        <MonitorTabs />
      </div>
    );
  }
};
