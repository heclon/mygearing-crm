/**
 * Unit tests for permission utilities
 */

import {
  hasRole,
  hasAnyRole,
  hasMinimumRole,
  isAdministrator,
  isManagerOrAdmin,
  isAgentOrHigher,
  Permissions,
} from "../permissions";
import type { UserRole } from "../types";

describe("Permission Utilities", () => {
  describe("hasRole", () => {
    it("should return true when roles match", () => {
      expect(hasRole("ADMINISTRATORS", "ADMINISTRATORS")).toBe(true);
      expect(hasRole("MANAGERS", "MANAGERS")).toBe(true);
      expect(hasRole("AGENTS", "AGENTS")).toBe(true);
    });

    it("should return false when roles do not match", () => {
      expect(hasRole("AGENTS", "ADMINISTRATORS")).toBe(false);
      expect(hasRole("MANAGERS", "ADMINISTRATORS")).toBe(false);
    });
  });

  describe("hasAnyRole", () => {
    it("should return true if user has any of the required roles", () => {
      expect(hasAnyRole("MANAGERS", ["MANAGERS", "ADMINISTRATORS"])).toBe(true);
      expect(hasAnyRole("ADMINISTRATORS", ["MANAGERS", "ADMINISTRATORS"])).toBe(
        true,
      );
    });

    it("should return false if user does not have any required role", () => {
      expect(hasAnyRole("AGENTS", ["MANAGERS", "ADMINISTRATORS"])).toBe(false);
      expect(hasAnyRole("CUSTOMERS", ["AGENTS", "MANAGERS"])).toBe(false);
    });
  });

  describe("hasMinimumRole", () => {
    it("should return true for exact role match", () => {
      expect(hasMinimumRole("MANAGERS", "MANAGERS")).toBe(true);
      expect(hasMinimumRole("AGENTS", "AGENTS")).toBe(true);
    });

    it("should return true for higher roles", () => {
      expect(hasMinimumRole("ADMINISTRATORS", "MANAGERS")).toBe(true);
      expect(hasMinimumRole("ADMINISTRATORS", "AGENTS")).toBe(true);
      expect(hasMinimumRole("MANAGERS", "AGENTS")).toBe(true);
      expect(hasMinimumRole("AGENTS", "CUSTOMERS")).toBe(true);
    });

    it("should return false for lower roles", () => {
      expect(hasMinimumRole("AGENTS", "MANAGERS")).toBe(false);
      expect(hasMinimumRole("CUSTOMERS", "AGENTS")).toBe(false);
      expect(hasMinimumRole("MANAGERS", "ADMINISTRATORS")).toBe(false);
    });
  });

  describe("isAdministrator", () => {
    it("should return true only for administrators", () => {
      expect(isAdministrator("ADMINISTRATORS")).toBe(true);
      expect(isAdministrator("MANAGERS")).toBe(false);
      expect(isAdministrator("AGENTS")).toBe(false);
      expect(isAdministrator("CUSTOMERS")).toBe(false);
    });
  });

  describe("isManagerOrAdmin", () => {
    it("should return true for managers and administrators", () => {
      expect(isManagerOrAdmin("ADMINISTRATORS")).toBe(true);
      expect(isManagerOrAdmin("MANAGERS")).toBe(true);
    });

    it("should return false for agents and customers", () => {
      expect(isManagerOrAdmin("AGENTS")).toBe(false);
      expect(isManagerOrAdmin("CUSTOMERS")).toBe(false);
    });
  });

  describe("isAgentOrHigher", () => {
    it("should return true for agents and higher roles", () => {
      expect(isAgentOrHigher("ADMINISTRATORS")).toBe(true);
      expect(isAgentOrHigher("MANAGERS")).toBe(true);
      expect(isAgentOrHigher("AGENTS")).toBe(true);
    });

    it("should return false for customers", () => {
      expect(isAgentOrHigher("CUSTOMERS")).toBe(false);
    });
  });

  describe("Permissions.canCreateAccount", () => {
    it("should allow only administrators", () => {
      expect(Permissions.canCreateAccount("ADMINISTRATORS")).toBe(true);
      expect(Permissions.canCreateAccount("MANAGERS")).toBe(false);
      expect(Permissions.canCreateAccount("AGENTS")).toBe(false);
      expect(Permissions.canCreateAccount("CUSTOMERS")).toBe(false);
    });
  });

  describe("Permissions.canCreateAgency", () => {
    it("should allow managers and administrators", () => {
      expect(Permissions.canCreateAgency("ADMINISTRATORS")).toBe(true);
      expect(Permissions.canCreateAgency("MANAGERS")).toBe(true);
      expect(Permissions.canCreateAgency("AGENTS")).toBe(false);
      expect(Permissions.canCreateAgency("CUSTOMERS")).toBe(false);
    });
  });

  describe("Permissions.canViewAgencies", () => {
    it("should allow agents and higher", () => {
      expect(Permissions.canViewAgencies("ADMINISTRATORS")).toBe(true);
      expect(Permissions.canViewAgencies("MANAGERS")).toBe(true);
      expect(Permissions.canViewAgencies("AGENTS")).toBe(true);
      expect(Permissions.canViewAgencies("CUSTOMERS")).toBe(false);
    });
  });

  describe("Permissions.canUpdateUser", () => {
    const adminRole: UserRole = "ADMINISTRATORS";
    const agentRole: UserRole = "AGENTS";
    const userId = "user-123";
    const otherUserId = "user-456";

    it("should allow administrators to update any user", () => {
      expect(Permissions.canUpdateUser(adminRole, otherUserId, userId)).toBe(
        true,
      );
    });

    it("should allow users to update their own profile", () => {
      expect(Permissions.canUpdateUser(agentRole, userId, userId)).toBe(true);
    });

    it("should not allow users to update other profiles", () => {
      expect(Permissions.canUpdateUser(agentRole, otherUserId, userId)).toBe(
        false,
      );
    });
  });

  describe("Permissions.canCreateCustomer", () => {
    it("should allow agents and higher", () => {
      expect(Permissions.canCreateCustomer("ADMINISTRATORS")).toBe(true);
      expect(Permissions.canCreateCustomer("MANAGERS")).toBe(true);
      expect(Permissions.canCreateCustomer("AGENTS")).toBe(true);
      expect(Permissions.canCreateCustomer("CUSTOMERS")).toBe(false);
    });
  });

  describe("Permissions.canDeleteInvestmentPlan", () => {
    it("should allow only administrators", () => {
      expect(Permissions.canDeleteInvestmentPlan("ADMINISTRATORS")).toBe(true);
      expect(Permissions.canDeleteInvestmentPlan("MANAGERS")).toBe(false);
      expect(Permissions.canDeleteInvestmentPlan("AGENTS")).toBe(false);
    });
  });

  describe("Permissions.canViewTodo", () => {
    const adminRole: UserRole = "ADMINISTRATORS";
    const agentRole: UserRole = "AGENTS";
    const userId = "user-123";
    const todoOwnerId = "user-456";

    it("should allow administrators to view any todo", () => {
      expect(Permissions.canViewTodo(adminRole, todoOwnerId, userId)).toBe(
        true,
      );
    });

    it("should allow users to view their own todos", () => {
      expect(Permissions.canViewTodo(agentRole, userId, userId)).toBe(true);
    });

    it("should not allow users to view other users todos", () => {
      expect(Permissions.canViewTodo(agentRole, todoOwnerId, userId)).toBe(
        false,
      );
    });
  });

  describe("Permissions - Resource Operations", () => {
    const testCases: Array<{
      resource: string;
      canCreate: (role: UserRole) => boolean;
      canView: (role: UserRole) => boolean;
      canUpdate: (role: UserRole) => boolean;
      canDelete: (role: UserRole) => boolean;
      createRoles: UserRole[];
      viewRoles: UserRole[];
      updateRoles: UserRole[];
      deleteRoles: UserRole[];
    }> = [
      {
        resource: "Developer",
        canCreate: Permissions.canCreateDeveloper,
        canView: Permissions.canViewDevelopers,
        canUpdate: Permissions.canUpdateDeveloper,
        canDelete: Permissions.canDeleteDeveloper,
        createRoles: ["ADMINISTRATORS", "MANAGERS"],
        viewRoles: ["ADMINISTRATORS", "MANAGERS", "AGENTS"],
        updateRoles: ["ADMINISTRATORS", "MANAGERS"],
        deleteRoles: ["ADMINISTRATORS"],
      },
      {
        resource: "Project",
        canCreate: Permissions.canCreateProject,
        canView: Permissions.canViewProjects,
        canUpdate: Permissions.canUpdateProject,
        canDelete: Permissions.canDeleteProject,
        createRoles: ["ADMINISTRATORS", "MANAGERS"],
        viewRoles: ["ADMINISTRATORS", "MANAGERS", "AGENTS"],
        updateRoles: ["ADMINISTRATORS", "MANAGERS"],
        deleteRoles: ["ADMINISTRATORS"],
      },
      {
        resource: "Lender",
        canCreate: Permissions.canCreateLender,
        canView: Permissions.canViewLenders,
        canUpdate: Permissions.canUpdateLender,
        canDelete: Permissions.canDeleteLender,
        createRoles: ["ADMINISTRATORS", "MANAGERS"],
        viewRoles: ["ADMINISTRATORS", "MANAGERS", "AGENTS"],
        updateRoles: ["ADMINISTRATORS", "MANAGERS"],
        deleteRoles: ["ADMINISTRATORS"],
      },
    ];

    testCases.forEach(
      ({
        resource,
        canCreate,
        canView,
        canUpdate,
        canDelete,
        createRoles,
        viewRoles,
        updateRoles,
        deleteRoles,
      }) => {
        describe(`${resource} permissions`, () => {
          const allRoles: UserRole[] = [
            "ADMINISTRATORS",
            "MANAGERS",
            "AGENTS",
            "CUSTOMERS",
          ];

          it(`should allow correct roles to create ${resource}`, () => {
            allRoles.forEach((role) => {
              const expected = createRoles.includes(role);
              expect(canCreate(role)).toBe(expected);
            });
          });

          it(`should allow correct roles to view ${resource}`, () => {
            allRoles.forEach((role) => {
              const expected = viewRoles.includes(role);
              expect(canView(role)).toBe(expected);
            });
          });

          it(`should allow correct roles to update ${resource}`, () => {
            allRoles.forEach((role) => {
              const expected = updateRoles.includes(role);
              expect(canUpdate(role)).toBe(expected);
            });
          });

          it(`should allow correct roles to delete ${resource}`, () => {
            allRoles.forEach((role) => {
              const expected = deleteRoles.includes(role);
              expect(canDelete(role)).toBe(expected);
            });
          });
        });
      },
    );
  });
});
