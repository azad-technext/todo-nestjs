import React from "react";
import { Fab } from "@mui/material";
import { Add as AddIcon } from "@mui/icons-material";

interface FloatingAddButtonProps {
  onClick: () => void;
}

export function FloatingAddButton({ onClick }: FloatingAddButtonProps) {
  return (
    <Fab
      color="primary"
      aria-label="add"
      onClick={onClick}
      sx={{
        position: "fixed",
        top: 36,
        right: 16,
      }}
    >
      <AddIcon />
    </Fab>
  );
}
