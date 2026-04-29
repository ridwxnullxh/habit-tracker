import { describe, it, expect } from "vitest";
import { toggleHabitCompletion } from "@/lib/habits";
import { type Habit } from "@/types";

const baseHabit: Habit = {
  id: "1",
  userId: "user-1",
  name: "Drink Water",
  description: "Stay hydrated",
  frequency: "daily",
  createdAt: "2025-01-01",
  completions: [],
};

describe("toggleHabitCompletion", () => {
  it("adds a completion date when the date is not present", () => {
    const result = toggleHabitCompletion(baseHabit, "2025-01-10");
    expect(result.completions).toContain("2025-01-10");
  });

  it("removes a completion date when the date already exists", () => {
    const habit = { ...baseHabit, completions: ["2025-01-10"] };
    const result = toggleHabitCompletion(habit, "2025-01-10");
    expect(result.completions).not.toContain("2025-01-10");
  });

  it("does not mutate the original habit object", () => {
    const habit = { ...baseHabit, completions: ["2025-01-10"] };
    toggleHabitCompletion(habit, "2025-01-10");
    expect(habit.completions).toContain("2025-01-10");
  });

  it("does not return duplicate completion dates", () => {
    const habit = { ...baseHabit, completions: ["2025-01-10", "2025-01-10"] };
    const result = toggleHabitCompletion(habit, "2025-01-11");
    const count = result.completions.filter((d) => d === "2025-01-10").length;
    expect(count).toBe(1);
  });
});
