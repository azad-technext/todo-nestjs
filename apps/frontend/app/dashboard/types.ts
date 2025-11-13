import { z } from "zod";

export const taskSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
});

export type TaskFormData = z.infer<typeof taskSchema>;

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
  order?: number;
}

export interface User {
  id: string;
  email: string;
  role: "USER" | "ADMIN" | "VIEWER";
}

export type ViewMode = "card" | "list";
