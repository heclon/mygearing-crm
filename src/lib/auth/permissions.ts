/**
 * Role-Based Permission Utilities
 * Centralized authorization logic for the application
 */

import type { UserRole } from "./types";

/**
 * Role hierarchy (higher = more permissions)
 */
const ROLE_HIERARCHY: Record<UserRole, number> = {
  ADMINISTRATORS: 4,
  MANAGERS: 3,
  AGENTS: 2,
  CUSTOMERS: 1,
};

/**
 * Check if user has a specific role
 */
export function hasRole(userRole: UserRole, requiredRole: UserRole): boolean {
  return userRole === requiredRole;
}

/**
 * Check if user has any of the specified roles
 */
export function hasAnyRole(
  userRole: UserRole,
  requiredRoles: UserRole[],
): boolean {
  return requiredRoles.includes(userRole);
}

/**
 * Check if user has a role with equal or higher permissions
 */
export function hasMinimumRole(
  userRole: UserRole,
  minimumRole: UserRole,
): boolean {
  return ROLE_HIERARCHY[userRole] >= ROLE_HIERARCHY[minimumRole];
}

/**
 * Check if user is an administrator
 */
export function isAdministrator(userRole: UserRole): boolean {
  return hasRole(userRole, "ADMINISTRATORS");
}

/**
 * Check if user is a manager or higher
 */
export function isManagerOrAdmin(userRole: UserRole): boolean {
  return hasMinimumRole(userRole, "MANAGERS");
}

/**
 * Check if user is an agent or higher
 */
export function isAgentOrHigher(userRole: UserRole): boolean {
  return hasMinimumRole(userRole, "AGENTS");
}

/**
 * Resource-specific permission checks
 */
export const Permissions = {
  // Account management
  canCreateAccount: (role: UserRole) => isAdministrator(role),
  canViewAllAccounts: (role: UserRole) => isAdministrator(role),
  canUpdateAccount: (role: UserRole) => isAdministrator(role),
  canDeleteAccount: (role: UserRole) => isAdministrator(role),

  // User management
  canCreateUser: (role: UserRole) => isAdministrator(role),
  canViewUsers: (role: UserRole) => isAgentOrHigher(role),
  canUpdateUser: (
    role: UserRole,
    targetUserId: string,
    currentUserId: string,
  ) => isAdministrator(role) || targetUserId === currentUserId,
  canDeleteUser: (role: UserRole) => isAdministrator(role),

  // Agency management
  canCreateAgency: (role: UserRole) => isManagerOrAdmin(role),
  canViewAgencies: (role: UserRole) => isAgentOrHigher(role),
  canUpdateAgency: (role: UserRole) => isManagerOrAdmin(role),
  canDeleteAgency: (role: UserRole) => isAdministrator(role),

  // Agent management
  canCreateAgent: (role: UserRole) => isManagerOrAdmin(role),
  canViewAgents: (role: UserRole) => isAgentOrHigher(role),
  canUpdateAgent: (role: UserRole) => isManagerOrAdmin(role),
  canDeleteAgent: (role: UserRole) => isAdministrator(role),

  // Developer management
  canCreateDeveloper: (role: UserRole) => isManagerOrAdmin(role),
  canViewDevelopers: (role: UserRole) => isAgentOrHigher(role),
  canUpdateDeveloper: (role: UserRole) => isManagerOrAdmin(role),
  canDeleteDeveloper: (role: UserRole) => isAdministrator(role),

  // Project management
  canCreateProject: (role: UserRole) => isManagerOrAdmin(role),
  canViewProjects: (role: UserRole) => isAgentOrHigher(role),
  canUpdateProject: (role: UserRole) => isManagerOrAdmin(role),
  canDeleteProject: (role: UserRole) => isAdministrator(role),

  // Property management
  canCreateProperty: (role: UserRole) => isManagerOrAdmin(role),
  canViewProperties: (role: UserRole) => isAgentOrHigher(role),
  canUpdateProperty: (role: UserRole) => isManagerOrAdmin(role),
  canDeleteProperty: (role: UserRole) => isAdministrator(role),

  // Customer management
  canCreateCustomer: (role: UserRole) => isAgentOrHigher(role),
  canViewCustomers: (role: UserRole) => isAgentOrHigher(role),
  canUpdateCustomer: (role: UserRole) => isAgentOrHigher(role),
  canDeleteCustomer: (role: UserRole) => isAdministrator(role),

  // Investment plan management
  canCreateInvestmentPlan: (role: UserRole) => isManagerOrAdmin(role),
  canViewInvestmentPlans: (role: UserRole) => isAgentOrHigher(role),
  canUpdateInvestmentPlan: (role: UserRole) => isManagerOrAdmin(role),
  canDeleteInvestmentPlan: (role: UserRole) => isAdministrator(role),

  // Todo management (user-specific)
  canCreateTodo: (role: UserRole) => true, // All authenticated users
  canViewTodo: (role: UserRole, todoOwnerId: string, currentUserId: string) =>
    isAdministrator(role) || todoOwnerId === currentUserId,
  canUpdateTodo: (role: UserRole, todoOwnerId: string, currentUserId: string) =>
    isAdministrator(role) || todoOwnerId === currentUserId,
  canDeleteTodo: (role: UserRole, todoOwnerId: string, currentUserId: string) =>
    isAdministrator(role) || todoOwnerId === currentUserId,

  // Lender management
  canCreateLender: (role: UserRole) => isManagerOrAdmin(role),
  canViewLenders: (role: UserRole) => isAgentOrHigher(role),
  canUpdateLender: (role: UserRole) => isManagerOrAdmin(role),
  canDeleteLender: (role: UserRole) => isAdministrator(role),

  // Brokerage management
  canCreateBrokerage: (role: UserRole) => isManagerOrAdmin(role),
  canViewBrokerages: (role: UserRole) => isAgentOrHigher(role),
  canUpdateBrokerage: (role: UserRole) => isManagerOrAdmin(role),
  canDeleteBrokerage: (role: UserRole) => isAdministrator(role),
};
