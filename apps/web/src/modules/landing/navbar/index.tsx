import { Button } from "@/components/ui/button";
import { NavbarContent } from "./navbar-content";
import { Logo } from "./logo";
import { authProxy } from "@/lib/auth-proxy";
import { headers } from "next/headers";
import Link from "next/link";

export const Navbar = async () => {
  const session = await authProxy.api.getSession({
    headers: await headers(),
  });
  return (
    <div className="h-14 w-full flex items-center justify-center p-1">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center justify-between gap-x-8">
          <Logo />
          <NavbarContent />
        </div>
        <div className="flex items-center justify-center gap-x-4">
          <Link href={session ? "/monitors" : "/sign-in"}>
            <Button size={"sm"} className="rounded-none">
              {session ? "Monitors" : "Login"}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
