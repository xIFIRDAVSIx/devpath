import Link from "next/link";
import ProgressBar from "@/components/ui/ProgressBar";
import type { WeekStats } from "@/lib/progress/stats";
import styles from "./Progress.module.css";

interface WeekProgressListProps {
  weeks: WeekStats[];
}

export default function WeekProgressList({ weeks }: WeekProgressListProps) {
  return (
    <section className={styles.panel} aria-labelledby="weeks-title">
      <div className={styles.sectionHeading}>
        <div>
          <p className={styles.eyebrow}>84 УРОКА</p>
          <h2 id="weeks-title">Прогресс по неделям</h2>
        </div>
        <span className={styles.muted}>{weeks.filter((week) => week.completed === 7).length} / 12 завершено</span>
      </div>
      <div className={styles.weekList}>
        {weeks.map((week) => {
          const completed = week.completed === 7;
          return (
            <article className={styles.weekRow} key={week.week}>
              <div className={styles.weekTopline}>
                <div className={styles.weekNameWrap}>
                  <span className={`${styles.weekNumber} ${completed ? styles.weekNumberDone : ""}`}>
                    {completed ? "✓" : String(week.week).padStart(2, "0")}
                  </span>
                  <div className={styles.weekName}>
                    <h3>{week.title}</h3>
                    <span>{week.completed} из 7 уроков</span>
                  </div>
                </div>
                <div className={styles.weekMeta}>
                  {week.bestTestPercent !== null ? (
                    <span>
                      Лучший тест: <strong>{week.bestTestPercent}%</strong>
                    </span>
                  ) : (
                    <span className={styles.muted}>Тест не пройден</span>
                  )}
                  <Link href={`/curriculum?week=${week.week}`} className={styles.textLink}>
                    Открыть неделю <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
              <ProgressBar value={week.percent} label={`Прогресс недели ${week.week}: ${week.completed} из 7 уроков`} />
            </article>
          );
        })}
      </div>
    </section>
  );
}
