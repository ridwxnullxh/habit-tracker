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
      <div data-testid="empty-state" className="flex flex-col items-center py-14">
        {/* Dashed circle */}
        <div className="w-16 h-16 rounded-full border-2 border-dashed border-[#d0d0d0] flex items-center justify-center mb-5">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M10 4v12M4 10h12" stroke="#c0c0c0" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
        </div>

        <h2
          className="text-[1.6rem] font-normal text-[#0a0a0a] mb-2"
          style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
        >
          No habits yet
        </h2>
        <p className="text-sm text-[#909090] text-center max-w-[220px] leading-relaxed">
          Add your first habit to get started on your journey.
        </p>

        {/* Quote card */}
        <div className="mt-10 w-full max-w-sm bg-[#fafafa] border border-[#e5e5e5] rounded-2xl p-5">
          <p
            className="text-base font-normal text-[#0a0a0a] leading-relaxed mb-4"
            style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
          >
            &ldquo;Discipline is the bridge between goals and accomplishment.&rdquo;
          </p>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#0a0a0a] flex items-center justify-center shrink-0">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <circle cx="7" cy="5" r="2.5" stroke="white" strokeWidth="1.2"/>
                <path d="M2 12c0-2.761 2.239-4 5-4s5 1.239 5 4" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#909090]">
              Jim Rohn
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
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
