import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import Dashboard from "../page";
import { useAuth } from "@/hooks/useSupabaseAuth";
import { useRouter } from "next/navigation";

jest.mock("@/hooks/useSupabaseAuth");
jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));
jest.mock("@/lib/supabase/client", () => ({
  supabase: {
    auth: {
      getSession: jest.fn(),
      signOut: jest.fn(),
    },
  },
}));
jest.mock("@/components/Layouts/DefaultLayout", () => {
  return function MockDefaultLayout({ children }: { children: React.ReactNode }) {
    return <div data-testid="default-layout">{children}</div>;
  };
});
jest.mock("@/components/common/Loader", () => {
  return function MockLoader() {
    return <div data-testid="loader" />;
  };
});
jest.mock("@/components/Dashboard/E-commerce", () => {
  return function MockECommerce() {
    return <div data-testid="dashboard-content">Dashboard Content</div>;
  };
});

describe("Dashboard Page", () => {
  const mockUser = {
    id: "123",
    email: "test@example.com",
  };
  const mockSignOut = jest.fn();
  const mockReplace = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    mockReplace.mockReset();
    (useRouter as jest.Mock).mockReturnValue({
      replace: mockReplace,
    });
  });

  it("shows loader while auth state is loading", () => {
    (useAuth as jest.Mock).mockReturnValue({
      user: null,
      signOut: mockSignOut,
      loading: true,
    });

    render(<Dashboard />);

    expect(screen.getByTestId("loader")).toBeInTheDocument();
    expect(mockReplace).not.toHaveBeenCalled();
  });

  it("redirects unauthenticated users to sign-in when loading completes", async () => {
    (useAuth as jest.Mock).mockReturnValue({
      user: null,
      signOut: mockSignOut,
      loading: false,
    });

    render(<Dashboard />);

    expect(screen.getByTestId("loader")).toBeInTheDocument();

    await waitFor(() => {
      expect(mockReplace).toHaveBeenCalledWith("/auth/signin");
    });
  });

  it("renders dashboard content for authenticated users", () => {
    (useAuth as jest.Mock).mockReturnValue({
      user: mockUser,
      signOut: mockSignOut,
      loading: false,
    });

    render(<Dashboard />);

    expect(screen.getByTestId("dashboard-content")).toBeInTheDocument();
  });

  it("renders dashboard within DefaultLayout", () => {
    (useAuth as jest.Mock).mockReturnValue({
      user: mockUser,
      signOut: mockSignOut,
      loading: false,
    });

    render(<Dashboard />);

    expect(screen.getByTestId("default-layout")).toBeInTheDocument();
    expect(screen.getByTestId("dashboard-content")).toBeInTheDocument();
    expect(mockReplace).not.toHaveBeenCalled();
  });
});

