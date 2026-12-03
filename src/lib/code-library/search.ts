import type { CodeSnippet, CodeSnippetCategory } from "@/types/library";

export type LibraryCategoryFilter = "all" | CodeSnippetCategory;

export interface LibraryFilters {
  query: string;
  category: LibraryCategoryFilter;
  favoritesOnly: boolean;
  favoriteIds: string[];
}

export function normalizeLibraryText(value: string): string {
  return value
    .toLocaleLowerCase("ru-RU")
    .replace(/ё/g, "е")
    .normalize("NFKC")
    .trim();
}

export function filterCodeSnippets(
  snippets: CodeSnippet[],
  filters: LibraryFilters,
): CodeSnippet[] {
  const normalizedQuery = normalizeLibraryText(filters.query);

  return snippets
    .filter((snippet) => {
      if (filters.category !== "all" && snippet.category !== filters.category) {
        return false;
      }

      if (filters.favoritesOnly && !filters.favoriteIds.includes(snippet.id)) {
        return false;
      }

      if (!normalizedQuery) return true;

      const searchableText = normalizeLibraryText([
        snippet.title,
        snippet.description,
        snippet.code,
        snippet.explanation,
        snippet.result,
      ].join(" "));

      return searchableText.includes(normalizedQuery);
    })
    .sort((a, b) => a.title.localeCompare(b.title, "ru", { sensitivity: "base" }));
}

export function getCategoryCount(
  snippets: CodeSnippet[],
  category: LibraryCategoryFilter,
): number {
  if (category === "all") return snippets.length;
  return snippets.filter((snippet) => snippet.category === category).length;
}
