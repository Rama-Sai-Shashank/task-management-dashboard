import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Divider,
} from "@mui/material";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import FilterBar from "../components/FilterBar";

function Dashboard() {
  return (
    <Container maxWidth="md">
      <Box
        sx={{
          mt: 6,
          animation: "fadeIn 0.6s ease",
          "@keyframes fadeIn": {
            from: { opacity: 0, transform: "translateY(10px)" },
            to: { opacity: 1, transform: "translateY(0)" },
          },
        }}
      >
        {/* Header */}
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography
            variant="h3"
            fontWeight="bold"
            sx={{
              background:
                "linear-gradient(90deg, #1976d2, #42a5f5)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Task Dashboard
          </Typography>

          <Typography variant="subtitle1" color="text.secondary">
            Stay focused. Get things done.
          </Typography>
        </Box>

        {/* Main Card */}
        <Card sx={{ borderRadius: 3, boxShadow: 4 }}>
          <CardContent>
            <TaskForm />
            <Divider sx={{ my: 2 }} />
            <FilterBar />
            <TaskList />
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}

export default Dashboard;
