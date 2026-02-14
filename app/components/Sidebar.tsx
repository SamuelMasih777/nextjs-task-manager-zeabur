"use client";

import type { Category } from "../lib/types";
import { cn } from "../lib/utils";

export default function Sidebar({
  categories,
  active,
  counts,
  onSelect
}: {
  categories: Category[];
  active: Category;
  counts: Record<Category, number>;
  onSelect: (category: Category) => void;
}) {
  return (
    <aside className="card hidden w-64 flex-col p-3 md:flex">
      <div className="px-2 pb-2">
        <div className="text-sm font-semibold text-slate-100">Categories</div>
        <div className="text-xs text-slate-400">Work, Personal, Urgent</div>
      </div>

      <nav className="mt-2 space-y-1">
        {categories.map((c) => {
          const isActive = c === active;
          return (
            <button
              key={c}
              onClick={() => onSelect(c)}
              className={cn(
                "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition",
                isActive
                  ? "bg-indigo-600/25 text-indigo-200 ring-1 ring-indigo-500/30"
                  : "text-slate-200 hover:bg-slate-800/60"
              )}
            >
              <span>{c}</span>
              <span className="badge">{counts[c] ?? 0}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto px-2 pt-3 text-xs text-slate-500">
        Tip: use search and sort in the top bar.
      </div>
    </aside>
  );
}
