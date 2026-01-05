import {
  ListItem,
  ListItemText,
  IconButton,
  Checkbox,
  TextField,
  Box,
  Chip,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import { useDispatch } from "react-redux";
import {
  deleteTask,
  toggleTaskStatus,
  editTask,
} from "../features/tasks/tasksSlice";
import { useState } from "react";

function TaskItem({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);

  const handleSave = () => {
    if (!title.trim()) return;
    dispatch(editTask({ id: task.id, title }));
    setIsEditing(false);
  };

  return (
    <ListItem
      sx={{
        mb: 1.5,
        borderRadius: 2,
        boxShadow: task.completed ? 1 : 2,
        bgcolor: task.completed
          ? "action.hover"
          : "background.paper",
        transition: "all 0.25s ease",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: 6,
        },
      }}
      secondaryAction={
        <Box>
          {isEditing ? (
            <IconButton onClick={handleSave} aria-label="save">
              <SaveIcon />
            </IconButton>
          ) : (
            <IconButton
              onClick={() => setIsEditing(true)}
              aria-label="edit"
            >
              <EditIcon />
            </IconButton>
          )}
          <IconButton
            onClick={() => dispatch(deleteTask(task.id))}
            aria-label="delete"
          >
            <DeleteIcon />
          </IconButton>
        </Box>
      }
    >
      <Checkbox
        checked={task.completed}
        onChange={() =>
          dispatch(toggleTaskStatus(task.id))
        }
        inputProps={{ "aria-label": "toggle status" }}
      />

      {isEditing ? (
        <TextField
          size="small"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      ) : (
        <ListItemText
          primary={task.title}
          primaryTypographyProps={{
            component: "span",
            sx: {
              textDecoration: task.completed
                ? "line-through"
                : "none",
              opacity: task.completed ? 0.6 : 1,
              transition: "0.3s",
            },
          }}
          secondary={
            <span>
              <Chip
                label={
                  task.completed ? "Completed" : "Pending"
                }
                color={
                  task.completed ? "success" : "warning"
                }
                size="small"
              />
            </span>
          }
        />
      )}
    </ListItem>
  );
}

export default TaskItem;
