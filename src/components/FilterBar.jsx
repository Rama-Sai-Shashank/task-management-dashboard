import { Button, Box, TextField, Stack } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { setFilter, setSearch } from "../features/tasks/tasksSlice";

function FilterBar() {
  const dispatch = useDispatch();
  const { filter } = useSelector((state) => state.tasks);

  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={2}
      sx={{ mb: 3, mt: 2 }}
    >
      <Box>
        {["all", "completed", "pending"].map((type) => (
          <Button
            key={type}
            variant={filter === type ? "contained" : "outlined"}
            onClick={() => dispatch(setFilter(type))}
            sx={{
              mr: 1,
              borderRadius: 5,
              textTransform: "none",
              px: 2.5,
            }}
          >
            {type.toUpperCase()}
          </Button>
        ))}
      </Box>

      <TextField
        placeholder="Search tasks..."
        size="small"
        fullWidth
        onChange={(e) => dispatch(setSearch(e.target.value))}
      />
    </Stack>
  );
}

export default FilterBar;
