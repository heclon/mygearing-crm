/**
 * Unit tests for auth guards
 * Note: These tests mock the Supabase client to test authorization logic
 */

import {
  getCurrentUser,
  requireAuth,
  requireRole,
  requireMinimumRole,
  requireAccount,
  requireRoleAndAccount,
  requireUserOrAdmin,
  getOptionalUser,
} from "../guards";
import {
  UnauthorizedError,
  ForbiddenError,
  AccountMismatchError,
  type AuthUser,
} from "../types";
import { createClient } from "@/lib/supabase/server";

// Mock the Supabase client
jest.mock("@/lib/supabase/server", () => ({
  createClient: jest.fn(),
}));

const mockCreateClient = createClient as jest.MockedFunction<
  typeof createClient
>;

describe("Auth Guards", () => {
  const mockAuthUser = {
    id: "user-123",
    email: "test@example.com",
  };

  const mockUserData = {
    role: "AGENTS",
    account_id: "account-456",
    name: "John",
    last_name: "Doe",
  };

  const mockSupabase = {
    auth: {
      getUser: jest.fn(),
    },
    from: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockCreateClient.mockResolvedValue(
      mockSupabase as unknown as Awaited<ReturnType<typeof createClient>>,
    );
  });

  describe("getCurrentUser", () => {
    it("should return authenticated user with profile data", async () => {
      mockSupabase.auth.getUser.mockResolvedValue({
        data: { user: mockAuthUser },
        error: null,
      });

      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnValue({
          eq: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: mockUserData,
              error: null,
            }),
          }),
        }),
      });

      const result = await getCurrentUser();

      expect(result).toEqual({
        id: "user-123",
        email: "test@example.com",
        role: "AGENTS",
        accountId: "account-456",
        name: "John",
        lastName: "Doe",
      });
    });

    it("should throw UnauthorizedError when user is not authenticated", async () => {
      mockSupabase.auth.getUser.mockResolvedValue({
        data: { user: null },
        error: new Error("Not authenticated"),
      });

      await expect(getCurrentUser()).rejects.toThrow(UnauthorizedError);
    });

    it("should throw UnauthorizedError when user profile is not found", async () => {
      mockSupabase.auth.getUser.mockResolvedValue({
        data: { user: mockAuthUser },
        error: null,
      });

      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnValue({
          eq: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: null,
              error: new Error("Not found"),
            }),
          }),
        }),
      });

      await expect(getCurrentUser()).rejects.toThrow(UnauthorizedError);
    });
  });

  describe("requireAuth", () => {
    it("should return user when authenticated", async () => {
      mockSupabase.auth.getUser.mockResolvedValue({
        data: { user: mockAuthUser },
        error: null,
      });

      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnValue({
          eq: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: mockUserData,
              error: null,
            }),
          }),
        }),
      });

      const result = await requireAuth();
      expect(result.id).toBe("user-123");
    });

    it("should throw when not authenticated", async () => {
      mockSupabase.auth.getUser.mockResolvedValue({
        data: { user: null },
        error: new Error("Not authenticated"),
      });

      await expect(requireAuth()).rejects.toThrow(UnauthorizedError);
    });
  });

  describe("requireRole", () => {
    beforeEach(() => {
      mockSupabase.auth.getUser.mockResolvedValue({
        data: { user: mockAuthUser },
        error: null,
      });
    });

    it("should allow user with exact role", async () => {
      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnValue({
          eq: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: { ...mockUserData, role: "MANAGERS" },
              error: null,
            }),
          }),
        }),
      });

      const result = await requireRole("MANAGERS");
      expect(result.role).toBe("MANAGERS");
    });

    it("should allow user with one of multiple allowed roles", async () => {
      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnValue({
          eq: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: { ...mockUserData, role: "MANAGERS" },
              error: null,
            }),
          }),
        }),
      });

      const result = await requireRole(["MANAGERS", "ADMINISTRATORS"]);
      expect(result.role).toBe("MANAGERS");
    });

    it("should throw ForbiddenError when user does not have required role", async () => {
      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnValue({
          eq: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: { ...mockUserData, role: "AGENTS" },
              error: null,
            }),
          }),
        }),
      });

      await expect(requireRole("ADMINISTRATORS")).rejects.toThrow(
        ForbiddenError,
      );
    });
  });

  describe("requireMinimumRole", () => {
    beforeEach(() => {
      mockSupabase.auth.getUser.mockResolvedValue({
        data: { user: mockAuthUser },
        error: null,
      });
    });

    it("should allow user with exact minimum role", async () => {
      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnValue({
          eq: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: { ...mockUserData, role: "MANAGERS" },
              error: null,
            }),
          }),
        }),
      });

      const result = await requireMinimumRole("MANAGERS");
      expect(result.role).toBe("MANAGERS");
    });

    it("should allow user with higher role", async () => {
      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnValue({
          eq: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: { ...mockUserData, role: "ADMINISTRATORS" },
              error: null,
            }),
          }),
        }),
      });

      const result = await requireMinimumRole("AGENTS");
      expect(result.role).toBe("ADMINISTRATORS");
    });

    it("should throw ForbiddenError when user role is too low", async () => {
      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnValue({
          eq: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: { ...mockUserData, role: "AGENTS" },
              error: null,
            }),
          }),
        }),
      });

      await expect(requireMinimumRole("MANAGERS")).rejects.toThrow(
        ForbiddenError,
      );
    });
  });

  describe("requireAccount", () => {
    beforeEach(() => {
      mockSupabase.auth.getUser.mockResolvedValue({
        data: { user: mockAuthUser },
        error: null,
      });
    });

    it("should allow access when account matches", async () => {
      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnValue({
          eq: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: mockUserData,
              error: null,
            }),
          }),
        }),
      });

      const result = await requireAccount("account-456");
      expect(result.accountId).toBe("account-456");
    });

    it("should allow administrators to access any account", async () => {
      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnValue({
          eq: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: { ...mockUserData, role: "ADMINISTRATORS" },
              error: null,
            }),
          }),
        }),
      });

      const result = await requireAccount("different-account");
      expect(result.role).toBe("ADMINISTRATORS");
    });

    it("should throw AccountMismatchError when account does not match", async () => {
      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnValue({
          eq: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: mockUserData,
              error: null,
            }),
          }),
        }),
      });

      await expect(requireAccount("different-account")).rejects.toThrow(
        AccountMismatchError,
      );
    });
  });

  describe("requireRoleAndAccount", () => {
    beforeEach(() => {
      mockSupabase.auth.getUser.mockResolvedValue({
        data: { user: mockAuthUser },
        error: null,
      });
    });

    it("should allow when both role and account match", async () => {
      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnValue({
          eq: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: { ...mockUserData, role: "MANAGERS" },
              error: null,
            }),
          }),
        }),
      });

      const result = await requireRoleAndAccount(
        ["MANAGERS", "ADMINISTRATORS"],
        "account-456",
      );
      expect(result.role).toBe("MANAGERS");
      expect(result.accountId).toBe("account-456");
    });

    it("should allow administrators to access any account", async () => {
      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnValue({
          eq: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: {
                ...mockUserData,
                role: "ADMINISTRATORS",
                account_id: "admin-account",
              },
              error: null,
            }),
          }),
        }),
      });

      const result = await requireRoleAndAccount(
        "ADMINISTRATORS",
        "any-account",
      );
      expect(result.role).toBe("ADMINISTRATORS");
    });

    it("should throw when role does not match", async () => {
      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnValue({
          eq: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: { ...mockUserData, role: "AGENTS" },
              error: null,
            }),
          }),
        }),
      });

      await expect(
        requireRoleAndAccount("MANAGERS", "account-456"),
      ).rejects.toThrow(ForbiddenError);
    });

    it("should throw when account does not match", async () => {
      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnValue({
          eq: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: { ...mockUserData, role: "MANAGERS" },
              error: null,
            }),
          }),
        }),
      });

      await expect(
        requireRoleAndAccount("MANAGERS", "different-account"),
      ).rejects.toThrow(AccountMismatchError);
    });
  });

  describe("requireUserOrAdmin", () => {
    beforeEach(() => {
      mockSupabase.auth.getUser.mockResolvedValue({
        data: { user: mockAuthUser },
        error: null,
      });
    });

    it("should allow user to access their own resource", async () => {
      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnValue({
          eq: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: mockUserData,
              error: null,
            }),
          }),
        }),
      });

      const result = await requireUserOrAdmin("user-123");
      expect(result.id).toBe("user-123");
    });

    it("should allow administrators to access any resource", async () => {
      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnValue({
          eq: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: { ...mockUserData, role: "ADMINISTRATORS" },
              error: null,
            }),
          }),
        }),
      });

      const result = await requireUserOrAdmin("different-user");
      expect(result.role).toBe("ADMINISTRATORS");
    });

    it("should throw ForbiddenError when accessing other user resource", async () => {
      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnValue({
          eq: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: { ...mockUserData, role: "AGENTS" },
              error: null,
            }),
          }),
        }),
      });

      await expect(requireUserOrAdmin("different-user")).rejects.toThrow(
        ForbiddenError,
      );
    });
  });

  describe("getOptionalUser", () => {
    it("should return user when authenticated", async () => {
      mockSupabase.auth.getUser.mockResolvedValue({
        data: { user: mockAuthUser },
        error: null,
      });

      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnValue({
          eq: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: mockUserData,
              error: null,
            }),
          }),
        }),
      });

      const result = await getOptionalUser();
      expect(result).not.toBeNull();
      expect(result?.id).toBe("user-123");
    });

    it("should return null when not authenticated", async () => {
      mockSupabase.auth.getUser.mockResolvedValue({
        data: { user: null },
        error: new Error("Not authenticated"),
      });

      const result = await getOptionalUser();
      expect(result).toBeNull();
    });

    it("should return null when profile not found", async () => {
      mockSupabase.auth.getUser.mockResolvedValue({
        data: { user: mockAuthUser },
        error: null,
      });

      mockSupabase.from.mockReturnValue({
        select: jest.fn().mockReturnValue({
          eq: jest.fn().mockReturnValue({
            single: jest.fn().mockResolvedValue({
              data: null,
              error: new Error("Not found"),
            }),
          }),
        }),
      });

      const result = await getOptionalUser();
      expect(result).toBeNull();
    });
  });
});
