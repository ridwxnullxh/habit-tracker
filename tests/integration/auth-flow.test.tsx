import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

// Mock next/navigation
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    replace: vi.fn(),
  }),
}));

// Mock storage
vi.mock("@/lib/storage", () => ({
  getUsers: vi.fn(() => []),
  saveUsers: vi.fn(),
  getSession: vi.fn(() => null),
  saveSession: vi.fn(),
  clearSession: vi.fn(),
  getHabits: vi.fn(() => []),
  saveHabits: vi.fn(),
}));

import LoginForm from "@/components/auth/LoginForm";
import SignupForm from "@/components/auth/SignupForm";
import * as storage from "@/lib/storage";

describe("auth flow", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("submits the signup form and creates a session", async () => {
    const user = userEvent.setup();
    vi.mocked(storage.getUsers).mockReturnValue([]);

    render(<SignupForm />);

    await user.type(screen.getByTestId("auth-signup-email"), "test@test.com");
    await user.type(screen.getByTestId("auth-signup-password"), "password123");
    await user.click(screen.getByTestId("auth-signup-submit"));

    await waitFor(() => {
      expect(storage.saveUsers).toHaveBeenCalled();
      expect(storage.saveSession).toHaveBeenCalled();
    });
  });

  it("shows an error for duplicate signup email", async () => {
    const user = userEvent.setup();
    vi.mocked(storage.getUsers).mockReturnValue([
      {
        id: "1",
        email: "test@test.com",
        password: "password123",
        createdAt: new Date().toISOString(),
      },
    ]);

    render(<SignupForm />);

    await user.type(screen.getByTestId("auth-signup-email"), "test@test.com");
    await user.type(screen.getByTestId("auth-signup-password"), "password123");
    await user.click(screen.getByTestId("auth-signup-submit"));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(
        "User already exists",
      );
    });
  });

  it("submits the login form and stores the active session", async () => {
    const user = userEvent.setup();
    vi.mocked(storage.getUsers).mockReturnValue([
      {
        id: "1",
        email: "test@test.com",
        password: "password123",
        createdAt: new Date().toISOString(),
      },
    ]);

    render(<LoginForm />);

    await user.type(screen.getByTestId("auth-login-email"), "test@test.com");
    await user.type(screen.getByTestId("auth-login-password"), "password123");
    await user.click(screen.getByTestId("auth-login-submit"));

    await waitFor(() => {
      expect(storage.saveSession).toHaveBeenCalledWith({
        userId: "1",
        email: "test@test.com",
      });
    });
  });

  it("shows an error for invalid login credentials", async () => {
    const user = userEvent.setup();
    vi.mocked(storage.getUsers).mockReturnValue([
      {
        id: "1",
        email: "test@test.com",
        password: "password123",
        createdAt: new Date().toISOString(),
      },
    ]);

    render(<LoginForm />);

    await user.type(screen.getByTestId("auth-login-email"), "test@test.com");
    await user.type(screen.getByTestId("auth-login-password"), "wrongpassword");
    await user.click(screen.getByTestId("auth-login-submit"));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Invalid email or password",
      );
    });
  });
});
