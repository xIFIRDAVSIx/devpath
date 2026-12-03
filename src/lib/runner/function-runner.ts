import type { FunctionTask } from "@/types/practice";
import type { FunctionRunResult, TestResult } from "./types";

const DEFAULT_TIMEOUT_MS = 2000;

const WORKER_SOURCE = String.raw`
self.onmessage = async function (event) {
  const payload = event.data;
  const sameValue = (left, right) => {
    if (Object.is(left, right)) return true;
    if (left === null || right === null || typeof left !== "object" || typeof right !== "object") return false;
    if (Array.isArray(left) !== Array.isArray(right)) return false;
    const leftKeys = Object.keys(left).sort();
    const rightKeys = Object.keys(right).sort();
    if (leftKeys.length !== rightKeys.length) return false;
    for (let index = 0; index < leftKeys.length; index += 1) {
      if (leftKeys[index] !== rightKeys[index]) return false;
      if (!sameValue(left[leftKeys[index]], right[rightKeys[index]])) return false;
    }
    return true;
  };

  try {
    if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(payload.functionName)) {
      throw new Error("Некорректное имя функции в настройке задания.");
    }
    const factory = new Function(payload.code + "\n; return typeof " + payload.functionName + " === 'function' ? " + payload.functionName + " : null;");
    const target = factory();
    if (typeof target !== "function") {
      throw new Error("Функция " + payload.functionName + " не найдена. Проверьте её имя и объявление.");
    }

    const results = [];
    for (const test of payload.tests) {
      try {
        const spyCalls = [];
        const materialize = (value) => {
          if (Array.isArray(value)) return value.map(materialize);
          if (!value || typeof value !== "object") return value;
          if (Array.isArray(value.__promises)) {
            return value.__promises.map((item) => item.status === "rejected"
              ? Promise.reject(item.reason)
              : Promise.resolve(item.value));
          }
          if (value.__spy === true) {
            return (...args) => {
              const output = value.result === undefined ? (args.length === 1 ? args[0] : args) : value.result;
              spyCalls.push(output);
              return output;
            };
          }
          if (typeof value.__fn === "string") {
            if (value.__fn === "double") return async (item) => item * 2;
            if (value.__fn === "length") return async (item) => item.length;
            if (value.__fn === "uppercase") return async (item) => String(item).toUpperCase();
          }
          const output = {};
          for (const key of Object.keys(value)) output[key] = materialize(value[key]);
          return output;
        };
        const rawArgs = test.args.slice();
        const directive = rawArgs.length && rawArgs[rawArgs.length - 1] && typeof rawArgs[rawArgs.length - 1] === "object" && Array.isArray(rawArgs[rawArgs.length - 1].__invoke)
          ? rawArgs.pop()
          : null;
        const args = rawArgs.map(materialize);
        let actual = await target(...args);
        if (directive) {
          if (typeof actual !== "function") throw new Error("Ожидалась функция, возвращённая решением.");
          const outputs = [];
          for (const callArgs of directive.__invoke) {
            outputs.push(await actual(...callArgs.map(materialize)));
          }
          if (directive.__wait) {
            await new Promise((resolve) => setTimeout(resolve, Number(directive.__wait)));
          }
          actual = spyCalls.length ? (directive.__shape === "calls" ? spyCalls : { outputs, calls: spyCalls }) : outputs;
        }
        results.push({
          label: test.label,
          expected: test.expected,
          actual: actual === undefined ? "undefined" : actual,
          passed: sameValue(actual, test.expected)
        });
      } catch (error) {
        results.push({
          label: test.label,
          expected: test.expected,
          actual: "ошибка выполнения",
          passed: false,
          error: error && error.message ? String(error.message) : String(error)
        });
      }
    }
    self.postMessage({ ok: true, tests: results });
  } catch (error) {
    self.postMessage({
      ok: false,
      error: error && error.message ? String(error.message) : String(error),
      tests: []
    });
  }
};
`;

interface WorkerMessage {
  ok: boolean;
  tests: TestResult[];
  error?: string;
}

export function runFunctionTask(
  task: FunctionTask,
  code: string,
  timeoutMs = DEFAULT_TIMEOUT_MS,
): Promise<FunctionRunResult> {
  return new Promise((resolve) => {
    let worker: Worker | null = null;
    let objectUrl: string | null = null;
    let settled = false;

    const finish = (result: FunctionRunResult) => {
      if (settled) return;
      settled = true;
      if (worker) worker.terminate();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      clearTimeout(timer);
      resolve(result);
    };

    const timer = setTimeout(() => {
      finish({
        kind: "function",
        timedOut: true,
        tests: task.tests.map((test) => ({
          label: test.label,
          expected: test.expected,
          actual: "Выполнение остановлено по таймауту",
          passed: false,
          error: `Превышен лимит ${timeoutMs} мс.`,
        })),
        error: `Время выполнения превысило ${timeoutMs} мс. Возможен бесконечный цикл или слишком долгая операция.`,
      });
    }, timeoutMs);

    try {
      const blob = new Blob([WORKER_SOURCE], { type: "text/javascript" });
      objectUrl = URL.createObjectURL(blob);
      worker = new Worker(objectUrl);
      worker.onmessage = (event: MessageEvent<WorkerMessage>) => {
        const message = event.data;
        if (!message || typeof message.ok !== "boolean" || !Array.isArray(message.tests)) {
          finish({ kind: "function", timedOut: false, tests: [], error: "Рабочий поток вернул данные неизвестного формата." });
          return;
        }
        finish({
          kind: "function",
          timedOut: false,
          tests: message.tests,
          error: message.ok ? undefined : message.error ?? "Не удалось выполнить код.",
        });
      };
      worker.onerror = (event: ErrorEvent) => {
        finish({ kind: "function", timedOut: false, tests: [], error: event.message || "Ошибка в рабочем потоке." });
      };
      worker.postMessage({
        code,
        functionName: task.functionName,
        tests: task.tests,
      });
    } catch (error) {
      finish({
        kind: "function",
        timedOut: false,
        tests: [],
        error: error instanceof Error ? error.message : "Не удалось запустить Worker в этом браузере.",
      });
    }
  });
}
