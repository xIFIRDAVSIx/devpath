import styles from "./Progress.module.css";

export interface ProgressMetric {
  id: "terms" | "tasks" | "tests" | "interview";
  title: string;
  value: string;
  description: string;
  detail: string;
}

interface ProgressMetricCardsProps {
  metrics: ProgressMetric[];
}

export default function ProgressMetricCards({ metrics }: ProgressMetricCardsProps) {
  return (
    <section className={styles.metricsGrid} aria-label="Статистика по разделам">
      {metrics.map((metric) => (
        <article className={styles.metricCard} key={metric.id}>
          <div className={styles.metricTopline}>
            <span>{metric.title}</span>
            <span className={`${styles.metricGlyph} ${styles[`glyph_${metric.id}`]}`} aria-hidden="true">
              {metric.id === "terms" ? "Aa" : metric.id === "tasks" ? "{ }" : metric.id === "tests" ? "✓" : "Q&A"}
            </span>
          </div>
          <strong className={styles.metricValue}>{metric.value}</strong>
          <span className={styles.metricDescription}>{metric.description}</span>
          <span className={styles.metricDetail}>{metric.detail}</span>
        </article>
      ))}
    </section>
  );
}
