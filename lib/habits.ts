import { type Habit } from "@/types";

export function toggleHabitCompletion(habit: Habit, date: string): Habit {
  const exists = habit.completions.includes(date);

  const updatedCompletions = exists
    ? habit.completions.filter((d: string) => d !== date)
    : [...habit.completions, date];

  // Deduplicate just in case
  const deduped = [...new Set(updatedCompletions)];

  return { ...habit, completions: deduped };
}
