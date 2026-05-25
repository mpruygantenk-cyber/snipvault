export interface Snippet {
  id: string;
  title: string;
  code: string;
  language: string;
  tags: string[];
  createdAt: string;
}

export const LANGUAGES = [
  "javascript", "typescript", "python", "go", "rust",
  "sql", "bash", "json", "css", "html", "yaml", "text",
];
