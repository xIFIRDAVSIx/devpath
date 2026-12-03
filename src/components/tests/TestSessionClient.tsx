"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ProgressBar from "@/components/ui/ProgressBar";
import { getTestById } from "@/data/tests";
import { useProgress } from "@/hooks/useProgress";
import { runPracticalQuestion } from "@/lib/tests/practical-runner";
import type { FunctionRunResult } from "@/lib/runner/types";
import type { AnswerOption, Question, Test, UserAnswer } from "@/types/tests";
import styles from "./Tests.module.css";

type AnswerMap = Record<string, UserAnswer>;
type CodeMap = Record<string, string>;
const today = () => new Date().toISOString().slice(0, 10);
const KIND_LABELS: Record<Question["kind"], string> = {
  single: "Один правильный ответ",
  multiple: "Несколько правильных ответов",
  truefalse: "Верно или неверно",
  "find-bug": "Найти ошибку",
  predict: "Предсказать результат",
  practical: "Практическая задача",
};

function optionText(options: AnswerOption[] | undefined, id: string): string {
  return options?.find((option) => option.id === id)?.text ?? id;
}
function isCorrect(question: Question, answer: UserAnswer): boolean {
  if (question.kind === "multiple") {
    if (!Array.isArray(answer)) return false;
    const expected = [...question.correct].sort();
    const actual = [...answer].sort();
    return expected.length === actual.length && expected.every((value, index) => value === actual[index]);
  }
  if (question.kind === "truefalse") return answer === question.correct;
  if (question.kind === "practical") return answer === true;
  return typeof answer === "string" && answer === question.correct;
}
function correctLabel(question: Question): string {
  if (question.kind === "multiple") return question.correct.map((id) => optionText(question.options, id)).join("; ");
  if (question.kind === "truefalse") return question.correct ? "Верно" : "Неверно";
  if (question.kind === "practical") return question.correct;
  return optionText("options" in question ? question.options : undefined, question.correct);
}
function answerLabel(question: Question, answer: UserAnswer): string {
  if (answer === null) return "Нет ответа";
  if (question.kind === "multiple")
    return Array.isArray(answer) && answer.length
      ? answer.map((id) => optionText(question.options, id)).join("; ")
      : "Нет ответа";
  if (question.kind === "truefalse") return answer === true ? "Верно" : answer === false ? "Неверно" : "Нет ответа";
  if (question.kind === "practical") return answer === true ? "Все тесты пройдены" : "Функция не прошла все тесты";
  return typeof answer === "string"
    ? optionText("options" in question ? question.options : undefined, answer)
    : "Нет ответа";
}
function QuestionCode({ code }: { code: string }) {
  return (
    <pre className={styles.code}>
      <code>{code}</code>
    </pre>
  );
}
function formatValue(value: unknown): string {
  if (typeof value === "string") return value;
  try {
    return JSON.stringify(value) ?? String(value);
  } catch {
    return String(value);
  }
}

