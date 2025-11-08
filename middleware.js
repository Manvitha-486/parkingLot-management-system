import { NextResponse } from "next/server";
import { verifyToken } from "@/utils/auth";

// Define which paths should be protected
const protectedRoutes = ["/dashboard", "/books", "/profile"];

export async function middleware(req) {
  const token = req.cookies.get("lms_token")?.value;

  // If no token and trying to access protected route → redirect to login
  if (!token && protectedRoutes.some(path => req.nextUrl.pathname.startsWith(path))) {
    const signinUrl = new URL("/signin", req.url);
    return NextResponse.redirect(signinUrl);
  }

  // If token exists, verify it
  if (token) {
    const decoded = verifyToken(token);

    // If invalid token → clear cookie and redirect
    if (!decoded) {
      const response = NextResponse.redirect(new URL("/signin", req.url));
      response.cookies.set("lms_token", "", { maxAge: 0, path: "/" });
      return response;
    }

    // If user is trying to go to login/register while already logged in → redirect to dashboard
    if (req.nextUrl.pathname.startsWith("/signin") || req.nextUrl.pathname.startsWith("/signup")) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }

  // Otherwise allow the request
  return NextResponse.next();
}

// Tell Next.js which routes should be checked by middleware
export const config = {
  matcher: [
    "/dashboard/:path*",
    "/books/:path*",
    "/profile/:path*",
    "/signin",
    "/signup"
  ],
};
