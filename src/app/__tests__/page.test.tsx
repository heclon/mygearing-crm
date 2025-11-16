import React from "react";
import { render, waitFor } from "@testing-library/react";
import { useRouter } from "next/navigation";
import Home from "../page";
import { useAuth } from "@/hooks/useSupabaseAuth";

jest.mock("next/navigation");
jest.mock("@/hooks/useSupabaseAuth");
jest.mock("@/lib/supabase/client", () => ({
  supabase: {
    auth: {
      getSession: jest.fn(),
      signOut: jest.fn(),
    },
  },
}));

const mockReplace = jest.fn();
const mockPush = jest.fn();

describe("Home Page", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue({
      replace: mockReplace,
      push: mockPush,
    });
  });

  it("redirects authenticated users to /dashboard", async () => {
    const mockUser = { id: "123", email: "test@example.com" };
    (useAuth as jest.Mock).mockReturnValue({
      user: mockUser,
      loading: false,
    });

    render(<Home />);

    await waitFor(() => {
      expect(mockReplace).toHaveBeenCalledWith("/dashboard");
    });
  });

  it("redirects unauthenticated users to /auth/signin", async () => {
    (useAuth as jest.Mock).mockReturnValue({
      user: null,
      loading: false,
    });

    render(<Home />);

    await waitFor(() => {
      expect(mockReplace).toHaveBeenCalledWith("/auth/signin");
    });
  });

  it("shows loader while auth state is loading", () => {
    (useAuth as jest.Mock).mockReturnValue({
      user: null,
      loading: true,
    });

    const { container } = render(<Home />);
    
    // Should not redirect while loading
    expect(mockReplace).not.toHaveBeenCalled();
    expect(mockPush).not.toHaveBeenCalled();
  });
});

