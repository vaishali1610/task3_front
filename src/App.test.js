import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

describe("App Component - Login Page", () => {

  beforeEach(() => {
    localStorage.clear();
  });


  test("renders login page with all fields and buttons", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: /login/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^login$/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /sign up/i })).toBeInTheDocument();
  });


  test("login button is disabled initially", () => {
    render(<App />);
    const loginBtn = screen.getByRole("button", { name: /^login$/i });
    expect(loginBtn).toBeDisabled();
  });


  test("enables login button when email and password are filled", () => {
    render(<App />);
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const loginBtn = screen.getByRole("button", { name: /^login$/i });

    fireEvent.change(emailInput, { target: { value: "test@mail.com" } });
    fireEvent.change(passwordInput, { target: { value: "123456" } });

    expect(loginBtn).not.toBeDisabled();
  });


  test("allows typing in email and password fields", () => {
    render(<App />);
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);

    fireEvent.change(emailInput, { target: { value: "user@mail.com" } });
    fireEvent.change(passwordInput, { target: { value: "mypassword" } });

    expect(emailInput.value).toBe("user@mail.com");
    expect(passwordInput.value).toBe("mypassword");
  });

  

});
