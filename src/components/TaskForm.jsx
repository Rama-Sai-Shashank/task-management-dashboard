import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../features/tasks/tasksSlice";
import { TextField, Button, Box } from "@mui/material";

function TaskForm() {
  const [title, setTitle] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!title.trim()) return;
    dispatch(addTask(title));
    setTitle("");
  };

  return (
    <Box sx={{ display: "flex", gap: 2 }}>
      <TextField
        fullWidth
        label="Add a new task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: 2,
          },
        }}
      />

      <Button
        variant="contained"
        onClick={handleAdd}
        sx={{
          px: 3,
          borderRadius: 2,
          boxShadow: 3,
          transition: "0.2s",
          "&:hover": {
            boxShadow: 6,
            transform: "scale(1.05)",
          },
        }}
      >
        Add
      </Button>
    </Box>
  );
}

export default TaskForm;
