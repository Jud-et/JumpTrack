export type SessionLog = {
  id: string;
  userId: string;
  date: string; // ISO date
  durationMinutes?: number;
  reps?: number;
};

export type HydrationLog = {
  id: string;
  userId: string;
  date: string; // ISO date
  milliliters: number;
};

export type StretchLog = {
  id: string;
  userId: string;
  date: string; // ISO date
  routine: string;
  durationMinutes?: number;
};

export type Goal = {
  id: string;
  userId: string;
  type: "jumps" | "hydration" | "stretch";
  target: number;
  period: "daily" | "weekly" | "monthly";
};
