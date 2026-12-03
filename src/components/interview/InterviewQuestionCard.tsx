"use client";

import type { InterviewItem } from "@/types/interview";
import styles from "./Interview.module.css";

interface InterviewQuestionCardProps {
  item: InterviewItem;
  expanded: boolean;
  onToggle: () => void;
}

const LEVEL_LABELS: Record<InterviewItem["level"], string> = {
  intern: "Intern",
  junior: "Junior",
  middle: "Middle",
};

export default function InterviewQuestionCard({ item, expanded, onToggle }: InterviewQuestionCardProps) {
  const answerId = `interview-answer-${item.id}`;

  return (
    <article className={`${styles.questionCard} ${expanded ? styles.questionCardExpanded : ""}`}>
      <button
        type="button"
        className={styles.questionButton}
        onClick={onToggle}
        aria-expanded={expanded}
        aria-controls={answerId}
      >
        <span className={styles.questionMain}>
          <span className={styles.questionNumber}>{item.id.toUpperCase()}</span>
          <span className={styles.questionTitle}>{item.ru}</span>
          {item.en && <span className={styles.questionEnglish}>{item.en}</span>}
        </span>
        <span className={styles.questionMeta}>
          <span className={`${styles.levelBadge} ${styles[`level_${item.level}`]}`}>{LEVEL_LABELS[item.level]}</span>
          <span className={styles.expandMark} aria-hidden="true">
            {expanded ? "−" : "+"}
          </span>
        </span>
      </button>

      {expanded && (
        <div className={styles.answerContent} id={answerId}>
          <h4>Правильный ответ</h4>
          <p>{item.answer}</p>

          {item.example && (
            <div className={styles.exampleBlock}>
              <h4>Пример</h4>
              <pre>
                <code>{item.example}</code>
              </pre>
            </div>
          )}

          <div className={styles.followUps}>
            <h4>Дополнительные вопросы</h4>
            <ul>
              {item.followUps.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </article>
  );
}
