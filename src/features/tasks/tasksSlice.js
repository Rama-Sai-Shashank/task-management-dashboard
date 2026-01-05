import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  tasks: [
    {
      id: "1",
      title: "Learn React",
      completed: false,
    },
    {
      id: "2",
      title: "Build Task Dashboard",
      completed: true,
    },
  ],
  filter: "all", // all | completed | pending
  search: "",
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: {
      reducer(state, action) {
        state.tasks.push(action.payload);
      },
      prepare(title) {
        return {
          payload: {
            id: nanoid(),
            title,
            completed: false,
          },
        };
      },
    },

    deleteTask(state, action) {
      state.tasks = state.tasks.filter(
        (task) => task.id !== action.payload
      );
    },

    toggleTaskStatus(state, action) {
      const task = state.tasks.find(
        (task) => task.id === action.payload
      );
      if (task) {
        task.completed = !task.completed;
      }
    },

    editTask(state, action) {
      const { id, title } = action.payload;
      const task = state.tasks.find((task) => task.id === id);
      if (task) {
        task.title = title;
      }
    },

    setFilter(state, action) {
      state.filter = action.payload;
    },

    setSearch(state, action) {
      state.search = action.payload;
    },
  },
});

export const {
  addTask,
  deleteTask,
  toggleTaskStatus,
  editTask,
  setFilter,
  setSearch,
} = tasksSlice.actions;

export default tasksSlice.reducer;
