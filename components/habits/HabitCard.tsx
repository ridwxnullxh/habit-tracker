"use client";

import { useState } from "react";
import { getHabitSlug } from "@/lib/slug";
import { calculateCurrentStreak } from "@/lib/streaks";
import { toggleHabitCompletion } from "@/lib/habits";
import { saveHabit, deleteHabit } from "@/lib/storage";
import { type Habit } from "@/types";
import HabitForm from "./HabitForm";

type Props = {
  habit: Habit;
  onUpdate: (habit: Habit) => void;
  onDelete: (id: string) => void;
};

export default function HabitCard({ habit, onUpdate, onDelete }: Props) {
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const slug = getHabitSlug(habit.name);
  const today = new Date().toISOString().split("T")[0];
  const streak = calculateCurrentStreak(habit.completions, today);
  const isCompletedToday = habit.completions.includes(today);

  function handleToggle() {
    const updated = toggleHabitCompletion(habit, today);
    saveHabit(updated);
    onUpdate(updated);
  }

  function handleEdit(data: { name: string; description: string }) {
    const updated: Habit = {
      ...habit,
      name: data.name,
      description: data.description,
    };
    saveHabit(updated);
    onUpdate(updated);
    setEditing(false);
  }

  function handleDelete() {
    deleteHabit(habit.id);
    onDelete(habit.id);
  }

  if (editing) {
    return (
      <div
        data-testid={`habit-card-${slug}`}
        className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm"
      >
        <h3 className="font-semibold text-gray-800 mb-4">Edit habit</h3>
        <HabitForm
          initial={{ name: habit.name, description: habit.description }}
          onSave={handleEdit}
          onCancel={() => setEditing(false)}
        />
      </div>
    );
  }

  if (confirmDelete) {
    return (
      <div
        data-testid={`habit-card-${slug}`}
        className="bg-white border border-red-200 rounded-2xl p-5 shadow-sm"
      >
        <p className="text-sm text-gray-700 mb-4">
          Are you sure you want to delete{" "}
          <span className="font-semibold">{habit.name}</span>? This cannot be
          undone.
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => setConfirmDelete(false)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm
                       font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            data-testid="confirm-delete-button"
            onClick={handleDelete}
            className="flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white
                       rounded-lg text-sm font-medium transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid={`habit-card-${slug}`}
      className={`bg-white border rounded-2xl p-5 shadow-sm transition-all ${
        isCompletedToday
          ? "border-emerald-300 bg-emerald-50"
          : "border-gray-200"
      }`}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3
            className={`font-semibold text-gray-900 truncate ${
              isCompletedToday ? "line-through text-gray-400" : ""
            }`}
          >
            {habit.name}
          </h3>
          {habit.description && (
            <p className="text-sm text-gray-500 mt-0.5 truncate">
              {habit.description}
            </p>
          )}
        </div>

        {/* Streak badge */}
        <div
          data-testid={`habit-streak-${slug}`}
          className="flex items-center gap-1 bg-amber-50 border border-amber-200
                     px-2.5 py-1 rounded-full shrink-0"
        >
          <span className="text-sm">🔥</span>
          <span className="text-xs font-semibold text-amber-700">{streak}</span>
        </div>
      </div>

      {/* Bottom row */}
      <div className="flex items-center justify-between mt-4">
        <button
          data-testid={`habit-complete-${slug}`}
          onClick={handleToggle}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
                      transition-colors ${
                        isCompletedToday
                          ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
        >
          <span>{isCompletedToday ? "✅" : "⬜"}</span>
          <span>{isCompletedToday ? "Done today" : "Mark done"}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            data-testid={`habit-edit-${slug}`}
            onClick={() => setEditing(true)}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100
                       rounded-lg transition-colors text-sm"
            aria-label={`Edit ${habit.name}`}
          >
            ✏️
          </button>
          <button
            data-testid={`habit-delete-${slug}`}
            onClick={() => setConfirmDelete(true)}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50
                       rounded-lg transition-colors text-sm"
            aria-label={`Delete ${habit.name}`}
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}
