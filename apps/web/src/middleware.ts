import { NextResponse, type NextRequest } from "next/server";
import { getServerSession } from "./lib/auth-server";
import { getSessionCookie } from "better-auth/cookies";
export async function middleware(request: NextRequest) {
  const protectedRoutes = ["/monitors", "/dashboard", "/settings"];
  const isProtected = protectedRoutes.some((route) =>
    request.nextUrl.pathname.startsWith(route)
  );

  if (isProtected) {
    try {
      const cookie = getSessionCookie(request);
      if (!cookie) {
        console.log("No session cookie found in middleware");
        const signinUrl = new URL("/sign-in", request.url);
        signinUrl.searchParams.set("from", request.nextUrl.pathname);
        return NextResponse.redirect(signinUrl);
      }
      console.log("Session cookie found in middleware");
    } catch (error) {
      console.error("Middleware auth error:", error);
      const signinUrl = new URL("/sign-in", request.url);
      signinUrl.searchParams.set("from", request.nextUrl.pathname);
      return NextResponse.redirect(signinUrl);
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - sign-in, sign-up (auth pages)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|sign-in|sign-up).*)",
  ],
};
