import type { Lesson } from "@/types";

import { week01 } from "./week01-html";
import { week02 } from "./week02-css";
import { week03 } from "./week03-css-responsive";
import { week04 } from "./week04-js-basics";
import { week05 } from "./week05-js-advanced";
import { week06 } from "./week06-js-browser";
import { week07 } from "./week07-async-js";
import { week08 } from "./week08-git-tools";
import { week09 } from "./week09-react";
import { week10 } from "./week10-react-advanced";
import { week11 } from "./week11-nextjs";
import { week12 } from "./week12-final-project";

export const LESSONS: Lesson[] = [
  ...week01,
  ...week02,
  ...week03,
  ...week04,
  ...week05,
  ...week06,
  ...week07,
  ...week08,
  ...week09,
  ...week10,
  ...week11,
  ...week12,
];

export const getLesson = (day: number): Lesson | undefined =>
  LESSONS.find((l) => l.day === day);