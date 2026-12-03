export type TestScope = "week" | "topic" | "final";
export type QuestionKind = "single" | "multiple" | "truefalse" | "find-bug" | "predict" | "practical";

export interface AnswerOption { id: string; text: string }
export interface PracticalCase { label: string; args: unknown[]; expected: unknown }

interface QuestionBase {
  id: string;
  text: string;
  code?: string;
  explanation: string;
  topic: string;
  lessonDay: number;
}
export interface SingleQuestion extends QuestionBase { kind: "single"; options: AnswerOption[]; correct: string }
export interface MultipleQuestion extends QuestionBase { kind: "multiple"; options: AnswerOption[]; correct: string[] }
export interface TrueFalseQuestion extends QuestionBase { kind: "truefalse"; correct: boolean }
export interface FindBugQuestion extends QuestionBase { kind: "find-bug"; code: string; options: AnswerOption[]; correct: string }
export interface PredictQuestion extends QuestionBase { kind: "predict"; code: string; options: AnswerOption[]; correct: string }
export interface PracticalQuestion extends QuestionBase {
  kind: "practical";
  starterCode: string;
  functionName: string;
  tests: PracticalCase[];
  /** Текстовое описание ожидаемого поведения; реальные проверки выполняются в Worker. */
  correct: string;
}
export type Question = SingleQuestion | MultipleQuestion | TrueFalseQuestion | FindBugQuestion | PredictQuestion | PracticalQuestion;
export interface Test {
  id: string;
  title: string;
  scope: TestScope;
  week?: number;
  topic?: string;
  questions: Question[];
}
export type UserAnswer = string | string[] | boolean | null;
