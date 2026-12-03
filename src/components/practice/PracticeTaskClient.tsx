"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import CodeBlock from "@/components/lesson/CodeBlock";
import { getTaskById } from "@/data/practice";
import { useProgress } from "@/hooks/useProgress";
import { runFunctionTask } from "@/lib/runner/function-runner";
import { buildWebPreviewDocument } from "@/lib/runner/web-preview";
import { isTestResultArray, type TestResult, type WebRunResult } from "@/lib/runner/types";
import type { Task } from "@/types/practice";
import styles from "./Practice.module.css";

const LEVEL_LABELS = { beginner: "Начальный", intermediate: "Средний", advanced: "Продвинутый" } as const;
const today = () => new Date().toISOString().slice(0, 10);

export default function PracticeTaskClient() {
  const params = useParams<{ id: string }>();
  const task = useMemo(() => getTaskById(params.id), [params.id]);
  const { state, ready, update } = useProgress();
  const [code, setCode] = useState(task?.starterCode ?? "");
  const [revealedHints, setRevealedHints] = useState(0);
  const [results, setResults] = useState<TestResult[] | null>(null);
  const [runError, setRunError] = useState<string | null>(null);
  const [previewDoc, setPreviewDoc] = useState("");
  const [isChecking, setIsChecking] = useState(false);
  const lastRunWasCheckRef = useRef(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const activeTokenRef = useRef<string | null>(null);
  const webTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const attemptsKey = task ? `attempts:${task.id}` : "";
  const attempts = task && state ? Number.parseInt(state.notes[attemptsKey] ?? "0", 10) || 0 : 0;
  const solved = task && state ? state.solvedTasks.includes(task.id) : false;

  const recordAttempt = useCallback(
    (taskId: string, success: boolean) => {
      update((current) => {
        const key = `attempts:${taskId}`;
        const previous = Number.parseInt(current.notes[key] ?? "0", 10) || 0;
        const wasSolved = current.solvedTasks.includes(taskId);
        const shouldLog = success && !wasSolved;
        return {
          ...current,
          notes: { ...current.notes, [key]: String(previous + 1) },
          solvedTasks: success && !wasSolved ? [...current.solvedTasks, taskId] : current.solvedTasks,
          activityLog: shouldLog
            ? [...current.activityLog, { date: today(), type: "task", ref: taskId }]
            : current.activityLog,
        };
      });
    },
    [update],
  );

  const handleFunctionCheck = async (currentTask: Extract<Task, { kind: "function" }>) => {
    setIsChecking(true);
    setRunError(null);
    setResults(null);
    const result = await runFunctionTask(currentTask, code, 2000);
    setResults(result.tests);
    setRunError(result.error ?? null);
    const success =
      !result.timedOut && !result.error && result.tests.length > 0 && result.tests.every((test) => test.passed);
    recordAttempt(currentTask.id, success);
    setIsChecking(false);
  };

  const handleWebMessage = useCallback(
    (event: MessageEvent) => {
      const frameWindow = iframeRef.current?.contentWindow;
      if (!frameWindow || event.source !== frameWindow) return;
      const data = event.data as Partial<WebRunResult> | null;
      if (!data || data.kind !== "web" || typeof data.token !== "string" || !isTestResultArray(data.checks)) return;
      if (data.token !== activeTokenRef.current || !lastRunWasCheckRef.current) return;
      if (webTimeoutRef.current) clearTimeout(webTimeoutRef.current);
      webTimeoutRef.current = null;
      setResults(data.checks);
      setRunError(null);
      const success = data.checks.length > 0 && data.checks.every((check) => check.passed);
      if (task) recordAttempt(task.id, success);
      setIsChecking(false);
    },
    [recordAttempt, task],
  );

  useEffect(() => {
    window.addEventListener("message", handleWebMessage);
    return () => window.removeEventListener("message", handleWebMessage);
  }, [handleWebMessage]);

  useEffect(() => {
    setCode(task?.starterCode ?? "");
    setRevealedHints(0);
    setResults(null);
    setRunError(null);
    setPreviewDoc("");
    setIsChecking(false);
    lastRunWasCheckRef.current = false;
    activeTokenRef.current = null;
    if (webTimeoutRef.current) clearTimeout(webTimeoutRef.current);
    webTimeoutRef.current = null;
  }, [task?.id, task?.starterCode]);

  useEffect(
    () => () => {
      if (webTimeoutRef.current) clearTimeout(webTimeoutRef.current);
    },
    [],
  );

  if (!ready)
    return (
      <main className={styles.page}>
        <p className={styles.muted}>Загружаем задание…</p>
      </main>
    );
  if (!task) {
    return (
      <main className={styles.page}>
        <div className={styles.empty}>
          Задание не найдено.{" "}
          <Link className={styles.cardLink} href="/practice">
            Вернуться к списку
          </Link>
        </div>
      </main>
    );
  }

  const setPreview = (mode: "preview" | "check") => {
    const token = `${task.id}-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    activeTokenRef.current = token;
    if (webTimeoutRef.current) clearTimeout(webTimeoutRef.current);
    webTimeoutRef.current = null;
    setResults(null);
    setRunError(null);
    lastRunWasCheckRef.current = mode === "check";
    setIsChecking(mode === "check");
    setPreviewDoc(buildWebPreviewDocument(code, task.kind === "web" ? task.checks : [], token, mode));
    if (mode === "check") {
      webTimeoutRef.current = setTimeout(() => {
        if (activeTokenRef.current !== token) return;
        activeTokenRef.current = null;
        setIsChecking(false);
        const timeoutMessage =
          "Предпросмотр не вернул результат за 3 секунды. Проверьте синтаксис и убедитесь, что скрипт не блокирует выполнение.";
        setRunError(timeoutMessage);
        setPreviewDoc("");
        setResults([
          {
            label: "Проверка предпросмотра",
            expected: "Ответ от iframe",
            actual: "Время ожидания истекло",
            passed: false,
            error: timeoutMessage,
          },
        ]);
        recordAttempt(task.id, false);
        webTimeoutRef.current = null;
      }, 3000);
    }
  };

  const handleEditorKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== "Tab") return;
    event.preventDefault();
    const target = event.currentTarget;
    const start = target.selectionStart;
    const end = target.selectionEnd;
    const next = `${code.slice(0, start)}  ${code.slice(end)}`;
    setCode(next);
    requestAnimationFrame(() => target.setSelectionRange(start + 2, start + 2));
  };

  const passedCount = results?.filter((result) => result.passed).length ?? 0;
  const totalCount = results?.length ?? 0;

  return (
    <main className={styles.page}>
      <Link className={styles.backLink} href="/practice">
        ← Все практические задания
      </Link>
      <header className={styles.header}>
        <span className={styles.eyebrow}>Практика · {LEVEL_LABELS[task.level]}</span>
        <h1 className={styles.title}>{task.title}</h1>
        <p className={styles.muted}>{task.description}</p>
        <div className={styles.metaRow}>
          <span className={styles.badge}>
            {task.kind === "web" ? "HTML · CSS · JS в предпросмотре" : "Функция · автоматические тесты"}
          </span>
          <span className={`${styles.badge} ${solved ? styles.badgeSuccess : ""}`}>
            {solved ? "Задание решено" : `Попыток: ${attempts}`}
          </span>
        </div>
      </header>

      <div className={styles.detailGrid}>
        <div className={styles.mainColumn}>
          <section className={styles.panel}>
            <h2>Условие</h2>
            <p>{task.statement}</p>
            <p className={styles.muted}>{task.expectedResult}</p>
          </section>
          <section className={styles.panel}>
            <h2>Необходимые знания</h2>
            <p className={styles.muted}>Перед решением повторите связанные уроки:</p>
            <ul className={styles.lessonList}>
              {task.requiredDays.map((day) => (
                <li key={day}>
                  <Link className={styles.lessonLink} href={`/lessons/${day}`}>
                    Урок {day}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section className={styles.panel}>
            <div className={styles.sectionHeading}>
              <h2>Подсказки</h2>
              <span className={styles.muted}>
                {revealedHints} из {task.hints.length}
              </span>
            </div>
            {revealedHints > 0 && <div className={styles.hint}>{task.hints[revealedHints - 1]}</div>}
            {revealedHints < task.hints.length ? (
              <button
                className={styles.secondaryButton}
                type="button"
                onClick={() => setRevealedHints((value) => Math.min(task.hints.length, value + 1))}
              >
                Показать {revealedHints === 0 ? "первую подсказку" : "следующую подсказку"}
              </button>
            ) : (
              <p className={styles.muted}>Все подсказки открыты.</p>
            )}
          </section>
          <section className={styles.panel}>
            <h2>Редактор кода</h2>
            <label className={styles.editorLabel} htmlFor="task-editor">
              Ваш код
            </label>
            <textarea
              id="task-editor"
              className={styles.editor}
              value={code}
              onChange={(event) => setCode(event.target.value)}
              onKeyDown={handleEditorKeyDown}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              aria-label="Редактор кода задания"
            />
            <div className={styles.actions}>
              {task.kind === "web" && (
                <button className={styles.secondaryButton} type="button" onClick={() => setPreview("preview")}>
                  Запустить предпросмотр
                </button>
              )}
              <button
                className={styles.button}
                type="button"
                disabled={isChecking}
                onClick={() => (task.kind === "function" ? void handleFunctionCheck(task) : setPreview("check"))}
              >
                {isChecking ? "Проверяем…" : "Проверить решение"}
              </button>
            </div>
            {task.kind === "function" && (
              <p className={styles.muted}>
                Код выполняется в отдельном Web Worker. При превышении лимита 2 секунды выполнение будет остановлено.
              </p>
            )}
          </section>
          {task.kind === "web" && previewDoc && (
            <section className={styles.panel}>
              <h2>Предпросмотр</h2>
              <iframe
                ref={iframeRef}
                className={styles.previewFrame}
                title={`Предпросмотр: ${task.title}`}
                sandbox="allow-scripts"
                srcDoc={previewDoc}
              />
              <p className={styles.muted}>
                Предпросмотр изолирован в iframe с sandbox="allow-scripts" без allow-same-origin.
              </p>
            </section>
          )}
          {(results || runError) && (
            <section className={styles.panel} aria-live="polite">
              <div className={styles.resultHeader}>
                <h2>Результаты проверки</h2>
                {results && (
                  <strong className={passedCount === totalCount ? styles.successText : styles.errorText}>
                    {passedCount} / {totalCount} пройдено
                  </strong>
                )}
              </div>
              {runError && <p className={styles.errorText}>{runError}</p>}
              {results && (
                <ul className={styles.resultList}>
                  {results.map((result, index) => (
                    <li
                      className={`${styles.resultItem} ${result.passed ? styles.passed : styles.failed}`}
                      key={`${result.label}-${index}`}
                    >
                      <strong>
                        {result.passed ? "✓" : "✕"} {result.label}
                      </strong>
                      <span className={styles.muted}>Ожидалось: {formatValue(result.expected)}</span>
                      <span className={styles.muted}>Получено: {formatValue(result.actual)}</span>
                      {result.error && <span className={styles.errorText}>Ошибка: {result.error}</span>}
                    </li>
                  ))}
                </ul>
              )}
              {results && passedCount === totalCount && totalCount > 0 && (
                <p className={styles.successText}>Отлично! Все проверки пройдены. Задание сохранено в решённых.</p>
              )}
              {results && passedCount < totalCount && (
                <p className={styles.muted}>
                  Изучите проваленные проверки, внесите изменения и запустите проверку снова.
                </p>
              )}
            </section>
          )}
        </div>

        <aside className={styles.sideColumn}>
          <section className={styles.panel}>
            <h2>Прогресс задания</h2>
            <p>
              <strong>{attempts}</strong> {attempts === 1 ? "попытка" : "попыток"}
            </p>
            <p className={solved ? styles.successText : styles.muted}>
              {solved
                ? "Задание отмечено как решённое."
                : "Задание будет засчитано, когда все проверки пройдут успешно."}
            </p>
          </section>
          <section className={styles.panel}>
            <h2>Как оценивается решение</h2>
            <p className={styles.muted}>
              {task.kind === "function"
                ? `Автоматически запускаются ${task.tests.length} теста с разными аргументами. Результат сравнивается с ожидаемым значением.`
                : `Автоматически проверяются ${task.checks.length} условия по DOM и вычисленным CSS-стилям внутри изолированного предпросмотра.`}
            </p>
          </section>
          <section className={styles.panel}>
            <h2>Разбор решения</h2>
            {attempts > 0 ? (
              <div className={styles.solution}>
                <p>{task.explanation}</p>
                <CodeBlock code={task.solution} language={task.kind === "web" ? "html" : "javascript"} />
              </div>
            ) : (
              <div className={styles.notice}>
                Решение откроется после первой проверки вашей попытки. Сначала попробуйте самостоятельно.
              </div>
            )}
          </section>
        </aside>
      </div>
    </main>
  );
}

function formatValue(value: unknown): string {
  if (typeof value === "string") return value;
  if (value === undefined) return "undefined";
  try {
    return JSON.stringify(value) ?? String(value);
  } catch {
    return String(value);
  }
}
