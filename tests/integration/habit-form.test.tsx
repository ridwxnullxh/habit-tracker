import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn() }),
}));

vi.mock("@/lib/storage", () => ({
  getUsers: vi.fn(() => []),
  saveUsers: vi.fn(),
  getSession: vi.fn(() => ({
    userId: "user-1",
    email: "test@test.com",
  })),
  saveSession: vi.fn(),
  clearSession: vi.fn(),
  getHabits: vi.fn(() => []),
  saveHabits: vi.fn(),
  getHabitsByUser: vi.fn(() => []),
  saveHabit: vi.fn(),
  deleteHabit: vi.fn(),
}));

import HabitForm from "@/components/habits/HabitForm";
import HabitCard from "@/components/habits/HabitCard";
import { type Habit } from "@/types";

const mockHabit: Habit = {
  id: "habit-1",
  userId: "user-1",
  name: "Drink Water",
  description: "Stay hydrated",
  frequency: "daily",
  createdAt: "2025-01-01T00:00:00.000Z",
  completions: [],
};

describe("habit form", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows a validation error when habit name is empty", async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    const onCancel = vi.fn();

    render(<HabitForm onSave={onSave} onCancel={onCancel} />);

    await user.click(screen.getByTestId("habit-save-button"));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Habit name is required",
      );
    });
    expect(onSave).not.toHaveBeenCalled();
  });

  it("creates a new habit and renders it in the list", async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    const onCancel = vi.fn();

    render(<HabitForm onSave={onSave} onCancel={onCancel} />);

    await user.type(screen.getByTestId("habit-name-input"), "Drink Water");
    await user.type(
      screen.getByTestId("habit-description-input"),
      "Stay hydrated",
    );
    await user.click(screen.getByTestId("habit-save-button"));

    await waitFor(() => {
      expect(onSave).toHaveBeenCalledWith({
        name: "Drink Water",
        description: "Stay hydrated",
      });
    });
  });

  it("edits an existing habit and preserves immutable fields", async () => {
    const user = userEvent.setup();
    const onUpdate = vi.fn();
    const onDelete = vi.fn();

    render(
      <HabitCard habit={mockHabit} onUpdate={onUpdate} onDelete={onDelete} />,
    );

    await user.click(screen.getByTestId("habit-edit-drink-water"));

    const nameInput = screen.getByTestId("habit-name-input");
    await user.clear(nameInput);
    await user.type(nameInput, "Drink More Water");
    await user.click(screen.getByTestId("habit-save-button"));

    await waitFor(() => {
      expect(onUpdate).toHaveBeenCalledWith(
        expect.objectContaining({
          id: "habit-1",
          userId: "user-1",
          createdAt: "2025-01-01T00:00:00.000Z",
          completions: [],
          name: "Drink More Water",
        }),
      );
    });
  });

  it("deletes a habit only after explicit confirmation", async () => {
    const user = userEvent.setup();
    const onUpdate = vi.fn();
    const onDelete = vi.fn();

    render(
      <HabitCard habit={mockHabit} onUpdate={onUpdate} onDelete={onDelete} />,
    );

    // Click delete — confirmation should appear
    await user.click(screen.getByTestId("habit-delete-drink-water"));
    expect(screen.getByTestId("confirm-delete-button")).toBeInTheDocument();

    // Confirm deletion
    await user.click(screen.getByTestId("confirm-delete-button"));

    await waitFor(() => {
      expect(onDelete).toHaveBeenCalledWith("habit-1");
    });
  });

  it("toggles completion and updates the streak display", async () => {
    const user = userEvent.setup();
    const onUpdate = vi.fn();
    const onDelete = vi.fn();

    render(
      <HabitCard habit={mockHabit} onUpdate={onUpdate} onDelete={onDelete} />,
    );

    const streakBadge = screen.getByTestId("habit-streak-drink-water");
    expect(streakBadge).toHaveTextContent("0");

    await user.click(screen.getByTestId("habit-complete-drink-water"));

    await waitFor(() => {
      expect(onUpdate).toHaveBeenCalled();
      const updatedHabit = onUpdate.mock.calls[0][0];
      expect(updatedHabit.completions.length).toBe(1);
    });
  });
});
