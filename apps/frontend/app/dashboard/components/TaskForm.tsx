import React from "react";
import { UseFormReturn } from "react-hook-form";
import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  IconButton,
  TextField,
} from "@mui/material";
import { Close as CloseIcon } from "@mui/icons-material";
import { TaskFormData } from "../types";

interface TaskFormProps {
  form: UseFormReturn<TaskFormData>;
  isLoading: boolean;
  isEditing?: boolean;
  onSubmit: () => void;
  onCancel: () => void;
}

export function TaskForm({
  form,
  isLoading,
  isEditing = false,
  onSubmit,
  onCancel,
}: TaskFormProps) {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <Card sx={{ mb: 3, border: 2, borderColor: "primary.main" }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Box component="span" fontWeight="bold" color="primary.main">
            {isEditing ? "Edit Task" : "New Task"}
          </Box>
          <IconButton size="small" onClick={onCancel} disabled={isLoading}>
            <CloseIcon />
          </IconButton>
        </Box>
        <form onSubmit={onSubmit}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              {...register("title")}
              label="Title"
              fullWidth
              size="small"
              error={!!errors.title}
              helperText={errors.title?.message}
              disabled={isLoading}
              autoFocus
            />
            <TextField
              {...register("description")}
              label="Description"
              fullWidth
              size="small"
              multiline
              rows={2}
              disabled={isLoading}
            />
            <Box display="flex" gap={1} justifyContent="flex-end">
              <Button onClick={onCancel} disabled={isLoading} size="small">
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={isLoading}
                size="small"
                startIcon={isLoading ? <CircularProgress size={16} /> : null}
              >
                {isEditing ? "Update" : "Create"}
              </Button>
            </Box>
          </Box>
        </form>
      </CardContent>
    </Card>
  );
}
