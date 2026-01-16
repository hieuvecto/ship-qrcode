import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const isAdminRoute = req.nextUrl.pathname.startsWith("/admin");

  // Protect admin routes
  if (isAdminRoute && !isLoggedIn) {
    // Allow login and error pages
    if (
      req.nextUrl.pathname === "/admin/login" ||
      req.nextUrl.pathname === "/admin/error"
    ) {
      return NextResponse.next();
    }

    // Redirect to login
    const loginUrl = new URL("/admin/login", req.url);
    loginUrl.searchParams.set("callbackUrl", req.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/admin/:path*"],
};
