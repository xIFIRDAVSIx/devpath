"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { UserState } from "@/types";
import { emptyState, localStorageService as storage } from "@/lib/storage/storage";

interface Ctx {
  state: UserState; ready: boolean;
  update: (fn: (s: UserState) => UserState) => void;
  completeLesson: (day: number) => void;
  isUnlocked: (day: number) => boolean;
  currentDay: number;
}
const ProgressContext = createContext<Ctx | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<UserState>(emptyState);
  const [ready, setReady] = useState(false);

  useEffect(() => { setState(storage.load()); setReady(true); }, []);

  const update = useCallback((fn: (s: UserState) => UserState) => {
    setState((prev) => { const next = fn(prev); storage.save(next); return next; });
  }, []);

  const completeLesson = useCallback((day: number) => update((s) =>
    s.completedLessons.includes(day) ? s : {
      ...s, completedLessons: [...s.completedLessons, day],
      activityLog: [...s.activityLog, { date: new Date().toISOString().slice(0, 10), type: "lesson", ref: String(day) }],
    }), [update]);

  const value = useMemo<Ctx>(() => {
    const done = new Set(state.completedLessons);
    const isUnlocked = (day: number) => day === 1 || done.has(day - 1);
    let currentDay = 1; while (done.has(currentDay) && currentDay < 84) currentDay++;
    return { state, ready, update, completeLesson, isUnlocked, currentDay };
  }, [state, ready, update, completeLesson]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): Ctx {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress нужно вызывать внутри ProgressProvider");
  return ctx;
}
