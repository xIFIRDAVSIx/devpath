import type { ActivityWeek } from "@/lib/progress/stats";
import styles from "./Progress.module.css";

interface ActivityWeeksChartProps {
  weeks: ActivityWeek[];
}

export default function ActivityWeeksChart({ weeks }: ActivityWeeksChartProps) {
  const maximum = Math.max(1, ...weeks.map((week) => week.actions));
  const description = weeks.map((week) => `${week.label}: ${week.actions} действий`).join("; ");

  return (
    <section className={styles.panel} aria-labelledby="activity-weeks-title">
      <div className={styles.sectionHeading}>
        <div>
          <p className={styles.eyebrow}>ПОСЛЕДНИЕ 12 НЕДЕЛЬ</p>
          <h2 id="activity-weeks-title">Активность</h2>
        </div>
        <span className={styles.muted}>Действия по неделям</span>
      </div>
      <div className={styles.chartScroll}>
        <div
          className={styles.barChart}
          role="img"
          aria-label={`График активности за последние 12 календарных недель. ${description}`}
        >
          {weeks.map((week) => {
            const height = week.actions === 0 ? 3 : Math.max(8, (week.actions / maximum) * 100);
            return (
              <div
                className={styles.barColumn}
                key={`${week.startDate}-${week.week}`}
                title={`${week.label}: ${week.actions} действий`}
              >
                <span className={styles.barValue}>{week.actions}</span>
                <div className={styles.barTrack}>
                  <div className={styles.bar} style={{ height: `${height}%` }} />
                </div>
                <span className={styles.barLabel}>{week.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
