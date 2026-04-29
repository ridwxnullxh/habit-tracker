import { type User, type Session } from "@/types/auth";
import { type Habit } from "@/types";

const KEYS = {
  users: "habit-tracker-users",
  session: "habit-tracker-session",
  habits: "habit-tracker-habits",
};

// ─── Users ───────────────────────────────────────────
export function getUsers(): User[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(KEYS.users);
  return data ? JSON.parse(data) : [];
}

export function saveUsers(users: User[]): void {
  localStorage.setItem(KEYS.users, JSON.stringify(users));
}

// ─── Session ─────────────────────────────────────────
export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  const data = localStorage.getItem(KEYS.session);
  return data ? JSON.parse(data) : null;
}

export function saveSession(session: Session): void {
  localStorage.setItem(KEYS.session, JSON.stringify(session));
}

export function clearSession(): void {
  localStorage.removeItem(KEYS.session);
}

// ─── Habits ──────────────────────────────────────────
export function getHabits(): Habit[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(KEYS.habits);
  return data ? JSON.parse(data) : [];
}

export function saveHabits(habits: Habit[]): void {
  localStorage.setItem(KEYS.habits, JSON.stringify(habits));
}

export function getHabitsByUser(userId: string): Habit[] {
  return getHabits().filter((h) => h.userId === userId);
}

export function saveHabit(habit: Habit): void {
  const habits = getHabits();
  const exists = habits.find((h) => h.id === habit.id);
  if (exists) {
    saveHabits(habits.map((h) => (h.id === habit.id ? habit : h)));
  } else {
    saveHabits([...habits, habit]);
  }
}

export function deleteHabit(habitId: string): void {
  const habits = getHabits();
  saveHabits(habits.filter((h) => h.id !== habitId));
}
