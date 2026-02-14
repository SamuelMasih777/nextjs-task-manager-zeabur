"use client";

import { useEffect, useMemo, useState } from "react";
import Sidebar from "@/components/Sidebar";
import TaskComposer from "@/components/TaskComposer";
import TaskFilters from "@/components/TaskFilters";
import TaskList from "@/components/TaskList";
import type {
  Category,
  Priority,
  Task,
  TaskAppState,
  TaskFiltersState,
  TaskSortKey,
  TaskSortDir
} from "@/lib/types";
import { DEFAULT_CATEGORIES, makeId } from "@/lib/utils";
import { loadState, saveState } from "@/lib/storage";

const STORAGE_KEY = "task-manager:v1";

const defaultFilters: TaskFiltersState = {
  query: "",
  priority: "all",
  status: "all",
  sortKey: "createdAt",
  sortDir: "desc"
};

const initialState: TaskAppState = {
  category: "Work",
  tasks: [],
  filters: defaultFilters
};

export default function TaskApp() {
  const [state, setState] = useState<TaskAppState>(initialState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const loaded = loadState<TaskAppState>(STORAGE_KEY);
    if (loaded) {
      setState({
        ...initialState,
        ...loaded,
        // ensure missing fields are filled
        filters: { ...defaultFilters, ...(loaded.filters ?? {}) }
      });
    }
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveState(STORAGE_KEY, state);
  }, [state, hydrated]);

  const categories: Category[] = DEFAULT_CATEGORIES;

  function addTask(input: {
    title: string;
    description: string;
    priority: Priority;
    category: Category;
  }) {
    const now = Date.now();
    const task: Task = {
      id: makeId(),
      title: input.title.trim(),
      description: input.description.trim(),
      priority: input.priority,
      category: input.category,
      completed: false,
      createdAt: now,
      updatedAt: now
    };

    setState((prev) => ({
      ...prev,
      category: input.category,
      tasks: [task, ...prev.tasks]
    }));
  }

  function toggleCompleted(id: string) {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.id === id
          ? { ...t, completed: !t.completed, updatedAt: Date.now() }
          : t
      )
    }));
  }

  function deleteTask(id: string) {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== id)
    }));
  }

  function clearCompleted() {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => !t.completed)
    }));
  }

  function setCategory(category: Category) {
    setState((prev) => ({ ...prev, category }));
  }

  function setFilters(partial: Partial<TaskFiltersState>) {
    setState((prev) => ({
      ...prev,
      filters: { ...prev.filters, ...partial }
    }));
  }

  const visibleTasks = useMemo(() => {
    const { category, tasks, filters } = state;

    const q = filters.query.trim().toLowerCase();
    const status = filters.status;
    const pri = filters.priority;

    let result = tasks.filter((t) => t.category === category);

    if (q) {
      result = result.filter((t) => {
        const hay = `${t.title} ${t.description}`.toLowerCase();
        return hay.includes(q);
      });
    }

    if (status !== "all") {
      const wantCompleted = status === "completed";
      result = result.filter((t) => t.completed === wantCompleted);
    }

    if (pri !== "all") {
      result = result.filter((t) => t.priority === pri);
    }

    const sortKey: TaskSortKey = filters.sortKey;
    const sortDir: TaskSortDir = filters.sortDir;

    result = [...result].sort((a, b) => {
      let cmp = 0;
      if (sortKey === "createdAt") cmp = a.createdAt - b.createdAt;
      if (sortKey === "updatedAt") cmp = a.updatedAt - b.updatedAt;
      if (sortKey === "priority") {
        const rank = (p: Priority) => (p === "High" ? 3 : p === "Medium" ? 2 : 1);
        cmp = rank(a.priority) - rank(b.priority);
      }
      if (sortKey === "title") cmp = a.title.localeCompare(b.title);
      return sortDir === "asc" ? cmp : -cmp;
    });

    return result;
  }, [state]);

  const stats = useMemo(() => {
    const tasksInCategory = state.tasks.filter((t) => t.category === state.category);
    const completed = tasksInCategory.filter((t) => t.completed).length;
    return {
      total: tasksInCategory.length,
      completed,
      open: tasksInCategory.length - completed
    };
  }, [state.tasks, state.category]);

  return (
    <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
      <Sidebar
        categories={categories}
        activeCategory={state.category}
        onSelectCategory={setCategory}
        counts={useMemo(() => {
          const map: Record<Category, number> = {
            Work: 0,
            Personal: 0,
            Urgent: 0
          };
          for (const t of state.tasks) map[t.category] += 1;
          return map;
        }, [state.tasks])}
      />

      <section className="panel p-4 sm:p-5">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold tracking-tight">
                {state.category}
              </h2>
              <span className="badge">
                {stats.open} open / {stats.completed} done
              </span>
            </div>

            <button
              className="btn"
              onClick={clearCompleted}
              disabled={state.tasks.filter((t) => t.category === state.category && t.completed).length === 0}
              type="button"
              title="Remove completed tasks"
            >
              Clear completed
            </button>
          </div>

          <TaskComposer
            category={state.category}
            categories={categories}
            onAdd={addTask}
          />

          <TaskFilters filters={state.filters} onChange={setFilters} />

          <TaskList
            tasks={visibleTasks}
            onToggleCompleted={toggleCompleted}
            onDelete={deleteTask}
          />

          {!hydrated && (
            <p className="text-xs text-slate-400">Loading saved tasks…</p>
          )}
        </div>
      </section>
    </div>
  );
}
