"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { CheckCircle2, Lock } from "lucide-react";
import { getLesson } from "@/data/curriculum";
import { weekOf } from "@/data/curriculum/outline";
import { useProgress } from "@/hooks/useProgress";
import { useI18n } from "@/i18n/I18nProvider";
import { isLessonTranslated, localizeLesson, topicTitle } from "@/i18n/content";
import CodeBlock from "@/components/lesson/CodeBlock";
import styles from "@/components/lesson/Lesson.module.css";

export default function LessonPage() {
  const params = useParams<{ day: string }>();
  const day = Number(params.day);
  const { state, isUnlocked, completeLesson } = useProgress();
  const { t, lang } = useI18n();

  if (!Number.isInteger(day) || day < 1 || day > 84) {
    return <><h1>{t("lesson.notFound")}</h1><Link href="/curriculum" className={styles.ghost}>{t("lesson.toCurriculum")}</Link></>;
  }
  const original = getLesson(day);
  const lesson = original ? localizeLesson(original, lang) : undefined;
  const done = state.completedLessons.includes(day);
  const unlocked = isUnlocked(day);
  const nav = (
    <div className={styles.actions}>
      {day > 1 && <Link className={styles.ghost} href={`/lessons/${day - 1}`}>{t("lesson.prev")}</Link>}
      {day < 84 && <Link className={styles.ghost} href={`/lessons/${day + 1}`}>{t("lesson.next")}</Link>}
    </div>
  );

  if (!lesson) {
    const title = topicTitle(day, lang);
    return (
      <div className={styles.wrap}>
        <div className={styles.crumb}>{t("lesson.crumb", { week: weekOf(day), day })}</div>
        <h1>{title}</h1>
        <p className={styles.lockNote}>{t("lesson.pending", { title, week: weekOf(day) })}</p>
        {nav}
      </div>
    );
  }

  return (
    <article className={styles.wrap}>
      <div className={styles.crumb}>{t("lesson.crumb", { week: lesson.week, day: lesson.day })}</div>
      <h1>{lesson.title}</h1>
      {!isLessonTranslated(day, lang) && <p className={styles.lockNote}>{t("lesson.untranslated")}</p>}
      {!unlocked && <p className={styles.lockNote}><Lock size={14} /> {t("lesson.locked", { prev: day - 1 })}</p>}
      <p className={styles.goal}><b>{t("lesson.goal")}</b> {lesson.goal}</p>

      <section className={styles.sec}><h2>{t("lesson.theory")}</h2>{lesson.theory.map((p, i) => <p key={i}>{p}</p>)}</section>

      <section className={styles.sec}><h2>{t("lesson.terms")}</h2>
        <div className={styles.terms}>{lesson.newTerms.map((term) => (
          <div key={term.en} className={styles.term}><b>{term.en}</b> <span>({term.ru})</span><div>{term.def}</div></div>
        ))}</div>
      </section>

      <section className={styles.sec}><h2>{t("lesson.examples")}</h2>
        {lesson.examples.map((ex) => (
          <div key={ex.title}>
            <h3>{ex.title}</h3>
            <CodeBlock code={ex.code} language={ex.language} />
            <p><b>{t("lesson.explanation")}</b> {ex.explanation}</p>
            <p className={styles.result}><b>{t("lesson.result")}</b> {ex.result}</p>
          </div>
        ))}
      </section>

      <section className={styles.sec}><h2>{t("lesson.mistakes")}</h2>
        <ul className={styles.list}>{lesson.commonMistakes.map((m, i) => <li key={i}>{m}</li>)}</ul></section>

      <section className={styles.sec}><h2>{t("lesson.practice")}</h2>
        <ol className={styles.list}>{lesson.practice.map((task, i) => <li key={i}>{task}</li>)}</ol></section>

      <section className={styles.sec}><h2>{t("lesson.selfCheck")}</h2>
        <ul className={styles.list}>{lesson.selfCheck.map((q, i) => <li key={i}>{q}</li>)}</ul></section>

      <section className={styles.sec}><h2>{t("lesson.interview")}</h2>
        {lesson.interview.map((q) => (
          <details key={q.id} className={styles.qa}>
            <summary>{q.ru}{q.en ? ` (${q.en})` : ""}</summary>
            <p>{q.answer}</p>
            {q.example && <CodeBlock code={q.example} language={t("lesson.example")} />}
            {q.followUps.length > 0 && <p><b>{t("lesson.followUps")}</b> {q.followUps.join(" · ")}</p>}
          </details>
        ))}
      </section>

      <div className={styles.actions}>
        <button className={styles.btn} disabled={done || !unlocked} onClick={() => completeLesson(day)}>
          {done ? <><CheckCircle2 size={16} /> {t("lesson.completed")}</> : t("lesson.complete")}
        </button>
        {nav}
      </div>
    </article>
  );
}
