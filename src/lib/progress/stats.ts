import { WEEKS } from "@/data/curriculum/outline";
import type { UserState } from "@/types";
import type { Test } from "@/types/tests";
import type { InterviewCategory, InterviewItem } from "@/types/interview";

export interface OverallStats {
  completedLessons: number;
  totalLessons: 84;
  percent: number;
  currentDay: number;
  currentWeek: number;
  studiedDays: number;
  streak: number;
  longestStreak: number;
}

export interface WeekStats {
  week: number;
  title: string;
  completed: number;
  percent: number;
  bestTestPercent: number | null;
}

export interface ActivityWeek {
  week: number;
  startDate: string;
  endDate: string;
  label: string;
  actions: number;
}

export interface PracticeStats {
  solved: number;
}

export interface WeakCategoryStat {
  category: InterviewCategory;
  averageScore: number;
  answers: number;
}

export interface InterviewStats {
  answers: number;
  averageScore: number;
  weakestCategories: WeakCategoryStat[];
}

export interface WeakTopicRecommendation {
  kind: "topic" | "week" | "test";
  id: string;
  title: string;
  percent: number;
  lessonDays: number[];
}

const DAY_MS = 86_400_000;
const TOTAL_LESSONS = 84;
const TOTAL_WEEKS = 12;

function validDateEpochDay(value: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const timestamp = Date.parse(`${value}T00:00:00.000Z`);
  if (!Number.isFinite(timestamp)) return null;
  const normalized = new Date(timestamp).toISOString().slice(0, 10);
  return normalized === value ? Math.floor(timestamp / DAY_MS) : null;
}

function activityEpochDays(state: UserState): number[] {
  const unique = new Set<number>();
  for (const entry of state.activityLog ?? []) {
    const day = validDateEpochDay(entry.date);
    if (day !== null) unique.add(day);
  }
  return [...unique].sort((a, b) => a - b);
}

function longestConsecutiveRun(days: readonly number[]): number {
  let longest = 0;
  let current = 0;
  let previous: number | null = null;

  for (const day of days) {
    current = previous !== null && day === previous + 1 ? current + 1 : 1;
    longest = Math.max(longest, current);
    previous = day;
  }
  return longest;
}

function currentStreak(days: readonly number[], todayEpochDay: number): number {
  const set = new Set(days);
  const anchor = set.has(todayEpochDay)
    ? todayEpochDay
    : set.has(todayEpochDay - 1)
      ? todayEpochDay - 1
      : null;
  if (anchor === null) return 0;

  let count = 0;
  for (let day = anchor; set.has(day); day -= 1) count += 1;
  return count;
}

export function overall(state: UserState, now: Date = new Date()): OverallStats {
  const completedIds = new Set(
    (state.completedLessons ?? []).filter(
      (day) => Number.isInteger(day) && day >= 1 && day <= TOTAL_LESSONS,
    ),
  );
  const completedLessons = completedIds.size;
  const nextLesson = Array.from({ length: TOTAL_LESSONS }, (_, index) => index + 1)
    .find((day) => !completedIds.has(day));
  const currentDay = nextLesson ?? TOTAL_LESSONS;
  const currentWeek = Math.min(TOTAL_WEEKS, Math.ceil(currentDay / 7));

  const days = activityEpochDays(state);
  const todayEpochDay = Math.floor(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) / DAY_MS,
  );

  return {
    completedLessons,
    totalLessons: TOTAL_LESSONS,
    percent: Math.round((completedLessons / TOTAL_LESSONS) * 100),
    currentDay,
    currentWeek,
    studiedDays: days.length,
    streak: currentStreak(days, todayEpochDay),
    longestStreak: longestConsecutiveRun(days),
  };
}

function bestPercent(
  results: UserState["testResults"][string] | undefined,
): number | null {
  if (!results?.length) return null;
  const percentages = results
    .filter((result) => result.total > 0)
    .map((result) => Math.max(0, Math.min(100, (result.score / result.total) * 100)));
  return percentages.length ? Math.round(Math.max(...percentages)) : null;
}

function weekResultKeys(week: number): string[] {
  const number = String(week).padStart(2, "0");
  return [`week-${number}`, `week${number}`, `week_${number}`, `week-${week}`];
}

export function perWeek(state: UserState): WeekStats[] {
  const weeks = WEEKS as readonly { title?: string }[];
  const completedIds = new Set(state.completedLessons ?? []);
  return Array.from({ length: TOTAL_WEEKS }, (_, index) => {
    const week = index + 1;
    const firstDay = index * 7 + 1;
    const completed = Array.from({ length: 7 }, (_, dayIndex) => firstDay + dayIndex)
      .filter((day) => completedIds.has(day)).length;
    const testAttempts = weekResultKeys(week).flatMap((key) => state.testResults?.[key] ?? []);
    const title = weeks[index]?.title?.trim() || `Неделя ${String(week).padStart(2, "0")}`;

    return {
      week,
      title,
      completed,
      percent: Math.round((completed / 7) * 100),
      bestTestPercent: bestPercent(testAttempts),
    };
  });
}

