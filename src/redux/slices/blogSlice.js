import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  activeTag: 'all',
  searchQuery: '',
};

const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    setActiveTag: (state, action) => {
      state.activeTag = action.payload;
    },
    setBlogSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
  },
});

export const { setActiveTag, setBlogSearchQuery } = blogSlice.actions;
export const selectActiveTag = (state) => state.blog.activeTag;
export const selectBlogSearchQuery = (state) => state.blog.searchQuery;
export default blogSlice.reducer;
