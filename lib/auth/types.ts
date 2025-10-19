/**
 * Authentication and Authorization Type Definitions
 */

export type UserRole = 'ADMINISTRATORS' | 'MANAGERS' | 'AGENTS' | 'CUSTOMERS';

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  accountId: string;
  name?: string;
  lastName?: string;
}

export interface AuthContext {
  user: AuthUser;
  isAuthenticated: boolean;
}

export class UnauthorizedError extends Error {
  constructor(message = 'Unauthorized access') {
    super(message);
    this.name = 'UnauthorizedError';
  }
}

export class ForbiddenError extends Error {
  constructor(message = 'Forbidden: Insufficient permissions') {
    super(message);
    this.name = 'ForbiddenError';
  }
}

export class AccountMismatchError extends Error {
  constructor(message = 'Account mismatch: Access denied') {
    super(message);
    this.name = 'AccountMismatchError';
  }
}

