"use client";

import { useEffect, useState, type ChangeEvent } from "react";
import { Check, FileText, Save, Star, Trash2 } from "lucide-react";
import type { CodeSnippet } from "@/types/library";
import CodeBlock from "@/components/lesson/CodeBlock";
import styles from "./CodeLibrary.module.css";

interface CodeSnippetCardProps {
  snippet: CodeSnippet;
  isFavorite: boolean;
  savedNote: string;
  onToggleFavorite: (snippetId: string) => void;
  onSaveNote: (snippetId: string, note: string) => void;
  onDeleteNote: (snippetId: string) => void;
}

const CATEGORY_LABELS: Record<CodeSnippet["category"], string> = {
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript",
  typescript: "TypeScript",
  react: "React",
  nextjs: "Next.js",
};

export function CodeSnippetCard({
  snippet,
  isFavorite,
  savedNote,
  onToggleFavorite,
  onSaveNote,
  onDeleteNote,
}: CodeSnippetCardProps) {
  const [noteDraft, setNoteDraft] = useState(savedNote);

  useEffect(() => {
    setNoteDraft(savedNote);
  }, [savedNote]);

  const hasUnsavedChanges = noteDraft !== savedNote;
  const hasNote = savedNote.trim().length > 0;

  return (
    <article className={styles.snippetCard} aria-labelledby={`snippet-title-${snippet.id}`}>
      <div className={styles.cardHeader}>
        <div className={styles.cardMeta}>
          <span className={styles.categoryBadge}>{CATEGORY_LABELS[snippet.category]}</span>
          <span className={styles.languageBadge}>{snippet.language}</span>
        </div>
        <button
          type="button"
          className={`${styles.favoriteButton} ${isFavorite ? styles.favoriteButtonActive : ""}`}
          onClick={() => onToggleFavorite(snippet.id)}
          aria-label={isFavorite ? `Убрать «${snippet.title}» из избранного` : `Добавить «${snippet.title}» в избранное`}
          aria-pressed={isFavorite}
          title={isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
        >
          <Star size={17} aria-hidden="true" />
        </button>
      </div>

      <div className={styles.cardTitleBlock}>
        <h2 id={`snippet-title-${snippet.id}`}>{snippet.title}</h2>
        <p>{snippet.description}</p>
      </div>

      <div className={styles.codeSection}>
        <div className={styles.sectionHeading}>
          <span><FileText size={15} aria-hidden="true" /> Код</span>
          <span className={styles.codeHint}>Можно скопировать</span>
        </div>
        <CodeBlock code={snippet.code} language={snippet.language} />
      </div>

      <div className={styles.infoSection}>
        <h3>Как это работает</h3>
        <p>{snippet.explanation}</p>
      </div>

      <div className={styles.resultSection}>
        <h3><Check size={15} aria-hidden="true" /> Результат</h3>
        <p>{snippet.result}</p>
      </div>

      <section className={styles.notesSection} aria-label={`Мои заметки: ${snippet.title}`}>
        <div className={styles.notesHeading}>
          <label htmlFor={`snippet-note-${snippet.id}`}>Моя заметка</label>
          {hasNote && <span className={styles.noteSaved}>Сохранена</span>}
        </div>
        <textarea
          id={`snippet-note-${snippet.id}`}
          value={noteDraft}
          onChange={(event: ChangeEvent<HTMLTextAreaElement>) => setNoteDraft(event.target.value)}
          placeholder="Запиши сюда свои наблюдения, идеи или вопросы..."
          rows={3}
        />
        <div className={styles.noteActions}>
          <button
            type="button"
            className={styles.saveNoteButton}
            onClick={() => {
              const nextNote = noteDraft.trim() ? noteDraft : "";
              setNoteDraft(nextNote);
              onSaveNote(snippet.id, nextNote);
            }}
            disabled={!hasUnsavedChanges}
          >
            <Save size={15} aria-hidden="true" />
            Сохранить заметку
          </button>
          {(hasNote || noteDraft.trim().length > 0) && (
            <button
              type="button"
              className={styles.deleteNoteButton}
              onClick={() => {
                setNoteDraft("");
                onDeleteNote(snippet.id);
              }}
            >
              <Trash2 size={15} aria-hidden="true" />
              Удалить
            </button>
          )}
          {hasUnsavedChanges && <span className={styles.unsavedHint}>Есть несохранённые изменения</span>}
        </div>
      </section>
    </article>
  );
}
