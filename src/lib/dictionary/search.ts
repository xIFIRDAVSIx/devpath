import type { Term } from "@/types";
import type { DictionaryFilterOptions } from "@/types/dictionary";

export function normalizeDictionaryText(value: string): string {
  return value.trim().toLocaleLowerCase("ru-RU").replace(/ё/g, "е");
}

export function filterDictionaryTerms(
  terms: readonly Term[],
  options: DictionaryFilterOptions,
): Term[] {
  const normalizedQuery = normalizeDictionaryText(options.query);
  const favoriteIds = new Set(options.favoriteIds);
  const learnedIds = new Set(options.learnedIds);

  return terms
    .filter((term) => {
      const matchesSearch =
        normalizedQuery.length === 0 ||
        normalizeDictionaryText(term.en).includes(normalizedQuery) ||
        normalizeDictionaryText(term.ru).includes(normalizedQuery);
      const matchesTech = options.tech === "all" || term.tech === options.tech;
      const matchesFavorite = !options.favoritesOnly || favoriteIds.has(term.id);
      const isLearned = learnedIds.has(term.id);
      const matchesLearned =
        options.learned === "all" ||
        (options.learned === "learned" && isLearned) ||
        (options.learned === "unlearned" && !isLearned);

      return matchesSearch && matchesTech && matchesFavorite && matchesLearned;
    })
    .sort((a, b) => a.en.localeCompare(b.en, "en", { sensitivity: "base" }));
}

export function getDictionaryProgress(terms: readonly Term[], learnedIds: readonly string[]) {
  const learnedSet = new Set(learnedIds);
  const learned = terms.reduce((count, term) => count + Number(learnedSet.has(term.id)), 0);

  return {
    learned,
    total: terms.length,
    percent: terms.length === 0 ? 0 : Math.round((learned / terms.length) * 100),
  };
}
