import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  reducedMotion: false,
  isContactModalOpen: false,
  toast: null, // { type: 'success' | 'error', message: string } | null
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setReducedMotion: (state, action) => {
      state.reducedMotion = action.payload;
    },
    openContactModal: (state) => {
      state.isContactModalOpen = true;
    },
    closeContactModal: (state) => {
      state.isContactModalOpen = false;
    },
    showToast: (state, action) => {
      state.toast = action.payload;
    },
    clearToast: (state) => {
      state.toast = null;
    },
  },
});

export const {
  setReducedMotion,
  openContactModal,
  closeContactModal,
  showToast,
  clearToast,
} = uiSlice.actions;
export const selectReducedMotion = (state) => state.ui.reducedMotion;
export const selectIsContactModalOpen = (state) => state.ui.isContactModalOpen;
export const selectToast = (state) => state.ui.toast;
export default uiSlice.reducer;
