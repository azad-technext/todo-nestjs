"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import api from "@/lib/api";
import { arrayMove } from "@dnd-kit/sortable";
import { DragEndEvent } from "@dnd-kit/core";
import { Box, Container, CircularProgress, Button } from "@mui/material";
import { DashboardHeader, TasksList } from "./components";
import { User, Task, taskSchema, TaskFormData } from "./types";

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [isAddingTask, setIsAddingTask] = useState(false);
  const router = useRouter();
  const queryClient = useQueryClient();

  const form = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
  });

  const { handleSubmit, reset, setValue } = form;

  useEffect(() => {
    const initAuth = () => {
      const token = localStorage.getItem("token");
      const storedUser = localStorage.getItem("user");

      if (!token || !storedUser) {
        router.push("/login");
        return;
      }

      setUser(JSON.parse(storedUser));
    };

    initAuth();
  }, [router]);

  const { data: tasksData, isLoading: isLoadingTasks } = useQuery<Task[]>({
    queryKey: ["tasks"],
    queryFn: async () => {
      const response = await api.get("/tasks");
      return response.data;
    },
    enabled: !!user,
  });

  const tasks = React.useMemo(() => {
    if (!tasksData) return [];
    return tasksData
      .map((task, index) => ({
        ...task,
        order: task.order ?? index,
      }))
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }, [tasksData]);

  const createTaskMutation = useMutation({
    mutationFn: async (data: TaskFormData) => {
      const response = await api.post("/tasks", data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      toast.success("Task created successfully");
      reset();
      setIsAddingTask(false);
    },
    onError: (error) => {
      const message =
        error instanceof Error ? error.message : "Failed to create task";
      toast.error(message);
    },
  });

  const updateTaskMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<Task> }) => {
      const response = await api.put(`/tasks/${id}`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      toast.success("Task updated successfully");
      setEditingTaskId(null);
      reset();
    },
    onError: (error) => {
      const message =
        error instanceof Error ? error.message : "Failed to update task";
      toast.error(message);
    },
  });

  const reorderMutation = useMutation({
    mutationFn: (taskIds: string[]) => api.patch("/tasks/reorder", { taskIds }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      const oldIndex = tasks.findIndex((task) => task.id === active.id);
      const newIndex = tasks.findIndex((task) => task.id === over?.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        // Calculate new order and update backend
        const reorderedTasks = arrayMove(tasks, oldIndex, newIndex);
        // Here you could send the new order to the backend
        console.log("Tasks reordered", reorderedTasks);
        // For now, just trigger a refetch
        reorderMutation.mutate(reorderedTasks.map((task) => task.id));
      }
    }
  };

  const deleteTaskMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await api.delete(`/tasks/${id}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      toast.success("Task deleted successfully");
    },
    onError: (error) => {
      const message =
        error instanceof Error ? error.message : "Failed to delete task";
      toast.error(message);
    },
  });

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.success("Logged out successfully");
    router.push("/login");
  };

  const handleEditTask = (task: Task) => {
    setEditingTaskId(task.id);
    setIsAddingTask(false); // Close add form if open
    setValue("title", task.title);
    setValue("description", task.description || "");
  };

  const handleSubmitForm = handleSubmit((data) => {
    if (editingTaskId) {
      updateTaskMutation.mutate({ id: editingTaskId, data });
    } else if (isAddingTask) {
      createTaskMutation.mutate(data);
    }
  });

  const handleToggleComplete = (task: Task, checked: boolean) => {
    updateTaskMutation.mutate({
      id: task.id,
      data: { completed: checked },
    });
  };

  const handleCancelForm = () => {
    setEditingTaskId(null);
    setIsAddingTask(false);
    reset();
  };

  if (!user) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  console.log(user.role === "USER");

  return (
    <Box sx={{ flexGrow: 1, bgcolor: "grey.50", minHeight: "100vh" }}>
      <Container maxWidth="lg">
        <DashboardHeader user={user} onLogout={handleLogout} />
      </Container>

      <Container maxWidth="lg" sx={{ p: 4 }}>
        {!isAddingTask && (user.role === "ADMIN" || user.role === "USER") && (
          <Button
            variant="contained"
            color="primary"
            sx={{ mb: 2 }}
            onClick={() => setIsAddingTask(true)}
          >
            Add Task
          </Button>
        )}
        <Box sx={{ mt: 3, p: 2, bgcolor: "background.paper", borderRadius: 2 }}>
          <TasksList
            tasks={tasks}
            isLoading={isLoadingTasks}
            isAdmin={user.role === "ADMIN"}
            isAddingTask={isAddingTask}
            editingTaskId={editingTaskId}
            form={form}
            isFormLoading={
              createTaskMutation.isPending || updateTaskMutation.isPending
            }
            onDragEnd={handleDragEnd}
            onEditTask={handleEditTask}
            onDeleteTask={(id) => deleteTaskMutation.mutate(id)}
            onToggleComplete={handleToggleComplete}
            onSubmitForm={handleSubmitForm}
            onCancelForm={handleCancelForm}
          />
        </Box>
      </Container>
    </Box>
  );
}
