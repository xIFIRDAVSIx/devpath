"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { ru, type DictKey, type Dict } from "./dictionaries/ru";
import { en } from "./dictionaries/en";
import { uz } from "./dictionaries/uz";
import { DEFAULT_LANG, LANG_STORAGE_KEY, isLang, type Lang } from "./types";

const DICTS: Record<Lang, Dict> = { ru, en, uz };

type Params = Record<string, string | number>;

interface I18nContext {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: DictKey, params?: Params) => string;
}

const Ctx = createContext<I18nContext | null>(null);

function detectLang(): Lang {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch { /* хранилище недоступно */ }
  const browser = (typeof navigator !== "undefined" ? navigator.language : "").toLowerCase();
  if (browser.startsWith("uz")) return "uz";
  if (browser.startsWith("en")) return "en";
  return DEFAULT_LANG;
}

export function interpolate(template: string, params?: Params): string {
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) => (name in params ? String(params[name]) : match));
}

export function I18nProvider({ children }: { children: ReactNode }) {
  // На сервере и при первой отрисовке всегда русский, чтобы не было ошибок гидратации.
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => { setLangState(detectLang()); }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = DICTS[lang]["meta.title"];
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try { window.localStorage.setItem(LANG_STORAGE_KEY, next); } catch { /* ignore */ }
  }, []);

  const t = useCallback((key: DictKey, params?: Params) => {
    const template = DICTS[lang][key] ?? ru[key];
    return interpolate(template, params);
  }, [lang]);

  const value = useMemo<I18nContext>(() => ({ lang, setLang, t }), [lang, setLang, t]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useI18n(): I18nContext {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useI18n нужно вызывать внутри I18nProvider");
  return ctx;
}
