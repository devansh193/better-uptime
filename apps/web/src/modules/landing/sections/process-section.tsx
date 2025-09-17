export const ProcessSection = () => {
  return (
    <div className="max-w-[1100px] mx-auto w-full flex flex-col border-l border-r border-b min-h-150 gap-y-10">
      <div className="grid grid-cols-2 border-b h-120">
        <div className="col-span-1 border-r flex items-center justify-center">
          <h1>left</h1>
        </div>
        <div className="col-span-1 flex items-center justify-center">
          <h1>right</h1>
        </div>
      </div>
      <div className="border-b h-50"></div>
    </div>
  );
};
