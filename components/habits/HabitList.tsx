"use client";

import { type Habit } from "@/types";
import HabitCard from "./HabitCard";

type Props = {
  habits: Habit[];
  onUpdate: (habit: Habit) => void;
  onDelete: (id: string) => void;
};

export default function HabitList({ habits, onUpdate, onDelete }: Props) {
  if (habits.length === 0) {
    return (
      <div data-testid="empty-state" className="text-center py-16">
        <div className="text-5xl mb-4">🌱</div>
        <h2 className="text-xl font-semibold text-gray-700 mb-2">
          No habits yet
        </h2>
        <p className="text-gray-400 text-sm">
          Create your first habit to get started
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {habits.map((habit) => (
        <HabitCard
          key={habit.id}
          habit={habit}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
