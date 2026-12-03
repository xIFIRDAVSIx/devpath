import type { Test } from "@/types/tests";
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

export const finalExam: Test = {
  id: "final-exam",
  title: "Итоговый экзамен Frontend",
  scope: "final",
  questions: [
    ...week01.questions.filter((_, index) => [0, 2, 4, 5, 7].includes(index)),
    ...week02.questions.filter((_, index) => [0, 2, 4, 5, 7].includes(index)),
    ...week03.questions.filter((_, index) => [0, 2, 4, 5, 7].includes(index)),
    ...week04.questions.filter((_, index) => [0, 2, 4, 5, 7].includes(index)),
    ...week05.questions.filter((_, index) => [0, 2, 4, 5, 7].includes(index)),
    ...week06.questions.filter((_, index) => [0, 2, 4, 5, 7].includes(index)),
    ...week07.questions.filter((_, index) => [0, 2, 4, 5, 7].includes(index)),
    ...week08.questions.filter((_, index) => [0, 2, 4, 5, 7].includes(index)),
    ...week09.questions.filter((_, index) => [0, 2, 4, 5, 7].includes(index)),
    ...week10.questions.filter((_, index) => [0, 2, 4, 5, 7].includes(index)),
    ...week11.questions.filter((_, index) => [0, 2, 4, 5, 7].includes(index)),
    ...week12.questions.filter((_, index) => [0, 2, 4, 5, 7].includes(index))
  ],
};
