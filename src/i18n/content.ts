import type { Lesson } from "@/types";
import { WEEKS } from "@/data/curriculum/outline";
import { topicsEn, weekTitlesEn } from "@/data/translations/en/outline";
import { topicsUz, weekTitlesUz } from "@/data/translations/uz/outline";
import { lessonsEn } from "@/data/translations/en/lessons";
import { lessonsUz } from "@/data/translations/uz/lessons";
import type { Lang } from "./types";

/**
 * Перевод урока хранится отдельно и накладывается на русский оригинал.
 * Достаточно указать только переведённые поля; массивы (theory, examples, interview и т. д.) задаются целиком.
 * В newTerms поле ru содержит перевод термина на язык интерфейса, а в interview поле ru содержит вопрос на языке интерфейса.
 */
export type LessonOverlay = Partial<Lesson>;

const LESSON_OVERLAYS: Record<Lang, Partial<Record<number, LessonOverlay>>> = { ru: {}, en: lessonsEn, uz: lessonsUz };

const TOPICS: Record<Lang, string[][] | null> = { ru: null, en: topicsEn, uz: topicsUz };
const WEEK_TITLES: Record<Lang, string[] | null> = { ru: null, en: weekTitlesEn, uz: weekTitlesUz };

export function localizeLesson(lesson: Lesson, lang: Lang): Lesson {
  const overlay = LESSON_OVERLAYS[lang][lesson.day];
  return overlay ? { ...lesson, ...overlay } : lesson;
}

export function isLessonTranslated(day: number, lang: Lang): boolean {
  return lang === "ru" || Boolean(LESSON_OVERLAYS[lang][day]);
}

export function topicTitle(day: number, lang: Lang): string {
  const weekIndex = Math.floor((day - 1) / 7);
  const topicIndex = (day - 1) % 7;
  return TOPICS[lang]?.[weekIndex]?.[topicIndex] ?? WEEKS[weekIndex].topics[topicIndex];
}

export function weekTitle(week: number, lang: Lang): string {
  return WEEK_TITLES[lang]?.[week - 1] ?? WEEKS[week - 1].title;
}
