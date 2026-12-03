"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { TASKS } from "@/data/practice";
import { useProgress } from "@/hooks/useProgress";
import type { PracticeLevel } from "@/types/practice";
import styles from "./Practice.module.css";

type StatusFilter = "all" | "unsolved" | "solved";

const LEVEL_LABELS: Record<PracticeLevel, string> = {
  beginner: "Начальный",
  intermediate: "Средний",
  advanced: "Продвинутый",
};

export default function PracticeListClient() {
  const { state, ready } = useProgress();
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<PracticeLevel | "all">("all");
  const [status, setStatus] = useState<StatusFilter>("all");

  const solvedCount = state?.solvedTasks?.length ?? 0;
  const visibleTasks = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("ru").replace(/ё/g, "е");
    return TASKS.filter((task) => {
      const matchesQuery =
        !normalized ||
        `${task.title} ${task.description} ${task.statement}`
          .toLocaleLowerCase("ru")
          .replace(/ё/g, "е")
          .includes(normalized);
      const matchesLevel = level === "all" || task.level === level;
      const isSolved = state?.solvedTasks?.includes(task.id) ?? false;
      const matchesStatus = status === "all" || (status === "solved" ? isSolved : !isSolved);
      return matchesQuery && matchesLevel && matchesStatus;
    });
  }, [query, level, status, state?.solvedTasks]);

  if (!ready)
    return (
      <main className={styles.page}>
        <p className={styles.muted}>Загружаем практические задания…</p>
      </main>
    );

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <span className={styles.eyebrow}>Практика · 12 недель</span>
        <h1 className={styles.title}>Практические задания</h1>
        <p className={styles.muted}>
          Закрепляйте темы курса на небольших задачах. Решённые задания сохраняются в вашем прогрессе.
        </p>
      </header>

      <section className={styles.panel} aria-label="Общий прогресс практики">
        <div className={styles.resultHeader}>
          <strong>Решено заданий</strong>
          <span>
            {solvedCount} из {TASKS.length}
          </span>
        </div>
        <div
          className={styles.progressTrack}
          role="progressbar"
          aria-label="Прогресс практических заданий"
          aria-valuemin={0}
          aria-valuemax={TASKS.length}
          aria-valuenow={Math.min(solvedCount, TASKS.length)}
        >
          <div
            className={styles.progressFill}
            style={{ width: `${Math.min(100, (solvedCount / TASKS.length) * 100)}%` }}
          />
        </div>
      </section>

      <section className={styles.toolbar} aria-label="Фильтры заданий">
        <input
          className={styles.search}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Найти задание…"
          aria-label="Поиск практического задания"
        />
        <select
          className={styles.select}
          value={level}
          onChange={(event) => setLevel(event.target.value as PracticeLevel | "all")}
          aria-label="Фильтр по уровню"
        >
          <option value="all">Все уровни</option>
          <option value="beginner">Начальный</option>
          <option value="intermediate">Средний</option>
          <option value="advanced">Продвинутый</option>
        </select>
        <select
          className={styles.select}
          value={status}
          onChange={(event) => setStatus(event.target.value as StatusFilter)}
          aria-label="Фильтр по статусу"
        >
          <option value="all">Все статусы</option>
          <option value="unsolved">Не решено</option>
          <option value="solved">Решено</option>
        </select>
      </section>

      <div className={styles.resultHeader}>
        <h2>Каталог заданий</h2>
        <span className={styles.muted}>{visibleTasks.length} найдено</span>
      </div>
      {visibleTasks.length === 0 ? (
        <div className={styles.empty}>По выбранным фильтрам задания не найдены.</div>
      ) : (
        <section className={styles.cardGrid} aria-label="Список заданий">
          {visibleTasks.map((task) => {
            const solved = state.solvedTasks.includes(task.id);
            const attempts = Number.parseInt(state.notes[`attempts:${task.id}`] ?? "0", 10) || 0;
            return (
              <article className={styles.taskCard} key={task.id}>
                <div className={styles.cardTop}>
                  <span className={`${styles.badge} ${task.level === "advanced" ? styles.badgeAccent : ""}`}>
                    {LEVEL_LABELS[task.level]}
                  </span>
                  <span className={`${styles.badge} ${solved ? styles.badgeSuccess : ""}`}>
                    {solved ? "Решено" : "Не решено"}
                  </span>
                </div>
                <h3 className={styles.cardTitle}>{task.title}</h3>
                <p className={styles.muted}>{task.description}</p>
                <div className={styles.metaRow}>
                  <span className={styles.badge}>{task.kind === "web" ? "HTML · CSS · JS" : "JavaScript · тесты"}</span>
                  <span className={styles.badge}>Попыток: {attempts}</span>
                </div>
                <div className={styles.cardTop}>
                  <span className={styles.muted}>Уроки: {task.requiredDays.join(", ")}</span>
                  <Link className={styles.cardLink} href={`/practice/${task.id}`}>
                    Открыть задание →
                  </Link>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
}
