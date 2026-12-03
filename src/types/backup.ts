import type { UserState } from "@/types";

export interface BackupSummary {
  completedLessons: number;
  learnedTerms: number;
  solvedTasks: number;
  testsTaken: number;
  interviewAnswers: number;
  exportedAt: string | null;
  warnings: number;
}

export interface BackupEnvelope {
  app: "devpath";
  exportedAt: string;
  schemaVersion: number;
  state: UserState;
}

export type ParseBackupResult =
  | { ok: true; state: UserState; summary: BackupSummary }
  | { ok: false; error: string };
