import { createSlice, createEntityAdapter } from "@reduxjs/toolkit";

// BEGIN (write your solution here)
const commentsAdapter = createEntityAdapter();

const initialState = commentsAdapter.getInitialState();

const commentsSlice = createSlice({
  name: "comments",
  initialState,
  reducers: {
    addComment(state, { payload }) {
      if (!payload) {
        return;
      }
      commentsAdapter.addOne(state, payload);
    },
    addComments(state, { payload }) {
      const commentsArray = Array.isArray(payload) ? payload : Object.values(payload || {});
      if (!commentsArray || commentsArray.length === 0) {
        return;
      }
      commentsAdapter.addMany(state, commentsArray);
    },
  },
});

export const { actions } = commentsSlice;

export const selectors = commentsAdapter.getSelectors(
  (state) => state.commentsReducer
);

export default commentsSlice.reducer;
// END
