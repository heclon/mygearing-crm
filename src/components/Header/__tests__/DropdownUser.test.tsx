import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react";
import { useRouter } from "next/navigation";
import DropdownUser from "../DropdownUser";
import { User } from "@supabase/supabase-js";

jest.mock("next/navigation");

const mockRouterReplace = jest.fn();
const mockRouterPush = jest.fn();

let originalLocation: Location;
let locationHref: string;
let mockLocationReplace: jest.Mock;

describe("DropdownUser - Logout", () => {
  const mockUser: User = {
    id: "123",
    email: "test@example.com",
  } as User;

  const mockSignOut = jest.fn().mockResolvedValue(undefined);

  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue({
      replace: mockRouterReplace,
      push: mockRouterPush,
    });
    
    // Mock window.location.href using Object.defineProperty
    // Need to provide a full URL for Next.js Image component
    locationHref = "http://localhost:3000/dashboard";
    mockLocationReplace = jest.fn((url: string) => {
      // Convert relative paths to full URLs
      if (url.startsWith("/")) {
        locationHref = `http://localhost:3000${url}`;
      } else {
        locationHref = url;
      }
    });
    const mockLocation = {
      assign: jest.fn(),
      replace: mockLocationReplace,
      reload: jest.fn(),
      get href() {
        return locationHref;
      },
      set href(value: string) {
        // Convert relative paths to full URLs
        if (value.startsWith("/")) {
          locationHref = `http://localhost:3000${value}`;
        } else {
          locationHref = value;
        }
      },
      pathname: "/dashboard",
      hostname: "localhost",
      port: "3000",
      protocol: "http:",
      origin: "http://localhost:3000",
    };
    Object.defineProperty(window, "location", {
      value: mockLocation,
      writable: true,
      configurable: true,
    });
  });

  it("calls signOut and redirects to /auth/signin on logout", async () => {
    const { getByText, container } = render(
      <DropdownUser user={mockUser} signOut={mockSignOut} />
    );

    // Open dropdown by clicking the toggle link
    const toggleLink = container.querySelector('a[href="#"]');
    if (toggleLink) {
      fireEvent.click(toggleLink);
    }

    // Wait for dropdown to open
    await waitFor(() => {
      expect(getByText("Log Out")).toBeInTheDocument();
    });

    const logoutButton = getByText("Log Out");
    
    // Simulate mousedown event (to test onMouseDown handler)
    fireEvent.mouseDown(logoutButton);
    
    // Click logout button
    fireEvent.click(logoutButton);

    await waitFor(() => {
      expect(mockSignOut).toHaveBeenCalledTimes(1);
    });
    
    expect(window.location.replace).toHaveBeenCalledWith("/auth/signin");
    expect(window.location.href).toBe("http://localhost:3000/auth/signin");
  });

  it("redirects to /auth/signin even if signOut is not provided", async () => {
    const { getByText, container } = render(<DropdownUser user={mockUser} />);

    // Open dropdown by clicking the toggle link
    const toggleLink = container.querySelector('a[href="#"]');
    if (toggleLink) {
      fireEvent.click(toggleLink);
    }

    // Wait for dropdown to open, then click logout button
    await waitFor(() => {
      expect(getByText("Log Out")).toBeInTheDocument();
    });
    
    const logoutButton = getByText("Log Out");
    fireEvent.click(logoutButton);

    expect(window.location.replace).toHaveBeenCalledWith("/auth/signin");
    expect(window.location.href).toBe("http://localhost:3000/auth/signin");
  });

  it("handles logout errors gracefully", async () => {
    const errorSignOut = jest.fn().mockRejectedValue(new Error("Logout failed"));
    const consoleErrorSpy = jest.spyOn(console, "error").mockImplementation();

    const { getByText, container } = render(
      <DropdownUser user={mockUser} signOut={errorSignOut} />
    );

    // Open dropdown by clicking the toggle link
    const toggleLink = container.querySelector('a[href="#"]');
    if (toggleLink) {
      fireEvent.click(toggleLink);
    }

    // Wait for dropdown to open and click logout button
    await waitFor(() => {
      const logoutButton = getByText("Log Out");
      fireEvent.click(logoutButton);
    });

    await waitFor(() => {
      expect(errorSignOut).toHaveBeenCalled();
      expect(consoleErrorSpy).toHaveBeenCalled();
    });
    
    expect(window.location.replace).toHaveBeenCalledWith("/auth/signin");
    expect(window.location.href).toBe("http://localhost:3000/auth/signin");

    consoleErrorSpy.mockRestore();
  });
});

