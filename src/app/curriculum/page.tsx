"use client";
import Link from "next/link";
import { CheckCircle2, Lock } from "lucide-react";
import { WEEKS } from "@/data/curriculum/outline";
import { getLesson } from "@/data/curriculum";
import { useProgress } from "@/hooks/useProgress";
import { useI18n } from "@/i18n/I18nProvider";
import { topicTitle, weekTitle } from "@/i18n/content";
import ProgressBar from "@/components/ui/ProgressBar";
import styles from "./curriculum.module.css";

export default function CurriculumPage() {
  const { state, isUnlocked } = useProgress();
  const { t, lang } = useI18n();
  const done = new Set(state.completedLessons);
  return (
    <>
      <h1>{t("cur.title")}</h1>
      <p className={styles.sub}>{t("cur.subtitle")}</p>
      {WEEKS.map((w) => {
        const days = w.topics.map((_, i) => {
          const day = (w.week - 1) * 7 + i + 1;
          return { day, title: topicTitle(day, lang) };
        });
        const count = days.filter((d) => done.has(d.day)).length;
        return (
          <section key={w.week} className={styles.week}>
            <div className={styles.head}>
              <h2>{t("cur.week", { week: w.week, title: weekTitle(w.week, lang) })}</h2>
              <span>{t("cur.countOf", { count })}</span>
            </div>
            <ProgressBar value={(count / 7) * 100} label={t("cur.weekProgress", { week: w.week })} />
            <ul className={styles.days}>
              {days.map((d) => (
                <li key={d.day}>
                  <Link href={`/lessons/${d.day}`} className={styles.day} data-done={done.has(d.day)}>
                    <span className={styles.n}>{d.day}</span>
                    <span className={styles.t}>{d.title}</span>
                    {done.has(d.day) ? <CheckCircle2 size={16} /> : !isUnlocked(d.day) ? <Lock size={14} /> : null}
                    {!getLesson(d.day) && <em className={styles.soon}>{t("cur.soon")}</em>}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
