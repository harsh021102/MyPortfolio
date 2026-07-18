import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  activeFilter: 'all',
  searchQuery: '',
};

const projectSlice = createSlice({
  name: 'project',
  initialState,
  reducers: {
    setActiveFilter: (state, action) => {
      state.activeFilter = action.payload;
    },
    setProjectSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    resetProjectFilters: (state) => {
      state.activeFilter = 'all';
      state.searchQuery = '';
    },
  },
});

export const { setActiveFilter, setProjectSearchQuery, resetProjectFilters } =
  projectSlice.actions;
export const selectActiveFilter = (state) => state.project.activeFilter;
export const selectProjectSearchQuery = (state) => state.project.searchQuery;
export default projectSlice.reducer;
