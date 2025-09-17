import { MonitorDataTable } from "./monitor-table/table";
import { Input } from "@/components/ui/input";
import { monitorData } from "@/data/sample";
import type { ColumnFiltersState } from "@tanstack/react-table";
import { Search } from "lucide-react";
import { useState } from "react";

export const MonitorTabs = () => {
  const [filter, setFilter] = useState<ColumnFiltersState>([]);
  const typedMonitorData = monitorData.map((item) => ({
    ...item,
    status: item.status as "UP" | "DOWN",
  }));
  return (
    <div className="flex flex-col w-full space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl text-neutral-400">Monitors</h1>
        <div className="relative w-75">
          <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Type to search"
            className="pl-8 w-full rounded-none"
          />
        </div>
      </div>
      <MonitorDataTable data={typedMonitorData} />
    </div>
  );
};
