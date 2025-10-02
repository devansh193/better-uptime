import { MonitorSidebar } from "@/modules/monitors/components/ui/monitor-sidebar";
import { MonitorNavbar } from "../../monitors/components/ui/monitor-navbar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

interface Props {
  children: React.ReactNode;
}

export const RouteLayout = ({ children }: Props) => {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
        } as React.CSSProperties
      }
    >
      <SidebarInset>
        <div className="w-full h-screen overflow-hidden fixed inset-0 border-r">
          <div className="flex h-full">
            <div>
              <MonitorSidebar />
            </div>
            <main className="bg-background flex-1 flex flex-col overflow-hidden border-l">
              <div className="flex-shrink-0">
                <MonitorNavbar />
              </div>
              <div className="flex-1 overflow-y-auto">{children}</div>
            </main>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
};
