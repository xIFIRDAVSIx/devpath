"use client";

import { useCallback, useEffect, useMemo, useState, type ChangeEvent } from "react";
import { useProgress } from "@/hooks/useProgress";
import { INTERVIEW_ITEMS as RAW_INTERVIEW_ITEMS } from "@/data/interview";
import { evaluateWithAnswerEvaluator } from "@/lib/evaluator";
import type { AnswerEvaluation, InterviewCategory, InterviewItem, InterviewLevel } from "@/types/interview";
import InterviewQuestionCard from "./InterviewQuestionCard";
import styles from "./Interview.module.css";

// Явно задаём тип данным: исходный индекс словаря вопросов сейчас экспортируется как any.
const INTERVIEW_ITEMS: InterviewItem[] = RAW_INTERVIEW_ITEMS;

type Mode = "reference" | "training";
type CategoryFilter = InterviewCategory | "all";
type LevelFilter = InterviewLevel | "all";

const CATEGORY_OPTIONS: { id: InterviewCategory; label: string }[] = [
  { id: "html", label: "HTML" },
  { id: "css", label: "CSS" },
  { id: "javascript", label: "JavaScript" },
  { id: "typescript", label: "TypeScript" },
  { id: "react", label: "React" },
  { id: "nextjs", label: "Next.js" },
  { id: "git", label: "Git" },
  { id: "general", label: "Общие вопросы" },
];

const CATEGORY_LABELS: Record<InterviewItem["category"], string> = {
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript",
  typescript: "TypeScript",
  react: "React",
  nextjs: "Next.js",
  git: "Git",
  general: "Общие вопросы",
};

const LEVEL_LABELS: Record<InterviewItem["level"], string> = {
  intern: "Intern",
  junior: "Junior",
  middle: "Middle",
};

const PAGE_SIZE = 24;

function normalizeSearch(value: string): string {
  return value.toLocaleLowerCase("ru-RU").replace(/ё/g, "е").trim();
}

function getRandomQuestion(excludeId?: string): InterviewItem {
  const candidates = INTERVIEW_ITEMS.filter((item) => item.id !== excludeId);
  const source = candidates.length > 0 ? candidates : INTERVIEW_ITEMS;
  return source[Math.floor(Math.random() * source.length)];
}

function getSuggestedWording(answer: string): string {
  const sentences = answer.split(/(?<=[.!?])\s+/).filter(Boolean);
  return sentences.slice(0, 2).join(" ") || answer;
}

