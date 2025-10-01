// src/redux/reducer/dummySlice.js
import { createSlice } from "@reduxjs/toolkit";
import { fetchPosts, fetchPostById } from "../actions/dummyThunks";

const dummySlice = createSlice({
  name: "dummy",
  initialState: {
    posts: [],           // it get all pst
    selectedPost: null,    // it helpss to open a particular card detail
    loading: false,        // api is loading for state
    error: null,
  },
  reducers: {

    // add new post(create post )
    addPost: (state, action) => {
      const { id, title, body, userId } = action.payload;

      state.posts.unshift({
        id,
        title,
        body,
        userId, 
        isLocal: true,
      });
    },


    // update post 
    updatePost: (state, action) => {
      const { id, title, body } = action.payload;
      const index = state.posts.findIndex((p) => p.id === id);
      if (index !== -1) {
        state.posts[index] = { ...state.posts[index], title, body };
      }
      if (state.selectedPost && state.selectedPost.id === id) {
        state.selectedPost = { ...state.selectedPost, title, body };
      }
    },

    // delete the post
    deletePost: (state, action) => {
      state.posts = state.posts.filter((p) => p.id !== action.payload);
      if (state.selectedPost && state.selectedPost.id === action.payload) {
        state.selectedPost = null;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // fetch all post
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;

        const apiPosts = action.payload;

        // Merge: keep local posts + new API posts (avoid duplicates)
        const existingIds = state.posts.map((p) => p.id);
        const merged = [
          ...state.posts.filter((p) => p.isLocal), // keep local posts
          ...apiPosts.filter((p) => !existingIds.includes(p.id)),
        ];

        state.posts = merged;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // fetch single post by  id

      .addCase(fetchPostById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPostById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedPost = action.payload;
      })
      .addCase(fetchPostById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});


// export the action aand reducer for further used when we need e import in another file

export const { addPost, updatePost, deletePost } = dummySlice.actions;
export default dummySlice.reducer;
