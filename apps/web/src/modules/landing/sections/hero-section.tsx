import { Button } from "@/components/ui/button";

export const HeroSection = () => {
  return (
    <div className="relative z-2 max-w-[1100px] mx-auto w-full flex flex-col pt-16 p-8 border-l border-r border-b min-h-200 gap-y-10">
      <div
        className="absolute inset-0 z-[-1] blur-2xl hidden dark:block"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent, white, transparent)",
          background:
            "repeating-linear-gradient(65deg, var(--color-blue-500), var(--color-blue-500) 12px, color-mix(in oklab, var(--color-blue-600) 30%, transparent) 20px, transparent 200px)",
        }}
      />
      <div
        className="absolute inset-0 z-[-1] blur-2xl dark:hidden"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent, white, transparent)",
          background:
            "repeating-linear-gradient(65deg, var(--color-purple-300), var(--color-purple-300) 12px, color-mix(in oklab, var(--color-blue-600) 30%, transparent) 20px, transparent 200px)",
        }}
      />
      <div className="flex flex-col gap-y-8 items-start justify-start max-w-3/4">
        <h1 className="text-3xl font-bold text-neutral-50 max-w-[75%]">
          Monitor uptime for everything from HTTP(S), TCP, Ping, DNS Records,
          APIs, Docker Container to CPU Metrics .
        </h1>
        <p className="text-xl font-medium max-w-[80%] text-neutral-400">
          Better uptime is a platform to monitor everything that matters from
          websites and APIs to servers and containers.
        </p>
      </div>
      <div className="flex items-center justify-start gap-x-4">
        <Button className="rounded-none hover:cursor-pointer">
          Monitor your websites
        </Button>
      </div>
      <div className="w-full p-2 bg-neutral-800 rounded-[2px]">
        <img
          alt="dashboard"
          src="/dashboard.png"
          className="w-full h-auto rounded-lg border"
        />
      </div>
    </div>
  );
};
