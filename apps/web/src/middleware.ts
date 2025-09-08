import { NextResponse, type NextRequest } from "next/server";
import { authProxy } from "./lib/auth-proxy";

export async function middleware(request: NextRequest) {
  const protectedRoutes = ["/monitors", "/dashboard", "/settings"];
  const isProtected = protectedRoutes.some((route) =>
    request.nextUrl.pathname.startsWith(route)
  );

  if (isProtected) {
    try {
      const session = await authProxy.api.getSession({
        headers: request.headers,
      });
      if (!session) {
        const signinUrl = new URL("/sign-in", request.url);
        signinUrl.searchParams.set("from", request.nextUrl.pathname);
        return NextResponse.redirect(signinUrl);
      }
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
