import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const path = req.nextUrl.pathname;
    
    // Public routes that don't require authentication
    const publicRoutes = [
      "/auth/login",
      "/auth/register",
      "/api/auth/[...nextauth]",
    ];

    // If the user is trying to access a public route and is authenticated
    if (publicRoutes.includes(path) && req.auth) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    // If the user is trying to access a protected route and is not authenticated
    if (!publicRoutes.includes(path) && !req.auth) {
      return NextResponse.redirect(new URL("/auth/login", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
