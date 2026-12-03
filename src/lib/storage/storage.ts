import type { UserState } from "@/types";

export const SCHEMA_VERSION = 1;
const KEY = "devpath:state";

export const emptyState = (): UserState => ({
  schemaVersion: SCHEMA_VERSION, completedLessons: [], learnedTerms: [], favoriteTerms: [],
  favoriteSnippets: [], solvedTasks: [], testResults: {}, interviewHistory: [], notes: {}, activityLog: [],
});

/** Контракт хранилища. Позже появится ApiStorage (NestJS + PostgreSQL) с тем же интерфейсом. */
export interface StorageService {
  load(): UserState;
  save(state: UserState): void;
  exportJson(): string;
  importJson(raw: string): UserState;
}

function migrate(data: Partial<UserState>): UserState {
  // Здесь добавляются миграции по schemaVersion. Недостающие поля заполняются значениями по умолчанию.
  return { ...emptyState(), ...data, schemaVersion: SCHEMA_VERSION };
}

function validate(data: unknown): Partial<UserState> {
  if (typeof data !== "object" || data === null) throw new Error("Файл не содержит объект прогресса.");
  const d = data as Record<string, unknown>;
  if (typeof d.schemaVersion !== "number") throw new Error("Нет поля schemaVersion: это не файл DEVPATH.");
  if (!Array.isArray(d.completedLessons)) throw new Error("Поле completedLessons повреждено.");
  return d as Partial<UserState>;
}

export const localStorageService: StorageService = {
  load() {
    if (typeof window === "undefined") return emptyState();
    try {
      const raw = window.localStorage.getItem(KEY);
      return raw ? migrate(JSON.parse(raw)) : emptyState();
    } catch {
      return emptyState();
    }
  },
  save(state) {
    try { window.localStorage.setItem(KEY, JSON.stringify(state)); }
    catch { console.error("Не удалось сохранить прогресс: хранилище заполнено или недоступно."); }
  },
  exportJson() { return JSON.stringify(this.load(), null, 2); },
  importJson(raw) {
    const state = migrate(validate(JSON.parse(raw)));
    this.save(state);
    return state;
  },
};
