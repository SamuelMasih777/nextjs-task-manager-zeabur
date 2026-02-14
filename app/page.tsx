<<<<<<< HEAD
import TaskApp from "@/components/TaskApp";

export default function Page() {
  return (
    <main className="mx-auto max-w-6xl p-4 sm:p-6">
      <header className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Task Manager</h1>
          <p className="mt-1 text-sm text-slate-300">
            Categories, priorities, filters, sorting, and local persistence.
          </p>
        </div>
        <div className="hidden sm:block text-xs text-slate-400">
          Data is stored in your browser (localStorage).
        </div>
      </header>

      <TaskApp />

      <footer className="mt-8 border-t border-white/10 pt-4 text-xs text-slate-400">
        Built with Next.js + Tailwind CSS.
      </footer>
    </main>
=======
"use client";

import { useEffect, useMemo, useState } from "react";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import MobileShell from "./components/MobileShell";
import type { Category, Priority, SortKey, Task } from "./lib/types";
import {
  addTask,
  deleteTask,
  loadTasks,
  toggleTaskDone,
  updateTask
} from "./lib/storage";
import { applyQueryAndSort, uid } from "./lib/utils";

const CATEGORIES: Category[] = ["Work", "Personal", "Urgent"];

export default function Page() {
  const [activeCategory, setActiveCategory] = useState<Category>("Work");
  const [tasks, setTasks] = useState<Task[]>([]);

  // filters/sorting
  const [query, setQuery] = useState("");
  const [priority, setPriority] = useState<Priority | "All">("All");
  const [status, setStatus] = useState<"All" | "Open" | "Done">("All");
  const [sortKey, setSortKey] = useState<SortKey>("createdAt");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  useEffect(() => {
    setTasks(loadTasks());
  }, []);

  const categoryTasks = useMemo(
    () => tasks.filter((t) => t.category === activeCategory),
    [tasks, activeCategory]
  );

  const visibleTasks = useMemo(() => {
    return applyQueryAndSort(categoryTasks, {
      query,
      priority,
      status,
      sortKey,
      sortDir
    });
  }, [categoryTasks, query, priority, status, sortKey, sortDir]);

  const countsByCategory = useMemo(() => {
    const base: Record<Category, number> = { Work: 0, Personal: 0, Urgent: 0 };
    for (const t of tasks) base[t.category] += 1;
    return base;
  }, [tasks]);

  function handleCreate(input: {
    title: string;
    description: string;
    priority: Priority;
    category: Category;
  }) {
    const now = Date.now();
    const task: Task = {
      id: uid(),
      title: input.title,
      description: input.description,
      priority: input.priority,
      category: input.category,
      done: false,
      createdAt: now,
      updatedAt: now
    };

    setTasks((prev) => addTask(prev, task));
    setActiveCategory(input.category);
  }

  function handleToggleDone(id: string) {
    setTasks((prev) => toggleTaskDone(prev, id));
  }

  function handleDelete(id: string) {
    setTasks((prev) => deleteTask(prev, id));
  }

  function handleEdit(
    id: string,
    patch: Partial<Pick<Task, "title" | "description" | "priority">>
  ) {
    setTasks((prev) => updateTask(prev, id, patch));
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-6xl gap-4 p-4 md:p-6">
      <Sidebar
        categories={CATEGORIES}
        active={activeCategory}
        counts={countsByCategory}
        onSelect={setActiveCategory}
      />

      <MobileShell
        categories={CATEGORIES}
        active={activeCategory}
        counts={countsByCategory}
        onSelect={setActiveCategory}
      >
        <main className="flex min-w-0 flex-1 flex-col gap-4">
          <TopBar
            category={activeCategory}
            query={query}
            onQueryChange={setQuery}
            priority={priority}
            onPriorityChange={setPriority}
            status={status}
            onStatusChange={setStatus}
            sortKey={sortKey}
            onSortKeyChange={setSortKey}
            sortDir={sortDir}
            onSortDirChange={setSortDir}
          />

          <div className="grid gap-4 lg:grid-cols-5">
            <section className="lg:col-span-2">
              <TaskForm
                categories={CATEGORIES}
                defaultCategory={activeCategory}
                onCreate={handleCreate}
              />
            </section>

            <section className="lg:col-span-3">
              <TaskList
                tasks={visibleTasks}
                onToggleDone={handleToggleDone}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            </section>
          </div>

          <footer className="text-xs text-slate-400">
            Persisted to localStorage. Data stays after refresh.
          </footer>
        </main>
      </MobileShell>
    </div>
>>>>>>> b29ae4e (Initial commit from Madeline Vibe Coding Platform)
  );
}
