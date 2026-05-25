"use client";

import { Snippet } from "@/lib/types";
import { Light as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";

const LANG_MAP: Record<string, string> = {
  javascript: "javascript", typescript: "typescript",
  python: "python", go: "go", rust: "rust",
  sql: "sql", bash: "bash", json: "json",
  css: "css", html: "xml", yaml: "yaml", text: "plaintext",
};

export default function SnippetCard({
  snippet,
  onEdit,
  onDelete,
}: {
  snippet: Snippet;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const preview = snippet.code.slice(0, 300);

  return (
    <div className="group rounded-xl border border-slate-800 bg-slate-900 overflow-hidden hover:border-slate-700 transition-colors">
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2">
        <div>
          <h3 className="text-sm font-medium text-slate-200">{snippet.title}</h3>
          <span className="text-[10px] text-slate-500 uppercase">{snippet.language}</span>
        </div>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={onEdit} className="rounded px-2 py-1 text-xs text-slate-400 hover:bg-slate-800 hover:text-slate-200">Edit</button>
          <button onClick={onDelete} className="rounded px-2 py-1 text-xs text-red-400 hover:bg-red-950/30">Del</button>
        </div>
      </div>
      <div className="p-3 text-xs">
        <SyntaxHighlighter
          language={LANG_MAP[snippet.language] || "plaintext"}
          style={atomOneDark}
          customStyle={{ background: "transparent", padding: 0, margin: 0, maxHeight: 160, overflow: "auto" }}
        >
          {preview}
        </SyntaxHighlighter>
      </div>
      {snippet.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 border-t border-slate-800 px-4 py-2">
          {snippet.tags.map((t) => (
            <span key={t} className="rounded-full border border-slate-700 px-2 py-0.5 text-[10px] text-slate-500">#{t}</span>
          ))}
        </div>
      )}
    </div>
  );
}
