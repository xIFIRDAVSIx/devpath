export type PracticeLevel = "beginner" | "intermediate" | "advanced";
export type PracticeKind = "web" | "function";

export interface PracticeTest {
  label: string;
  args: unknown[];
  expected: unknown;
}

export interface PracticeCheck {
  label: string;
  selector: string;
  /** Поддерживаемые проверки описаны в README (например, exists, text-not-empty, display:flex). */
  assert: string;
}

interface TaskBase {
  id: string;
  level: PracticeLevel;
  title: string;
  statement: string;
  description: string;
  requiredDays: number[];
  expectedResult: string;
  hints: string[];
  starterCode: string;
  solution: string;
  explanation: string;
}

export interface FunctionTask extends TaskBase {
  kind: "function";
  functionName: string;
  tests: PracticeTest[];
}

export interface WebTask extends TaskBase {
  kind: "web";
  checks: PracticeCheck[];
}

export type Task = FunctionTask | WebTask;
