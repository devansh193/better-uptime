import { Navbar } from "../navbar";

export const LandingLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="flex flex-col overflow-hidden">
      <div className="max-w-[1100px] mx-auto w-full">
        <Navbar />
      </div>
      <div className="w-full border-b border-[#1C1C1C]" />
      <div className="h-full">{children}</div>
    </main>
  );
};
