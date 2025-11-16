import React from "react";
import { render, screen } from "@testing-library/react";
import Dashboard from "../page";
import { useAuth } from "@/hooks/useSupabaseAuth";

jest.mock("@/hooks/useSupabaseAuth");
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

  beforeEach(() => {
    jest.clearAllMocks();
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

    // Verify DefaultLayout and dashboard content are rendered
    expect(screen.getByTestId("default-layout")).toBeInTheDocument();
    expect(screen.getByTestId("dashboard-content")).toBeInTheDocument();
  });
});

