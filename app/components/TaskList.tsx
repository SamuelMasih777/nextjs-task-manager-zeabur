"use client";

import { useMemo, useState } from "react";
import type { Priority, Task } from "../lib/types";
import { cn, formatDateTime } from "../lib/utils";

function priorityPill(p: Priority) {
  switch (p) {
    case "High":
      return "border-rose-500/30 bg-rose-500/15 text-rose-200";
    case "Medium":
      return "border-amber-500/30 bg-amber-500/15 text-amber-200";
    case "Low":
      return "border-emerald-500/30 bg-emerald-500/15 text-emerald-200";
  }
}

export default function TaskList({
  tasks,
  onToggleDone,
  onDelete,
  onEdit
}: {
  tasks: Task[];
  onToggleDone: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, patch: Partial<Pick<Task, "title" | "description" | "priority">>) => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState("");
  const [draftDescription, setDraftDescription] = useState("");
  const [draftPriority, setDraftPriority] = useState<Priority>("Medium");

  const empty = tasks.length === 0;

  const ordered = useMemo(() => tasks, [tasks]);

  function startEdit(t: Task) {
    setEditingId(t.id);
    setDraftTitle(t.title);
    setDraftDescription(t.description);
    setDraftPriority(t.priority);
  }

  function cancelEdit() {
    setEditingId(null);
    setDraftTitle("");
    setDraftDescription("");
    setDraftPriority("Medium");
  }

  function saveEdit(id: string) {
    const title = draftTitle.trim();
    if (!title) return;
    onEdit(id, {
      title,
      description: draftDescription.trim(),
      priority: draftPriority
    });
    cancelEdit();
  }

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Tasks</h2>
        <span className="badge">{tasks.length} shown</span>
      </div>

      {empty ? (
        <div className="mt-6 rounded-xl border border-dashed border-border bg-surface-3/40 p-6 text-center text-sm text-slate-400">
          No tasks match your filters.
        </div>
      ) : (
        <ul className="mt-4 space-y-3">
          {ordered.map((t) => {
            const isEditing = editingId === t.id;
            return (
              <li
                key={t.id}
                className={cn(
                  "rounded-xl border border-border bg-surface-3/40 p-3",
                  t.done && "opacity-75"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-md border px-2 py-0.5 text-xs",
                          priorityPill(t.priority)
                        )}
                      >
                        {t.priority}
                      </span>
                      <span className="badge">{t.category}</span>
                      <span className="text-xs text-slate-500">
                        {formatDateTime(t.createdAt)}
                      </span>
                    </div>

                    {isEditing ? (
                      <div className="mt-2 space-y-2">
                        <input
                          className="input"
                          value={draftTitle}
                          onChange={(e) => setDraftTitle(e.target.value)}
                        />
                        <textarea
                          className="input min-h-20 resize-none"
                          value={draftDescription}
                          onChange={(e) => setDraftDescription(e.target.value)}
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <select
                            className="select"
                            value={draftPriority}
                            onChange={(e) => setDraftPriority(e.target.value as Priority)}
                          >
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                          </select>
                          <div className="flex gap-2">
                            <button type="button" className="btn flex-1" onClick={cancelEdit}>
                              Cancel
                            </button>
                            <button
                              type="button"
                              className="btn btn-primary flex-1"
                              onClick={() => saveEdit(t.id)}
                            >
                              Save
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onToggleDone(t.id)}
                            className={cn(
                              "btn px-2 py-1 text-xs",
                              t.done
                                ? "bg-emerald-500/15 text-emerald-200"
                                : "bg-surface-3"
                            )}
                          >
                            {t.done ? "Done" : "Mark done"}
                          </button>
                          <button type="button" onClick={() => startEdit(t)} className="btn px-2 py-1 text-xs">
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => onDelete(t.id)}
                            className="btn px-2 py-1 text-xs text-rose-200 hover:bg-rose-500/10"
                          >
                            Delete
                          </button>
                        </div>

                        <div className="mt-3 min-w-0">
                          <div
                            className={cn(
                              "truncate text-sm font-medium",
                              t.done && "line-through text-slate-400"
                            )}
                            title={t.title}
                          >
                            {t.title}
                          </div>
                          {t.description ? (
                            <p className="mt-1 line-clamp-3 text-sm text-slate-300/90">
                              {t.description}
                            </p>
                          ) : (
                            <p className="mt-1 text-sm text-slate-500">No description</p>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
