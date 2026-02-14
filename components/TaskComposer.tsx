"use client";

import { useMemo, useState } from "react";
import type { Category, Priority } from "@/lib/types";

const priorities: Priority[] = ["Low", "Medium", "High"];

export default function TaskComposer({
  category,
  categories,
  onAdd
}: {
  category: Category;
  categories: Category[];
  onAdd: (t: {
    title: string;
    description: string;
    priority: Priority;
    category: Category;
  }) => void;
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("Medium");
  const [cat, setCat] = useState<Category>(category);

  // keep default category in sync when switching in sidebar
  useMemo(() => {
    setCat(category);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  const canSubmit = title.trim().length > 0;

  function submit() {
    if (!canSubmit) return;
    onAdd({ title, description, priority, category: cat });
    setTitle("");
    setDescription("");
    setPriority("Medium");
    // keep cat as chosen
  }

  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="flex flex-col gap-3">
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Title
            </label>
            <input
              className="input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Prepare sprint plan"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Category
            </label>
            <select
              className="select"
              value={cat}
              onChange={(e) => setCat(e.target.value as Category)}
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">
            Description
          </label>
          <textarea
            className="input min-h-[84px] resize-y"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add details (optional)…"
          />
        </div>

        <div className="grid gap-3 md:grid-cols-[1fr_auto]">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Priority
            </label>
            <select
              className="select"
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
            >
              {priorities.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="button"
              className="btn btn-primary w-full md:w-auto"
              onClick={submit}
              disabled={!canSubmit}
            >
              Add task
            </button>
          </div>
        </div>

        <p className="text-xs text-slate-400">
          Tasks are stored locally in your browser.
        </p>
      </div>
    </div>
  );
}
