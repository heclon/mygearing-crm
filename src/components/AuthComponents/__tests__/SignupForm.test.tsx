import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import SignupForm from "../SignupForm";
import { useAuth } from "@/hooks/useAuth";

jest.mock("@/hooks/useAuth");

const mockPush = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

describe("SignupForm", () => {
  const signInMock = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useAuth as jest.Mock).mockReturnValue({
      signIn: signInMock,
      loading: false,
    });
  });

  it("calls signIn when button clicked", async () => {
    signInMock.mockResolvedValue(undefined);
    render(<SignupForm />);

    const button = screen.getByRole("button", { name: /Continue with Azure/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(signInMock).toHaveBeenCalled();
    });
    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/dashboard");
    });
  });

  it("shows error when signIn rejects", async () => {
    signInMock.mockRejectedValue(new Error("Failed"));
    render(<SignupForm />);

    const button = screen.getByRole("button", { name: /Continue with Azure/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText(/Failed/)).toBeInTheDocument();
    });
    expect(mockPush).not.toHaveBeenCalled();
  });
});

