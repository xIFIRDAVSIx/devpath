"use client";
import { Globe } from "lucide-react";
import { useI18n } from "./I18nProvider";
import { LANGS } from "./types";
import styles from "./LanguageSwitcher.module.css";

export default function LanguageSwitcher({ collapsed = false }: { collapsed?: boolean }) {
  const { lang, setLang, t } = useI18n();

  if (collapsed) {
    const index = LANGS.findIndex((l) => l.code === lang);
    const next = LANGS[(index + 1) % LANGS.length];
    return (
      <div className={styles.wrap}>
        <button type="button" className={styles.cycle} onClick={() => setLang(next.code)}
          aria-label={t("lang.switch") + ": " + next.native} title={next.native}>
          {LANGS[index].short}
        </button>
      </div>
    );
  }

  return (
    <div className={styles.wrap} role="group" aria-label={t("lang.label")}>
      <span className={styles.caption}><Globe size={14} aria-hidden="true" /> {t("lang.label")}</span>
      <div className={styles.segment}>
        {LANGS.map((l) => (
          <button key={l.code} type="button" className={styles.option} data-active={l.code === lang}
            aria-pressed={l.code === lang} onClick={() => setLang(l.code)} title={l.native}>
            {l.short}
          </button>
        ))}
      </div>
    </div>
  );
}
