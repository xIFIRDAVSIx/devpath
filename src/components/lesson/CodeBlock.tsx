"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import styles from "./Lesson.module.css";

export default function CodeBlock({ code, language }: { code: string; language: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1500); }
    catch { /* буфер обмена недоступен */ }
  };
  return (
    <div className={styles.code}>
      <div className={styles.codeBar}>
        <span>{language}</span>
        <button onClick={copy} aria-label="Копировать код">{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? "Скопировано" : "Копировать"}</button>
      </div>
      <pre><code>{code}</code></pre>
    </div>
  );
}
