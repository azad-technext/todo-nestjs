import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  Checkbox,
  IconButton,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
} from "@mui/material";
import {
  Delete as DeleteIcon,
  Edit as EditIcon,
  DragIndicator as DragIndicatorIcon,
} from "@mui/icons-material";
import { Task } from "../types";

interface SortableTaskProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (task: Task, checked: boolean) => void;
  isAdmin: boolean;
}

export function SortableTask({
  task,
  onEdit,
  onDelete,
  onToggleComplete,
  isAdmin,
}: SortableTaskProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <ListItem
      ref={setNodeRef}
      style={style}
      sx={{
        bgcolor: "background.paper",
        mb: 1,
        borderRadius: 1,
        boxShadow: isDragging ? 3 : 1,
      }}
    >
      <ListItemIcon {...attributes} {...listeners} sx={{ cursor: "grab" }}>
        <DragIndicatorIcon />
      </ListItemIcon>
      <ListItemIcon>
        <Checkbox
          checked={task.completed}
          onChange={(e) => onToggleComplete(task, e.target.checked)}
        />
      </ListItemIcon>
      <ListItemText
        primary={task.title}
        secondary={task.description}
        sx={{
          textDecoration: task.completed ? "line-through" : "none",
          opacity: task.completed ? 0.6 : 1,
        }}
      />
      <ListItemSecondaryAction>
        <IconButton size="small" onClick={() => onEdit(task)}>
          <EditIcon fontSize="small" />
        </IconButton>
        {isAdmin && (
          <IconButton
            size="small"
            onClick={() => onDelete(task.id)}
            color="error"
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        )}
      </ListItemSecondaryAction>
    </ListItem>
  );
}
