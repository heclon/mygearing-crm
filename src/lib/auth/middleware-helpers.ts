/**
 * Middleware Helper Functions
 * Utilities for middleware route protection and role-based access
 */

import type { UserRole } from "./types";

/**
 * Route protection configuration
 */
export interface RouteConfig {
  path: string;
  requireAuth: boolean;
  allowedRoles?: UserRole[];
  minimumRole?: UserRole;
}

/**
 * Default protected routes configuration
 * Maps route patterns to required roles
 */
export const PROTECTED_ROUTES: RouteConfig[] = [
  // Admin-only routes
  {
    path: "/account",
    requireAuth: true,
    allowedRoles: ["ADMINISTRATORS"],
  },

  // Manager and Admin routes
  {
    path: "/agency",
    requireAuth: true,
    minimumRole: "MANAGERS",
  },
  {
    path: "/developer",
    requireAuth: true,
    minimumRole: "MANAGERS",
  },
  {
    path: "/project",
    requireAuth: true,
    minimumRole: "MANAGERS",
  },
  {
    path: "/investment-plan",
    requireAuth: true,
    minimumRole: "MANAGERS",
  },

  // Agent and higher routes
  {
    path: "/agent",
    requireAuth: true,
    minimumRole: "AGENTS",
  },
  {
    path: "/property",
    requireAuth: true,
    minimumRole: "AGENTS",
  },
  {
    path: "/lender",
    requireAuth: true,
    minimumRole: "AGENTS",
  },
  {
    path: "/broker",
    requireAuth: true,
    minimumRole: "AGENTS",
  },
  {
    path: "/brokerage",
    requireAuth: true,
    minimumRole: "AGENTS",
  },
  {
    path: "/gearing-report",
    requireAuth: true,
    minimumRole: "AGENTS",
  },

  // All authenticated users
  {
    path: "/dashboard",
    requireAuth: true,
  },
  {
    path: "/todo",
    requireAuth: true,
  },
  {
    path: "/settings",
    requireAuth: true,
  },
  {
    path: "/forms",
    requireAuth: true,
  },
];

/**
 * Public routes that don't require authentication
 * Note: "/" is public but the page component handles redirecting authenticated users to /dashboard
 */
export const PUBLIC_ROUTES = [
  "/auth/signin",
  "/auth/signup",
  "/auth/reset-password",
  "/auth/verify-email",
  "/", // Root route - page component handles auth-based redirects
  "/about",
  "/pricing",
  "/contact",
];

/**
 * Check if a path matches a route pattern
 */
export function matchesRoute(pathname: string, pattern: string): boolean {
  // Exact match
  if (pathname === pattern) return true;

  // Starts with pattern (for nested routes)
  if (pathname.startsWith(pattern + "/")) return true;

  return false;
}

/**
 * Find route configuration for a given pathname
 */
export function getRouteConfig(pathname: string): RouteConfig | null {
  return (
    PROTECTED_ROUTES.find((route) => matchesRoute(pathname, route.path)) || null
  );
}

/**
 * Check if route is public
 */
export function isPublicRoute(pathname: string): boolean {
  return PUBLIC_ROUTES.some((route) => matchesRoute(pathname, route));
}

/**
 * Check if user has access to route based on role
 */
export function canAccessRoute(
  userRole: UserRole,
  config: RouteConfig,
): boolean {
  // If specific roles are defined, check if user has one of them
  if (config.allowedRoles && config.allowedRoles.length > 0) {
    return config.allowedRoles.includes(userRole);
  }

  // If minimum role is defined, check role hierarchy
  if (config.minimumRole) {
    const ROLE_HIERARCHY: Record<UserRole, number> = {
      ADMINISTRATORS: 4,
      MANAGERS: 3,
      AGENTS: 2,
      CUSTOMERS: 1,
    };

    return ROLE_HIERARCHY[userRole] >= ROLE_HIERARCHY[config.minimumRole];
  }

  // If requireAuth is true but no specific role requirements, allow all authenticated users
  return config.requireAuth;
}

/**
 * Get redirect URL for unauthorized access
 */
export function getRedirectUrl(
  pathname: string,
  isAuthenticated: boolean,
): string {
  if (!isAuthenticated) {
    return "/auth/signin";
  }

  // If authenticated but not authorized, redirect to dashboard with error
  return `/dashboard?error=forbidden&from=${encodeURIComponent(pathname)}`;
}
