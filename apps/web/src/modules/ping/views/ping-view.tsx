import { PingContent } from "../components/ui/ping-content";
import { PingHeader } from "../components/ui/ping-header";

export const PingView = () => {
  return (
    <div className="h-full flex flex-col">
      <div className="flex-shrink-0 px-4 pt-4 pb-2">
        <PingHeader />
      </div>
      <div className="flex-1 px-4 pb-4 min-h-0">
        <PingContent />
      </div>
    </div>
  );
};
