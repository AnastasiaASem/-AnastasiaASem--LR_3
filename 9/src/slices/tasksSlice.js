import axios from "axios";

import {
  createSlice,
  createEntityAdapter,
  createAsyncThunk,
} from "@reduxjs/toolkit";
import routes from "../routes.js";

export const fetchTasks = createAsyncThunk("tasks/fetchTasks", async () => {
  const response = await axios.get(routes.tasksPath());
  return response.data.items;
});

// BEGIN (write your solution here)
const tasksAdapter = createEntityAdapter();

const initialState = tasksAdapter.getInitialState();

export const addTask = createAsyncThunk(
  "tasks/addTask",
  async (name) => {
    const body = { name };
    const response = await axios.post(routes.tasksPath(), body);
    return response.data;
  }
);

export const removeTask = createAsyncThunk(
  "tasks/removeTask",
  async (id) => {
    await axios.delete(routes.taskPath(id));
    return id;
  }
);

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.fulfilled, (state, action) => {
        const tasks = action.payload || [];
        tasksAdapter.setAll(state, tasks);
      })
      .addCase(addTask.fulfilled, (state, action) => {
        const task = action.payload;
        if (!task) {
          return;
        }
        tasksAdapter.addOne(state, task);
      })
      .addCase(removeTask.fulfilled, (state, action) => {
        const id = action.payload;
        if (typeof id === "undefined") {
          return;
        }
        tasksAdapter.removeOne(state, id);
      });
  },
});

export const selectors = tasksAdapter.getSelectors((state) => state.tasks);

export default tasksSlice.reducer;
// END
