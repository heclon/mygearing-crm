import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import EmailField from "../EmailField";

describe("EmailField", () => {
  const defaultProps = {
    id: "email",
    label: "Email",
    value: "",
    onChange: jest.fn(),
  };

  it("renders with required indicator when required prop is true", () => {
    render(<EmailField {...defaultProps} required />);
    expect(screen.getByText("*")).toBeInTheDocument();
  });

  it("shows error message when error prop is provided", () => {
    const error = "Invalid email format";
    render(<EmailField {...defaultProps} error={error} />);
    expect(screen.getByText(error)).toBeInTheDocument();
  });

  it("applies error styling when error prop is provided", () => {
    render(<EmailField {...defaultProps} error="Some error" />);
    const input = screen.getByRole("textbox");
    expect(input).toHaveClass("p-invalid", "border-red-500");
  });

  it("calls onChange handler when input value changes", () => {
    const onChange = jest.fn();
    render(<EmailField {...defaultProps} onChange={onChange} />);

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "test@example.com" } });

    expect(onChange).toHaveBeenCalledWith("test@example.com");
  });

  it("calls onBlur handler when input loses focus", () => {
    const onBlur = jest.fn();
    render(<EmailField {...defaultProps} onBlur={onBlur} />);

    const input = screen.getByRole("textbox");
    fireEvent.blur(input);

    expect(onBlur).toHaveBeenCalled();
  });
});
