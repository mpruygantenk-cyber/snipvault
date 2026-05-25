"use client";

import { useState } from "react";
import { Snippet, LANGUAGES } from "@/lib/types";

export default function Editor({
  snippet,
  onSave,
  onClose,
}: {
  snippet: Snippet | null;
  onSave: (s: Snippet) => void;
  onClose: () => void;
}) {
  const [title, setTitle] = useState(snippet?.title || "");
  const [code, setCode] = useState(snippet?.code || "");
  const [language, setLanguage] = useState(snippet?.language || "javascript");
  const [tagInput, setTagInput] = useState(snippet?.tags.join(", ") || "");

  const handleSave = () => {
    if (!title.trim() || !code.trim()) return;
    const tags = tagInput
      .split(",")
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean);
    onSave({
      id: snippet?.id || "",
      title: title.trim(),
      code,
      language,
      tags,
      createdAt: snippet?.createdAt || "",
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3">
          <h2 className="text-sm font-medium text-slate-200">
            {snippet ? "Edit snippet" : "New snippet"}
          </h2>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-300">✕</button>
        </div>
        <div className="space-y-4 p-5">
          <input
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:border-teal-400 focus:outline-none"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <div className="flex gap-3">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200"
            >
              {LANGUAGES.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
            <input
              className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:border-teal-400 focus:outline-none"
              placeholder="Tags: react, hooks, api"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
            />
          </div>
          <textarea
            className="h-64 w-full resize-y rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-slate-200 placeholder-slate-500 focus:border-teal-400 focus:outline-none"
            placeholder="Paste your code here..."
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
          />
          <div className="flex gap-2">
            <button onClick={handleSave} className="rounded-lg bg-teal-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-teal-400 transition-colors">
              Save
            </button>
            <button onClick={onClose} className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-400 hover:text-slate-200 transition-colors">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
