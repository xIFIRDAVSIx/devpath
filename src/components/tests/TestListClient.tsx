"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useProgress } from "@/hooks/useProgress";
import { FINAL_TEST, TOPIC_TESTS, WEEK_TESTS } from "@/data/tests";
import type { Test } from "@/types/tests";
import styles from "./Tests.module.css";

type View = "weeks" | "topics" | "final";
type StoredAttempt = { score: number; total: number; date: string };

function TestCard({ test, attempts }: { test: Test; attempts: StoredAttempt[] }) {
  const best = attempts.reduce<{ score: number; total: number; percent: number } | null>((current, attempt) => {
    const percent = attempt.total > 0 ? Math.round((attempt.score / attempt.total) * 100) : 0;
    return !current || percent > current.percent ? { score: attempt.score, total: attempt.total, percent } : current;
  }, null);
  return (
    <article className={styles.testCard}>
      <div className={styles.cardTop}>
        <span className={styles.cardMeta}>{test.scope === "week" ? `Неделя ${test.week}` : test.scope === "topic" ? "Тематический тест" : "Итоговый экзамен"}</span>
        <span className={styles.questionCount}>{test.questions.length} вопросов</span>
      </div>
      <h3>{test.title}</h3>
      <div className={styles.cardStats}>
        <span>Попыток: <strong>{attempts.length}</strong></span>
        <span>Лучший результат: <strong>{best ? `${best.percent}% (${best.score}/${best.total})` : "—"}</strong></span>
      </div>
      <Link className={styles.primaryButton} href={`/tests/${test.id}`}>{attempts.length ? "Пройти ещё раз" : "Начать тест"}</Link>
    </article>
  );
}

export default function TestListClient() {
  const { state, ready } = useProgress();
  const [view, setView] = useState<View>("weeks");
  const [query, setQuery] = useState("");
  const tests = view === "weeks" ? WEEK_TESTS : view === "topics" ? TOPIC_TESTS : [FINAL_TEST];
  const filtered = useMemo(() => {
    const normalized = query.toLocaleLowerCase("ru-RU").replace(/ё/g, "е").trim();
    return tests.filter((test) => !normalized || test.title.toLocaleLowerCase("ru-RU").replace(/ё/g, "е").includes(normalized));
  }, [query, tests]);

  if (!ready) return <main className={styles.page}><p className={styles.muted}>Загружаем тесты…</p></main>;
  const resultMap = state.testResults;
  const totalAttempts = Object.values(resultMap).reduce((sum, attempts) => sum + attempts.length, 0);

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <span className={styles.eyebrow}>DEVPATH · ПРОВЕРКА ЗНАНИЙ</span>
        <h1>Тесты</h1>
        <p className={styles.muted}>Проверьте знания после каждой недели, повторите отдельные темы или пройдите итоговый экзамен.</p>
        <div className={styles.overview}>
          <div><strong>{WEEK_TESTS.length}</strong><span>недельных тестов</span></div>
          <div><strong>{TOPIC_TESTS.length}</strong><span>тематических тестов</span></div>
          <div><strong>{totalAttempts}</strong><span>попыток всего</span></div>
        </div>
      </header>
      <nav className={styles.tabs} aria-label="Категории тестов">
        <button type="button" className={view === "weeks" ? styles.activeTab : styles.tab} aria-pressed={view === "weeks"} onClick={() => { setView("weeks"); setQuery(""); }}>По неделям</button>
        <button type="button" className={view === "topics" ? styles.activeTab : styles.tab} aria-pressed={view === "topics"} onClick={() => { setView("topics"); setQuery(""); }}>По темам</button>
        <button type="button" className={view === "final" ? styles.activeTab : styles.tab} aria-pressed={view === "final"} onClick={() => { setView("final"); setQuery(""); }}>Итоговый экзамен</button>
      </nav>
      {view !== "final" && <label className={styles.searchLabel}>Поиск теста<input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Например, Flexbox или React" /></label>}
      <section className={styles.grid} aria-live="polite">
        {filtered.map((test) => <TestCard key={test.id} test={test} attempts={resultMap[test.id] ?? []} />)}
        {filtered.length === 0 && <p className={styles.empty}>Ничего не найдено. Попробуйте изменить запрос.</p>}
      </section>
    </main>
  );
}
