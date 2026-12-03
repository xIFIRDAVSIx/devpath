import type { AnswerEvaluation, InterviewItem } from "@/types/interview";

/**
 * A grader may run locally or call a server API. The Promise union lets the UI
 * use one async entry point for both implementations without changing screens.
 */
export interface AnswerEvaluator {
  evaluateAnswer(item: InterviewItem, userText: string): AnswerEvaluation | Promise<AnswerEvaluation>;
}
