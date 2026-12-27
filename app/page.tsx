"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { CheckLu, CopyLu } from "yuno-icons";
import { IconExplorer } from "./components/IconExplorer";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { useYunoTheme } from "./components/ThemeProvider";
import { YunoLogo } from "./components/YunoLogo";

const INSTALL_COMMAND = "npm add yuno-icons";

const HAPTIC_SPRING = {
  type: "spring" as const,
  stiffness: 520,
  damping: 26,
  mass: 0.6,
};

export default function Home() {
  const { isDarkMode, toggleTheme } = useYunoTheme();
  const [copiedCommand, setCopiedCommand] = useState(false);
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

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_COMMAND);
      setCopiedCommand(true);
      setTimeout(() => setCopiedCommand(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <main
      className={`min-h-screen px-4 pb-20 pt-5 transition-colors duration-200 sm:px-7 ${
        isDarkMode
          ? "bg-[#0f0f0f] text-white"
          : "light-theme bg-[#f5f5f4] text-[#171717]"
      }`}
    >
      <SiteHeader
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
        githubStars={githubStars}
        inHero
      />

      {/* Hero Banner */}
      <section
        className={`hero-section relative mx-auto max-w-[120rem] overflow-hidden rounded-[20px] ${
          isDarkMode
            ? "bg-[#1a0a05] shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
            : "border border-black/[0.06] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
        }`}
        style={
          isDarkMode
            ? undefined
            : {
                backgroundImage:
                  "radial-gradient(ellipse 85% 95% at 50% 108%, rgba(242, 86, 29, 0.56) 0%, rgba(255, 166, 102, 0.32) 42%, rgba(255, 248, 243, 0) 76%), linear-gradient(180deg, #ffffff 0%, #fff8f3 50%, #ffeadb 100%)",
              }
        }
      >
        {/* Background image (dark mode) — kept mounted so theme toggles don't re-decode; HeroShaderBg.tsx kept on disk */}
        <img
          src="/hero-bg.jpg"
          alt=""
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center ${
            isDarkMode ? "opacity-100" : "invisible opacity-0"
          }`}
        />
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/10 ${
            isDarkMode ? "opacity-100" : "invisible opacity-0"
          }`}
        />
        <div className="hero-grid-overlay pointer-events-none absolute inset-0" />
        <div className="hero-grain pointer-events-none absolute inset-0" />

        {/* Hero Center Content */}
        <div className="relative z-10 flex flex-col items-center px-5 pb-14 pt-28 text-center sm:px-6 sm:pb-24 sm:pt-32">
          <div className="frozen-glass mb-4 inline-flex items-center gap-2 rounded-[8px] p-1 pr-2.5 sm:mb-5">
            <YunoLogo size="sm" />
            <span
              className={`text-[11px] font-semibold tracking-[0.01em] ${
                isDarkMode ? "text-white/90" : "text-[#171717]/85"
              }`}
            >
              Because they deserve this.
            </span>
          </div>

          <h1
            aria-label="The only tool you will ever need for your icons"
            className={`max-w-[680px] text-balance font-serif text-[28px] font-normal leading-[1.16] tracking-[-0.015em] sm:text-[42px] md:text-[46px] ${
              isDarkMode ? "text-[#faf6f3]" : "text-[#171717]"
            }`}
          >
            {(() => {
              let charCursor = 0;
              const line1 = "The only tool you will ever".split(" ");
              const line2 = "need for your icons".split(" ");
              const renderWords = (words: string[], prefix: string) =>
                words.map((word, wordIdx) => {
                  const wordStart = charCursor;
                  charCursor += word.length + 1;
                  return (
                    <span
                      key={`${prefix}-${wordIdx}`}
                      className="inline-block whitespace-nowrap"
                    >
                      {Array.from(word).map((char, charIdx) => (
                        <span
                          key={`${prefix}-${wordIdx}-${charIdx}`}
                          className="hero-letter"
                          style={{
                            animationDelay: `${(wordStart + charIdx) * 19}ms`,
                          }}
                        >
                          {char}
                        </span>
                      ))}
                      {wordIdx < words.length - 1 ? "\u00A0" : null}
                    </span>
                  );
                });
              return (
                <>
                  {renderWords(line1, "l1")}
                  <br className="hidden sm:block" />
                  <span className="sm:hidden">{"\u00A0"}</span>
                  {renderWords(line2, "l2")}
                </>
              );
            })()}
          </h1>

          {/* Install command pill (entire field is clickable to copy) */}
          <motion.button
            type="button"
            onClick={handleCopyCommand}
            whileTap={{ scale: 0.97 }}
            transition={HAPTIC_SPRING}
            aria-label="Copy install command"
            className={`mt-6 inline-flex max-w-full cursor-pointer items-center gap-2.5 rounded-[12px] border py-1.5 pl-3.5 pr-1.5 backdrop-blur-md transition sm:mt-8 sm:gap-3 sm:pl-4 ${
              isDarkMode
                ? "border-white/20 bg-white/10 hover:border-white/35 hover:bg-white/15"
                : "border-black/10 bg-white/75 shadow-[0_4px_16px_rgba(242,86,29,0.08)] hover:border-black/20 hover:bg-white"
            }`}
          >
            <code
              className={`font-mono text-[12px] sm:text-[14px] ${
                isDarkMode ? "text-white/95" : "text-[#171717]"
              }`}
            >
              <span
                className={`mr-1.5 ${
                  isDarkMode ? "text-white/45" : "text-black/40"
                }`}
              >
                $
              </span>
              {INSTALL_COMMAND}
            </code>
            <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-[8px] border border-white/15 bg-[#0e0e0e] text-white/90">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[12px] overflow-hidden rounded-b-[8px]"
              >
                <span
                  className="spotlight-shimmer absolute inset-0"
                  style={{
                    backgroundImage:
                      "radial-gradient(ellipse 72% 95% at 50% 0%, transparent 0%, rgba(255,255,255,0.03) 48%, rgba(255,255,255,0.22) 80%, rgba(255,255,255,0.42) 100%)",
                  }}
                />
                <span
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(14,14,14,0.92) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,14,14,0.92) 1px, transparent 1px)",
                    backgroundSize: "4px 4px",
                  }}
                />
              </span>
              {copiedCommand ? (
                <CheckLu size={15} className="relative z-10 text-emerald-400" />
              ) : (
                <CopyLu size={15} className="relative z-10" />
              )}
            </span>
          </motion.button>
        </div>
      </section>

      <IconExplorer
        isDarkMode={isDarkMode}
        onTotalIconsChange={setTotalHubIcons}
      />

      <SiteFooter isDarkMode={isDarkMode} totalIcons={totalHubIcons} />
    </main>
  );
}
