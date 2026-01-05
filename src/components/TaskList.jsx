import { useSelector } from "react-redux";
import TaskItem from "./TaskItem";
import { List, Typography, Box } from "@mui/material";
import InboxIcon from "@mui/icons-material/Inbox";

function TaskList() {
  const { tasks, filter, search } = useSelector(
    (state) => state.tasks
  );

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all"
        ? true
        : filter === "completed"
        ? task.completed
        : !task.completed;

    return matchesSearch && matchesFilter;
  });

  if (filteredTasks.length === 0) {
    return (
      <Box sx={{ textAlign: "center", mt: 5, opacity: 0.6 }}>
        <InboxIcon sx={{ fontSize: 50 }} />
        <Typography>No tasks found</Typography>
      </Box>
    );
  }

  return (
    <List>
      {filteredTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </List>
  );
}

export default TaskList;
