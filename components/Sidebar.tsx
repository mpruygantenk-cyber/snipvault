"use client";

export default function Sidebar({
  tags,
  activeTag,
  onSelectTag,
}: {
  tags: string[];
  activeTag: string | null;
  onSelectTag: (tag: string) => void;
}) {
  return (
    <aside className="flex w-52 shrink-0 flex-col border-r border-slate-800 bg-slate-900">
      <div className="border-b border-slate-800 px-5 py-4">
        <span className="text-lg font-bold tracking-tight text-teal-400">snipvault</span>
      </div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-3">
        <button
          onClick={() => onSelectTag("")}
          className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
            !activeTag ? "bg-slate-800 text-teal-400" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
          }`}
        >
          All snippets
        </button>
        <p className="px-3 pt-3 pb-1 text-[10px] font-medium uppercase tracking-wider text-slate-600">Tags</p>
        {tags.length === 0 ? (
          <p className="px-3 text-xs text-slate-600">No tags yet</p>
        ) : (
          tags.map((tag) => (
            <button
              key={tag}
              onClick={() => onSelectTag(tag)}
              className={`w-full rounded-lg px-3 py-1.5 text-left text-sm transition-colors ${
                activeTag === tag ? "bg-slate-800 text-teal-400" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
              }`}
            >
              # {tag}
            </button>
          ))
        )}
      </nav>
    </aside>
  );
}
