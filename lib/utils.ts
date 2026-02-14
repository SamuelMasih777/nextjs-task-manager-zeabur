import type { Category, Priority } from "@/lib/types";

export const DEFAULT_CATEGORIES: Category[] = ["Work", "Personal", "Urgent"];

export function makeId(): string {
  // reasonably unique for local-only use
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function formatTime(ts: number): string {
  try {
    return new Date(ts).toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return String(ts);
  }
}

export function priorityClasses(p: Priority): string {
  if (p === "High") return "border-rose-500/30 bg-rose-500/15 text-rose-200";
  if (p === "Medium") return "border-amber-500/30 bg-amber-500/15 text-amber-200";
  return "border-emerald-500/30 bg-emerald-500/15 text-emerald-200";
}
