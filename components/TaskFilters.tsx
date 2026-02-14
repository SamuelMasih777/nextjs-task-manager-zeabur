"use client";

import type {
  Priority,
  TaskFiltersState,
  TaskSortDir,
  TaskSortKey,
  TaskStatusFilter
} from "@/lib/types";

const priorities: Array<"all" | Priority> = ["all", "Low", "Medium", "High"];
const statuses: TaskStatusFilter[] = ["all", "open", "completed"];
const sortKeys: TaskSortKey[] = ["createdAt", "updatedAt", "priority", "title"];
const sortDirs: TaskSortDir[] = ["asc", "desc"];

export default function TaskFilters({
  filters,
  onChange
}: {
  filters: TaskFiltersState;
  onChange: (partial: Partial<TaskFiltersState>) => void;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="grid gap-3 md:grid-cols-4">
        <div className="md:col-span-2">
          <label className="mb-1 block text-xs font-medium text-slate-300">
            Search
          </label>
          <input
            className="input"
            value={filters.query}
            onChange={(e) => onChange({ query: e.target.value })}
            placeholder="Search title or description…"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">
            Status
          </label>
          <select
            className="select"
            value={filters.status}
            onChange={(e) => onChange({ status: e.target.value as TaskStatusFilter })}
          >
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">
            Priority
          </label>
          <select
            className="select"
            value={filters.priority}
            onChange={(e) => onChange({ priority: e.target.value as any })}
          >
            {priorities.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">
            Sort by
          </label>
          <select
            className="select"
            value={filters.sortKey}
            onChange={(e) => onChange({ sortKey: e.target.value as TaskSortKey })}
          >
            {sortKeys.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">
            Direction
          </label>
          <select
            className="select"
            value={filters.sortDir}
            onChange={(e) => onChange({ sortDir: e.target.value as TaskSortDir })}
          >
            {sortDirs.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2 flex items-end gap-2">
          <button
            type="button"
            className="btn"
            onClick={() =>
              onChange({
                query: "",
                status: "all",
                priority: "all",
                sortKey: "createdAt",
                sortDir: "desc"
              })
            }
          >
            Reset filters
          </button>
        </div>
      </div>
    </div>
  );
}
