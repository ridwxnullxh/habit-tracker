export const STORAGE_KEYS = {
  USERS: "habit-tracker-users",
  SESSION: "habit-tracker-session",
  HABITS: "habit-tracker-habits",
} as const;

export const HABIT_NAME_MAX_LENGTH = 60;

export const FREQUENCY_OPTIONS = ["daily"] as const;
export type Frequency = (typeof FREQUENCY_OPTIONS)[number];
