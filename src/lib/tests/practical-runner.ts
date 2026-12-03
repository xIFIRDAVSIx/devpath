import { runFunctionTask } from "@/lib/runner/function-runner";
import type { FunctionRunResult } from "@/lib/runner/types";
import type { FunctionTask } from "@/types/practice";
import type { PracticalQuestion } from "@/types/tests";

/** Адаптер к Worker-исполнителю практических заданий, уже установленному в DEVPATH. */
export function runPracticalQuestion(question: PracticalQuestion, code: string, timeoutMs = 2000): Promise<FunctionRunResult> {
  const task: FunctionTask = {
    id: question.id,
    kind: "function",
    level: "beginner",
    title: question.text,
    statement: question.text,
    description: question.topic,
    requiredDays: [question.lessonDay],
    expectedResult: question.correct,
    hints: [],
    starterCode: question.starterCode,
    solution: "",
    explanation: question.explanation,
    functionName: question.functionName,
    tests: question.tests,
  };
  return runFunctionTask(task, code, timeoutMs);
}
