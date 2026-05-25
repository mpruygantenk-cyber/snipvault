"use client";

import { useState, useEffect, useMemo } from "react";
import { Snippet } from "@/lib/types";
import { loadSnippets, saveSnippets } from "@/lib/storage";
import Sidebar from "@/components/Sidebar";
import SnippetCard from "@/components/SnippetCard";
import Editor from "@/components/Editor";

function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export default function Home() {
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [search, setSearch] = useState("");
  const [tagFilter, setTagFilter] = useState<string | null>(null);
  const [editing, setEditing] = useState<Snippet | null>(null);
  const [showEditor, setShowEditor] = useState(false);

  useEffect(() => {
    setSnippets(loadSnippets());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) saveSnippets(snippets);
  }, [snippets, loaded]);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    snippets.forEach((s) => s.tags.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [snippets]);

  const filtered = useMemo(() => {
    let list = snippets;
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.code.toLowerCase().includes(q) ||
          s.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    if (tagFilter) {
      list = list.filter((s) => s.tags.includes(tagFilter));
    }
    return list;
  }, [snippets, search, tagFilter]);

  const addSnippet = (s: Snippet) => {
    setSnippets((prev) => [s, ...prev]);
    setShowEditor(false);
  };

  const updateSnippet = (s: Snippet) => {
    setSnippets((prev) => prev.map((x) => (x.id === s.id ? s : x)));
    setEditing(null);
    setShowEditor(false);
  };

  const deleteSnippet = (id: string) => {
    setSnippets((prev) => prev.filter((x) => x.id !== id));
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        tags={allTags}
        activeTag={tagFilter}
        onSelectTag={(t) => setTagFilter(t === tagFilter ? null : t)}
      />

      <main className="flex-1 overflow-y-auto p-6">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-100">snipvault</h1>
            <p className="text-sm text-slate-500">
              {snippets.length} snippet{snippets.length !== 1 ? "s" : ""}
              {tagFilter && ` tagged "${tagFilter}"`}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <input
              className="w-64 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:border-teal-400 focus:outline-none"
              placeholder="Search snippets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button
              onClick={() => { setEditing(null); setShowEditor(true); }}
              className="rounded-lg bg-teal-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-teal-400 transition-colors"
            >
              + New
            </button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-32 text-center">
            <p className="text-slate-500">
              {snippets.length === 0
                ? "No snippets yet. Create your first one!"
                : "No snippets match your search."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {filtered.map((s) => (
              <SnippetCard
                key={s.id}
                snippet={s}
                onEdit={() => { setEditing(s); setShowEditor(true); }}
                onDelete={() => deleteSnippet(s.id)}
              />
            ))}
          </div>
        )}
      </main>

      {showEditor && (
        <Editor
          snippet={editing}
          onSave={(s) => {
            if (editing) {
              updateSnippet(s);
            } else {
              addSnippet({ ...s, id: genId(), createdAt: new Date().toISOString() });
            }
          }}
          onClose={() => { setShowEditor(false); setEditing(null); }}
        />
      )}
    </div>
  );
}
