"use client";

import type { Category } from "@/lib/types";

export default function Sidebar({
  categories,
  activeCategory,
  onSelectCategory,
  counts
}: {
  categories: Category[];
  activeCategory: Category;
  onSelectCategory: (c: Category) => void;
  counts: Record<Category, number>;
}) {
  return (
    <aside className="panel p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
          Categories
        </h2>
        <span className="text-xs text-slate-400">Sidebar</span>
      </div>

      <nav className="mt-4 flex flex-col gap-2">
        {categories.map((c) => {
          const active = c === activeCategory;
          return (
            <button
              key={c}
              type="button"
              onClick={() => onSelectCategory(c)}
              className={
                "flex items-center justify-between rounded-lg border px-3 py-2 text-left text-sm transition " +
                (active
                  ? "border-indigo-500/40 bg-indigo-600/20"
                  : "border-white/10 bg-white/5 hover:bg-white/10")
              }
            >
              <span className="font-medium">{c}</span>
              <span className="badge">{counts[c] ?? 0}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-5 rounded-lg border border-white/10 bg-white/5 p-3">
        <p className="text-xs text-slate-300">
          Tip: Use search + filters to quickly find tasks.
        </p>
      </div>
    </aside>
  );
}