export default function InterviewClient() {
  const { state, ready, update } = useProgress();
  const [mode, setMode] = useState<Mode>("reference");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [level, setLevel] = useState<LevelFilter>("all");
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [questionId, setQuestionId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [evaluation, setEvaluation] = useState<AnswerEvaluation | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [saveSucceeded, setSaveSucceeded] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);

  useEffect(() => {
    if (!questionId) setQuestionId(getRandomQuestion().id);
  }, [questionId]);

  const filteredItems = useMemo(() => {
    const normalizedQuery = normalizeSearch(query);
    return INTERVIEW_ITEMS.filter((item: InterviewItem) => {
      const matchesCategory = category === "all" || item.category === category;
      const matchesLevel = level === "all" || item.level === level;
      const haystack = normalizeSearch(
        [
          item.ru,
          item.en ?? "",
          item.answer,
          ...item.keywords.flatMap((keyword: InterviewItem["keywords"][number]) => [
            keyword.concept,
            ...keyword.aliases,
          ]),
        ].join(" "),
      );
      const matchesQuery = !normalizedQuery || haystack.includes(normalizedQuery);
      return matchesCategory && matchesLevel && matchesQuery;
    });
  }, [category, level, query]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [category, level, query]);

  const history = state?.interviewHistory ?? [];
  const averageScore = history.length ? history.reduce((sum, attempt) => sum + attempt.score, 0) / history.length : 0;

  const weakCategories = useMemo(() => {
    const grouped = new Map<InterviewCategory, number[]>();
    const byId = new Map(INTERVIEW_ITEMS.map((item) => [item.id, item.category]));
    for (const attempt of history) {
      const itemCategory = byId.get(attempt.questionId);
      if (!itemCategory) continue;
      const scores = grouped.get(itemCategory) ?? [];
      scores.push(attempt.score);
      grouped.set(itemCategory, scores);
    }
    return [...grouped.entries()]
      .map(([id, scores]) => ({
        id,
        label: CATEGORY_LABELS[id],
        average: scores.reduce((sum, score) => sum + score, 0) / scores.length,
        count: scores.length,
      }))
      .sort((a, b) => a.average - b.average)
      .slice(0, 3);
  }, [history]);

  const currentQuestion = questionId ? (INTERVIEW_ITEMS.find((item) => item.id === questionId) ?? null) : null;

  const handleNextQuestion = useCallback(() => {
    const next = getRandomQuestion(questionId ?? undefined);
    setQuestionId(next.id);
    setDraft("");
    setEvaluation(null);
    setActionError(null);
    setSaveSucceeded(false);
    setIsEvaluating(false);
  }, [questionId]);

  const handleSubmitAnswer = useCallback(async () => {
    if (!currentQuestion || isEvaluating) return;
    const trimmed = draft.trim();
    if (trimmed.length < 8) {
      setActionError("Напиши хотя бы несколько предложений, чтобы оценка имела смысл.");
      return;
    }

    setIsEvaluating(true);
    setActionError(null);
    setSaveSucceeded(false);

    try {
      const result = await evaluateWithAnswerEvaluator(currentQuestion, trimmed);
      const date = new Date().toISOString().slice(0, 10);
      setEvaluation(result);

      update((current) => ({
        ...current,
        interviewHistory: [
          ...(current.interviewHistory ?? []),
          { questionId: currentQuestion.id, score: result.score, date },
        ],
        activityLog: [...(current.activityLog ?? []), { date, type: "interview", ref: currentQuestion.id }],
      }));
      setSaveSucceeded(true);
    } catch {
      setActionError("Не удалось оценить или сохранить ответ. Попробуй ещё раз.");
    } finally {
      setIsEvaluating(false);
    }
  }, [currentQuestion, draft, isEvaluating, update]);

  if (!ready) {
    return (
      <main className={styles.page} aria-busy="true">
        <p className={styles.loading}>Загружаем подготовку к собеседованию…</p>
      </main>
    );
  }

  const visibleItems = filteredItems.slice(0, visibleCount);
  const currentQuestionCount = filteredItems.length;

  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>ПОДГОТОВКА · FRONTEND</p>
          <h1>Подготовка к собеседованию</h1>
          <p className={styles.lead}>
            Повторяй ключевые темы Frontend, тренируй ответы своими словами и отслеживай прогресс.
          </p>
        </div>
        <div className={styles.questionCounter}>
          <strong>{INTERVIEW_ITEMS.length}</strong>
          <span>вопросов в базе</span>
        </div>
      </header>

      <section className={styles.statsGrid} aria-label="Статистика подготовки">
        <article className={styles.statCard}>
          <span className={styles.statLabel}>Средняя оценка</span>
          <strong className={styles.statValue}>
            {history.length ? averageScore.toFixed(1) : "—"}
            <small>/10</small>
          </strong>
          <span className={styles.statHint}>По всем сохранённым ответам</span>
        </article>
        <article className={styles.statCard}>
          <span className={styles.statLabel}>Ответов дано</span>
          <strong className={styles.statValue}>{history.length}</strong>
          <span className={styles.statHint}>Попытки сохраняются в прогрессе</span>
        </article>
        <article className={`${styles.statCard} ${styles.weakStat}`}>
          <span className={styles.statLabel}>Зоны для повторения</span>
          {weakCategories.length ? (
            <div className={styles.weakList}>
              {weakCategories.map((item) => (
                <span key={item.id}>
                  {item.label} · {item.average.toFixed(1)}/10
                </span>
              ))}
            </div>
          ) : (
            <strong className={styles.statValue}>Пока нет данных</strong>
          )}
          <span className={styles.statHint}>Категории с самыми низкими средними оценками</span>
        </article>
      </section>

      <section className={styles.notice} role="note">
        <span className={styles.noticeMark} aria-hidden="true">
          i
        </span>
        <p>
          <strong>Как работает оценка:</strong> она приблизительная и основана на совпадении ключевых понятий и их
          вариантов написания, длине ответа и явно размеченных ошибочных утверждениях. Это не ИИ-оценка смысла: система
          может не распознать хороший ответ другими словами или засчитать термин без глубокого понимания.
        </p>
      </section>

      <div className={styles.modeTabs} role="tablist" aria-label="Режим подготовки">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "reference"}
          className={`${styles.modeTab} ${mode === "reference" ? styles.modeTabActive : ""}`}
          onClick={() => setMode("reference")}
        >
          Справочник
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "training"}
          className={`${styles.modeTab} ${mode === "training" ? styles.modeTabActive : ""}`}
          onClick={() => setMode("training")}
        >
          Тренировка
        </button>
      </div>

      {mode === "reference" ? (
        <section className={styles.referenceSection} aria-label="Справочник вопросов">
          <div className={styles.referenceHeader}>
            <div>
              <h2>Вопросы и ответы</h2>
              <p>Выбери категорию и уровень, затем раскрой вопрос, чтобы увидеть подробный ответ.</p>
            </div>
            <span className={styles.resultCount}>{currentQuestionCount} вопросов</span>
          </div>

          <label className={styles.searchBox}>
            <span className={styles.searchGlyph} aria-hidden="true">
              ⌕
            </span>
            <span className={styles.visuallyHidden}>Поиск по вопросам</span>
            <input
              type="search"
              value={query}
              onChange={(event: ChangeEvent<HTMLInputElement>) => setQuery(event.target.value)}
              placeholder="Поиск по вопросу, ответу или понятию…"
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

          <div className={styles.categoryTabs} role="group" aria-label="Фильтр по категории">
            <button
              type="button"
              className={`${styles.categoryTab} ${category === "all" ? styles.categoryTabActive : ""}`}
              aria-pressed={category === "all"}
              onClick={() => setCategory("all")}
            >
              Все
            </button>
            {CATEGORY_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`${styles.categoryTab} ${category === option.id ? styles.categoryTabActive : ""}`}
                aria-pressed={category === option.id}
                onClick={() => setCategory(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className={styles.filterRow}>
            <label className={styles.selectLabel}>
              Уровень
              <select
                value={level}
                onChange={(event: ChangeEvent<HTMLSelectElement>) => setLevel(event.target.value as LevelFilter)}
              >
                <option value="all">Все уровни</option>
                <option value="intern">Intern</option>
                <option value="junior">Junior</option>
                <option value="middle">Middle</option>
              </select>
            </label>
            <span className={styles.filterSummary}>
              Показано {visibleItems.length} из {currentQuestionCount}
            </span>
          </div>

          {visibleItems.length === 0 ? (
            <div className={styles.emptyState}>По выбранным параметрам вопросы не найдены.</div>
          ) : (
            <div className={styles.questionList}>
              {visibleItems.map((item) => (
                <InterviewQuestionCard
                  key={item.id}
                  item={item}
                  expanded={expandedId === item.id}
                  onToggle={() => setExpandedId((current) => (current === item.id ? null : item.id))}
                />
              ))}
            </div>
          )}
          {visibleItems.length < currentQuestionCount && (
            <button
              type="button"
              className={styles.moreButton}
              onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
            >
              Показать ещё вопросы
            </button>
          )}
        </section>
      ) : (
        <section className={styles.trainingSection} aria-label="Тренировка ответов">
          {!currentQuestion ? (
            <p className={styles.loading}>Подбираем вопрос…</p>
          ) : (
            <>
              <div className={styles.trainingTopline}>
                <span className={styles.trainingLabel}>Случайный вопрос</span>
                <div className={styles.trainingMeta}>
                  <span>{CATEGORY_LABELS[currentQuestion.category]}</span>

                  <span className={`${styles.levelBadge} ${styles[`level_${currentQuestion.level}`]}`}>
                    {LEVEL_LABELS[currentQuestion.level]}
                  </span>
                </div>
              </div>
              <h2 className={styles.trainingQuestion}>{currentQuestion.ru}</h2>
              {currentQuestion.en && <p className={styles.trainingEnglish}>{currentQuestion.en}</p>}
              <p className={styles.trainingInstruction}>
                Ответь своими словами так, как отвечал(а) бы интервьюеру. Постарайся объяснить принцип и привести
                пример.
              </p>

              <label className={styles.answerLabel} htmlFor="interview-answer">
                Твой ответ
              </label>
              <textarea
                id="interview-answer"
                className={styles.answerInput}
                value={draft}
                onChange={(event: ChangeEvent<HTMLTextAreaElement>) => setDraft(event.target.value)}
                placeholder="Напиши ответ своими словами…"
                rows={8}
                disabled={Boolean(evaluation) || isEvaluating}
              />
              <div className={styles.answerFooter}>
                <span>{draft.trim() ? draft.trim().split(/\s+/).length : 0} слов</span>
                {!evaluation ? (
                  <button
                    type="button"
                    className={styles.primaryButton}
                    onClick={handleSubmitAnswer}
                    disabled={draft.trim().length < 8 || isEvaluating}
                  >
                    {isEvaluating ? "Проверяем…" : "Отправить ответ"}
                  </button>
                ) : (
                  <button type="button" className={styles.primaryButton} onClick={handleNextQuestion}>
                    Следующий вопрос <span aria-hidden="true">→</span>
                  </button>
                )}
              </div>

              {actionError && (
                <p className={styles.errorMessage} role="alert">
                  {actionError}
                </p>
              )}

              {evaluation && (
                <div className={styles.resultPanel} aria-live="polite">
                  <div className={styles.resultHeading}>
                    <div>
                      <span className={styles.resultEyebrow}>РЕЗУЛЬТАТ ПОПЫТКИ</span>
                      <h3>Оценка ответа</h3>
                    </div>
                    <strong className={styles.scoreValue}>
                      {evaluation.score}
                      <small>/10</small>
                    </strong>
                  </div>
                  <div
                    className={styles.scoreTrack}
                    role="progressbar"
                    aria-label="Оценка ответа"
                    aria-valuemin={0}
                    aria-valuemax={10}
                    aria-valuenow={evaluation.score}
                  >
                    <div className={styles.scoreFill} style={{ width: `${evaluation.score * 10}%` }} />
                  </div>

                  <div className={styles.metricGrid}>
                    <div>
                      <span>Корректность</span>
                      <strong>{evaluation.correctness.toFixed(1)}/10</strong>
                    </div>
                    <div>
                      <span>Полнота</span>
                      <strong>{evaluation.completeness.toFixed(1)}/10</strong>
                    </div>
                    <div>
                      <span>Точность</span>
                      <strong>{evaluation.accuracy.toFixed(1)}/10</strong>
                    </div>
                  </div>

                  <div className={styles.coverageGrid}>
                    <section>
                      <h4>Покрыто</h4>
                      {evaluation.covered.length ? (
                        <ul className={styles.coveredList}>
                          {evaluation.covered.map((concept) => (
                            <li key={concept}>{concept}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className={styles.smallMuted}>Ключевые понятия не найдены.</p>
                      )}
                    </section>
                    <section>
                      <h4>Упущено</h4>
                      {evaluation.missed.length ? (
                        <ul className={styles.missedList}>
                          {evaluation.missed.map((concept) => (
                            <li key={concept}>{concept}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className={styles.smallMuted}>Все понятия из списка найдены.</p>
                      )}
                    </section>
                  </div>

                  <section className={styles.suggestionBox}>
                    <h4>Как улучшить ответ</h4>
                    <p>{evaluation.suggestion}</p>
                  </section>

                  <section className={styles.modelAnswer}>
                    <h4>Вариант формулировки для собеседования</h4>
                    <p>{getSuggestedWording(currentQuestion.answer)}</p>
                  </section>

                  <details className={styles.referenceAnswer}>
                    <summary>Показать полный эталонный ответ</summary>
                    <p>{currentQuestion.answer}</p>
                    {currentQuestion.example && (
                      <pre>
                        <code>{currentQuestion.example}</code>
                      </pre>
                    )}
                  </details>

                  {saveSucceeded && <p className={styles.savedNote}>Попытка сохранена в истории подготовки.</p>}
                </div>
              )}
            </>
          )}
        </section>
      )}
    </main>
  );
}
