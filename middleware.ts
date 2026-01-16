import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

// Skip authentication in development mode (for local testing without Google OAuth)
const SKIP_AUTH = process.env.SKIP_AUTH === "true";

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const isAdminRoute = req.nextUrl.pathname.startsWith("/admin");

  // Skip auth protection if SKIP_AUTH is enabled
  if (SKIP_AUTH) {
    return NextResponse.next();
  }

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
