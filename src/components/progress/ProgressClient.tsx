"use client";

import { useMemo } from "react";
import { useProgress } from "@/hooks/useProgress";
import { dictionaryTerms } from "@/data/dictionary";
import { TASKS } from "@/data/practice";
import { ALL_TESTS } from "@/data/tests";
import { INTERVIEW_ITEMS } from "@/data/interview";
import ProgressSummary from "./ProgressSummary";
import WeekProgressList from "./WeekProgressList";
import ActivityWeeksChart from "./ActivityWeeksChart";
import ProgressMetricCards, { type ProgressMetric } from "./ProgressMetricCards";
import WeakTopics from "./WeakTopics";
import ActivityCalendar from "@/components/charts/ActivityCalendar";
import { activityByWeek, interviewStats, overall, perWeek, practiceStats, weakTopics } from "@/lib/progress/stats";
import styles from "./Progress.module.css";

function ProgressSkeleton() {
  return (
    <main className={styles.page} aria-busy="true" aria-label="Загрузка статистики">
      <div className={styles.skeletonHeader}>
        <span />
        <span />
      </div>
      <div className={styles.skeletonHero} />
      <div className={styles.skeletonGrid}>
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className={styles.skeletonPanel} />
    </main>
  );
}

export default function ProgressClient() {
  const { state, ready } = useProgress();

  const stats = useMemo(() => {
    if (!ready) return null;
    return {
      overall: overall(state),
      weeks: perWeek(state),
      activityWeeks: activityByWeek(state),
      practice: practiceStats(state),
      interview: interviewStats(state, INTERVIEW_ITEMS),
      weak: weakTopics(state, ALL_TESTS),
    };
  }, [ready, state]);

  if (!ready || !stats) return <ProgressSkeleton />;

  const testAttempts = Object.values(state.testResults ?? {}).flat();
  const attemptedTests = Object.values(state.testResults ?? {}).filter((attempts) => attempts.length > 0).length;
  const testAverage = testAttempts.length
    ? testAttempts.reduce((sum, attempt) => sum + (attempt.total > 0 ? (attempt.score / attempt.total) * 100 : 0), 0) /
      testAttempts.length
    : null;
  const interviewAnsweredQuestions = new Set((state.interviewHistory ?? []).map((attempt) => attempt.questionId)).size;
  const metrics: ProgressMetric[] = [
    {
      id: "terms",
      title: "Термины",
      value: `${new Set(state.learnedTerms ?? []).size} из ${dictionaryTerms.length}`,
      description: "терминов выучено",
      detail: `${new Set(state.favoriteTerms ?? []).size} в избранном`,
    },
    {
      id: "tasks",
      title: "Практические задачи",
      value: `${stats.practice.solved} из ${TASKS.length}`,
      description: "задач решено",
      detail: `${Math.round((stats.practice.solved / Math.max(1, TASKS.length)) * 100)}% библиотеки заданий`,
    },
    {
      id: "tests",
      title: "Тесты",
      value: `${attemptedTests} из ${ALL_TESTS.length}`,
      description: "тестов пройдено",
      detail: `${testAttempts.length} попыток${testAverage === null ? "" : ` · средний результат ${testAverage.toFixed(0)}%`}`,
    },
    {
      id: "interview",
      title: "Собеседование",
      value: `${stats.interview.answers}`,
      description: "ответов отправлено",
      detail: `${interviewAnsweredQuestions} уникальных вопросов · средняя оценка ${stats.interview.answers ? `${stats.interview.averageScore.toFixed(1)}/10` : "—"}`,
    },
  ];

  const hasAnyActivity = (state.activityLog ?? []).length > 0;
  const hasAnyProgress =
    stats.overall.completedLessons > 0 ||
    stats.practice.solved > 0 ||
    stats.interview.answers > 0 ||
    testAttempts.length > 0 ||
    new Set(state.learnedTerms ?? []).size > 0 ||
    hasAnyActivity;

  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>DEVPATH · АНАЛИТИКА ОБУЧЕНИЯ</p>
          <h1>Твой прогресс</h1>
          <p className={styles.lead}>Следи за темпом обучения, результатами и темами, которые стоит повторить.</p>
        </div>
        <div className={styles.headerBadge}>
          <span aria-hidden="true">↗</span> 12 недель · 84 дня
        </div>
      </header>

      {!hasAnyProgress && (
        <section className={styles.welcomeCard} role="status">
          <span className={styles.welcomeIcon} aria-hidden="true">
            ✦
          </span>
          <div>
            <h2>Твой путь начинается здесь</h2>
            <p>
              Пока нет сохранённой активности. Заверши первый урок, выучи термин или пройди тест — здесь появится
              подробная статистика.
            </p>
          </div>
          <a className={styles.startLink} href="/curriculum">
            Начать обучение <span aria-hidden="true">→</span>
          </a>
        </section>
      )}

      <ProgressSummary stats={stats.overall} />

      <div className={styles.mainGrid}>
        <WeekProgressList weeks={stats.weeks} />
        <div className={styles.sideColumn}>
          {hasAnyActivity ? (
            <ActivityWeeksChart weeks={stats.activityWeeks} />
          ) : (
            <section className={styles.panel} aria-labelledby="activity-weeks-title">
              <div className={styles.sectionHeading}>
                <div>
                  <p className={styles.eyebrow}>ПОСЛЕДНИЕ 12 НЕДЕЛЬ</p>
                  <h2 id="activity-weeks-title">Активность</h2>
                </div>
              </div>
              <div className={styles.emptyInline}>
                <span className={styles.emptyMark} aria-hidden="true">
                  ▦
                </span>
                <div>
                  <strong>График пока пуст</strong>
                  <p>Активность появится после первого действия в DEVPATH.</p>
                </div>
              </div>
            </section>
          )}
          {hasAnyActivity && (
            <section className={styles.panel} aria-labelledby="calendar-title">
              <div className={styles.sectionHeading}>
                <div>
                  <p className={styles.eyebrow}>ЕЖЕДНЕВНАЯ АКТИВНОСТЬ</p>
                  <h2 id="calendar-title">Календарь обучения</h2>
                </div>
              </div>
              <ActivityCalendar log={state.activityLog ?? []} />
            </section>
          )}
        </div>
      </div>

      <section className={styles.metricsSection} aria-labelledby="metrics-title">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>РАЗДЕЛЫ ПЛАТФОРМЫ</p>
            <h2 id="metrics-title">Результаты обучения</h2>
          </div>
        </div>
        <ProgressMetricCards metrics={metrics} />
      </section>

      <WeakTopics items={stats.weak} />
    </main>
  );
}