export default function TestSessionClient() {
  const params = useParams<{ id: string }>();
  const test = useMemo(() => getTestById(params.id), [params.id]);
  const { state, ready, update } = useProgress();
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [codeDrafts, setCodeDrafts] = useState<CodeMap>({});
  const [practicalRuns, setPracticalRuns] = useState<Record<string, FunctionRunResult>>({});
  const [checkingPractical, setCheckingPractical] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [savedResult, setSavedResult] = useState<{ score: number; total: number; percent: number } | null>(null);
  const savedRef = useRef(false);

  useEffect(() => {
    if (!test) return;
    setAnswers({});
    setCodeDrafts({});
    setPracticalRuns({});
    setCurrentIndex(0);
    setCompleted(false);
    setSavedResult(null);
    savedRef.current = false;
  }, [test?.id]);

  const recordResult = useCallback(
    (activeTest: Test, submitted: AnswerMap) => {
      if (savedRef.current) return;
      savedRef.current = true;
      const score = activeTest.questions.reduce(
        (total, question) => total + (isCorrect(question, submitted[question.id] ?? null) ? 1 : 0),
        0,
      );
      const total = activeTest.questions.length;
      const date = today();
      const percent = total ? Math.round((score / total) * 100) : 0;
      update((current) => ({
        ...current,
        testResults: {
          ...current.testResults,
          [activeTest.id]: [...(current.testResults[activeTest.id] ?? []), { score, total, date }],
        },
        activityLog: [...current.activityLog, { date, type: "test", ref: activeTest.id }],
      }));
      setSavedResult({ score, total, percent });
      setCompleted(true);
    },
    [update],
  );

  const finishTest = () => {
    if (test && !completed) recordResult(test, answers);
  };
  const currentQuestion = test?.questions[currentIndex];
  const answeredCount = test
    ? test.questions.filter((question) => {
        const answer = answers[question.id];
        return Array.isArray(answer) ? answer.length > 0 : answer !== null && answer !== undefined;
      }).length
    : 0;

  const saveAnswer = (question: Question, answer: UserAnswer) =>
    setAnswers((current) => ({ ...current, [question.id]: answer }));
  const handlePracticalCheck = async (question: Extract<Question, { kind: "practical" }>) => {
    setCheckingPractical(true);
    try {
      const result = await runPracticalQuestion(question, codeDrafts[question.id] ?? question.starterCode, 2000);
      setPracticalRuns((current) => ({ ...current, [question.id]: result }));
      const passed =
        !result.timedOut && !result.error && result.tests.length > 0 && result.tests.every((item) => item.passed);
      saveAnswer(question, passed);
    } catch (error) {
      setPracticalRuns((current) => ({
        ...current,
        [question.id]: {
          kind: "function",
          timedOut: false,
          tests: [],
          error: error instanceof Error ? error.message : "Не удалось выполнить проверку.",
        },
      }));
      saveAnswer(question, false);
    } finally {
      setCheckingPractical(false);
    }
  };
  const retake = () => {
    setAnswers({});
    setCodeDrafts({});
    setPracticalRuns({});
    setCurrentIndex(0);
    setCompleted(false);
    setSavedResult(null);
    savedRef.current = false;
  };

  if (!ready)
    return (
      <main className={styles.page}>
        <p className={styles.muted}>Загружаем тест…</p>
      </main>
    );
  if (!test)
    return (
      <main className={styles.page}>
        <p className={styles.empty}>
          Тест не найден. <Link href="/tests">Вернуться к списку</Link>
        </p>
      </main>
    );

  const wrong = completed
    ? test.questions.filter((question) => !isCorrect(question, answers[question.id] ?? null))
    : [];
  const repeatGroups = Array.from(
    wrong
      .reduce((groups, question) => {
        const current = groups.get(question.topic) ?? [];
        current.push(question);
        groups.set(question.topic, current);
        return groups;
      }, new Map<string, Question[]>())
      .entries(),
  );

  if (completed && savedResult)
    return (
      <main className={styles.page}>
        <Link className={styles.backLink} href="/tests">
          ← Все тесты
        </Link>
        <header className={styles.header}>
          <span className={styles.eyebrow}>РЕЗУЛЬТАТ ТЕСТА</span>
          <h1>{test.title}</h1>
          <div className={styles.resultHero}>
            <strong>
              {savedResult.score} / {savedResult.total}
            </strong>
            <span>{savedResult.percent}% правильных ответов</span>
          </div>
          <ProgressBar value={savedResult.percent} label="Результат" />
          <p className={styles.muted}>Попытка сохранена в истории тестов.</p>
        </header>
        {wrong.length > 0 ? (
          <section className={styles.panel}>
            <h2>Ошибочные ответы</h2>
            <div className={styles.resultList}>
              {wrong.map((question) => (
                <article className={styles.resultItem} key={question.id}>
                  <span className={styles.cardMeta}>
                    {question.topic} · урок {question.lessonDay}
                  </span>
                  <h3>{question.text}</h3>
                  {question.code && <QuestionCode code={question.code} />}
                  <p>
                    <strong>Ваш ответ:</strong> {answerLabel(question, answers[question.id] ?? null)}
                  </p>
                  <p>
                    <strong>Правильный ответ:</strong> {correctLabel(question)}
                  </p>
                  <p className={styles.muted}>{question.explanation}</p>
                  <Link className={styles.lessonLink} href={`/lessons/${question.lessonDay}`}>
                    Повторить урок {question.lessonDay} →
                  </Link>
                  {question.kind === "practical" &&
                    practicalRuns[question.id]?.tests.map((item) => (
                      <p key={item.label} className={item.passed ? styles.passText : styles.failText}>
                        {item.passed ? "✓" : "×"} {item.label}: ожидалось {formatValue(item.expected)}, получено{" "}
                        {formatValue(item.actual)}
                      </p>
                    ))}
                </article>
              ))}
            </div>
          </section>
        ) : (
          <section className={styles.successPanel}>
            <h2>Отличный результат!</h2>
            <p>Ошибок нет. Вы правильно ответили на все вопросы.</p>
          </section>
        )}
        {repeatGroups.length > 0 && (
          <section className={styles.panel}>
            <h2>Что повторить</h2>
            <p className={styles.muted}>Темы сгруппированы по вопросам, на которые не удалось ответить правильно.</p>
            <div className={styles.topicRepeatList}>
              {repeatGroups.map(([topic, questions]) => (
                <div className={styles.topicRepeat} key={topic}>
                  <strong>{topic}</strong>
                  <span>{questions.length} ошибочных вопросов</span>
                  <div>
                    {questions.map((question) => (
                      <Link key={question.id} href={`/lessons/${question.lessonDay}`}>
                        Урок {question.lessonDay}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
        <div className={styles.footerActions}>
          <button type="button" className={styles.primaryButton} onClick={retake}>
            Пройти заново
          </button>
          <Link className={styles.secondaryButton} href="/tests">
            К списку тестов
          </Link>
        </div>
      </main>
    );

  return (
    <main className={styles.page}>
      <Link className={styles.backLink} href="/tests">
        ← Все тесты
      </Link>
      <header className={styles.header}>
        <span className={styles.eyebrow}>
          {test.scope === "week"
            ? `НЕДЕЛЯ ${test.week}`
            : test.scope === "topic"
              ? "ТЕМАТИЧЕСКИЙ ТЕСТ"
              : "ИТОГОВЫЙ ЭКЗАМЕН"}
        </span>
        <h1>{test.title}</h1>
        <div className={styles.sessionMeta}>
          <span>
            Вопрос {currentIndex + 1} из {test.questions.length}
          </span>
          <span>Отвечено: {answeredCount}</span>
        </div>
        <ProgressBar value={Math.round((answeredCount / test.questions.length) * 100)} label="Заполнено" />
      </header>
      <div className={styles.sessionLayout}>
        <section className={styles.questionPanel}>
          {currentQuestion && (
            <QuestionView
              question={currentQuestion}
              answer={answers[currentQuestion.id] ?? null}
              onAnswer={(answer) => saveAnswer(currentQuestion, answer)}
              code={
                codeDrafts[currentQuestion.id] ??
                (currentQuestion.kind === "practical" ? currentQuestion.starterCode : "")
              }
              onCodeChange={(value) => {
                setCodeDrafts((current) => ({ ...current, [currentQuestion.id]: value }));
                setPracticalRuns((current) => {
                  const next = { ...current };
                  delete next[currentQuestion.id];
                  return next;
                });
                saveAnswer(currentQuestion, null);
              }}
              onPracticalCheck={
                currentQuestion.kind === "practical" ? () => handlePracticalCheck(currentQuestion) : undefined
              }
              practicalRun={practicalRuns[currentQuestion.id]}
              checkingPractical={checkingPractical}
            />
          )}
          <div className={styles.navigation}>
            <button
              type="button"
              className={styles.secondaryButton}
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((value) => Math.max(0, value - 1))}
            >
              ← Назад
            </button>
            {currentIndex < test.questions.length - 1 ? (
              <button
                type="button"
                className={styles.primaryButton}
                onClick={() => setCurrentIndex((value) => Math.min(test.questions.length - 1, value + 1))}
              >
                Следующий вопрос →
              </button>
            ) : (
              <button type="button" className={styles.primaryButton} onClick={finishTest}>
                Завершить тест
              </button>
            )}
          </div>
          {currentIndex === test.questions.length - 1 && (
            <p className={styles.muted}>Неотвеченные вопросы будут засчитаны как неправильные.</p>
          )}
        </section>
        <aside className={styles.questionNav}>
          <h2>Навигация</h2>
          <p className={styles.muted}>Переходите между вопросами в любом порядке.</p>
          <div className={styles.numberGrid}>
            {test.questions.map((question, index) => {
              const answer = answers[question.id];
              const isAnswered = Array.isArray(answer) ? answer.length > 0 : answer !== null && answer !== undefined;
              return (
                <button
                  key={question.id}
                  type="button"
                  aria-label={`Перейти к вопросу ${index + 1}${isAnswered ? ", отвечено" : ", нет ответа"}`}
                  className={`${styles.numberButton} ${index === currentIndex ? styles.numberActive : ""} ${isAnswered ? styles.numberAnswered : ""}`}
                  onClick={() => setCurrentIndex(index)}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
          <button type="button" className={styles.finishButton} onClick={finishTest}>
            Завершить тест
          </button>
        </aside>
      </div>
    </main>
  );
}

function QuestionView({
  question,
  answer,
  onAnswer,
  code,
  onCodeChange,
  onPracticalCheck,
  practicalRun,
  checkingPractical,
}: {
  question: Question;
  answer: UserAnswer;
  onAnswer: (answer: UserAnswer) => void;
  code: string;
  onCodeChange: (value: string) => void;
  onPracticalCheck?: () => void;
  practicalRun?: FunctionRunResult;
  checkingPractical: boolean;
}) {
  const selected = Array.isArray(answer) ? answer : [];
  return (
    <div className={styles.questionContent}>
      <div className={styles.questionTop}>
        <span className={styles.cardMeta}>{KIND_LABELS[question.kind]}</span>
        <span className={styles.cardMeta}>
          {question.topic} · урок {question.lessonDay}
        </span>
      </div>
      <h2>{question.text}</h2>
      {question.code && <QuestionCode code={question.code} />}
      {question.kind === "truefalse" && (
        <div className={styles.answerOptions}>
          <button
            type="button"
            aria-pressed={answer === true}
            className={answer === true ? styles.optionSelected : styles.optionButton}
            onClick={() => onAnswer(true)}
          >
            Верно
          </button>
          <button
            type="button"
            aria-pressed={answer === false}
            className={answer === false ? styles.optionSelected : styles.optionButton}
            onClick={() => onAnswer(false)}
          >
            Неверно
          </button>
        </div>
      )}
      {(question.kind === "single" || question.kind === "find-bug" || question.kind === "predict") && (
        <div className={styles.answerOptions} role="radiogroup" aria-label="Варианты ответа">
          {question.options.map((option) => (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={answer === option.id}
              className={answer === option.id ? styles.optionSelected : styles.optionButton}
              onClick={() => onAnswer(option.id)}
            >
              <span className={styles.optionId}>{option.id.toUpperCase()}</span>
              {option.text}
            </button>
          ))}
        </div>
      )}
      {question.kind === "multiple" && (
        <div className={styles.answerOptions}>
          {question.options.map((option) => (
            <label className={styles.checkOption} key={option.id}>
              <input
                type="checkbox"
                checked={selected.includes(option.id)}
                onChange={(event) => {
                  const next = event.target.checked
                    ? [...selected, option.id]
                    : selected.filter((id) => id !== option.id);
                  onAnswer(next);
                }}
              />
              {option.text}
            </label>
          ))}
        </div>
      )}
      {question.kind === "practical" && (
        <div className={styles.practicalEditor}>
          <label htmlFor={`practical-${question.id}`}>
            Редактор функции <span>JavaScript · Web Worker</span>
          </label>
          <textarea
            id={`practical-${question.id}`}
            value={code}
            onChange={(event) => onCodeChange(event.target.value)}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
          />
          <button
            type="button"
            className={styles.primaryButton}
            disabled={checkingPractical}
            onClick={onPracticalCheck}
          >
            {checkingPractical ? "Проверяем…" : "Проверить функцию"}
          </button>
          {practicalRun && (
            <div className={styles.runResults}>
              {practicalRun.error && <p className={styles.failText}>{practicalRun.error}</p>}
              {practicalRun.tests.map((item) => (
                <p key={item.label} className={item.passed ? styles.passText : styles.failText}>
                  {item.passed ? "✓" : "×"} {item.label}: ожидалось {formatValue(item.expected)}, получено{" "}
                  {formatValue(item.actual)}
                  {item.error ? ` — ${item.error}` : ""}
                </p>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
