import React from "react";
import { UseFormReturn } from "react-hook-form";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Box, CircularProgress, List } from "@mui/material";
import { SortableTask } from "./SortableTask";
import { TaskForm } from "./TaskForm";
import { Task, TaskFormData } from "../types";

interface TasksListProps {
  tasks: Task[];
  isLoading: boolean;
  isAdmin: boolean;
  isAddingTask: boolean;
  editingTaskId: string | null;
  form: UseFormReturn<TaskFormData>;
  isFormLoading: boolean;
  onDragEnd: (event: DragEndEvent) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onToggleComplete: (task: Task, checked: boolean) => void;
  onSubmitForm: () => void;
  onCancelForm: () => void;
}

export function TasksList({
  tasks,
  isLoading,
  isAdmin,
  isAddingTask,
  editingTaskId,
  form,
  isFormLoading,
  onDragEnd,
  onEditTask,
  onDeleteTask,
  onToggleComplete,
  onSubmitForm,
  onCancelForm,
}: TasksListProps) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" py={8}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      {/* Inline form for adding new task */}
      {isAddingTask && (
        <TaskForm
          form={form}
          isLoading={isFormLoading}
          isEditing={false}
          onSubmit={onSubmitForm}
          onCancel={onCancelForm}
        />
      )}

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={onDragEnd}
      >
        <SortableContext
          items={tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          <List sx={{ bgcolor: "background.paper", borderRadius: 2 }}>
            {tasks.map((task) => (
              <React.Fragment key={task.id}>
                {editingTaskId === task.id ? (
                  <Box sx={{ mb: 1 }}>
                    <TaskForm
                      form={form}
                      isLoading={isFormLoading}
                      isEditing={true}
                      onSubmit={onSubmitForm}
                      onCancel={onCancelForm}
                    />
                  </Box>
                ) : (
                  <SortableTask
                    task={task}
                    onEdit={onEditTask}
                    onDelete={onDeleteTask}
                    onToggleComplete={onToggleComplete}
                    isAdmin={isAdmin}
                  />
                )}
              </React.Fragment>
            ))}
          </List>
        </SortableContext>
      </DndContext>
    </Box>
  );
}
