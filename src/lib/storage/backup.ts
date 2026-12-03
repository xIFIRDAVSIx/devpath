import type { ActivityEntry, UserState } from "@/types";
import type { BackupEnvelope, BackupSummary, ParseBackupResult } from "@/types/backup";
import { emptyState, localStorageService, SCHEMA_VERSION } from "@/lib/storage/storage";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isValidDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function isValidIsoDate(value: unknown): value is string {
  if (
    typeof value !== "string" ||
    !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/.test(value)
  ) return false;
  return Number.isFinite(Date.parse(value));
}

function fail(error: string): ParseBackupResult {
  return { ok: false, error };
}

function requireArray(source: Record<string, unknown>, key: string): unknown[] | null {
  const value = source[key];
  if (value === undefined) return [];
  return Array.isArray(value) ? value : null;
}

function requireRecord(source: Record<string, unknown>, key: string): Record<string, unknown> | null {
  const value = source[key];
  if (value === undefined) return {};
  return isRecord(value) ? value : null;
}

function setRecordValue<T>(target: Record<string, T>, key: string, value: T): void {
  Object.defineProperty(target, key, {
    configurable: true,
    enumerable: true,
    writable: true,
    value,
  });
}

function uniqueStrings(values: unknown[], warnings: { count: number }): string[] {
  const result: string[] = [];
  const seen = new Set<string>();
  for (const value of values) {
    if (typeof value !== "string" || value.trim() === "" || seen.has(value)) {
      warnings.count += 1;
      continue;
    }
    seen.add(value);
    result.push(value);
  }
  return result;
}

function sanitizeActivity(value: unknown, warnings: { count: number }): ActivityEntry | null {
  if (!isRecord(value)) return null;
  const validTypes: ActivityEntry["type"][] = ["lesson", "term", "task", "test", "interview"];
  if (
    !isValidDate(value.date) ||
    typeof value.ref !== "string" ||
    value.ref.trim() === "" ||
    typeof value.type !== "string" ||
    !validTypes.includes(value.type as ActivityEntry["type"])
  ) {
    warnings.count += 1;
    return null;
  }
  return {
    date: value.date,
    type: value.type as ActivityEntry["type"],
    ref: value.ref,
  };
}

function summarize(state: UserState, exportedAt: string | null, warnings: number): BackupSummary {
  return {
    completedLessons: state.completedLessons.length,
    learnedTerms: state.learnedTerms.length,
    solvedTasks: state.solvedTasks.length,
    testsTaken: Object.values(state.testResults).filter((attempts) => attempts.length > 0).length,
    interviewAnswers: state.interviewHistory.length,
    exportedAt,
    warnings,
  };
}

/** Создаёт переносимую резервную копию DEVPATH в формате JSON. */
export function exportBackup(state: UserState): string {
  const envelope: BackupEnvelope = {
    app: "devpath",
    exportedAt: new Date().toISOString(),
    schemaVersion: SCHEMA_VERSION,
    state,
  };
  return JSON.stringify(envelope, null, 2);
}

/**
 * Проверяет резервную копию и нормализует её к текущей структуре UserState.
 * Отсутствующие поля заполняются из emptyState(); повреждённые отдельные записи
 * пропускаются и учитываются в summary.warnings.
 */
