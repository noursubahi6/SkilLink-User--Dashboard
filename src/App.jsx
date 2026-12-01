import { useEffect } from "react";
import AppRoute from "./routes/AppRoute";
import { useThemeStore } from "./store/useThemeStore";

export default function App() {
  const initTheme = useThemeStore((state) => state.initTheme);

  useEffect(() => {
    if (typeof initTheme === "function") {
      initTheme();
    }
  }, [initTheme]);

  return <AppRoute />;
}