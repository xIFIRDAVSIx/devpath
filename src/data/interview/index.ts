import type { InterviewCategory, InterviewItem } from "@/types/interview";
import { htmlInterviewItems } from "./html";
import { cssInterviewItems } from "./css";
import { javascriptInterviewItems } from "./javascript";
import { typescriptInterviewItems } from "./typescript";
import { reactInterviewItems } from "./react";
import { nextjsInterviewItems } from "./nextjs";
import { gitInterviewItems } from "./git";
import { generalInterviewItems } from "./general";

export const INTERVIEW_BY_CATEGORY: Record<InterviewCategory, InterviewItem[]> = {
  html: htmlInterviewItems,
  css: cssInterviewItems,
  javascript: javascriptInterviewItems,
  typescript: typescriptInterviewItems,
  react: reactInterviewItems,
  nextjs: nextjsInterviewItems,
  git: gitInterviewItems,
  general: generalInterviewItems,
};

export const INTERVIEW_ITEMS: InterviewItem[] = Object.values(INTERVIEW_BY_CATEGORY).flat();

const ids = new Set<string>();
for (const item of INTERVIEW_ITEMS) {
  if (ids.has(item.id)) {
    throw new Error(`[DEVPATH interview] Duplicate question id: ${item.id}`);
  }
  ids.add(item.id);
  if (item.keywords.length === 0) {
    throw new Error(`[DEVPATH interview] Question has no keywords: ${item.id}`);
  }
}

export const INTERVIEW_COUNTS: Record<InterviewCategory, number> = {
  html: htmlInterviewItems.length,
  css: cssInterviewItems.length,
  javascript: javascriptInterviewItems.length,
  typescript: typescriptInterviewItems.length,
  react: reactInterviewItems.length,
  nextjs: nextjsInterviewItems.length,
  git: gitInterviewItems.length,
  general: generalInterviewItems.length,
};
