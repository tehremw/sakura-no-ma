// proxy.ts (Next.js 16 name for middleware): the FIRST layer of protection.
// It runs before a page loads and turns away visitors who are not allowed in.
// It is NOT the only layer: every Server Component, Server Action and Route
// Handler checks the session and role again (see lib/authz.ts).
import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import authConfig from "@/auth.config";
import { homeForRole } from "@/lib/safeRedirect";

// This instance only DECODES the signed session cookie: no database access here.
const { auth } = NextAuth(authConfig);

// Pages that need a logged-in user
const LOGIN_REQUIRED = ["/dashboard", "/admin", "/staff", "/reservation", "/favourites"];

const startsWithPath = (path: string, base: string) => path === base || path.startsWith(`${base}/`);

export const proxy = auth((req) => {
  const { nextUrl } = req;
  const path = nextUrl.pathname;
  const user = req.auth?.user;

  // 1) Logged-out visitor on a protected page -> /login?callbackUrl=<where they wanted to go>
  if (!user && LOGIN_REQUIRED.some((base) => startsWithPath(path, base))) {
    const loginUrl = new URL("/login", nextUrl);
    // callbackUrl is always a path on THIS site (built from pathname + search, never from user input)
    loginUrl.searchParams.set("callbackUrl", path + nextUrl.search);
    return NextResponse.redirect(loginUrl);
  }

  // 2) Logged-in user opening /login or /register -> their own dashboard
  if (user && (path === "/login" || path === "/register")) {
    return NextResponse.redirect(new URL(homeForRole(user.role), nextUrl));
  }

  // 3) Wrong role -> show the 403 page (rewrite keeps the URL and sets status 403)
  if (user && startsWithPath(path, "/admin") && user.role !== "ADMIN") {
    return NextResponse.rewrite(new URL("/forbidden", nextUrl), { status: 403 });
  }
  if (user && startsWithPath(path, "/staff") && user.role !== "STAFF" && user.role !== "ADMIN") {
    return NextResponse.rewrite(new URL("/forbidden", nextUrl), { status: 403 });
  }

  return NextResponse.next();
});

// Only run on the paths we care about (not on images, fonts, _next files ...)
export const config = {
  matcher: [
    "/dashboard/:path*",
    "/admin/:path*",
    "/staff/:path*",
    "/reservation/:path*",
    "/favourites/:path*",
    "/login",
    "/register",
  ],
};
