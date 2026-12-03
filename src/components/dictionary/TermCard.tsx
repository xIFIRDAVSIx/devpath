"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, Check, ChevronDown, ChevronUp, Star } from "lucide-react";
import type { Term } from "@/types";
import CodeBlock from "@/components/lesson/CodeBlock";
import styles from "./Dictionary.module.css";

interface TermCardProps {
  term: Term;
  isFavorite: boolean;
  isLearned: boolean;
  onToggleFavorite: (termId: string) => void;
  onToggleLearned: (termId: string) => void;
}

function getCodeLanguage(tech: Term["tech"]): string {
  switch (tech) {
    case "html": return "html";
    case "css": return "css";
    case "react":
    case "nextjs": return "tsx";
    case "typescript": return "typescript";
    case "git": return "bash";
    case "general": return "text";
    case "javascript":
    default: return "javascript";
  }
}

function getTechLabel(tech: Term["tech"]): string {
  switch (tech) {
    case "html": return "HTML";
    case "css": return "CSS";
    case "javascript": return "JavaScript";
    case "typescript": return "TypeScript";
    case "react": return "React";
    case "nextjs": return "Next.js";
    case "git": return "Git";
    case "general": return "Общее";
  }
  return "Общее";
}

export function TermCard({
  term,
  isFavorite,
  isLearned,
  onToggleFavorite,
  onToggleLearned,
}: TermCardProps) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = `term-details-${term.id}`;

  return (
    <article className={`${styles.termCard} ${isLearned ? styles.termCardLearned : ""}`} aria-labelledby={`term-title-${term.id}`}>
      <div className={styles.termCardTop}>
        <div className={styles.termBadges}>
          <span className={styles.techBadge}>{getTechLabel(term.tech)}</span>
          <span className={styles.dayBadge}>День {term.topicDay}</span>
        </div>
        <button
          type="button"
          className={`${styles.iconButton} ${isFavorite ? styles.favoriteActive : ""}`}
          onClick={() => onToggleFavorite(term.id)}
          aria-label={isFavorite ? `Убрать ${term.en} из избранного` : `Добавить ${term.en} в избранное`}
          aria-pressed={isFavorite}
          title={isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
        >
          <Star size={17} aria-hidden="true" />
        </button>
      </div>

      <div className={styles.termHeading}>
        <div>
          <h2 id={`term-title-${term.id}`} className={styles.termName}>{term.en}</h2>
          <p className={styles.termTranslation}>{term.ru}</p>
        </div>
        {isLearned && (
          <span className={styles.learnedMark} aria-label="Термин выучен">
            <Check size={15} aria-hidden="true" />
          </span>
        )}
      </div>

      <p className={styles.termPreview}>{term.simple}</p>

      <div className={styles.termActions}>
        <button
          type="button"
          className={`${styles.learnButton} ${isLearned ? styles.learnButtonDone : ""}`}
          onClick={() => onToggleLearned(term.id)}
          aria-pressed={isLearned}
        >
          <Check size={15} aria-hidden="true" />
          {isLearned ? "Выучено" : "Отметить выученным"}
        </button>
        <button
          type="button"
          className={styles.detailsButton}
          onClick={() => setExpanded((current) => !current)}
          aria-expanded={expanded}
          aria-controls={detailsId}
        >
          {expanded ? "Свернуть" : "Подробнее"}
          {expanded ? <ChevronUp size={16} aria-hidden="true" /> : <ChevronDown size={16} aria-hidden="true" />}
        </button>
      </div>

      {expanded && (
        <div id={detailsId} className={styles.termDetails}>
          <section className={styles.detailSection}>
            <h3>Определение</h3>
            <p>{term.definition}</p>
          </section>
          <section className={styles.detailSection}>
            <h3>Простыми словами</h3>
            <p>{term.simple}</p>
          </section>
          <section className={styles.detailSection}>
            <h3>Где применяется</h3>
            <p>{term.usage}</p>
          </section>
          {term.code && (
            <section className={styles.detailSection}>
              <h3>Пример</h3>
              <CodeBlock code={term.code} language={getCodeLanguage(term.tech)} />
            </section>
          )}
          <section className={`${styles.detailSection} ${styles.interviewQuestion}`}>
            <h3>Вопрос на собеседовании</h3>
            <p>{term.interviewQuestion}</p>
          </section>
          <Link className={styles.lessonLink} href={`/lessons/${term.topicDay}`}>
            <BookOpen size={16} aria-hidden="true" />
            Перейти к уроку {term.topicDay}
          </Link>
        </div>
      )}
    </article>
  );
}
