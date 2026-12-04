export type Lang = "ru" | "en" | "uz";

export const LANGS: { code: Lang; short: string; native: string }[] = [
  { code: "ru", short: "RU", native: "Русский" },
  { code: "en", short: "EN", native: "English" },
  { code: "uz", short: "UZ", native: "Oʻzbekcha" },
];

export const DEFAULT_LANG: Lang = "ru";
export const LANG_STORAGE_KEY = "devpath:lang";

export const isLang = (value: unknown): value is Lang => value === "ru" || value === "en" || value === "uz";
