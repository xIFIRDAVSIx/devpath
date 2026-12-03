import type { Term } from "@/types";
import { htmlTerms } from "./html";
import { cssTerms } from "./css";
import { javascriptTerms } from "./javascript";
import { typescriptTerms } from "./typescript";
import { reactTerms } from "./react";
import { nextjsTerms } from "./nextjs";
import { gitTerms } from "./git";
import { generalTerms } from "./general";

const allTerms: Term[] = [
  ...htmlTerms,
  ...cssTerms,
  ...javascriptTerms,
  ...typescriptTerms,
  ...reactTerms,
  ...nextjsTerms,
  ...gitTerms,
  ...generalTerms,
];

const seenIds = new Set<string>();
for (const term of allTerms) {
  if (seenIds.has(term.id)) {
    throw new Error(`[DEVPATH dictionary] Обнаружен повторяющийся id термина: ${term.id}`);
  }
  seenIds.add(term.id);
}

export const dictionaryTerms: Term[] = [...allTerms].sort((a, b) =>
  a.en.localeCompare(b.en, "en", { sensitivity: "base" }),
);

export const DICTIONARY_TERMS = dictionaryTerms;

export {
  htmlTerms,
  cssTerms,
  javascriptTerms,
  typescriptTerms,
  reactTerms,
  nextjsTerms,
  gitTerms,
  generalTerms,
};
