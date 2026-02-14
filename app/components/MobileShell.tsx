"use client";

import type { Category } from "../lib/types";
import MobileCategories from "./MobileCategories";

export default function MobileShell({
  categories,
  active,
  counts,
  onSelect,
  children
}: {
  categories: Category[];
  active: Category;
  counts: Record<Category, number>;
  onSelect: (category: Category) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-4">
      <MobileCategories
        categories={categories}
        active={active}
        counts={counts}
        onSelect={onSelect}
      />
      {children}
    </div>
  );
}