export function parseBackup(raw: string): ParseBackupResult {
  if (raw.trim() === "") return fail("Файл пуст. Выбери JSON-файл с резервной копией DEVPATH.");

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw) as unknown;
  } catch {
    return fail("Не удалось прочитать JSON. Проверь, что файл не повреждён и содержит корректный JSON.");
  }

  if (!isRecord(parsed)) return fail("Неверный формат файла: ожидался объект JSON.");

  const isEnvelope = "app" in parsed || "state" in parsed || "exportedAt" in parsed;
  let sourceState: unknown = parsed;
  let fileSchemaVersion: unknown;
  let exportedAt: string | null = null;

  if (isEnvelope) {
    if (parsed.app !== "devpath") {
      return fail("Это не резервная копия DEVPATH: поле app должно содержать значение «devpath».");
    }
    sourceState = parsed.state;
    fileSchemaVersion = parsed.schemaVersion;
    if (parsed.exportedAt !== undefined) {
      if (isValidIsoDate(parsed.exportedAt)) exportedAt = parsed.exportedAt;
      else return fail("В резервной копии указана некорректная дата экспорта.");
    }
  } else {
    fileSchemaVersion = parsed.schemaVersion;
  }

  if (!isFiniteNumber(fileSchemaVersion) || !Number.isInteger(fileSchemaVersion) || fileSchemaVersion < 1) {
    return fail("Не удалось определить версию структуры данных резервной копии.");
  }
  if (fileSchemaVersion > SCHEMA_VERSION) {
    return fail(
      `Этот файл создан более новой версией DEVPATH (схема ${fileSchemaVersion}). Текущая версия поддерживает схему не выше ${SCHEMA_VERSION}. Обнови приложение и повтори импорт.`,
    );
  }
  if (!isRecord(sourceState)) return fail("В файле отсутствует корректный объект state с данными прогресса.");

  const innerSchemaVersion = sourceState.schemaVersion;
  if (innerSchemaVersion !== undefined) {
    if (!isFiniteNumber(innerSchemaVersion) || !Number.isInteger(innerSchemaVersion) || innerSchemaVersion < 1) {
      return fail("Поле schemaVersion внутри данных имеет неверный формат.");
    }
    if (innerSchemaVersion > SCHEMA_VERSION) {
      return fail(
        `Данные созданы более новой версией DEVPATH (схема ${innerSchemaVersion}). Текущая версия поддерживает схему не выше ${SCHEMA_VERSION}.`,
      );
    }
  }

  const defaults = emptyState();
  const warnings = { count: 0 };

  const completedRaw = requireArray(sourceState, "completedLessons");
  const learnedRaw = requireArray(sourceState, "learnedTerms");
  const favoriteTermsRaw = requireArray(sourceState, "favoriteTerms");
  const favoriteSnippetsRaw = requireArray(sourceState, "favoriteSnippets");
  const solvedRaw = requireArray(sourceState, "solvedTasks");
  const interviewRaw = requireArray(sourceState, "interviewHistory");
  const activityRaw = requireArray(sourceState, "activityLog");
  const testResultsRaw = requireRecord(sourceState, "testResults");
  const notesRaw = requireRecord(sourceState, "notes");

  const invalidCollection = [
    ["completedLessons", completedRaw],
    ["learnedTerms", learnedRaw],
    ["favoriteTerms", favoriteTermsRaw],
    ["favoriteSnippets", favoriteSnippetsRaw],
    ["solvedTasks", solvedRaw],
    ["interviewHistory", interviewRaw],
    ["activityLog", activityRaw],
    ["testResults", testResultsRaw],
    ["notes", notesRaw],
  ].find(([, value]) => value === null);

  if (invalidCollection) {
    return fail(`Поле «${String(invalidCollection[0])}» имеет неверный тип. Файл не импортирован.`);
  }

  const completedLessons: number[] = [];
  const seenLessons = new Set<number>();
  for (const lesson of completedRaw ?? []) {
    if (!isFiniteNumber(lesson) || !Number.isInteger(lesson) || lesson < 1 || lesson > 84 || seenLessons.has(lesson)) {
      warnings.count += 1;
      continue;
    }
    seenLessons.add(lesson);
    completedLessons.push(lesson);
  }

  const learnedTerms = uniqueStrings(learnedRaw ?? [], warnings);
  const favoriteTerms = uniqueStrings(favoriteTermsRaw ?? [], warnings);
  const favoriteSnippets = uniqueStrings(favoriteSnippetsRaw ?? [], warnings);
  const solvedTasks = uniqueStrings(solvedRaw ?? [], warnings);

  const testResults: UserState["testResults"] = {};
  for (const [testId, attemptsValue] of Object.entries(testResultsRaw ?? {})) {
    if (testId.trim() === "" || !Array.isArray(attemptsValue)) {
      warnings.count += 1;
      continue;
    }
    const attempts: UserState["testResults"][string] = [];
    for (const attempt of attemptsValue) {
      if (
        !isRecord(attempt) ||
        !isFiniteNumber(attempt.score) ||
        !isFiniteNumber(attempt.total) ||
        attempt.score < 0 ||
        attempt.total <= 0 ||
        attempt.score > attempt.total ||
        !isValidDate(attempt.date)
      ) {
        warnings.count += 1;
        continue;
      }
      attempts.push({ score: attempt.score, total: attempt.total, date: attempt.date });
    }
    setRecordValue(testResults, testId, attempts);
  }

  const interviewHistory: UserState["interviewHistory"] = [];
  for (const attempt of interviewRaw ?? []) {
    if (
      !isRecord(attempt) ||
      typeof attempt.questionId !== "string" ||
      attempt.questionId.trim() === "" ||
      !isFiniteNumber(attempt.score) ||
      attempt.score < 0 ||
      attempt.score > 10 ||
      !isValidDate(attempt.date)
    ) {
      warnings.count += 1;
      continue;
    }
    interviewHistory.push({
      questionId: attempt.questionId,
      score: attempt.score,
      date: attempt.date,
    });
  }

  const notes: UserState["notes"] = {};
  for (const [key, value] of Object.entries(notesRaw ?? {})) {
    if (key.trim() === "" || typeof value !== "string") {
      warnings.count += 1;
      continue;
    }
    setRecordValue(notes, key, value);
  }

  const activityLog: ActivityEntry[] = [];
  for (const entry of activityRaw ?? []) {
    const sanitized = sanitizeActivity(entry, warnings);
    if (sanitized) activityLog.push(sanitized);
  }

  const state: UserState = {
    ...defaults,
    schemaVersion: SCHEMA_VERSION,
    completedLessons,
    learnedTerms,
    favoriteTerms,
    favoriteSnippets,
    solvedTasks,
    testResults,
    interviewHistory,
    notes,
    activityLog,
  };

  return { ok: true, state, summary: summarize(state, exportedAt, warnings.count) };
}

/** Возвращает приблизительный размер данных, полученных через существующий storage service, в КБ. */
export function getStorageInfo(): number {
  try {
    const exported: unknown = localStorageService.exportJson();
    const serialized = typeof exported === "string" ? exported : JSON.stringify(exported ?? "");
    return new TextEncoder().encode(serialized).byteLength / 1024;
  } catch {
    return 0;
  }
}
