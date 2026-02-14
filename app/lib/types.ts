export type Category = "Work" | "Personal" | "Urgent";

export type Priority = "Low" | "Medium" | "High";

export type SortKey = "createdAt" | "priority" | "title";

export type Task = {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  category: Category;
  done: boolean;
  createdAt: number;
  updatedAt: number;
};
