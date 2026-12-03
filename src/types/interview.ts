export type InterviewCategory =
  | "html"
  | "css"
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "git"
  | "general";

export type InterviewLevel = "intern" | "junior" | "middle";

export interface InterviewKeyword {
  concept: string;
  aliases: string[];
  /** Relative importance of this concept in the answer, from 1 to 3. */
  weight: number;
}

export interface InterviewItem {
  id: string;
  category: InterviewCategory;
  level: InterviewLevel;
  en?: string;
  ru: string;
  answer: string;
  example?: string;
  followUps: string[];
  keywords: InterviewKeyword[];
  /** Claims that are explicitly incorrect for this question and should reduce the score. */
  wrongClaims?: string[];
}

export interface AnswerEvaluation {
  score: number;
  correctness: number;
  completeness: number;
  accuracy: number;
  covered: string[];
  missed: string[];
  suggestion: string;
}
