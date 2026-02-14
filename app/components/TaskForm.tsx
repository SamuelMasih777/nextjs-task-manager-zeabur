"use client";

import { useEffect, useState } from "react";
import type { Category, Priority } from "../lib/types";

const PRIORITIES: Priority[] = ["Low", "Medium", "High"];

export default function TaskForm({
  categories,
  defaultCategory,
  onCreate
}: {
  categories: Category[];
  defaultCategory: Category;
  onCreate: (input: {
    title: string;
    description: string;
    priority: Priority;
    category: Category;
  }) => void;
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("Medium");
  const [category, setCategory] = useState<Category>(defaultCategory);

  // Keep category in sync with sidebar selection (useful if user switches categories
  // and then immediately creates a task).
  useEffect(() => {
    setCategory(defaultCategory);
  }, [defaultCategory]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    onCreate({
      title: trimmed,
      description: description.trim(),
      priority,
      category
    });

    setTitle("");
    setDescription("");
    setPriority("Medium");
  }

  return (
    <form onSubmit={submit} className="card p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Create task</h2>
        <span className="badge">Local-first</span>
      </div>

      <div className="mt-4 space-y-3">
        <div>
          <label className="mb-1 block text-xs text-slate-400">Title</label>
          <input
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Finish report"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs text-slate-400">Description</label>
          <textarea
            className="input min-h-24 resize-none"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add more details (optional)"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs text-slate-400">Priority</label>
            <select
              className="select"
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs text-slate-400">Category</label>
            <select
              className="select"
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button type="submit" className="btn btn-primary w-full">
          Add task
        </button>

        <p className="text-xs leading-relaxed text-slate-400">
          Tasks are saved in <code className="text-slate-300">localStorage</code> so they persist after refresh.
        </p>
      </div>
    </form>
  );
}
