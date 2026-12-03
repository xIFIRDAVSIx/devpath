"use client";
import Link from "next/link";
import { CheckCircle2, Lock } from "lucide-react";
import { WEEKS } from "@/data/curriculum/outline";
import { getLesson } from "@/data/curriculum";
import { useProgress } from "@/hooks/useProgress";
import ProgressBar from "@/components/ui/ProgressBar";
import styles from "./curriculum.module.css";

export default function CurriculumPage() {
  const { state, isUnlocked } = useProgress();
  const done = new Set(state.completedLessons);
  return (
    <>
      <h1>Программа обучения</h1>
      <p className={styles.sub}>12 недель, 84 урока. Любой урок можно открыть для просмотра, а завершать их нужно по порядку.</p>
      {WEEKS.map((w) => {
        const days = w.topics.map((t, i) => ({ day: (w.week - 1) * 7 + i + 1, title: t }));
        const count = days.filter((d) => done.has(d.day)).length;
        return (
          <section key={w.week} className={styles.week}>
            <div className={styles.head}><h2>Неделя {w.week}. {w.title}</h2><span>{count} из 7</span></div>
            <ProgressBar value={(count / 7) * 100} label={`Прогресс недели ${w.week}`} />
            <ul className={styles.days}>
              {days.map((d) => (
                <li key={d.day}>
                  <Link href={`/lessons/${d.day}`} className={styles.day} data-done={done.has(d.day)}>
                    <span className={styles.n}>{d.day}</span>
                    <span className={styles.t}>{d.title}</span>
                    {done.has(d.day) ? <CheckCircle2 size={16} /> : !isUnlocked(d.day) ? <Lock size={14} /> : null}
                    {!getLesson(d.day) && <em className={styles.soon}>скоро</em>}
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
