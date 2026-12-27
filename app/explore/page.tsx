"use client";

import { useEffect, useState } from "react";
import { IconExplorer } from "../components/IconExplorer";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { useYunoTheme } from "../components/ThemeProvider";

export default function ExplorePage() {
  const { isDarkMode, toggleTheme } = useYunoTheme();
  const [githubStars, setGithubStars] = useState<number | null>(null);
  const [totalHubIcons, setTotalHubIcons] = useState<number>(0);

  useEffect(() => {
    fetch("https://api.github.com/repos/jaysinghchauhanexe/yuno-icons")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { stargazers_count?: number } | null) => {
        if (typeof data?.stargazers_count === "number") {
          setGithubStars(data.stargazers_count);
        }
      })
      .catch(() => {});
  }, []);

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
        onToggleTheme={toggleTheme}
        githubStars={githubStars}
      />

      <h1 className="sr-only">Explore 15,099 Yuno icons</h1>

      <IconExplorer
        isDarkMode={isDarkMode}
        onTotalIconsChange={setTotalHubIcons}
      />

      <SiteFooter isDarkMode={isDarkMode} totalIcons={totalHubIcons} />
    </main>
  );
}
