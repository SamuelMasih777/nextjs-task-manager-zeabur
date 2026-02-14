import type { Task } from "./types";
import { safeJsonParse } from "./utils";

const STORAGE_KEY = "task-manager:v1";

type Persisted = {
  tasks: Task[];
};

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function loadTasks(): Task[] {
  if (!canUseStorage()) return [];
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  const parsed = safeJsonParse<Persisted>(raw);
  if (!parsed || !Array.isArray(parsed.tasks)) return [];
  return parsed.tasks;
}

function persist(tasks: Task[]) {
  if (!canUseStorage()) return;
  const payload: Persisted = { tasks };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

export function addTask(prev: Task[], task: Task) {
  const next = [task, ...prev];
  persist(next);
  return next;
}

export function deleteTask(prev: Task[], id: string) {
  const next = prev.filter((t) => t.id !== id);
  persist(next);
  return next;
}

export function toggleTaskDone(prev: Task[], id: string) {
  const now = Date.now();
  const next = prev.map((t) =>
    t.id === id ? { ...t, done: !t.done, updatedAt: now } : t
  );
  persist(next);
  return next;
}

export function updateTask(
  prev: Task[],
  id: string,
  patch: Partial<Pick<Task, "title" | "description" | "priority">>
) {
  const now = Date.now();
  const next = prev.map((t) =>
    t.id === id ? { ...t, ...patch, updatedAt: now } : t
  );
  persist(next);
  return next;
}
