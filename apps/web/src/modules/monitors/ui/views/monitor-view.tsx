import { MonitorContent } from "../components/monitor-content";
import { MonitorHeader } from "../components/monitor-header";
import { ErrorBoundary } from "react-error-boundary";
import { Suspense } from "react";
import { LoadingScreen } from "@/modules/home/components/loading-screen";

export const MonitorView = () => {
  return (
    <div className="@container/main h-full flex flex-col">
      <div className="flex-shrink-0 px-4 pt-4 pb-2">
        <MonitorHeader />
      </div>
      <div className="flex-1 px-4 pb-4 min-h-0">
        <ErrorBoundary fallback={<MonitorError />}>
          <Suspense fallback={<LoadingScreen />}>
            <MonitorContent />
          </Suspense>
        </ErrorBoundary>
      </div>
    </div>
  );
};

export const MonitorError = () => (
  <div className="flex flex-col items-center justify-center py-10">
    <h2 className="text-2xl font-bold text-red-500/50">Something went wrong</h2>
    <p className="mb-4 text-neutral-700">Error loading monitors</p>
  </div>
);
