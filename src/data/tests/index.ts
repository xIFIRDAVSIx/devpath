import type { Question, Test } from "@/types/tests";
import { week01 } from "./week01";
import { week02 } from "./week02";
import { week03 } from "./week03";
import { week04 } from "./week04";
import { week05 } from "./week05";
import { week06 } from "./week06";
import { week07 } from "./week07";
import { week08 } from "./week08";
import { week09 } from "./week09";
import { week10 } from "./week10";
import { week11 } from "./week11";
import { week12 } from "./week12";
import { finalExam } from "./final-exam";

export const WEEK_TESTS: Test[] = [week01, week02, week03, week04, week05, week06, week07, week08, week09, week10, week11, week12];
export const TOPIC_TESTS: Test[] = (() => {
  const groups = new Map<string, Question[]>();
  for (const test of WEEK_TESTS) {
    for (const question of test.questions) {
      const current = groups.get(question.topic) ?? [];
      current.push(question);
      groups.set(question.topic, current);
    }
  }
  return Array.from(groups.entries()).map(([topic, questions], index) => ({
    id: `topic-${String(index + 1).padStart(2, "0")}`,
    title: `Тест по теме: ${topic}`,
    scope: "topic",
    topic,
    questions,
  }));
})();
export const FINAL_TEST: Test = finalExam;
export const ALL_TESTS: Test[] = [...WEEK_TESTS, ...TOPIC_TESTS, FINAL_TEST];
export function getTestById(id: string): Test | undefined { return ALL_TESTS.find((test) => test.id === id); }
