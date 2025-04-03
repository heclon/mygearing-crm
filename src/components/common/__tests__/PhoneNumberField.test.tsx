import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import PhoneNumberField from "../PhoneNumberField";

describe("PhoneNumberField", () => {
  const defaultProps = {
    id: "phone",
    label: "Phone",
    value: "",
    onChange: jest.fn(),
  };

  it("renders with required indicator when required prop is true", () => {
    render(<PhoneNumberField {...defaultProps} required />);
    expect(screen.getByText("*")).toBeInTheDocument();
  });

  it("shows error message when error prop is provided", () => {
    const error = "Phone number is required";
    render(<PhoneNumberField {...defaultProps} error={error} />);
    expect(screen.getByText(error)).toBeInTheDocument();
  });

  it("applies error styling when error prop is provided", () => {
    render(<PhoneNumberField {...defaultProps} error="Some error" />);
    const input = screen.getByRole("textbox");
    expect(input).toHaveClass("p-invalid", "border-red-500");
  });

  it("calls onChange handler with sanitized value when input value changes", () => {
    const onChange = jest.fn();
    render(<PhoneNumberField {...defaultProps} onChange={onChange} />);

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "abc123(456)789" } });

    // Should only keep numbers and allowed characters
    expect(onChange).toHaveBeenCalledWith("123(456)789");
  });

  it("allows valid phone number characters", () => {
    const onChange = jest.fn();
    render(<PhoneNumberField {...defaultProps} onChange={onChange} />);

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "+61 (02) 1234-5678" } });

    expect(onChange).toHaveBeenCalledWith("+61 (02) 1234-5678");
  });

  it("calls onBlur handler when input loses focus", () => {
    const onBlur = jest.fn();
    render(<PhoneNumberField {...defaultProps} onBlur={onBlur} />);

    const input = screen.getByRole("textbox");
    fireEvent.blur(input);

    expect(onBlur).toHaveBeenCalled();
  });
});
