import Link from "next/link";
import type { WeakTopicRecommendation } from "@/lib/progress/stats";
import styles from "./Progress.module.css";

interface WeakTopicsProps {
  items: WeakTopicRecommendation[];
}

export default function WeakTopics({ items }: WeakTopicsProps) {
  return (
    <section className={styles.panel} aria-labelledby="weak-topics-title">
      <div className={styles.sectionHeading}>
        <div>
          <p className={styles.eyebrow}>ПЛАН ПОВТОРЕНИЯ</p>
          <h2 id="weak-topics-title">Что повторить</h2>
        </div>
        {items.length > 0 && <span className={styles.muted}>{items.length} рекомендаций</span>}
      </div>
      {items.length === 0 ? (
        <div className={styles.emptyInline}>
          <span className={styles.emptyMark} aria-hidden="true">
            ↗
          </span>
          <div>
            <strong>Пока нет рекомендаций</strong>
            <p>Пройдите первый тест. Если результат будет ниже 70%, здесь появятся темы или недели для повторения.</p>
          </div>
        </div>
      ) : (
        <div className={styles.recommendationList}>
          {items.map((item) => (
            <article className={styles.recommendation} key={item.id}>
              <div className={styles.recommendationInfo}>
                <span className={styles.recommendationType}>
                  {item.kind === "topic" ? "ТЕМА" : item.kind === "week" ? "НЕДЕЛЯ" : "ТЕСТ"}
                </span>
                <strong>{item.title}</strong>
                <span className={styles.muted}>Результат последней попытки: {item.percent}%</span>
              </div>
              <div className={styles.recommendationLinks}>
                {item.kind === "topic" && item.lessonDays.length > 0 ? (
                  item.lessonDays.map((day) => (
                    <Link href={`/lessons/${day}`} className={styles.lessonLink} key={day}>
                      Урок {day} <span aria-hidden="true">↗</span>
                    </Link>
                  ))
                ) : item.kind === "week" ? (
                  <Link
                    href={`/curriculum?week=${item.title.match(/Неделя\s*(\d+)/i)?.[1] ?? "1"}`}
                    className={styles.textLink}
                  >
                    Повторить неделю <span aria-hidden="true">→</span>
                  </Link>
                ) : (
                  <span className={styles.muted}>Повтори материалы теста</span>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
