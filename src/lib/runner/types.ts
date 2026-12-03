import type { PracticeCheck } from "@/types/practice";

export interface TestResult {
  label: string;
  expected: unknown;
  actual: unknown;
  passed: boolean;
  error?: string;
}

export interface FunctionRunResult {
  kind: "function";
  timedOut: boolean;
  tests: TestResult[];
  error?: string;
}

export interface WebRunResult {
  kind: "web";
  token: string;
  checks: TestResult[];
}

export type PracticeRunResult = FunctionRunResult | WebRunResult;

export function isWebRunResult(value: unknown): value is WebRunResult {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return candidate.kind === "web" && typeof candidate.token === "string" && Array.isArray(candidate.checks);
}

export function isTestResultArray(value: unknown): value is TestResult[] {
  return Array.isArray(value) && value.every((item) => {
    if (!item || typeof item !== "object") return false;
    const candidate = item as Record<string, unknown>;
    return typeof candidate.label === "string" && typeof candidate.passed === "boolean";
  });
}
