import { Snippet } from "./types";

const KEY = "snipvault_snippets";

export function loadSnippets(): Snippet[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveSnippets(snippets: Snippet[]) {
  localStorage.setItem(KEY, JSON.stringify(snippets));
}
