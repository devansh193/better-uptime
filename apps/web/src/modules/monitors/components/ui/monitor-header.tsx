"use client";
import { Button } from "@/components/ui/button";
import { useSession } from "@/lib/auth-client";
import Link from "next/link";

export const MonitorHeader = () => {
  const { data: session } = useSession();
  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-y-1">
          <div className="flex items-center gap-x-1">
            <h1 className="hidden text-xl md:block text-neutral-400">
              Hey there,
            </h1>
            <h1 className=" text-xl">{session?.user.name}</h1>
          </div>
          <p className="text-sm text-neutral-400">
            Welcome back! Here you can manage your monitors, track uptime, and
            keep everything running smoothly.
          </p>
        </div>
        <div>
          <Link href={"/monitors/new"}>
            <Button className="hover:cursor-pointer rounded-none" size={"sm"}>
              Create monitor
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
