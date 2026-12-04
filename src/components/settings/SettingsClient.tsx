"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import { useProgress } from "@/hooks/useProgress";
import { emptyState, SCHEMA_VERSION } from "@/lib/storage/storage";
import { exportBackup, getStorageInfo, parseBackup } from "@/lib/storage/backup";
import type { BackupSummary } from "@/types/backup";
import type { UserState } from "@/types";
import LanguageSettings from "./LanguageSettings";
import styles from "./Settings.module.css";

type ImportPreview = {
  state: UserState;
  summary: BackupSummary;
};

type Message = { kind: "success" | "error"; text: string } | null;

function formatCount(value: number): string {
  return new Intl.NumberFormat("ru-RU").format(value);
}

function formatSize(value: number): string {
  if (value <= 0) return "0 Б";
  if (value < 1) return `${Math.max(1, Math.round(value * 1024))} Б`;
  return `${value.toFixed(1).replace(".", ",")} КБ`;
}

function StateSummary({ state, title }: { state: UserState; title: string }) {
  const testsTaken = Object.values(state.testResults).filter((attempts) => attempts.length > 0).length;
  return (
    <div className={styles.summaryBox}>
      <h3>{title}</h3>
      <dl className={styles.summaryGrid}>
        <div>
          <dt>Завершённые уроки</dt>
          <dd>{formatCount(state.completedLessons.length)}</dd>
        </div>
        <div>
          <dt>Выученные термины</dt>
          <dd>{formatCount(state.learnedTerms.length)}</dd>
        </div>
        <div>
          <dt>Решённые задачи</dt>
          <dd>{formatCount(state.solvedTasks.length)}</dd>
        </div>
        <div>
          <dt>Пройденные тесты</dt>
          <dd>{formatCount(testsTaken)}</dd>
        </div>
        <div>
          <dt>Ответы на собеседовании</dt>
          <dd>{formatCount(state.interviewHistory.length)}</dd>
        </div>
      </dl>
    </div>
  );
}

function SummaryDifference({ current, imported }: { current: UserState; imported: UserState }) {
  const rows: { label: string; current: number; imported: number }[] = [
    { label: "Уроки", current: current.completedLessons.length, imported: imported.completedLessons.length },
    { label: "Термины", current: current.learnedTerms.length, imported: imported.learnedTerms.length },
    { label: "Задачи", current: current.solvedTasks.length, imported: imported.solvedTasks.length },
    {
      label: "Тесты",
      current: Object.values(current.testResults).filter((attempts) => attempts.length > 0).length,
      imported: Object.values(imported.testResults).filter((attempts) => attempts.length > 0).length,
    },
    {
      label: "Ответы на собеседовании",
      current: current.interviewHistory.length,
      imported: imported.interviewHistory.length,
    },
  ];
  return (
    <div className={styles.comparison}>
      <div className={styles.comparisonHead}>
        <span>Показатель</span>
        <span>Сейчас</span>
        <span>В файле</span>
      </div>
      {rows.map((row) => (
        <div className={styles.comparisonRow} key={row.label}>
          <span>{row.label}</span>
          <strong>{row.current}</strong>
          <strong>{row.imported}</strong>
        </div>
      ))}
    </div>
  );
}

function SettingsSkeleton() {
  return (
    <main className={styles.page} aria-busy="true" aria-label="Загрузка настроек">
      <div className={styles.skeletonTitle} />
      <div className={styles.skeletonPanel} />
      <div className={styles.skeletonPanel} />
      <div className={styles.skeletonPanel} />
    </main>
  );
}

