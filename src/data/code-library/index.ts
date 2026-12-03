import type { CodeSnippet, CodeSnippetCategory } from "@/types/library";
import { htmlSnippets } from "./html";
import { cssSnippets } from "./css";
import { javascriptSnippets } from "./javascript";
import { typescriptSnippets } from "./typescript";
import { reactSnippets } from "./react";
import { nextjsSnippets } from "./nextjs";

export const CODE_LIBRARY_CATEGORIES: CodeSnippetCategory[] = [
  "html",
  "css",
  "javascript",
  "typescript",
  "react",
  "nextjs",
];

export const codeSnippets: CodeSnippet[] = [
  ...htmlSnippets,
  ...cssSnippets,
  ...javascriptSnippets,
  ...typescriptSnippets,
  ...reactSnippets,
  ...nextjsSnippets,
];

// Ошибка появляется сразу при импорте данных, если ID случайно повторился.
const snippetIds = codeSnippets.map((snippet) => snippet.id);
const uniqueSnippetIds = new Set(snippetIds);

if (uniqueSnippetIds.size !== snippetIds.length) {
  const duplicates = snippetIds.filter((id, index) => snippetIds.indexOf(id) !== index);
  throw new Error("В библиотеке кода найдены повторяющиеся ID: " + [...new Set(duplicates)].join(", "));
}
