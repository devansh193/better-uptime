import { authClient } from "@/lib/auth-client";
import { SignInView } from "@/modules/auth/views/sign-in-view";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { authProxy } from "@/lib/auth-proxy";

const SignInPage = async () => {
  const session = await authProxy.api.getSession({
    headers: await headers(),
  });

  if (!!session?.session) {
    redirect("/");
  }

  return <SignInView />;
};
export default SignInPage;
