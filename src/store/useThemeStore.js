import { create } from "zustand";

const getInitialTheme = () => {
  const saved = localStorage.getItem("skillink_theme");
  if (saved === "dark" || saved === "light") return saved;
  return "light";
};

const applyThemeToDom = (theme) => {
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
    root.setAttribute("data-theme", "dark");
  } else {
    root.classList.remove("dark");
    root.setAttribute("data-theme", "light");
  }
  localStorage.setItem("skillink_theme", theme);
};

export const useThemeStore = create((set) => ({
  theme: getInitialTheme(),

  initTheme: () => {
    const current = getInitialTheme();
    applyThemeToDom(current);
    set({ theme: current });
  },

  toggleTheme: () =>
    set((state) => {
      const nextTheme = state.theme === "dark" ? "light" : "dark";
      applyThemeToDom(nextTheme);
      return { theme: nextTheme };
    }),
}));