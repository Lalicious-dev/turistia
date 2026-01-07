import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("tia-theme") || "light",
  setTheme: (theme) => {
    localStorage.setItem("tia-theme", theme);
    set({ theme });
  },
}));