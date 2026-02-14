"use client";

import type { Category } from "../lib/types";
import { cn } from "../lib/utils";

export default function MobileCategories({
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
    <div className="card flex items-center gap-2 overflow-x-auto p-2 md:hidden">
      {categories.map((c) => {
        const isActive = c === active;
        return (
          <button
            key={c}
            type="button"
            onClick={() => onSelect(c)}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-lg border px-3 py-2 text-sm transition",
              isActive
                ? "border-indigo-500/30 bg-indigo-600/25 text-indigo-200"
                : "border-border bg-surface-3 text-slate-200 hover:bg-slate-800/60"
            )}
          >
            <span>{c}</span>
            <span className="badge">{counts[c] ?? 0}</span>
          </button>
        );
      })}
    </div>
  );
}
