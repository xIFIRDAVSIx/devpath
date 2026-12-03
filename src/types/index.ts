export type Tech = "html" | "css" | "javascript" | "typescript" | "react" | "nextjs" | "git" | "general";

export interface CodeExample { title: string; code: string; language: string; explanation: string; result: string; }
export interface InterviewQuestion { id: string; en?: string; ru: string; answer: string; example?: string; followUps: string[]; level: "junior" | "intern" | "middle"; }

export interface Lesson {
  day: number; week: number; title: string; goal: string;
  theory: string[]; newTerms: { en: string; ru: string; def: string }[]; examples: CodeExample[];
  commonMistakes: string[]; practice: string[];
  selfCheck: string[]; interview: InterviewQuestion[];
}

export interface Term {
  id: string; en: string; ru: string; tech: Tech; definition: string; simple: string;
  usage: string; code?: string; topicDay: number; interviewQuestion: string;
}

export interface ActivityEntry { date: string; type: "lesson" | "term" | "task" | "test" | "interview"; ref: string; }

export interface UserState {
  schemaVersion: number;
  completedLessons: number[];
  learnedTerms: string[];
  favoriteTerms: string[];
  favoriteSnippets: string[];
  solvedTasks: string[];
  testResults: Record<string, { score: number; total: number; date: string }[]>;
  interviewHistory: { questionId: string; score: number; date: string }[];
  notes: Record<string, string>;
  activityLog: ActivityEntry[];
}
