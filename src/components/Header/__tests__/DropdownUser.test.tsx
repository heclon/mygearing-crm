import { fireEvent, render, waitFor } from "@testing-library/react";
import { useRouter } from "next/navigation";

import DropdownUser from "../DropdownUser";
import { AuthUser } from "@/hooks/useAuth";

jest.mock("next/navigation");

const mockRouterPush = jest.fn();

describe("DropdownUser - Logout", () => {
  const mockUser: AuthUser = {
    id: "123",
    email: "test@example.com",
  };

  const mockSignOut = jest.fn().mockResolvedValue(undefined);

  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue({
      push: mockRouterPush,
    });
  });

  const openDropdown = (container: HTMLElement) => {
    const toggleButton = container.querySelector("button");
    if (toggleButton) {
      fireEvent.click(toggleButton);
    }
  };

  it("calls signOut and redirects to /auth/signin on logout", async () => {
    const { getByText, container } = render(
      <DropdownUser user={mockUser} signOut={mockSignOut} />,
    );

    openDropdown(container);

    await waitFor(() => {
      expect(getByText("Sign Out")).toBeInTheDocument();
    });

    fireEvent.click(getByText("Sign Out"));

    await waitFor(() => {
      expect(mockSignOut).toHaveBeenCalled();
      expect(mockRouterPush).toHaveBeenCalledWith("/auth/signin");
    });
  });

  it("redirects to /auth/signin even if signOut is not provided", async () => {
    const { getByText, container } = render(<DropdownUser user={mockUser} />);

    openDropdown(container);

    await waitFor(() => {
      expect(getByText("Sign Out")).toBeInTheDocument();
    });

    fireEvent.click(getByText("Sign Out"));

    await waitFor(() => {
      expect(mockRouterPush).toHaveBeenCalledWith("/auth/signin");
    });
  });

  it("handles logout errors gracefully", async () => {
    const errorSignOut = jest.fn().mockRejectedValue(new Error("Logout failed"));
    const consoleErrorSpy = jest.spyOn(console, "error").mockImplementation();

    const { getByText, container } = render(
      <DropdownUser user={mockUser} signOut={errorSignOut} />,
    );

    openDropdown(container);

    await waitFor(() => {
      fireEvent.click(getByText("Sign Out"));
    });

    await waitFor(() => {
      expect(errorSignOut).toHaveBeenCalled();
      expect(consoleErrorSpy).toHaveBeenCalled();
      expect(mockRouterPush).toHaveBeenCalledWith("/auth/signin");
    });

    consoleErrorSpy.mockRestore();
  });
});

