/**
 * Next.js Middleware for Supabase Authentication
 * Handles session refresh, authentication, and role-based authorization
 */

import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import {
  getRouteConfig,
  isPublicRoute,
  canAccessRoute,
  getRedirectUrl,
} from "@/lib/auth/middleware-helpers";
import type { UserRole } from "@/lib/auth/types";

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            request.cookies.set(name, value),
          );
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // IMPORTANT: Avoid writing any logic between createServerClient and
  // supabase.auth.getUser(). A simple mistake could make it very hard to debug
  // issues with users being randomly logged out.

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const pathname = request.nextUrl.pathname;

  console.log(`[Middleware] Processing request: ${pathname}, User authenticated: ${!!user}`);

  // Handle public routes first
  if (isPublicRoute(pathname)) {
    console.log(`[Middleware] Route ${pathname} is public`);
    // Redirect authenticated users away from auth pages to dashboard
    if (
      user &&
      (pathname.startsWith("/auth/signin") ||
        pathname.startsWith("/auth/signup") ||
        pathname.startsWith("/auth/reset-password") ||
        pathname.startsWith("/auth/verify-email"))
    ) {
      console.log(`[Middleware] Authenticated user accessing auth page, redirecting to /dashboard`);
      const url = request.nextUrl.clone();
      url.pathname = "/dashboard";
      return NextResponse.redirect(url);
    }
    // Allow public routes for unauthenticated users
    console.log(`[Middleware] Allowing public route access`);
    return supabaseResponse;
  }

  // Check if route requires authentication
  const routeConfig = getRouteConfig(pathname);
  console.log(`[Middleware] Route config for ${pathname}:`, routeConfig ? `requireAuth=${routeConfig.requireAuth}` : 'null');

  // If route requires auth but user is not authenticated, redirect to signin
  if (routeConfig?.requireAuth && !user) {
    console.log(`[Middleware] ⚠️ Unauthenticated user accessing protected route ${pathname}, redirecting to /auth/signin`);
    const url = request.nextUrl.clone();
    url.pathname = getRedirectUrl(pathname, false);
    // Preserve the original path for redirect after login
    url.searchParams.set("redirect", pathname);
    console.log(`[Middleware] Redirect URL: ${url.toString()}`);
    return NextResponse.redirect(url);
  }

  // If route doesn't require auth and user is not authenticated, allow access
  if (!routeConfig?.requireAuth && !user) {
    console.log(`[Middleware] Route ${pathname} doesn't require auth, allowing access`);
    return supabaseResponse;
  }

  // If authenticated user accessing protected route, check role-based access
  if (user && routeConfig?.requireAuth) {
    try {
      // Get user role from database
      const { data: userData, error: dbError } = await supabase
        .from("users")
        .select("role")
        .eq("user_id", user.id)
        .single();

      // If user doesn't exist in database or has no role, deny access
      if (dbError || !userData?.role) {
        console.warn(
          `[Middleware] User ${user.id} not found in database or has no role`,
        );
        const url = request.nextUrl.clone();
        url.pathname = "/dashboard?error=no_role";
        return NextResponse.redirect(url);
      }

      const userRole = userData.role as UserRole;

      // Check if user has permission to access this route
      if (!canAccessRoute(userRole, routeConfig)) {
        const url = request.nextUrl.clone();
        url.pathname = getRedirectUrl(pathname, true);
        return NextResponse.redirect(url);
      }
    } catch (error) {
      console.error("[Middleware] Error checking user role:", error);
      // On error, redirect to dashboard with error message
      const url = request.nextUrl.clone();
      url.pathname = "/dashboard?error=auth_check_failed";
      return NextResponse.redirect(url);
    }
  }

  // IMPORTANT: You *must* return the supabaseResponse object as it is. If you're
  // creating a new response object with NextResponse.next() make sure to:
  // 1. Pass the request in it, like so:
  //    const myNewResponse = NextResponse.next({ request })
  // 2. Copy over the cookies, like so:
  //    myNewResponse.cookies.setAll(supabaseResponse.cookies.getAll())
  // 3. Change the myNewResponse object to fit your needs, but avoid changing
  //    the cookies!
  // 4. Finally:
  //    return myNewResponse
  // If this is not done, you may be causing the browser and server to go out
  // of sync and terminate the user's session prematurely!

  return supabaseResponse;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (public folder)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
