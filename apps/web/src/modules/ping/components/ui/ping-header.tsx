import { Button } from "@/components/ui/button";
import Link from "next/link";

export const PingHeader = () => {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-y-1">
          <div className="flex items-center gap-x-1">
            <h1 className="hidden text-xl md:block">Ping</h1>
          </div>
          <p className="text-sm text-neutral-400">
            Welcome back! Here you can manage your monitors, track uptime, and
            keep everything running smoothly.
          </p>
        </div>
        <Link href={"/ping/new"}>
          <Button className="hover:cursor-pointer" size={"sm"}>
            Create ping
          </Button>
        </Link>
      </div>
    </div>
  );
};
