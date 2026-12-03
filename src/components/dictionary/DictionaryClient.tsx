"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { BookMarked, BookOpen, Check, Search, Star } from "lucide-react";
import ProgressBar from "@/components/ui/ProgressBar";
import { useProgress } from "@/hooks/useProgress";
import type { DictionaryLearnedFilter, DictionaryTechFilter } from "@/types/dictionary";
import { dictionaryTerms } from "@/data/dictionary";
import { filterDictionaryTerms, getDictionaryProgress } from "@/lib/dictionary/search";
import { TermCard } from "./TermCard";
import styles from "./Dictionary.module.css";

const PAGE_SIZE = 24;

const TECH_FILTERS: { key: DictionaryTechFilter; label: string }[] = [
  { key: "all", label: "Все" },
  { key: "html", label: "HTML" },
  { key: "css", label: "CSS" },
  { key: "javascript", label: "JavaScript" },
  { key: "typescript", label: "TypeScript" },
  { key: "react", label: "React" },
  { key: "nextjs", label: "Next.js" },
  { key: "git", label: "Git" },
  { key: "general", label: "Общее" },
];

const LEARNED_FILTERS: { key: DictionaryLearnedFilter; label: string }[] = [
  { key: "all", label: "Все термины" },
  { key: "learned", label: "Выученные" },
  { key: "unlearned", label: "Не выученные" },
];