function startOfUtcWeek(epochDay: number): number {
  const weekday = new Date(epochDay * DAY_MS).getUTCDay();
  const daysSinceMonday = (weekday + 6) % 7;
  return epochDay - daysSinceMonday;
}

function shortDate(epochDay: number): string {
  const date = new Date(epochDay * DAY_MS);
  const day = String(date.getUTCDate()).padStart(2, "0");
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  return `${day}.${month}`;
}

export function activityByWeek(state: UserState, now: Date = new Date()): ActivityWeek[] {
  const todayEpochDay = Math.floor(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) / DAY_MS,
  );
  const currentStart = startOfUtcWeek(todayEpochDay);
  const actionsByDate = new Map<number, number>();

  for (const entry of state.activityLog ?? []) {
    const epochDay = validDateEpochDay(entry.date);
    if (epochDay === null) continue;
    actionsByDate.set(epochDay, (actionsByDate.get(epochDay) ?? 0) + 1);
  }

  return Array.from({ length: TOTAL_WEEKS }, (_, index) => {
    const startDateEpoch = currentStart - (TOTAL_WEEKS - 1 - index) * 7;
    const endDateEpoch = startDateEpoch + 6;
    let actions = 0;
    for (let day = startDateEpoch; day <= endDateEpoch; day += 1) {
      actions += actionsByDate.get(day) ?? 0;
    }
    return {
      week: index + 1,
      startDate: new Date(startDateEpoch * DAY_MS).toISOString().slice(0, 10),
      endDate: new Date(endDateEpoch * DAY_MS).toISOString().slice(0, 10),
      label: `${shortDate(startDateEpoch)}–${shortDate(endDateEpoch)}`,
      actions,
    };
  });
}

export function practiceStats(state: UserState): PracticeStats {
  return { solved: new Set(state.solvedTasks ?? []).size };
}

export function interviewStats(
  state: UserState,
  interviewItems: readonly InterviewItem[] = [],
): InterviewStats {
  const history = state.interviewHistory ?? [];
  const answers = history.length;
  const averageScore = answers
    ? history.reduce((sum, attempt) => sum + attempt.score, 0) / answers
    : 0;

  const categoryById = new Map(interviewItems.map((item) => [item.id, item.category]));
  const grouped = new Map<InterviewCategory, number[]>();
  for (const attempt of history) {
    const category = categoryById.get(attempt.questionId);
    if (!category) continue;
    const scores = grouped.get(category) ?? [];
    scores.push(attempt.score);
    grouped.set(category, scores);
  }

  const weakestCategories = [...grouped.entries()]
    .map(([category, scores]) => ({
      category,
      averageScore: scores.reduce((sum, score) => sum + score, 0) / scores.length,
      answers: scores.length,
    }))
    .sort((a, b) => a.averageScore - b.averageScore)
    .slice(0, 3);

  return { answers, averageScore, weakestCategories };
}

function latestPercent(results: UserState["testResults"][string] | undefined): number | null {
  if (!results?.length) return null;
  const sorted = [...results].sort((a, b) => a.date.localeCompare(b.date));
  const latest = sorted[sorted.length - 1];
  if (!latest || latest.total <= 0) return null;
  return Math.max(0, Math.min(100, Math.round((latest.score / latest.total) * 100)));
}

export function weakTopics(
  state: UserState,
  testCatalog: readonly Test[] = [],
): WeakTopicRecommendation[] {
  const recommendations: WeakTopicRecommendation[] = [];
  const testsById = new Map(testCatalog.map((test) => [test.id, test]));

  for (const [testId, attempts] of Object.entries(state.testResults ?? {})) {
    const percent = latestPercent(attempts);
    if (percent === null || percent >= 70) continue;

    const normalizedId = /^week[-_]?0?(\d{1,2})$/.exec(testId);
    const test = testsById.get(testId)
      ?? (normalizedId ? testsById.get(`week-${String(Number(normalizedId[1])).padStart(2, "0")}`) : undefined);
    if (test?.scope === "topic" && test.topic) {
      const lessonDays = [...new Set(test.questions.map((question) => question.lessonDay))].sort(
        (a, b) => a - b,
      );
      recommendations.push({
        kind: "topic",
        id: testId,
        title: test.topic,
        percent,
        lessonDays,
      });
      continue;
    }

    if (test?.scope === "week" && typeof test.week === "number") {
      recommendations.push({
        kind: "week",
        id: testId,
        title: test.title || `Неделя ${test.week}`,
        percent,
        lessonDays: [],
      });
      continue;
    }

    recommendations.push({
      kind: "test",
      id: testId,
      title: test?.title || "Итоговый тест",
      percent,
      lessonDays: [],
    });
  }

  return recommendations.sort((a, b) => a.percent - b.percent);
}
