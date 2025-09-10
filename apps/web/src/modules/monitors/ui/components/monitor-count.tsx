import { MoveDownLeft, MoveUpRightIcon, PauseIcon } from "lucide-react";

export const MonitorCount = () => {
  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="border rounded-md bg-gradient-to-br from-black to bg-neutral-900 p-4 space-y-6 hover:bg-muted/50 transition-colors">
        <div className="flex items-center justify-between">
          <h1 className="text-neutral-400">UP</h1>
          <MoveUpRightIcon className="text-neutral-400 size-5" />
        </div>
        <h1 className="font-semibold text-3xl text-[#4C9B76] ">4</h1>
      </div>
      <div className="border rounded-md  bg-gradient-to-br from-black to bg-neutral-900 p-4 space-y-6 hover:bg-muted/50 transition-colors">
        <div className="flex items-center justify-between">
          <h1 className="text-neutral-400">DOWN</h1>
          <MoveDownLeft className="text-neutral-400 size-5" />
        </div>
        <h1 className="font-semibold text-3xl text-[#9B4B4B] ">2</h1>
      </div>
      <div className="border rounded-md  bg-gradient-to-br from-black to bg-neutral-900 p-4 space-y-6 hover:bg-muted/50 transition-colors">
        <div className="flex items-center justify-between">
          <h1 className="text-neutral-400">PAUSED</h1>
          <PauseIcon className="size-5 text-neutral-400" />
        </div>
        <h1 className="text-3xl font-semibold text-[#9B734B]">0</h1>
      </div>
    </div>
  );
};
