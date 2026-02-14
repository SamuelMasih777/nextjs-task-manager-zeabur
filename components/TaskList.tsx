"use client";

import type { Task } from "@/lib/types";
import { formatTime, priorityClasses } from "@/lib/utils";

export default function TaskList({
  tasks,
  onToggleCompleted,
  onDelete
}: {
  tasks: Task[];
  onToggleCompleted: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  if (tasks.length === 0) {
    return (
      <div className="rounded-xl border border-white/10 bg-white/5 p-6 text-center">
        <p className="text-sm text-slate-300">No tasks match your filters.</p>
        <p className="mt-1 text-xs text-slate-400">
          Create a task above or adjust search/sort.
        </p>
      </div>
    );
  }

  return (
    <ul className="grid gap-3">
      {tasks.map((t) => (
        <li
          key={t.id}
          className={
            "rounded-xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/7 " +
            (t.completed ? "opacity-75" : "")
          }
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleCompleted(t.id)}
                  className={
                    "h-5 w-5 rounded border transition focus:outline-none focus:ring-2 focus:ring-indigo-500/60 " +
                    (t.completed
                      ? "border-indigo-500/40 bg-indigo-500/50"
                      : "border-white/20 bg-white/5 hover:bg-white/10")
                  }
                  aria-label={t.completed ? "Mark as not completed" : "Mark as completed"}
                  title={t.completed ? "Completed" : "Not completed"}
                />

                <h3
                  className={
                    "truncate text-sm font-semibold " +
                    (t.completed ? "line-through text-slate-300" : "text-slate-100")
                  }
                >
                  {t.title}
                </h3>

                <span className={"badge " + priorityClasses(t.priority)}>
                  {t.priority}
                </span>

                <span className="badge">{t.category}</span>
              </div>

              {t.description ? (
                <p className="mt-2 text-sm text-slate-300">{t.description}</p>
              ) : null}

              <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-400">
                <span>Created: {formatTime(t.createdAt)}</span>
                <span>Updated: {formatTime(t.updatedAt)}</span>
              </div>
            </div>

            <button
              type="button"
              className="btn"
              onClick={() => onDelete(t.id)}
              title="Delete task"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
