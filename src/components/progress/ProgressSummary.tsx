import ProgressBar from "@/components/ui/ProgressBar";
import type { OverallStats } from "@/lib/progress/stats";
import styles from "./Progress.module.css";

interface ProgressSummaryProps {
  stats: OverallStats;
}

export default function ProgressSummary({ stats }: ProgressSummaryProps) {
  return (
    <section className={styles.summaryCard} aria-labelledby="progress-summary-title">
      <div className={styles.summaryHeader}>
        <div>
          <p className={styles.eyebrow}>ТВОЙ РЕЗУЛЬТАТ</p>
          <h2 id="progress-summary-title">Общий прогресс</h2>
        </div>
        <strong className={styles.bigPercent}>{stats.percent}%</strong>
      </div>
      <ProgressBar
        value={stats.percent}
        label={`${stats.completedLessons} из ${stats.totalLessons} уроков завершено`}
      />
      <div className={styles.summaryFacts}>
        <div className={styles.summaryFact}>
          <span className={styles.factIcon} aria-hidden="true">
            ◷
          </span>
          <div>
            <strong>
              Неделя {stats.currentWeek} · День {stats.currentDay}
            </strong>
            <span>Текущая точка обучения</span>
          </div>
        </div>
        <div className={styles.summaryFact}>
          <span className={styles.factIcon} aria-hidden="true">
            火
          </span>
          <div>
            <strong>
              {stats.streak} {stats.streak === 1 ? "день" : stats.streak > 1 && stats.streak < 5 ? "дня" : "дней"}
            </strong>
            <span>Текущая серия · рекорд {stats.longestStreak}</span>
          </div>
        </div>
        <div className={styles.summaryFact}>
          <span className={styles.factIcon} aria-hidden="true">
            ▦
          </span>
          <div>
            <strong>{stats.studiedDays}</strong>
            <span>Активных дней</span>
          </div>
        </div>
      </div>
    </section>
  );
}
