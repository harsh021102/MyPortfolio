import { configureStore } from '@reduxjs/toolkit';
import themeReducer from './slices/themeSlice';
import navigationReducer from './slices/navigationSlice';
import projectReducer from './slices/projectSlice';
import blogReducer from './slices/blogSlice';
import uiReducer from './slices/uiSlice';

const THEME_STORAGE_KEY = 'portfolio-theme';

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    navigation: navigationReducer,
    project: projectReducer,
    blog: blogReducer,
    ui: uiReducer,
  },
});

store.subscribe(() => {
  const { mode } = store.getState().theme;
  window.localStorage.setItem(THEME_STORAGE_KEY, mode);
});

export default store;
