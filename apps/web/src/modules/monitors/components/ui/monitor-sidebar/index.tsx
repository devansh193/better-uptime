"use client";

import { UserSection } from "./user-section";
import { MainSection } from "./main-section";
import Link from "next/link";
import { Sidebar, SidebarContent, useSidebar } from "@/components/ui/sidebar";
import React from "react";

const NAME = "Better Uptime";
export const MonitorSidebar = React.memo(() => {
  const { open } = useSidebar();
  return (
    <Sidebar className="z-40 border-none!" collapsible="icon">
      <SidebarContent className="flex flex-col justify-between bg-[#0A0A0A]">
        <div className="flex flex-col gap-y-4">
          <div className="h-14 border-b flex pt-[18px] justify-start pl-4">
            <Link href={"/"}>
              <span
                className={`text-xl font-medium text-neutral-100 transition-all duration-200 ease-in-out ${
                  open
                    ? "scale-100 opacity-100"
                    : "pointer-events-none scale-95 opacity-0"
                }`}
              >
                {NAME}
              </span>
            </Link>
          </div>
          <MainSection />
        </div>
        <div className="p-2">
          <UserSection />
        </div>
      </SidebarContent>
    </Sidebar>
  );
});
