import type { AnswerEvaluation, InterviewItem } from "@/types/interview";
import type { AnswerEvaluator } from "./types";

/** Normalize Russian/English text consistently before phrase matching. */
export function normalizeInterviewText(value: string): string {
  return value
    .toLocaleLowerCase("ru-RU")
    .replace(/ё/g, "е")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

/**
 * Lightweight suffix normalization, not a full linguistic stemmer.
 * It helps match inflected Russian words and common English word forms.
 */
export function stemInterviewToken(token: string): string {
  if (token.length <= 4) return token;

  const russianSuffixes = [
    "иями", "ями", "ами", "ого", "ему", "ому", "ыми", "ими", "иях", "ах", "ях",
    "ать", "ять", "ить", "еть", "уют", "ают", "яли", "или", "ала", "яли",
    "ами", "ией", "иям", "иев", "ев", "ов", "ей", "ия", "ие", "ый", "ий",
    "ая", "яя", "ое", "ее", "ые", "ие", "ой", "ый", "ую", "юю", "ом", "ем",
    "а", "я", "ы", "и", "е", "у", "ю", "о", "ь",
  ];
  for (const suffix of russianSuffixes) {
    if (token.endsWith(suffix) && token.length - suffix.length >= 4) {
      return token.slice(0, -suffix.length);
    }
  }

  const englishSuffixes = ["ization", "ations", "ation", "ments", "ment", "ingly", "edly", "ing", "ers", "ies", "ed", "es", "s"];
  for (const suffix of englishSuffixes) {
    if (token.endsWith(suffix) && token.length - suffix.length >= 4) {
      const root = token.slice(0, -suffix.length);
      return suffix === "ies" ? `${root}y` : root;
    }
  }
  return token;
}

function toStems(value: string): string[] {
  const normalized = normalizeInterviewText(value);
  return normalized ? normalized.split(" ").map(stemInterviewToken) : [];
}

function tokenMatches(left: string, right: string): boolean {
  if (left === right) return true;
  const sharedLength = Math.min(left.length, right.length);
  return sharedLength >= 4 && (left.startsWith(right) || right.startsWith(left));
}

function containsPhrase(textTokens: string[], phrase: string): boolean {
  const phraseTokens = toStems(phrase);
  if (phraseTokens.length === 0 || phraseTokens.length > textTokens.length) return false;

  if (phraseTokens.length === 1) {
    return textTokens.some((token) => tokenMatches(token, phraseTokens[0]));
  }

  // First try ordered matching with a small gap tolerance.
  for (let start = 0; start < textTokens.length; start += 1) {
    if (!tokenMatches(textTokens[start], phraseTokens[0])) continue;
    let cursor = start + 1;
    let matches = true;
    for (let index = 1; index < phraseTokens.length; index += 1) {
      let foundAt = -1;
      for (let candidate = cursor; candidate < Math.min(textTokens.length, cursor + 4); candidate += 1) {
        if (tokenMatches(textTokens[candidate], phraseTokens[index])) {
          foundAt = candidate;
          break;
        }
      }
      if (foundAt === -1) {
        matches = false;
        break;
      }
      cursor = foundAt + 1;
    }
    if (matches) return true;
  }

  // Russian syntax often changes word order; accept the phrase when all its
  // distinct concept words occur in the answer, even if other words intervene.
  const used = new Set<number>();
  for (const expected of phraseTokens) {
    const foundIndex = textTokens.findIndex((actual, index) => !used.has(index) && tokenMatches(actual, expected));
    if (foundIndex === -1) return false;
    used.add(foundIndex);
  }
  return true;
}

function clamp(value: number, min = 0, max = 10): number {
  return Math.min(max, Math.max(min, value));
}

function roundOne(value: number): number {
  return Math.round(value * 10) / 10;
}

function buildSuggestion(missed: string[], wrongClaims: string[], wordCount: number): string {
  const parts: string[] = [];
  if (wrongClaims.length > 0) {
    parts.push(`Проверьте спорное утверждение: ${wrongClaims.slice(0, 2).join("; ")}.`);
  }
  if (missed.length > 0) {
    parts.push(`Добавьте в ответ понятия: ${missed.slice(0, 4).join(", ")}.`);
  }
  if (wordCount < 14) {
    parts.push("Ответ слишком краткий: раскройте принцип работы и приведите небольшой пример.");
  }
  if (parts.length === 0) {
    return "Основные понятия упомянуты. Для более сильного ответа поясните причинно-следственные связи и приведите практический пример или ограничение.";
  }
  return parts.join(" ");
}

export class LocalKeywordEvaluator implements AnswerEvaluator {
  evaluateAnswer(item: InterviewItem, userText: string): AnswerEvaluation {
    const normalized = normalizeInterviewText(userText);
    const tokens = normalized ? normalized.split(" ") : [];
    const stemmedTokens = tokens.map(stemInterviewToken);

    if (tokens.length === 0) {
      return {
        score: 0,
        correctness: 0,
        completeness: 0,
        accuracy: 0,
        covered: [],
        missed: item.keywords.map((keyword) => keyword.concept),
        suggestion: "Ответ не введён. Напишите объяснение своими словами и добавьте небольшой пример.",
      };
    }

    const covered: string[] = [];
    const missed: string[] = [];
    let totalWeight = 0;
    let coveredWeight = 0;

    for (const keyword of item.keywords) {
      const weight = clamp(Number.isFinite(keyword.weight) ? keyword.weight : 1, 1, 3);
      totalWeight += weight;
      const terms = [keyword.concept, ...keyword.aliases];
      const found = terms.some((term) => containsPhrase(stemmedTokens, term));
      if (found) {
        covered.push(keyword.concept);
        coveredWeight += weight;
      } else {
        missed.push(keyword.concept);
      }
    }

    const wrongClaims = (item.wrongClaims ?? []).filter((claim) =>
      containsPhrase(stemmedTokens, claim),
    );

    const completenessRaw = totalWeight > 0 ? (coveredWeight / totalWeight) * 10 : 0;
    const lengthPenalty = tokens.length < 7 ? 2 : tokens.length < 14 ? 1 : 0;
    const correctnessRaw = completenessRaw - wrongClaims.length * 2.5 - lengthPenalty;
    const accuracyRaw = 10 - wrongClaims.length * 3;

    const completeness = roundOne(clamp(completenessRaw));
    const correctness = roundOne(clamp(correctnessRaw));
    const accuracy = roundOne(clamp(accuracyRaw));

    // Scoring formula: 45% correctness, 35% weighted concept coverage,
    // 20% accuracy; correctness is reduced for very short answers and
    // explicitly matched wrongClaims. This is a keyword heuristic, not semantic AI grading.
    const score = Math.round(clamp(correctness * 0.45 + completeness * 0.35 + accuracy * 0.2));

    return {
      score,
      correctness,
      completeness,
      accuracy,
      covered,
      missed,
      suggestion: buildSuggestion(missed, wrongClaims, tokens.length),
    };
  }
}

const localKeywordEvaluator = new LocalKeywordEvaluator();
export const localAnswerEvaluator: AnswerEvaluator = localKeywordEvaluator;

// The default can be replaced with an API-backed implementation at app setup.
let activeAnswerEvaluator: AnswerEvaluator = localAnswerEvaluator;

export function configureAnswerEvaluator(evaluator: AnswerEvaluator): void {
  activeAnswerEvaluator = evaluator;
}

/** Pure synchronous local evaluator, useful for tests and offline operation. */
export function evaluateAnswer(item: InterviewItem, userText: string): AnswerEvaluation {
  return localKeywordEvaluator.evaluateAnswer(item, userText);
}

/** Unified async entry point used by the UI for local or remote evaluation. */
export async function evaluateWithAnswerEvaluator(
  item: InterviewItem,
  userText: string,
): Promise<AnswerEvaluation> {
  return await activeAnswerEvaluator.evaluateAnswer(item, userText);
}
