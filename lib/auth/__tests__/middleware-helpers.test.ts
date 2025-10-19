/**
 * Unit tests for middleware helper functions
 */

import {
  matchesRoute,
  getRouteConfig,
  isPublicRoute,
  canAccessRoute,
  getRedirectUrl,
  PROTECTED_ROUTES,
  PUBLIC_ROUTES,
} from "../middleware-helpers";
import type { UserRole } from "../types";

describe("Middleware Helpers", () => {
  describe("matchesRoute", () => {
    it("should match exact paths", () => {
      expect(matchesRoute("/dashboard", "/dashboard")).toBe(true);
      expect(matchesRoute("/agency", "/agency")).toBe(true);
    });

    it("should match nested paths", () => {
      expect(matchesRoute("/dashboard/settings", "/dashboard")).toBe(true);
      expect(matchesRoute("/agency/123/edit", "/agency")).toBe(true);
    });

    it("should not match different paths", () => {
      expect(matchesRoute("/dashboard", "/agency")).toBe(false);
      expect(matchesRoute("/auth/signin", "/dashboard")).toBe(false);
    });

    it("should not match partial path matches", () => {
      expect(matchesRoute("/dashboards", "/dashboard")).toBe(false);
      expect(matchesRoute("/my-agency", "/agency")).toBe(false);
    });
  });

  describe("getRouteConfig", () => {
    it("should return config for protected routes", () => {
      const config = getRouteConfig("/dashboard");
      expect(config).not.toBeNull();
      expect(config?.requireAuth).toBe(true);
    });

    it("should return config for nested routes", () => {
      const config = getRouteConfig("/agency/create");
      expect(config).not.toBeNull();
      expect(config?.minimumRole).toBe("MANAGERS");
    });

    it("should return null for unknown routes", () => {
      const config = getRouteConfig("/unknown-route");
      expect(config).toBeNull();
    });
  });

  describe("isPublicRoute", () => {
    it("should identify public auth routes", () => {
      expect(isPublicRoute("/auth/signin")).toBe(true);
      expect(isPublicRoute("/auth/signup")).toBe(true);
      expect(isPublicRoute("/")).toBe(true);
    });

    it("should identify nested public routes", () => {
      expect(isPublicRoute("/auth/signin/callback")).toBe(true);
    });

    it("should return false for protected routes", () => {
      expect(isPublicRoute("/dashboard")).toBe(false);
      expect(isPublicRoute("/agency")).toBe(false);
    });
  });

  describe("canAccessRoute", () => {
    it("should allow users with exact role match", () => {
      const config = {
        path: "/test",
        requireAuth: true,
        allowedRoles: ["MANAGERS"] as UserRole[],
      };
      expect(canAccessRoute("MANAGERS", config)).toBe(true);
    });

    it("should deny users without role match", () => {
      const config = {
        path: "/test",
        requireAuth: true,
        allowedRoles: ["ADMINISTRATORS"] as UserRole[],
      };
      expect(canAccessRoute("AGENTS", config)).toBe(false);
    });

    it("should allow users meeting minimum role", () => {
      const config = {
        path: "/test",
        requireAuth: true,
        minimumRole: "AGENTS" as UserRole,
      };
      expect(canAccessRoute("ADMINISTRATORS", config)).toBe(true);
      expect(canAccessRoute("MANAGERS", config)).toBe(true);
      expect(canAccessRoute("AGENTS", config)).toBe(true);
    });

    it("should deny users below minimum role", () => {
      const config = {
        path: "/test",
        requireAuth: true,
        minimumRole: "MANAGERS" as UserRole,
      };
      expect(canAccessRoute("AGENTS", config)).toBe(false);
      expect(canAccessRoute("CUSTOMERS", config)).toBe(false);
    });

    it("should allow all authenticated users when no specific role required", () => {
      const config = { path: "/test", requireAuth: true };
      expect(canAccessRoute("ADMINISTRATORS", config)).toBe(true);
      expect(canAccessRoute("MANAGERS", config)).toBe(true);
      expect(canAccessRoute("AGENTS", config)).toBe(true);
      expect(canAccessRoute("CUSTOMERS", config)).toBe(true);
    });
  });

  describe("getRedirectUrl", () => {
    it("should redirect to signin when not authenticated", () => {
      expect(getRedirectUrl("/dashboard", false)).toBe("/auth/signin");
    });

    it("should redirect to dashboard with error when authenticated but forbidden", () => {
      const url = getRedirectUrl("/admin", true);
      expect(url).toContain("/dashboard");
      expect(url).toContain("error=forbidden");
      expect(url).toContain("from=");
    });
  });

  describe("PROTECTED_ROUTES configuration", () => {
    it("should have admin-only routes configured", () => {
      const accountRoute = PROTECTED_ROUTES.find((r) => r.path === "/account");
      expect(accountRoute).toBeDefined();
      expect(accountRoute?.allowedRoles).toContain("ADMINISTRATORS");
    });

    it("should have manager routes configured", () => {
      const agencyRoute = PROTECTED_ROUTES.find((r) => r.path === "/agency");
      expect(agencyRoute).toBeDefined();
      expect(agencyRoute?.minimumRole).toBe("MANAGERS");
    });

    it("should have agent routes configured", () => {
      const propertyRoute = PROTECTED_ROUTES.find(
        (r) => r.path === "/property",
      );
      expect(propertyRoute).toBeDefined();
      expect(propertyRoute?.minimumRole).toBe("AGENTS");
    });

    it("should have all-user routes configured", () => {
      const dashboardRoute = PROTECTED_ROUTES.find(
        (r) => r.path === "/dashboard",
      );
      expect(dashboardRoute).toBeDefined();
      expect(dashboardRoute?.requireAuth).toBe(true);
      expect(dashboardRoute?.allowedRoles).toBeUndefined();
      expect(dashboardRoute?.minimumRole).toBeUndefined();
    });
  });

  describe("PUBLIC_ROUTES configuration", () => {
    it("should include auth routes", () => {
      expect(PUBLIC_ROUTES).toContain("/auth/signin");
      expect(PUBLIC_ROUTES).toContain("/auth/signup");
    });

    it("should include home page", () => {
      expect(PUBLIC_ROUTES).toContain("/");
    });
  });

  describe("Role hierarchy enforcement", () => {
    const testCases: Array<{
      minimumRole: UserRole;
      allowedRoles: UserRole[];
      deniedRoles: UserRole[];
    }> = [
      {
        minimumRole: "ADMINISTRATORS",
        allowedRoles: ["ADMINISTRATORS"],
        deniedRoles: ["MANAGERS", "AGENTS", "CUSTOMERS"],
      },
      {
        minimumRole: "MANAGERS",
        allowedRoles: ["ADMINISTRATORS", "MANAGERS"],
        deniedRoles: ["AGENTS", "CUSTOMERS"],
      },
      {
        minimumRole: "AGENTS",
        allowedRoles: ["ADMINISTRATORS", "MANAGERS", "AGENTS"],
        deniedRoles: ["CUSTOMERS"],
      },
      {
        minimumRole: "CUSTOMERS",
        allowedRoles: ["ADMINISTRATORS", "MANAGERS", "AGENTS", "CUSTOMERS"],
        deniedRoles: [],
      },
    ];

    testCases.forEach(({ minimumRole, allowedRoles, deniedRoles }) => {
      describe(`minimumRole: ${minimumRole}`, () => {
        const config = { path: "/test", requireAuth: true, minimumRole };

        it(`should allow ${allowedRoles.join(", ")}`, () => {
          allowedRoles.forEach((role) => {
            expect(canAccessRoute(role, config)).toBe(true);
          });
        });

        if (deniedRoles.length > 0) {
          it(`should deny ${deniedRoles.join(", ")}`, () => {
            deniedRoles.forEach((role) => {
              expect(canAccessRoute(role, config)).toBe(false);
            });
          });
        }
      });
    });
  });
});
