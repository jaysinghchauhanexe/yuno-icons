"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

const PREFS_KEY = "yuno-icons-prefs-v1";

interface ThemeContextValue {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  isDarkMode: true,
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const isLight = document.documentElement.classList.contains("light-theme");
    setIsDarkMode(!isLight);
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDarkMode((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("light-theme", !next);
      try {
        const raw = localStorage.getItem(PREFS_KEY);
        const saved = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
        localStorage.setItem(
          PREFS_KEY,
          JSON.stringify({ ...saved, isDarkMode: next })
        );
      } catch {
        // Ignore quota errors
      }
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useYunoTheme() {
  return useContext(ThemeContext);
}
