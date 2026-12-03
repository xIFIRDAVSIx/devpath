import type { Tech } from "@/types";

export type DictionaryTechFilter = Tech | "all";
export type DictionaryLearnedFilter = "all" | "learned" | "unlearned";

export interface DictionaryFilterOptions {
  query: string;
  tech: DictionaryTechFilter;
  favoritesOnly: boolean;
  learned: DictionaryLearnedFilter;
  favoriteIds: readonly string[];
  learnedIds: readonly string[];
}
