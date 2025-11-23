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
  const signUpMock = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useAuth as jest.Mock).mockReturnValue({
      signUp: signUpMock,
    });
  });

  it("calls signUp when form is submitted with valid data", async () => {
    signUpMock.mockResolvedValue({ 
      data: { session: { user: { id: "123" } }, user: { id: "123" } }, 
      error: null 
    });
    
    render(<SignupForm />);

    // Fill out the form
    fireEvent.change(screen.getByLabelText(/First name/i), { target: { value: "John" } });
    fireEvent.change(screen.getByLabelText(/Last name/i), { target: { value: "Doe" } });
    fireEvent.change(screen.getByLabelText(/Email address/i), { target: { value: "john@example.com" } });
    fireEvent.change(screen.getByLabelText(/^Password$/i), { target: { value: "password123" } });
    fireEvent.change(screen.getByLabelText(/Confirm password/i), { target: { value: "password123" } });

    const button = screen.getByRole("button", { name: /Create account/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(signUpMock).toHaveBeenCalledWith("john@example.com", "password123", {
        name: "John",
        lastName: "Doe",
      });
    });
    
    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/dashboard");
    });
  });

  it("shows error when passwords do not match", async () => {
    render(<SignupForm />);

    fireEvent.change(screen.getByLabelText(/First name/i), { target: { value: "John" } });
    fireEvent.change(screen.getByLabelText(/Last name/i), { target: { value: "Doe" } });
    fireEvent.change(screen.getByLabelText(/Email address/i), { target: { value: "john@example.com" } });
    fireEvent.change(screen.getByLabelText(/^Password$/i), { target: { value: "password123" } });
    fireEvent.change(screen.getByLabelText(/Confirm password/i), { target: { value: "different" } });

    const button = screen.getByRole("button", { name: /Create account/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText(/Passwords do not match/i)).toBeInTheDocument();
    });
    
    expect(signUpMock).not.toHaveBeenCalled();
    expect(mockPush).not.toHaveBeenCalled();
  });

  it("shows error when signUp fails", async () => {
    signUpMock.mockResolvedValue({ 
      data: null, 
      error: { message: "Email already registered" } 
    });
    
    render(<SignupForm />);

    fireEvent.change(screen.getByLabelText(/First name/i), { target: { value: "John" } });
    fireEvent.change(screen.getByLabelText(/Last name/i), { target: { value: "Doe" } });
    fireEvent.change(screen.getByLabelText(/Email address/i), { target: { value: "john@example.com" } });
    fireEvent.change(screen.getByLabelText(/^Password$/i), { target: { value: "password123" } });
    fireEvent.change(screen.getByLabelText(/Confirm password/i), { target: { value: "password123" } });

    const button = screen.getByRole("button", { name: /Create account/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText(/Email already registered/i)).toBeInTheDocument();
    });
    
    expect(mockPush).not.toHaveBeenCalled();
  });
});