export function DictionaryClient() {
  const { state, ready, update } = useProgress();
  const [query, setQuery] = useState("");
  const [activeTech, setActiveTech] = useState<DictionaryTechFilter>("all");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [learnedFilter, setLearnedFilter] = useState<DictionaryLearnedFilter>("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [actionError, setActionError] = useState<string | null>(null);

  const progress = useMemo(() => getDictionaryProgress(dictionaryTerms, state.learnedTerms), [state.learnedTerms]);

  const filteredTerms = useMemo(
    () =>
      filterDictionaryTerms(dictionaryTerms, {
        query,
        tech: activeTech,
        favoritesOnly,
        learned: learnedFilter,
        favoriteIds: state.favoriteTerms,
        learnedIds: state.learnedTerms,
      }),
    [query, activeTech, favoritesOnly, learnedFilter, state.favoriteTerms, state.learnedTerms],
  );

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [query, activeTech, favoritesOnly, learnedFilter]);

  const handleToggleFavorite = useCallback(
    (termId: string) => {
      setActionError(null);
      try {
        update((current) => {
          const alreadyFavorite = current.favoriteTerms.includes(termId);
          return {
            ...current,
            favoriteTerms: alreadyFavorite
              ? current.favoriteTerms.filter((id) => id !== termId)
              : [...current.favoriteTerms, termId],
          };
        });
      } catch {
        setActionError(
          "Не удалось сохранить избранное. Проверьте доступность локального хранилища и повторите попытку.",
        );
      }
    },
    [update],
  );

  const handleToggleLearned = useCallback(
    (termId: string) => {
      setActionError(null);
      try {
        update((current) => {
          const alreadyLearned = current.learnedTerms.includes(termId);
          if (alreadyLearned) {
            return {
              ...current,
              learnedTerms: current.learnedTerms.filter((id) => id !== termId),
            };
          }

          return {
            ...current,
            learnedTerms: [...current.learnedTerms, termId],
            activityLog: [
              ...current.activityLog,
              {
                date: new Date().toISOString().slice(0, 10),
                type: "term",
                ref: termId,
              },
            ],
          };
        });
      } catch {
        setActionError("Не удалось обновить прогресс. Проверьте локальное хранилище и повторите попытку.");
      }
    },
    [update],
  );

  if (!ready) {
    return (
      <main className={styles.page} aria-busy="true" aria-live="polite">
        <div className={styles.loadingState}>Загружаем словарь и ваш прогресс...</div>
      </main>
    );
  }

  const visibleTerms = filteredTerms.slice(0, visibleCount);
  const hasMore = visibleTerms.length < filteredTerms.length;

  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <div className={styles.headingCopy}>
          <p className={styles.eyebrow}>БАЗА ЗНАНИЙ · FRONTEND</p>
          <h1>Словарь терминов</h1>
          <p className={styles.pageDescription}>
            Ключевые понятия веб-разработки с объяснениями, примерами и вопросами для подготовки к собеседованию.
          </p>
        </div>
        <div className={styles.progressPanel}>
          <div className={styles.progressTopline}>
            <span>
              <BookMarked size={16} aria-hidden="true" /> Ваш прогресс
            </span>
            <strong>
              {progress.learned} из {progress.total}
            </strong>
          </div>
          <ProgressBar value={progress.percent} label={`${progress.percent}% терминов выучено`} />
        </div>
      </header>

      <section className={styles.controls} aria-label="Поиск и фильтры словаря">
        <label className={styles.searchBox}>
          <Search size={19} aria-hidden="true" />
          <span className={styles.visuallyHidden}>Поиск по терминам</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Поиск на русском или английском..."
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              className={styles.clearSearch}
              onClick={() => setQuery("")}
              aria-label="Очистить поиск"
            >
              ×
            </button>
          )}
        </label>

        <div className={styles.filterGroup}>
          <div className={styles.filterHeading}>
            <span>Технология</span>
            <span className={styles.filterHint}>Выберите раздел</span>
          </div>
          <div className={styles.chipList} role="group" aria-label="Фильтр по технологиям">
            {TECH_FILTERS.map((filter) => (
              <button
                key={filter.key}
                type="button"
                className={`${styles.filterChip} ${activeTech === filter.key ? styles.filterChipActive : ""}`}
                onClick={() => setActiveTech(filter.key)}
                aria-pressed={activeTech === filter.key}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.secondaryFilters}>
          <div className={styles.chipList} role="group" aria-label="Фильтр по статусу изучения">
            {LEARNED_FILTERS.map((filter) => (
              <button
                key={filter.key}
                type="button"
                className={`${styles.filterChip} ${learnedFilter === filter.key ? styles.filterChipActive : ""}`}
                onClick={() => setLearnedFilter(filter.key)}
                aria-pressed={learnedFilter === filter.key}
              >
                {filter.key === "learned" && <Check size={14} aria-hidden="true" />}
                {filter.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className={`${styles.favoriteFilter} ${favoritesOnly ? styles.favoriteFilterActive : ""}`}
            onClick={() => setFavoritesOnly((current) => !current)}
            aria-pressed={favoritesOnly}
          >
            <Star size={15} aria-hidden="true" />
            Избранные
          </button>
        </div>
      </section>

      {actionError && (
        <p className={styles.actionError} role="alert">
          {actionError}
        </p>
      )}

      <section className={styles.resultsSection} aria-label="Результаты словаря">
        <div className={styles.resultsHeader}>
          <div>
            <h2>Термины</h2>
            <p aria-live="polite">Найдено: {filteredTerms.length}</p>
          </div>
          <span className={styles.sortNote}>Сортировка: по алфавиту</span>
        </div>

        {filteredTerms.length === 0 ? (
          <div className={styles.emptyState}>
            <BookOpen size={28} aria-hidden="true" />
            <h3>Ничего не найдено</h3>
            <p>Измените запрос или сбросьте один из фильтров.</p>
            <button
              type="button"
              className={styles.resetButton}
              onClick={() => {
                setQuery("");
                setActiveTech("all");
                setFavoritesOnly(false);
                setLearnedFilter("all");
              }}
            >
              Сбросить фильтры
            </button>
          </div>
        ) : (
          <>
            <div className={styles.termGrid}>
              {visibleTerms.map((term) => (
                <TermCard
                  key={term.id}
                  term={term}
                  isFavorite={state.favoriteTerms.includes(term.id)}
                  isLearned={state.learnedTerms.includes(term.id)}
                  onToggleFavorite={handleToggleFavorite}
                  onToggleLearned={handleToggleLearned}
                />
              ))}
            </div>
            {hasMore && (
              <div className={styles.loadMoreWrap}>
                <button
                  type="button"
                  className={styles.loadMoreButton}
                  onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                >
                  Показать ещё ({filteredTerms.length - visibleTerms.length})
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
