import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isMobileMenuOpen: false,
  activeSection: 'home',
};

const navigationSlice = createSlice({
  name: 'navigation',
  initialState,
  reducers: {
    openMobileMenu: (state) => {
      state.isMobileMenuOpen = true;
    },
    closeMobileMenu: (state) => {
      state.isMobileMenuOpen = false;
    },
    toggleMobileMenu: (state) => {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    setActiveSection: (state, action) => {
      state.activeSection = action.payload;
    },
  },
});

export const { openMobileMenu, closeMobileMenu, toggleMobileMenu, setActiveSection } =
  navigationSlice.actions;
export const selectIsMobileMenuOpen = (state) => state.navigation.isMobileMenuOpen;
export const selectActiveSection = (state) => state.navigation.activeSection;
export default navigationSlice.reducer;
