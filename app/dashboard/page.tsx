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
  const [activeTab, setActiveTab] = useState<"rituals" | "insights" | "profile">("rituals");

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

  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  // Simple weekly insights
  const totalCompletions = habits.reduce(
    (sum, h) => sum + h.completions.length,
    0
  );
  const weekTotal = habits.length * 7;
  const completionRate =
    weekTotal > 0 ? Math.round((totalCompletions / weekTotal) * 100) : 0;
  const maxStreak = habits.reduce((max, h) => Math.max(max, h.completions.length), 0);

  return (
    <main
      data-testid="dashboard-page"
      className="min-h-screen bg-white flex flex-col"
    >
      {/* Header */}
      <header className="flex items-center justify-between px-5 py-4 border-b border-[#e5e5e5] bg-white">
        <div className="flex items-center gap-2">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <circle cx="9" cy="9" r="8" stroke="#0a0a0a" strokeWidth="1.5" />
            <path d="M5.5 9.5l2.5 2.5 4.5-5" stroke="#0a0a0a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span
            className="text-sm font-semibold text-[#0a0a0a]"
            style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
          >
            Habit Tracker
          </span>
        </div>
        <button
          data-testid="auth-logout-button"
          onClick={handleLogout}
          className="text-sm text-[#404040] hover:text-[#0a0a0a] transition-colors"
        >
          Logout
        </button>
      </header>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto pb-24">
        <div className="max-w-md mx-auto px-5 pt-6">

          {/* Page heading */}
          <div className="flex items-start justify-between mb-5">
            <div>
              <h1
                className="text-[2rem] font-normal text-[#0a0a0a] leading-tight"
                style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
              >
                My Habits
              </h1>
              <p className="text-sm text-[#909090] mt-0.5">{formattedDate}</p>
            </div>
            {!showForm && (
              <button
                data-testid="create-habit-button"
                onClick={() => setShowForm(true)}
                className="flex items-center gap-1.5 bg-[#0a0a0a] hover:bg-[#222] text-white px-4 py-2 rounded-full text-sm font-semibold transition-colors shrink-0 mt-1"
              >
                <span aria-hidden="true">+</span>
                <span>New habit</span>
              </button>
            )}
          </div>

          {/* Create form */}
          {showForm && (
            <div className="bg-white border border-[#e5e5e5] rounded-2xl p-6 mb-4">
              <p
                className="text-base font-normal text-[#0a0a0a] mb-4"
                style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
              >
                Create new habit
              </p>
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

          {/* Weekly insights section — only show when there are habits */}
          {habits.length > 0 && (
            <div className="mt-8">
              <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#909090] mb-3">
                Weekly Insights
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#fafafa] border border-[#e5e5e5] rounded-2xl p-5">
                  <p
                    className="text-[2.2rem] font-normal text-[#0a0a0a] leading-none mb-1"
                    style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
                  >
                    {completionRate}%
                  </p>
                  <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#909090]">
                    Completion rate
                  </p>
                </div>
                <div className="bg-[#0a0a0a] rounded-2xl p-5">
                  <p
                    className="text-[2.2rem] font-normal text-white leading-none mb-1"
                    style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
                  >
                    {maxStreak}
                  </p>
                  <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-white/50">
                    Streak record
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom nav bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#e5e5e5] flex justify-around items-center px-5 py-3 z-50">
        {/* Rituals */}
        <button
          onClick={() => setActiveTab("rituals")}
          className="flex flex-col items-center gap-1 group"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" className={activeTab === "rituals" ? "text-[#0a0a0a]" : "text-[#909090]"}>
            <rect x="2" y="3" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.4"/>
            <path d="M2 7h16" stroke="currentColor" strokeWidth="1.4"/>
            <path d="M6 11h8M6 14h5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
          <span className={`text-[10px] font-bold tracking-[0.1em] uppercase ${activeTab === "rituals" ? "text-[#0a0a0a]" : "text-[#909090]"}`}>
            Rituals
          </span>
          {activeTab === "rituals" && (
            <div className="w-6 h-[2px] bg-[#0a0a0a] rounded-full" />
          )}
        </button>

        {/* Insights */}
        <button
          onClick={() => setActiveTab("insights")}
          className="flex flex-col items-center gap-1"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" className={activeTab === "insights" ? "text-[#0a0a0a]" : "text-[#909090]"}>
            <rect x="2" y="2" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.4"/>
            <path d="M6 14l3-4 3 2 3-6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className={`text-[10px] font-bold tracking-[0.1em] uppercase ${activeTab === "insights" ? "text-[#0a0a0a]" : "text-[#909090]"}`}>
            Insights
          </span>
          {activeTab === "insights" && (
            <div className="w-6 h-[2px] bg-[#0a0a0a] rounded-full" />
          )}
        </button>

        {/* Profile */}
        <button
          onClick={() => setActiveTab("profile")}
          className="flex flex-col items-center gap-1"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" className={activeTab === "profile" ? "text-[#0a0a0a]" : "text-[#909090]"}>
            <circle cx="10" cy="7" r="3.5" stroke="currentColor" strokeWidth="1.4"/>
            <path d="M3 18c0-3.866 3.134-6 7-6s7 2.134 7 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
          </svg>
          <span className={`text-[10px] font-bold tracking-[0.1em] uppercase ${activeTab === "profile" ? "text-[#0a0a0a]" : "text-[#909090]"}`}>
            Profile
          </span>
          {activeTab === "profile" && (
            <div className="w-6 h-[2px] bg-[#0a0a0a] rounded-full" />
          )}
        </button>
      </nav>
    </main>
  );
}
