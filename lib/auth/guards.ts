/**
 * Authorization Guards for Server Components and API Routes
 * Provides reusable auth checks with proper error handling
 */

import { createClient } from "@/lib/supabase/server";
import type { UserRole, AuthUser } from "./types";
import {
  UnauthorizedError,
  ForbiddenError,
  AccountMismatchError,
} from "./types";
import { hasAnyRole, hasMinimumRole } from "./permissions";

/**
 * Get the current authenticated user with role and account info
 * @throws UnauthorizedError if user is not authenticated
 */
export async function getCurrentUser(): Promise<AuthUser> {
  const supabase = await createClient();

  const {
    data: { user: authUser },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !authUser) {
    throw new UnauthorizedError("User not authenticated");
  }

  // Fetch user details from database
  const { data: userData, error: userError } = await supabase
    .from("users")
    .select("role, account_id, name, last_name")
    .eq("user_id", authUser.id)
    .single();

  if (userError || !userData) {
    throw new UnauthorizedError("User profile not found");
  }

  return {
    id: authUser.id,
    email: authUser.email!,
    role: userData.role as UserRole,
    accountId: userData.account_id,
    name: userData.name,
    lastName: userData.last_name,
  };
}

/**
 * Require user to be authenticated
 * @throws UnauthorizedError if not authenticated
 */
export async function requireAuth(): Promise<AuthUser> {
  return getCurrentUser();
}

/**
 * Require user to have specific role(s)
 * @throws UnauthorizedError if not authenticated
 * @throws ForbiddenError if user doesn't have required role
 */
export async function requireRole(
  allowedRoles: UserRole | UserRole[],
): Promise<AuthUser> {
  const user = await getCurrentUser();
  const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];

  if (!hasAnyRole(user.role, roles)) {
    throw new ForbiddenError(
      `Access denied. Required role(s): ${roles.join(", ")}. Current role: ${user.role}`,
    );
  }

  return user;
}

/**
 * Require user to have minimum role level
 * @throws UnauthorizedError if not authenticated
 * @throws ForbiddenError if user doesn't meet minimum role
 */
export async function requireMinimumRole(
  minimumRole: UserRole,
): Promise<AuthUser> {
  const user = await getCurrentUser();

  if (!hasMinimumRole(user.role, minimumRole)) {
    throw new ForbiddenError(
      `Access denied. Minimum required role: ${minimumRole}. Current role: ${user.role}`,
    );
  }

  return user;
}

/**
 * Require user to belong to specific account (multi-tenant isolation)
 * @throws UnauthorizedError if not authenticated
 * @throws AccountMismatchError if account doesn't match
 */
export async function requireAccount(accountId: string): Promise<AuthUser> {
  const user = await getCurrentUser();

  // Administrators can access all accounts
  if (user.role === "ADMINISTRATORS") {
    return user;
  }

  if (user.accountId !== accountId) {
    throw new AccountMismatchError(
      `Access denied. You can only access resources from your own account.`,
    );
  }

  return user;
}

/**
 * Require user to be authenticated and belong to account
 * Combines authentication and account check
 */
export async function requireAuthAndAccount(
  accountId: string,
): Promise<AuthUser> {
  return requireAccount(accountId);
}

/**
 * Require user to have role AND belong to account
 */
export async function requireRoleAndAccount(
  allowedRoles: UserRole | UserRole[],
  accountId: string,
): Promise<AuthUser> {
  const user = await requireRole(allowedRoles);

  // Administrators bypass account checks
  if (user.role === "ADMINISTRATORS") {
    return user;
  }

  if (user.accountId !== accountId) {
    throw new AccountMismatchError(
      `Access denied. You can only access resources from your own account.`,
    );
  }

  return user;
}

/**
 * Check if current user can access resource owned by another user
 * Useful for user-specific resources like todos
 */
export async function requireUserOrAdmin(
  resourceOwnerId: string,
): Promise<AuthUser> {
  const user = await getCurrentUser();

  if (user.role === "ADMINISTRATORS" || user.id === resourceOwnerId) {
    return user;
  }

  throw new ForbiddenError(
    "Access denied. You can only access your own resources.",
  );
}

/**
 * Optional auth - returns user if authenticated, null otherwise
 * Does not throw errors
 */
export async function getOptionalUser(): Promise<AuthUser | null> {
  try {
    return await getCurrentUser();
  } catch {
    return null;
  }
}
