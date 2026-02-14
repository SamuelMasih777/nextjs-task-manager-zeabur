"use client";

import type { Category, Priority, SortKey } from "../lib/types";

export default function TopBar({
  category,
  query,
  onQueryChange,
  priority,
  onPriorityChange,
  status,
  onStatusChange,
  sortKey,
  onSortKeyChange,
  sortDir,
  onSortDirChange
}: {
  category: Category;
  query: string;
  onQueryChange: (v: string) => void;
  priority: Priority | "All";
  onPriorityChange: (v: Priority | "All") => void;
  status: "All" | "Open" | "Done";
  onStatusChange: (v: "All" | "Open" | "Done") => void;
  sortKey: SortKey;
  onSortKeyChange: (v: SortKey) => void;
  sortDir: "asc" | "desc";
  onSortDirChange: (v: "asc" | "desc") => void;
}) {
  return (
    <div className="card p-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <div className="text-sm font-semibold">{category} tasks</div>
          <div className="text-xs text-slate-400">
            Filter by search, priority, status — then sort.
          </div>
        </div>

        <div className="grid w-full gap-2 md:w-auto md:grid-cols-5">
          <input
            className="input md:col-span-2"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search title/description"
          />

          <select
            className="select"
            value={priority}
            onChange={(e) => onPriorityChange(e.target.value as Priority | "All")}
            aria-label="Filter by priority"
          >
            <option value="All">All priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

          <select
            className="select"
            value={status}
            onChange={(e) => onStatusChange(e.target.value as "All" | "Open" | "Done")}
            aria-label="Filter by status"
          >
            <option value="All">All status</option>
            <option value="Open">Open</option>
            <option value="Done">Done</option>
          </select>

          <div className="grid grid-cols-2 gap-2">
            <select
              className="select"
              value={sortKey}
              onChange={(e) => onSortKeyChange(e.target.value as SortKey)}
              aria-label="Sort key"
            >
              <option value="createdAt">Created</option>
              <option value="priority">Priority</option>
              <option value="title">Title</option>
            </select>

            <select
              className="select"
              value={sortDir}
              onChange={(e) => onSortDirChange(e.target.value as "asc" | "desc")}
              aria-label="Sort direction"
            >
              <option value="desc">Desc</option>
              <option value="asc">Asc</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
