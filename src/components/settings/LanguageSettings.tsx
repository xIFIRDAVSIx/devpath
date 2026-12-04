"use client";
import { useI18n } from "@/i18n/I18nProvider";
import { LANGS } from "@/i18n/types";
import styles from "./Settings.module.css";

export default function LanguageSettings() {
  const { lang, setLang, t } = useI18n();
  return (
    <section className={styles.panel} aria-labelledby="language-title">
      <div className={styles.panelHeading}>
        <div>
          <h2 id="language-title">{t("lang.settingsTitle")}</h2>
        </div>
      </div>
      <p className={styles.description}>{t("lang.settingsDesc")}</p>
      <div role="radiogroup" aria-label={t("lang.label")} style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {LANGS.map((l) => (
          <button
            key={l.code}
            type="button"
            role="radio"
            aria-checked={l.code === lang}
            onClick={() => setLang(l.code)}
            style={{
              padding: "10px 18px",
              borderRadius: "var(--radius-m)",
              border: "1px solid " + (l.code === lang ? "var(--accent)" : "var(--border)"),
              background: l.code === lang ? "var(--accent)" : "var(--secondary)",
              color: l.code === lang ? "#1a1100" : "var(--text)",
              font: "inherit",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {l.native}
          </button>
        ))}
      </div>
    </section>
  );
}
