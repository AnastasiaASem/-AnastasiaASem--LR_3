import { createSlice, createEntityAdapter } from "@reduxjs/toolkit";

// BEGIN (write your solution here)
const usersAdapter = createEntityAdapter();

const initialState = usersAdapter.getInitialState();

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    addUsers(state, { payload }) {
      const usersArray = Array.isArray(payload) ? payload : Object.values(payload || {});
      if (!usersArray || usersArray.length === 0) {
        return;
      }
      usersAdapter.addMany(state, usersArray);
    },
  },
});

export const { actions } = usersSlice;

export const selectors = usersAdapter.getSelectors(
  (state) => state.usersReducer
);

export default usersSlice.reducer;
// END
