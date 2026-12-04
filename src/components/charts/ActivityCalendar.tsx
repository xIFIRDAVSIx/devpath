"use client";
import type { ActivityEntry } from "@/types";
import { useI18n } from "@/i18n/I18nProvider";
import styles from "./ActivityCalendar.module.css";

const WEEKS = 12;
const DAY_MS = 86_400_000;
const iso = (ms: number) => new Date(ms).toISOString().slice(0, 10);

export function calcStreak(counts: Map<string, number>, todayMs: number): number {
  // Серия не прерывается, если сегодня ещё не занимались, но вчера занимались.
  let ms = counts.has(iso(todayMs)) ? todayMs : todayMs - DAY_MS;
  let streak = 0;
  while (counts.has(iso(ms))) { streak++; ms -= DAY_MS; }
  return streak;
}

export default function ActivityCalendar({ log }: { log: ActivityEntry[] }) {
  const { t } = useI18n();
  const counts = new Map<string, number>();
  for (const e of log) counts.set(e.date, (counts.get(e.date) ?? 0) + 1);

  const now = new Date();
  const todayMs = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const weekday = (new Date(todayMs).getUTCDay() + 6) % 7; // понедельник = 0
  const startMs = todayMs - weekday * DAY_MS - (WEEKS - 1) * 7 * DAY_MS;

  const cells = Array.from({ length: WEEKS * 7 }, (_, i) => {
    const ms = startMs + i * DAY_MS;
    const date = iso(ms);
    return { date, ms, count: counts.get(date) ?? 0 };
  });
  const level = (n: number) => (n === 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : 3);
  const streak = calcStreak(counts, todayMs);
  const activeDays = cells.filter((c) => c.count > 0).length;

  return (
    <div>
      <div className={styles.scroll}>
        <div className={styles.grid} role="img" aria-label={t("cal.aria", { weeks: WEEKS, days: activeDays })}>
          {cells.map((c) => c.ms > todayMs
            ? <span key={c.date} className={styles.cell} data-level="future" />
            : <span key={c.date} className={styles.cell} data-level={level(c.count)} data-today={c.ms === todayMs}
                title={t("cal.cell", { date: c.date, count: c.count })} />)}
        </div>
      </div>
      <div className={styles.meta}>
        <span>{t("cal.streak", { n: streak })}</span>
        <span>{t("cal.active", { weeks: WEEKS, n: activeDays })}</span>
        <span className={styles.legend}>{t("cal.less")}
          {[0, 1, 2, 3].map((l) => <i key={l} className={styles.cell} data-level={l} />)}
        {t("cal.more")}</span>
      </div>
    </div>
  );
}