export default function SettingsClient() {
  const { state, ready, update } = useProgress();
  const [importPreview, setImportPreview] = useState<ImportPreview | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const [importMessage, setImportMessage] = useState<Message>(null);
  const [exportMessage, setExportMessage] = useState<Message>(null);
  const [resetOpen, setResetOpen] = useState(false);
  const [resetWord, setResetWord] = useState("");
  const [resetError, setResetError] = useState<string | null>(null);
  const [resetBackupMessage, setResetBackupMessage] = useState<string | null>(null);
  const [resetMessage, setResetMessage] = useState<Message>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resetDialogRef = useRef<HTMLDivElement>(null);
  const resetInputRef = useRef<HTMLInputElement>(null);
  const resetTriggerRef = useRef<HTMLButtonElement>(null);
  const storageSize = useMemo(() => (ready ? getStorageInfo() : 0), [ready, state]);

  const downloadBackup = useCallback(
    (source: UserState = state) => {
      try {
        const raw = exportBackup(source);
        const blob = new Blob([raw], { type: "application/json;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = `devpath-progress-${new Date().toISOString().slice(0, 10)}.json`;
        anchor.style.display = "none";
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        URL.revokeObjectURL(url);
        return true;
      } catch {
        return false;
      }
    },
    [state],
  );

  const handleDownload = useCallback(() => {
    setExportMessage(
      downloadBackup()
        ? { kind: "success", text: "Резервная копия подготовлена и скачивается." }
        : { kind: "error", text: "Не удалось создать файл. Повтори попытку." },
    );
  }, [downloadBackup]);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(exportBackup(state));
      setExportMessage({ kind: "success", text: "Резервная копия скопирована в буфер обмена." });
    } catch {
      setExportMessage({
        kind: "error",
        text: "Браузер запретил доступ к буферу обмена. Разреши копирование для сайта или скачай JSON-файл.",
      });
    }
  }, [state]);

  const handleFileChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) event.target.value = "";
    setImportError(null);
    setImportMessage(null);
    setImportPreview(null);
    if (!file) return;

    if (!file.name.toLocaleLowerCase("ru-RU").endsWith(".json")) {
      setImportError("Выбери файл с расширением .json.");
      event.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setImportError("Файл слишком большой. Максимальный размер резервной копии — 5 МБ.");
      event.target.value = "";
      return;
    }
    if (file.size === 0) {
      setImportError("Файл пуст. Выбери JSON-файл с резервной копией DEVPATH.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => setImportError("Не удалось прочитать файл. Проверь его и попробуй снова.");
    reader.onabort = () => setImportError("Чтение файла было прервано. Попробуй выбрать его ещё раз.");
    reader.onload = () => {
      if (typeof reader.result !== "string") {
        setImportError("Браузер не смог прочитать содержимое файла как текст.");
        return;
      }
      const parsed = parseBackup(reader.result);
      if (!parsed.ok) {
        setImportError(parsed.error);
        return;
      }
      setImportPreview({ state: parsed.state, summary: parsed.summary });
    };
    reader.readAsText(file, "UTF-8");
  }, []);

  const cancelImport = useCallback(() => {
    setImportPreview(null);
    setImportError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, []);

  const confirmImport = useCallback(() => {
    if (!importPreview) return;
    update(() => importPreview.state);
    setImportPreview(null);
    setImportError(null);
    setImportMessage({ kind: "success", text: "Прогресс успешно заменён данными из резервной копии." });
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, [importPreview, update]);

  const closeResetDialog = useCallback(() => {
    setResetOpen(false);
    setResetWord("");
    setResetError(null);
    setResetBackupMessage(null);
  }, []);

  const confirmReset = useCallback(() => {
    if (resetWord !== "СБРОС") {
      setResetError("Для подтверждения введи слово СБРОС заглавными буквами.");
      return;
    }
    update(() => emptyState());
    closeResetDialog();
    resetTriggerRef.current?.focus();
    setResetMessage({ kind: "success", text: "Весь прогресс сброшен. Можно начать обучение заново." });
    setImportPreview(null);
    setImportMessage(null);
    setExportMessage(null);
  }, [closeResetDialog, resetWord, update]);

  useEffect(() => {
    if (!resetOpen) return;
    resetInputRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeResetDialog();
        resetTriggerRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const dialog = resetDialogRef.current;
      if (!dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closeResetDialog, resetOpen]);

  if (!ready) return <SettingsSkeleton />;

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>DEVPATH · УПРАВЛЕНИЕ ДАННЫМИ</p>
        <h1>Настройки</h1>
        <p className={styles.lead}>
          Создавай резервные копии, переноси обучение между устройствами и управляй сохранённым прогрессом.
        </p>
      </header>

      <LanguageSettings />

      <section className={styles.panel} aria-labelledby="backup-export-title">
        <div className={styles.panelHeading}>
          <div>
            <span className={styles.sectionIndex}>01</span>
            <h2 id="backup-export-title">Экспорт прогресса</h2>
          </div>
          <span className={styles.tag}>Резервная копия</span>
        </div>
        <p className={styles.description}>
          Сохрани все учебные данные в один JSON-файл. Его можно использовать для переноса прогресса или восстановления
          после очистки браузера.
        </p>
        <StateSummary state={state} title="В резервную копию войдёт" />
        <div className={styles.actions}>
          <button type="button" className={styles.primaryButton} onClick={handleDownload}>
            Скачать прогресс (JSON) <span aria-hidden="true">↓</span>
          </button>
          <button type="button" className={styles.secondaryButton} onClick={handleCopy}>
            Копировать в буфер
          </button>
        </div>
        {exportMessage && (
          <p
            className={exportMessage.kind === "error" ? styles.errorMessage : styles.successMessage}
            role={exportMessage.kind === "error" ? "alert" : "status"}
          >
            {exportMessage.text}
          </p>
        )}
      </section>

      <section className={styles.panel} aria-labelledby="backup-import-title">
        <div className={styles.panelHeading}>
          <div>
            <span className={styles.sectionIndex}>02</span>
            <h2 id="backup-import-title">Импорт прогресса</h2>
          </div>
          <span className={styles.tag}>Восстановление</span>
        </div>
        <p className={styles.description}>
          Выбери ранее скачанный файл DEVPATH в формате JSON. Сначала приложение проверит его и покажет сводку — до
          подтверждения текущие данные не изменятся.
        </p>
        <div className={styles.filePicker}>
          <label htmlFor="backup-file">
            Файл резервной копии <span>.json · до 5 МБ</span>
          </label>
          <input
            ref={fileInputRef}
            id="backup-file"
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
          />
        </div>
        {importError && (
          <p className={styles.errorMessage} role="alert">
            {importError}
          </p>
        )}
        {importMessage && (
          <p className={styles.successMessage} role="status">
            {importMessage.text}
          </p>
        )}

        {importPreview && (
          <div className={styles.preview} aria-live="polite">
            <div className={styles.previewHeading}>
              <div>
                <span className={styles.tag}>Предпросмотр</span>
                <h3>Сравнение данных</h3>
              </div>
              <span className={styles.warningIcon} aria-hidden="true">
                !
              </span>
            </div>
            <SummaryDifference current={state} imported={importPreview.state} />
            {importPreview.summary.exportedAt && (
              <p className={styles.metaText}>
                Дата экспорта: {new Date(importPreview.summary.exportedAt).toLocaleString("ru-RU")}
              </p>
            )}
            {importPreview.summary.warnings > 0 && (
              <p className={styles.warningText}>
                При чтении отброшено некорректных записей: {importPreview.summary.warnings}. Остальные данные можно
                импортировать.
              </p>
            )}
            <p className={styles.replaceWarning}>
              <strong>Внимание:</strong> импорт ЗАМЕНИТ текущий прогресс данными из выбранного файла. Действие нельзя
              отменить.
            </p>
            <div className={styles.actions}>
              <button type="button" className={styles.dangerButton} onClick={confirmImport}>
                Заменить мой прогресс
              </button>
              <button type="button" className={styles.secondaryButton} onClick={cancelImport}>
                Отмена
              </button>
            </div>
          </div>
        )}
      </section>

      <section className={`${styles.panel} ${styles.dangerZone}`} aria-labelledby="reset-title">
        <div className={styles.panelHeading}>
          <div>
            <span className={styles.sectionIndex}>03</span>
            <h2 id="reset-title">Сброс прогресса</h2>
          </div>
          <span className={styles.dangerTag}>Опасная зона</span>
        </div>
        <p className={styles.description}>
          Будут удалены завершённые уроки, избранное, заметки, решённые задачи, результаты тестов и история
          собеседований. Настройка приложения и учебные материалы не удаляются.
        </p>
        {resetMessage && (
          <p className={styles.successMessage} role="status">
            {resetMessage.text}
          </p>
        )}
        <button
          ref={resetTriggerRef}
          type="button"
          className={styles.dangerOutlineButton}
          onClick={() => {
            setResetOpen(true);
            setResetError(null);
          }}
        >
          Сбросить весь прогресс
        </button>
      </section>

      <section className={styles.panel} aria-labelledby="about-title">
        <div className={styles.panelHeading}>
          <div>
            <span className={styles.sectionIndex}>04</span>
            <h2 id="about-title">О приложении и хранении данных</h2>
          </div>
        </div>
        <div className={styles.infoGrid}>
          <div>
            <span>Версия схемы данных</span>
            <strong>{SCHEMA_VERSION}</strong>
          </div>
          <div>
            <span>Примерный размер сохранённых данных</span>
            <strong>{formatSize(storageSize)}</strong>
          </div>
          <div>
            <span>Способ хранения</span>
            <strong>В браузере</strong>
          </div>
        </div>
        <div className={styles.infoNote}>
          <p>
            Прогресс хранится локально в браузере и привязан к адресу сайта. Например, <code>localhost:3000</code> и
            опубликованный адрес сайта имеют разные хранилища, даже если это одна и та же платформа.
          </p>
          <p>
            Чтобы перенести данные на другое устройство, скачай резервную копию на этом устройстве, открой DEVPATH на
            другом устройстве и импортируй тот же JSON-файл через раздел «Настройки».
          </p>
          <p>Не удаляй данные браузера до создания резервной копии, если хочешь сохранить свой прогресс.</p>
        </div>
      </section>

      {resetOpen && (
        <div className={styles.modalBackdrop}>
          <div
            ref={resetDialogRef}
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-dialog-title"
            aria-describedby="reset-dialog-description"
          >
            <span className={styles.modalIcon} aria-hidden="true">
              !
            </span>
            <h2 id="reset-dialog-title">Сбросить весь прогресс?</h2>
            <p id="reset-dialog-description">
              Это действие удалит все сохранённые результаты обучения и не может быть отменено.
            </p>
            <button
              type="button"
              className={styles.backupBeforeReset}
              onClick={() => {
                const succeeded = downloadBackup();
                setResetError(succeeded ? null : "Не удалось скачать резервную копию. Попробуй ещё раз.");
                setResetBackupMessage(
                  succeeded ? "Резервная копия скачивается. Теперь можно подтвердить сброс." : null,
                );
              }}
            >
              ↓ Скачать резервную копию перед сбросом
            </button>
            <label className={styles.resetLabel} htmlFor="reset-confirmation">
              Для подтверждения введи слово <strong>СБРОС</strong>
            </label>
            <input
              ref={resetInputRef}
              id="reset-confirmation"
              className={styles.resetInput}
              value={resetWord}
              onChange={(event) => {
                setResetWord(event.target.value);
                setResetError(null);
              }}
              autoComplete="off"
              spellCheck={false}
              placeholder="СБРОС"
            />
            {resetBackupMessage && (
              <p className={styles.successMessage} role="status">
                {resetBackupMessage}
              </p>
            )}
            {resetError && (
              <p className={styles.errorMessage} role="alert">
                {resetError}
              </p>
            )}
            <div className={styles.actions}>
              <button
                type="button"
                className={styles.dangerButton}
                disabled={resetWord !== "СБРОС"}
                onClick={confirmReset}
              >
                Подтвердить сброс
              </button>
              <button
                type="button"
                className={styles.secondaryButton}
                onClick={() => {
                  closeResetDialog();
                  resetTriggerRef.current?.focus();
                }}
              >
                Отмена
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
