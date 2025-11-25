import { createSlice, createEntityAdapter } from "@reduxjs/toolkit";
import { actions as usersActions } from "./usersSlice.js";
import { actions as postsActions } from "./postsSlice.js";

const commentsAdapter = createEntityAdapter();

const initialState = commentsAdapter.getInitialState();

const commentsSlice = createSlice({
  name: "comments",
  initialState,
  reducers: {
    addComments: commentsAdapter.addMany,
    addComment: commentsAdapter.addOne,
  },
  // BEGIN (write your solution here)
   extraReducers: (builder) => {
    builder.addCase(usersActions.removeUser, (state, action) => {
      const userId = action.payload;

      const allComments = Object.values(state.entities);

      const filteredComments = allComments.filter((comment) => {
        if (!comment || typeof comment.author === 'undefined') {
          return true;
        }
        return comment.author !== userId;
      });

      commentsAdapter.setAll(state, filteredComments);
    });

    builder.addCase(postsActions.removePost, (state, action) => {
      const post = action.payload;

      const commentIds = (post && Array.isArray(post.comments))
        ? post.comments
        : [];

      if (commentIds.length === 0) {
        return;
      }

      commentsAdapter.removeMany(state, commentIds);
    });
  },
  // END
});

export const { actions } = commentsSlice;
export const selectors = commentsAdapter.getSelectors(
  (state) => state.comments
);
export default commentsSlice.reducer;
