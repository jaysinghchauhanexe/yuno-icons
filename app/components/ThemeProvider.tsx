"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";

const PREFS_KEY = "yuno-icons-prefs-v1";

interface ThemeContextValue {
  isDarkMode: boolean;
  toggleTheme: (event?: MouseEvent<HTMLElement>) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  isDarkMode: true,
  toggleTheme: () => {},
});

function persistTheme(next: boolean) {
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
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const isLight = document.documentElement.classList.contains("light-theme");
    setIsDarkMode(!isLight);
  }, []);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    const next = root.classList.contains("light-theme");

    const apply = () => {
      root.classList.toggle("light-theme", !next);
      flushSync(() => {
        setIsDarkMode(next);
      });
    };

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const doc = document as Document & {
      startViewTransition?: (callback: () => void) => {
        finished: Promise<void>;
      };
    };

    if (!doc.startViewTransition || prefersReducedMotion) {
      apply();
      persistTheme(next);
      return;
    }

    // Pause per-element CSS transitions so cards don't thrash during snapshot
    root.classList.add("theme-transitioning");

    const transition = doc.startViewTransition(() => {
      apply();
    });

    transition.finished.finally(() => {
      root.classList.remove("theme-transitioning");
      persistTheme(next);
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
