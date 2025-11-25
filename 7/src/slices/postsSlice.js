import { createSlice, createEntityAdapter } from "@reduxjs/toolkit";

// BEGIN (write your solution here)
const postsAdapter = createEntityAdapter();

const initialState = postsAdapter.getInitialState();

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    addPost(state, { payload }) {
      if (!payload) {
        return;
      }
      postsAdapter.addOne(state, payload);
    },
    addPosts(state, { payload }) {
      const postsArray = Array.isArray(payload) ? payload : Object.values(payload || {});
      if (!postsArray || postsArray.length === 0) {
        return;
      }
      postsAdapter.addMany(state, postsArray);
    },
    updatePost(state, { payload }) {
      if (!payload || !payload.id) {
        return;
      }
      postsAdapter.updateOne(state, payload);
    },
  },
});

export const { actions } = postsSlice;

export const selectors = postsAdapter.getSelectors(
  (state) => state.postsReducer
);

export default postsSlice.reducer;
// END
