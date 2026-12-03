"use client";
import Link from "next/link";
import { useProgress } from "@/hooks/useProgress";
import { dayTitle } from "@/data/curriculum/outline";
import ProgressBar from "@/components/ui/ProgressBar";
import ActivityCalendar from "@/components/charts/ActivityCalendar";
import type { ActivityEntry } from "@/types";
import styles from "./dashboard.module.css";

const TOTAL_DAYS = 84;

const TYPE_LABEL: Record<ActivityEntry["type"], string> = {
  lesson: "Завершён урок",
  term: "Выучен термин",
  task: "Решено задание",
  test: "Пройден тест",
  interview: "Ответ на собеседовании",
};

function describe(e: ActivityEntry): string {
  if (e.type === "lesson") {
    const day = Number(e.ref);
    return day >= 1 && day <= TOTAL_DAYS ? `${TYPE_LABEL.lesson}: день ${day}. ${dayTitle(day)}` : TYPE_LABEL.lesson;
  }
  return `${TYPE_LABEL[e.type]}: ${e.ref}`;
}

export default function DashboardPage() {
  const { state, ready, currentDay } = useProgress();
  const done = state.completedLessons.length;
  const week = Math.ceil(currentDay / 7);
  const percent = (done / TOTAL_DAYS) * 100;
  const recent = [...state.activityLog].reverse().slice(0, 5);

  return (
    <>
      <h1>Ваш путь к Junior Frontend</h1>
      <p className={styles.sub}>12 недель, 84 урока. Один урок в день.</p>

      <section className={styles.hero}>
        <div>
          <h2>{done === 0 ? "Начните с первого урока" : `Продолжите: день ${currentDay}`}</h2>
          <p className={styles.sub}>Неделя {week} из 12</p>
          <Link href={`/lessons/${currentDay}`} className={styles.cta}>
            {done === 0 ? "Начать обучение" : "Продолжить обучение"}
          </Link>
        </div>
        <div className={styles.progressBox}>
          <strong>{ready ? Math.round(percent) : 0}%</strong>
          <ProgressBar value={percent} label="Общий прогресс обучения" />
          <span className={styles.sub}>
            {done} из {TOTAL_DAYS} уроков
          </span>
        </div>
      </section>

      <section className={styles.stats}>
        <Stat label="Выучено терминов" value={state.learnedTerms.length} />
        <Stat label="Решено задач" value={state.solvedTasks.length} />
        <Stat label="Пройдено тестов" value={Object.keys(state.testResults).length} />
        <Stat label="Ответов на собеседовании" value={state.interviewHistory.length} />
      </section>

      <section className={styles.panel}>
        <h2>Календарь активности</h2>
        {ready ? <ActivityCalendar log={state.activityLog} /> : <p className={styles.sub}>Загрузка…</p>}
      </section>

      <section className={styles.panel}>
        <h2>Последняя активность</h2>
        {recent.length === 0 ? (
          <p className={styles.sub}>Пока пусто. Завершите первый урок, и он появится здесь.</p>
        ) : (
          <ul className={styles.recent}>
            {recent.map((e, i) => (
              <li key={i}>
                <span>{describe(e)}</span>
                <time>{e.date}</time>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className={styles.stat}>
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}
