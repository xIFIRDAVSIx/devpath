"use client";

import { useCallback, useEffect, useMemo, useState, type ChangeEvent } from "react";
import { Code, Code2, Search, Star } from "lucide-react";
import { useProgress } from "@/hooks/useProgress";
import { codeSnippets } from "@/data/code-library";
import {
  filterCodeSnippets,
  getCategoryCount,
  type LibraryCategoryFilter,
} from "@/lib/code-library/search";
import { CodeSnippetCard } from "./CodeSnippetCard";
import styles from "./CodeLibrary.module.css";

const PAGE_SIZE = 9;

const CATEGORY_TABS: { key: LibraryCategoryFilter; label: string }[] = [
  { key: "all", label: "Все примеры" },
  { key: "html", label: "HTML" },
  { key: "css", label: "CSS" },
  { key: "javascript", label: "JavaScript" },
  { key: "typescript", label: "TypeScript" },
  { key: "react", label: "React" },
  { key: "nextjs", label: "Next.js" },
];

export function CodeLibraryClient() {
  const { state, ready, update } = useProgress();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<LibraryCategoryFilter>("all");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [actionError, setActionError] = useState<string | null>(null);

  const filteredSnippets = useMemo(
    () => filterCodeSnippets(codeSnippets, {
      query,
      category: activeCategory,
      favoritesOnly,
      favoriteIds: state.favoriteSnippets,
    }),
    [query, activeCategory, favoritesOnly, state.favoriteSnippets],
  );

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [query, activeCategory, favoritesOnly]);

  const handleToggleFavorite = useCallback((snippetId: string) => {
    setActionError(null);
    try {
      update((current) => {
        const alreadyFavorite = current.favoriteSnippets.includes(snippetId);
        return {
          ...current,
          favoriteSnippets: alreadyFavorite
            ? current.favoriteSnippets.filter((id) => id !== snippetId)
            : [...current.favoriteSnippets, snippetId],
        };
      });
    } catch {
      setActionError("Не удалось обновить избранное. Проверь доступность локального хранилища и повтори попытку.");
    }
  }, [update]);

  const handleSaveNote = useCallback((snippetId: string, note: string) => {
    setActionError(null);
    const noteKey = `snippet:${snippetId}`;
    try {
      update((current) => {
        const nextNotes = { ...current.notes };
        if (note.trim()) {
          nextNotes[noteKey] = note;
        } else {
          delete nextNotes[noteKey];
        }
        return { ...current, notes: nextNotes };
      });
    } catch {
      setActionError("Не удалось сохранить заметку. Проверь локальное хранилище и повтори попытку.");
    }
  }, [update]);

  const handleDeleteNote = useCallback((snippetId: string) => {
    setActionError(null);
    const noteKey = `snippet:${snippetId}`;
    try {
      update((current) => {
        const nextNotes = { ...current.notes };
        delete nextNotes[noteKey];
        return { ...current, notes: nextNotes };
      });
    } catch {
      setActionError("Не удалось удалить заметку. Проверь локальное хранилище и повтори попытку.");
    }
  }, [update]);

  if (!ready) {
    return (
      <main className={styles.page} aria-busy="true" aria-live="polite">
        <div className={styles.loadingState}>Загружаем библиотеку кода...</div>
      </main>
    );
  }

  const visibleSnippets = filteredSnippets.slice(0, visibleCount);
  const hasMore = visibleSnippets.length < filteredSnippets.length;
  const favoriteCount = state.favoriteSnippets.filter((id) =>
    codeSnippets.some((snippet) => snippet.id === id),
  ).length;

  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <div className={styles.headingCopy}>
          <p className={styles.eyebrow}>ПРАКТИКА · FRONTEND</p>
          <h1>Библиотека кода</h1>
          <p className={styles.pageDescription}>
            Готовые примеры по основным технологиям Frontend. Изучай код, копируй его в проект и сохраняй собственные заметки.
          </p>
        </div>
        <div className={styles.summaryPanel}>
          <div className={styles.summaryIcon}><Code size={21} aria-hidden="true" /></div>
          <div>
            <strong>{codeSnippets.length} примеров</strong>
            <span>{favoriteCount} в избранном</span>
          </div>
        </div>
      </header>

      <section className={styles.controls} aria-label="Поиск и фильтры библиотеки кода">
        <label className={styles.searchBox}>
          <Search size={19} aria-hidden="true" />
          <span className={styles.visuallyHidden}>Поиск по библиотеке кода</span>
          <input
            type="search"
            value={query}
            onChange={(event: ChangeEvent<HTMLInputElement>) => setQuery(event.target.value)}
            placeholder="Поиск по названию, описанию или коду..."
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

        <div className={styles.tabsHeading}>
          <span>Категории</span>
          <span>Выбери технологию</span>
        </div>
        <div className={styles.tabs} role="tablist" aria-label="Категории примеров">
          {CATEGORY_TABS.map((tab) => {
            const count = getCategoryCount(codeSnippets, tab.key);
            const isActive = activeCategory === tab.key;
            return (
              <button
                key={tab.key}
                id={`library-tab-${tab.key}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="library-results"
                className={`${styles.tab} ${isActive ? styles.tabActive : ""}`}
                onClick={() => setActiveCategory(tab.key)}
              >
                {tab.label}
                <span className={styles.tabCount}>{count}</span>
              </button>
            );
          })}
        </div>

        <div className={styles.filterRow}>
          <button
            type="button"
            className={`${styles.favoriteFilter} ${favoritesOnly ? styles.favoriteFilterActive : ""}`}
            onClick={() => setFavoritesOnly((current) => !current)}
            aria-pressed={favoritesOnly}
          >
            <Star size={16} aria-hidden="true" />
            Только избранное
          </button>
          <span className={styles.filterResult}>
            Найдено: <strong>{filteredSnippets.length}</strong>
          </span>
        </div>
      </section>

      {actionError && <p className={styles.actionError} role="alert">{actionError}</p>}

      <section
        id="library-results"
        className={styles.resultsSection}
        role="tabpanel"
        aria-labelledby={`library-tab-${activeCategory}`}
        aria-label="Примеры кода"
      >
        {filteredSnippets.length === 0 ? (
          <div className={styles.emptyState}>
            <Code2 size={30} aria-hidden="true" />
            <h2>Примеры не найдены</h2>
            <p>
              {favoritesOnly
                ? "В этой категории пока нет избранных примеров. Добавь нужные фрагменты в избранное или отключи фильтр."
                : "Попробуй изменить поисковый запрос или выбрать другую категорию."}
            </p>
            <button
              type="button"
              className={styles.resetButton}
              onClick={() => {
                setQuery("");
                setActiveCategory("all");
                setFavoritesOnly(false);
              }}
            >
              Сбросить фильтры
            </button>
          </div>
        ) : (
          <>
            <div className={styles.resultsHeading}>
              <div>
                <h2>{CATEGORY_TABS.find((tab) => tab.key === activeCategory)?.label}</h2>
                <p>Примеры отсортированы по названию</p>
              </div>
              <span className={styles.resultsTotal}>{filteredSnippets.length} шт.</span>
            </div>

            <div className={styles.snippetGrid}>
              {visibleSnippets.map((snippet) => {
                const noteKey = `snippet:${snippet.id}`;
                return (
                  <CodeSnippetCard
                    key={snippet.id}
                    snippet={snippet}
                    isFavorite={state.favoriteSnippets.includes(snippet.id)}
                    savedNote={state.notes[noteKey] ?? ""}
                    onToggleFavorite={handleToggleFavorite}
                    onSaveNote={handleSaveNote}
                    onDeleteNote={handleDeleteNote}
                  />
                );
              })}
            </div>

            {hasMore && (
              <div className={styles.loadMoreWrap}>
                <button
                  type="button"
                  className={styles.loadMoreButton}
                  onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                >
                  Показать ещё ({filteredSnippets.length - visibleSnippets.length})
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}

