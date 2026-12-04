"use client";
import Link from "next/link";
import { useProgress } from "@/hooks/useProgress";
import { useI18n } from "@/i18n/I18nProvider";
import { topicTitle } from "@/i18n/content";
import ProgressBar from "@/components/ui/ProgressBar";
import ActivityCalendar from "@/components/charts/ActivityCalendar";
import type { ActivityEntry } from "@/types";
import styles from "./dashboard.module.css";

const TOTAL_DAYS = 84;

export default function DashboardPage() {
  const { state, ready, currentDay } = useProgress();
  const { t, lang } = useI18n();
  const done = state.completedLessons.length;
  const week = Math.ceil(currentDay / 7);
  const percent = (done / TOTAL_DAYS) * 100;
  const recent = [...state.activityLog].reverse().slice(0, 5);

  const describe = (e: ActivityEntry): string => {
    switch (e.type) {
      case "lesson": {
        const day = Number(e.ref);
        return day >= 1 && day <= TOTAL_DAYS
          ? t("dash.act.lesson", { day, title: topicTitle(day, lang) })
          : t("dash.act.lessonShort");
      }
      case "term": return t("dash.act.term", { ref: e.ref });
      case "task": return t("dash.act.task", { ref: e.ref });
      case "test": return t("dash.act.test", { ref: e.ref });
      case "interview": return t("dash.act.interview", { ref: e.ref });
    }
  };

  return (
    <>
      <h1>{t("dash.title")}</h1>
      <p className={styles.sub}>{t("dash.subtitle")}</p>

      <section className={styles.hero}>
        <div>
          <h2>{done === 0 ? t("dash.startFirst") : t("dash.continueDay", { day: currentDay })}</h2>
          <p className={styles.sub}>{t("dash.weekOf", { week })}</p>
          <Link href={`/lessons/${currentDay}`} className={styles.cta}>
            {done === 0 ? t("dash.start") : t("dash.continue")}
          </Link>
        </div>
        <div className={styles.progressBox}>
          <strong>{ready ? Math.round(percent) : 0}%</strong>
          <ProgressBar value={percent} label={t("dash.overall")} />
          <span className={styles.sub}>{t("dash.lessonsOf", { done, total: TOTAL_DAYS })}</span>
        </div>
      </section>

      <section className={styles.stats}>
        <Stat label={t("dash.stat.terms")} value={state.learnedTerms.length} />
        <Stat label={t("dash.stat.tasks")} value={state.solvedTasks.length} />
        <Stat label={t("dash.stat.tests")} value={Object.keys(state.testResults).length} />
        <Stat label={t("dash.stat.interview")} value={state.interviewHistory.length} />
      </section>

      <section className={styles.panel}>
        <h2>{t("dash.calendar")}</h2>
        {ready ? <ActivityCalendar log={state.activityLog} /> : <p className={styles.sub}>{t("dash.loading")}</p>}
      </section>

      <section className={styles.panel}>
        <h2>{t("dash.recent")}</h2>
        {recent.length === 0 ? (
          <p className={styles.sub}>{t("dash.recentEmpty")}</p>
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
