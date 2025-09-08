import { MonitorTable } from "./monitor-table/monitor-table";

export const MonitorTabs = () => {
  return (
    <div className="flex flex-col w-full space-y-4">
      <h1 className="text-xl text-neutral-400">Monitors</h1>
      <MonitorTable />
    </div>
  );
};
