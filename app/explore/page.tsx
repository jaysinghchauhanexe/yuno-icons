"use client";

import { useEffect, useState } from "react";
import { IconExplorer } from "../components/IconExplorer";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";

const PREFS_KEY = "yuno-icons-prefs-v1";

export default function ExplorePage() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [githubStars, setGithubStars] = useState<number | null>(null);
  const [totalHubIcons, setTotalHubIcons] = useState<number>(0);

  useEffect(() => {
    let hasSavedTheme = false;
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { isDarkMode?: boolean };
        if (typeof saved.isDarkMode === "boolean") {
          setIsDarkMode(saved.isDarkMode);
          hasSavedTheme = true;
        }
      }
    } catch {
      // Ignore corrupt storage
    } finally {
      if (!hasSavedTheme) {
        setIsDarkMode(window.matchMedia("(prefers-color-scheme: dark)").matches);
      }
    }

    fetch("https://api.github.com/repos/jaysinghchauhanexe/yuno-icons")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { stargazers_count?: number } | null) => {
        if (typeof data?.stargazers_count === "number") {
          setGithubStars(data.stargazers_count);
        }
      })
      .catch(() => {});
  }, []);

  const handleToggleTheme = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      try {
        const raw = localStorage.getItem(PREFS_KEY);
        const saved = raw ? JSON.parse(raw) : {};
        localStorage.setItem(
          PREFS_KEY,
          JSON.stringify({ ...saved, isDarkMode: next })
        );
      } catch {
        // Ignore quota errors
      }
      return next;
    });
  };

  return (
    <main
      className={`min-h-screen px-4 pb-20 pt-5 transition-colors sm:px-7 ${
        isDarkMode
          ? "bg-[#0f0f0f] text-white"
          : "light-theme bg-[#f5f5f4] text-[#171717]"
      }`}
    >
      <SiteHeader
        isDarkMode={isDarkMode}
        onToggleTheme={handleToggleTheme}
        githubStars={githubStars}
      />

      <IconExplorer
        isDarkMode={isDarkMode}
        onTotalIconsChange={setTotalHubIcons}
      />

      <SiteFooter isDarkMode={isDarkMode} totalIcons={totalHubIcons} />
    </main>
  );
}
