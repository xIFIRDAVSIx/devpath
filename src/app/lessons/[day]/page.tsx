"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { CheckCircle2, Lock } from "lucide-react";
import { getLesson } from "@/data/curriculum";
import { dayTitle, weekOf } from "@/data/curriculum/outline";
import { useProgress } from "@/hooks/useProgress";
import CodeBlock from "@/components/lesson/CodeBlock";
import styles from "@/components/lesson/Lesson.module.css";

export default function LessonPage() {
  const params = useParams<{ day: string }>();
  const day = Number(params.day);
  const { state, isUnlocked, completeLesson } = useProgress();

  if (!Number.isInteger(day) || day < 1 || day > 84) {
    return <><h1>Урок не найден</h1><Link href="/curriculum" className={styles.ghost}>К программе</Link></>;
  }
  const lesson = getLesson(day);
  const done = state.completedLessons.includes(day);
  const unlocked = isUnlocked(day);
  const nav = (
    <div className={styles.actions}>
      {day > 1 && <Link className={styles.ghost} href={`/lessons/${day - 1}`}>Предыдущий урок</Link>}
      {day < 84 && <Link className={styles.ghost} href={`/lessons/${day + 1}`}>Следующий урок</Link>}
    </div>
  );

  if (!lesson) {
    return (
      <div className={styles.wrap}>
        <div className={styles.crumb}>Неделя {weekOf(day)} · День {day}</div>
        <h1>{dayTitle(day)}</h1>
        <p className={styles.lockNote}>Подробный текст этого урока ещё не опубликован. Тема в программе: «{dayTitle(day)}». Материалы недели {weekOf(day)} появятся в следующих выпусках.</p>
        {nav}
      </div>
    );
  }

  return (
    <article className={styles.wrap}>
      <div className={styles.crumb}>Неделя {lesson.week} · День {lesson.day}</div>
      <h1>{lesson.title}</h1>
      {!unlocked && <p className={styles.lockNote}><Lock size={14} /> Урок открыт для просмотра. Завершить его можно после урока {day - 1}.</p>}
      <p className={styles.goal}><b>Цель урока.</b> {lesson.goal}</p>

      <section className={styles.sec}><h2>Теория</h2>{lesson.theory.map((p, i) => <p key={i}>{p}</p>)}</section>

      <section className={styles.sec}><h2>Новые термины</h2>
        <div className={styles.terms}>{lesson.newTerms.map((t) => (
          <div key={t.en} className={styles.term}><b>{t.en}</b> <span>({t.ru})</span><div>{t.def}</div></div>
        ))}</div>
      </section>

      <section className={styles.sec}><h2>Примеры кода</h2>
        {lesson.examples.map((ex) => (
          <div key={ex.title}>
            <h3>{ex.title}</h3>
            <CodeBlock code={ex.code} language={ex.language} />
            <p><b>Объяснение.</b> {ex.explanation}</p>
            <p className={styles.result}><b>Результат.</b> {ex.result}</p>
          </div>
        ))}
      </section>

      <section className={styles.sec}><h2>Типичные ошибки новичков</h2>
        <ul className={styles.list}>{lesson.commonMistakes.map((m, i) => <li key={i}>{m}</li>)}</ul></section>

      <section className={styles.sec}><h2>Практические задания</h2>
        <ol className={styles.list}>{lesson.practice.map((t, i) => <li key={i}>{t}</li>)}</ol></section>

      <section className={styles.sec}><h2>Вопросы для самопроверки</h2>
        <ul className={styles.list}>{lesson.selfCheck.map((q, i) => <li key={i}>{q}</li>)}</ul></section>

      <section className={styles.sec}><h2>Вопросы технического собеседования</h2>
        {lesson.interview.map((q) => (
          <details key={q.id} className={styles.qa}>
            <summary>{q.ru}{q.en ? ` (${q.en})` : ""}</summary>
            <p>{q.answer}</p>
            {q.example && <CodeBlock code={q.example} language="пример" />}
            {q.followUps.length > 0 && <p><b>Уточняющие вопросы:</b> {q.followUps.join(" · ")}</p>}
          </details>
        ))}
      </section>

      <div className={styles.actions}>
        <button className={styles.btn} disabled={done || !unlocked} onClick={() => completeLesson(day)}>
          {done ? <><CheckCircle2 size={16} /> Урок завершён</> : "Отметить урок как завершённый"}
        </button>
        {nav}
      </div>
    </article>
  );
}
