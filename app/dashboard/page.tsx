"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSession, getHabitsByUser } from "@/lib/storage";
import { logOutUser } from "@/lib/auth";
import { saveHabit } from "@/lib/storage";
import { type Session } from "@/types";
import { type Habit } from "@/types";
import HabitList from "@/components/habits/HabitList";
import HabitForm from "@/components/habits/HabitForm";

export default function DashboardPage() {
  const router = useRouter();
  const [session, setSession] = useState<Session | null>(null);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [checked, setChecked] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const s = getSession();
    if (!s) {
      router.replace("/login");
      return;
    }
    setSession(s);
    setHabits(getHabitsByUser(s.userId));
    setChecked(true);
  }, [router]);

  function handleLogout() {
    logOutUser();
    router.replace("/login");
  }

  function handleCreate(data: { name: string; description: string }) {
    if (!session) return;

    const newHabit: Habit = {
      id: crypto.randomUUID(),
      userId: session.userId,
      name: data.name,
      description: data.description,
      frequency: "daily",
      createdAt: new Date().toISOString(),
      completions: [],
    };

    saveHabit(newHabit);
    setHabits((prev) => [...prev, newHabit]);
    setShowForm(false);
  }

  function handleUpdate(updated: Habit) {
    setHabits((prev) => prev.map((h) => (h.id === updated.id ? updated : h)));
  }

  function handleDelete(id: string) {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  }

  if (!checked) return null;

  return (
    <main data-testid="dashboard-page" className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">✅</span>
            <h1 className="font-bold text-gray-900">Habit Tracker</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500 hidden sm:block">
              {session?.email}
            </span>
            <button
              data-testid="auth-logout-button"
              onClick={handleLogout}
              className="text-sm text-red-500 hover:text-red-700 font-medium transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">My Habits</h2>
            <p className="text-sm text-gray-500 mt-0.5">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
          {!showForm && (
            <button
              data-testid="create-habit-button"
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700
                         text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
            >
              <span>+</span>
              <span>New habit</span>
            </button>
          )}
        </div>

        {/* Create form */}
        {showForm && (
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm mb-6">
            <h3 className="font-semibold text-gray-800 mb-4">
              Create new habit
            </h3>
            <HabitForm
              onSave={handleCreate}
              onCancel={() => setShowForm(false)}
            />
          </div>
        )}

        {/* Habit list */}
        <HabitList
          habits={habits}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      </div>
    </main>
  );
}
