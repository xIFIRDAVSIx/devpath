export type CodeSnippetCategory =
  | "html"
  | "css"
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs";

export interface CodeSnippet {
  id: string;
  title: string;
  description: string;
  category: CodeSnippetCategory;
  language: string;
  code: string;
  explanation: string;
  result: string;
}
