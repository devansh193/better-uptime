import { MonitorContent } from "../components/ui/monitor-content";
import { MonitorHeader } from "../components/ui/monitor-header";

export const MonitorView = () => {
  return (
    <div className="@container/main h-full flex flex-col">
      <div className="flex-shrink-0 px-4 pt-4 pb-2">
        <MonitorHeader />
      </div>
      <div className="flex-1 px-4 pb-4 min-h-0">
        <MonitorContent />
      </div>
    </div>
  );
};
