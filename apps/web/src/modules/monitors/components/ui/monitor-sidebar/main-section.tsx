"use client";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  ServerIcon,
  SettingsIcon,
  ActivityIcon,
  GlobeIcon,
  CircleGaugeIcon,
  RadioIcon,
  CpuIcon,
} from "lucide-react";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

const items = [
  {
    title: "Monitors",
    url: "/monitors",
    icon: GlobeIcon,
    auth: true,
  },

  {
    title: "Ping",
    url: "/ping",
    icon: ActivityIcon,
    auth: true,
  },
  {
    title: "CPU Metrics",
    url: "/cpu",
    icon: CpuIcon,
    auth: true,
  },
  {
    title: "Infrastructure",
    url: "/infra",
    icon: ServerIcon,
    auth: true,
  },
  {
    title: "Pagespeed",
    url: "/page-speed",
    icon: CircleGaugeIcon,
    auth: true,
  },
  {
    title: "Status pages",
    url: "/status-page",
    icon: RadioIcon,
    auth: false,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: SettingsIcon,
    auth: false,
  },
];

export const MainSection = () => {
  const pathname = usePathname();
  const session = authClient.getSession();

  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.url}>
              <SidebarMenuButton
                tooltip={item.title}
                asChild
                isActive={pathname === item.url}
                onClick={(e) => {
                  if (!session && item.auth) {
                    e.preventDefault();
                    authClient.signIn.social({
                      provider: "google",
                      callbackURL: `${window.location.origin}/monitors`,
                    });
                  }
                }}
                className="hover:bg-muted w-full rounded-md px-3 py-2 transition"
              >
                <Link
                  href={{ pathname: item.url }}
                  className="flex w-full items-center gap-2 text-sm"
                >
                  <item.icon className="text-muted-foreground" />
                  <span className="text-[16px]">{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
};
