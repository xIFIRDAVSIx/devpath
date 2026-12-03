import { beginner } from "./beginner";
import { intermediate } from "./intermediate";
import { advanced } from "./advanced";
import type { Task } from "@/types/practice";

export const TASKS: Task[] = [...beginner, ...intermediate, ...advanced];

const taskIds = new Set<string>();
for (const task of TASKS) {
  if (taskIds.has(task.id)) {
    throw new Error("Повторяющийся ID практического задания: " + task.id);
  }
  taskIds.add(task.id);
}

export function getTaskById(id: string): Task | undefined {
  return TASKS.find((task) => task.id === id);
}
