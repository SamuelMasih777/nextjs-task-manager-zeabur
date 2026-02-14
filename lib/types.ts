export type Category = "Work" | "Personal" | "Urgent";

export type Priority = "Low" | "Medium" | "High";

export type Task = {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  category: Category;
  completed: boolean;
  createdAt: number;
  updatedAt: number;
};

export type TaskStatusFilter = "all" | "open" | "completed";
export type TaskSortKey = "createdAt" | "updatedAt" | "priority" | "title";
export type TaskSortDir = "asc" | "desc";

export type TaskFiltersState = {
  query: string;
  status: TaskStatusFilter;
  priority: "all" | Priority;
  sortKey: TaskSortKey;
  sortDir: TaskSortDir;
};

export type TaskAppState = {
  category: Category;
  tasks: Task[];
  filters: TaskFiltersState;
};
