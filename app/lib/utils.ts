import type { Priority, SortKey, Task } from "./types";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function uid() {
  // Prefer crypto.randomUUID when available
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function safeJsonParse<T>(raw: string): T | null {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function formatDateTime(ts: number) {
  try {
    const d = new Date(ts);
    return new Intl.DateTimeFormat(undefined, {
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    }).format(d);
  } catch {
    return "";
  }
}

const priorityRank: Record<Priority, number> = {
  High: 3,
  Medium: 2,
  Low: 1
};

type QuerySortOpts = {
  query: string;
  priority: Priority | "All";
  status: "All" | "Open" | "Done";
  sortKey: SortKey;
  sortDir: "asc" | "desc";
};

export function applyQueryAndSort(tasks: Task[], opts: QuerySortOpts): Task[] {
  const q = opts.query.trim().toLowerCase();

  let out = tasks;
  if (q) {
    out = out.filter((t) => {
      const hay = `${t.title} ${t.description}`.toLowerCase();
      return hay.includes(q);
    });
  }

  if (opts.priority !== "All") {
    out = out.filter((t) => t.priority === opts.priority);
  }

  if (opts.status !== "All") {
    const wantDone = opts.status === "Done";
    out = out.filter((t) => t.done === wantDone);
  }

  const dir = opts.sortDir === "asc" ? 1 : -1;

  const sorted = [...out].sort((a, b) => {
    if (opts.sortKey === "createdAt") {
      return (a.createdAt - b.createdAt) * dir;
    }
    if (opts.sortKey === "title") {
      return a.title.localeCompare(b.title) * dir;
    }
    // priority
    return (priorityRank[a.priority] - priorityRank[b.priority]) * dir;
  });

  return sorted;
}
