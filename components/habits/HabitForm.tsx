"use client";

import { useState } from "react";
import { validateHabitName } from "@/lib/validators";
import { type Habit } from "@/types";

type Props = {
  onSave: (data: { name: string; description: string }) => void;
  onCancel: () => void;
  initial?: Pick<Habit, "name" | "description">;
};

export default function HabitForm({ onSave, onCancel, initial }: Props) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validation = validateHabitName(name);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }
    setError(null);
    onSave({ name: validation.value, description: description.trim() });
  }

  return (
    <form
      data-testid="habit-form"
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 bg-[#ffdad6] border border-[#ba1a1a]/20 text-[#ba1a1a] px-4 py-3 rounded-lg text-sm"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="shrink-0">
            <circle cx="7" cy="7" r="6.5" stroke="#ba1a1a" strokeWidth="1.2"/>
            <path d="M7 4.5v3M7 9.5v.5" stroke="#ba1a1a" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
          {error}
        </div>
      )}

      <div className="space-y-1">
        <label
          htmlFor="habit-name"
          className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#404040]"
        >
          Name
        </label>
        <input
          id="habit-name"
          type="text"
          data-testid="habit-name-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Morning Meditation"
          className="w-full px-4 py-3 bg-[#fafafa] border border-[#e5e5e5] rounded-lg text-sm text-[#0a0a0a] placeholder:text-[#909090] focus:outline-none focus:border-[#1a1a1a] transition-colors"
        />
      </div>

      <div className="space-y-1">
        <label
          htmlFor="habit-description"
          className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#404040]"
        >
          Description
        </label>
        <textarea
          id="habit-description"
          data-testid="habit-description-input"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Briefly describe the intention…"
          rows={3}
          className="w-full px-4 py-3 bg-[#fafafa] border border-[#e5e5e5] rounded-lg text-sm text-[#0a0a0a] placeholder:text-[#909090] focus:outline-none focus:border-[#1a1a1a] transition-colors resize-none"
        />
      </div>

      <div className="space-y-1">
        <label
          htmlFor="habit-frequency"
          className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#404040]"
        >
          Frequency
        </label>
        <select
          id="habit-frequency"
          data-testid="habit-frequency-select"
          defaultValue="daily"
          className="w-full px-4 py-3 bg-[#fafafa] border border-[#e5e5e5] rounded-lg text-sm text-[#0a0a0a] focus:outline-none focus:border-[#1a1a1a] transition-colors appearance-none"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23404040' d='M6 8L1 3h10z'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center" }}
        >
          <option value="daily">Daily Only</option>
        </select>
      </div>

      <div className="flex gap-3 pt-1">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-4 py-2.5 border border-[#e5e5e5] hover:border-[#1a1a1a] rounded-lg text-sm font-medium text-[#0a0a0a] transition-colors bg-white"
        >
          Cancel
        </button>
        <button
          type="submit"
          data-testid="habit-save-button"
          className="flex-1 px-4 py-2.5 bg-[#0a0a0a] hover:bg-[#222] text-white rounded-lg text-sm font-semibold transition-colors"
        >
          Save habit
        </button>
      </div>
    </form>
  );
}
