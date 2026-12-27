"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import {
  BrandFigmaTa,
  BrandGithubTa,
  MenuLu,
  MoonLu,
  SunLu,
  XLu,
} from "yuno-icons";
import { YunoLogo } from "./YunoLogo";

const HAPTIC_SPRING = {
  type: "spring" as const,
  stiffness: 520,
  damping: 26,
  mass: 0.6,
};

const ISSUE_URL =
  "https://github.com/jaysinghchauhanexe/yuno-icons/issues/new?template=icon-request.yml&labels=icon-request";

interface SiteHeaderProps {
  isDarkMode: boolean;
  onToggleTheme: () => void;
  githubStars: number | null;
  inHero?: boolean;
}

export function SiteHeader({
  isDarkMode,
  onToggleTheme,
  githubStars,
  inHero = false,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinkClass = `transition ${
    isDarkMode
      ? "text-white/70 hover:text-white"
      : "text-[#171717]/70 hover:text-[#171717]"
  }`;

  return (
    <header
      className={`relative z-30 mx-auto flex max-w-[86.25rem] items-center justify-between pt-5 sm:pt-7 ${
        inHero ? "px-4 sm:px-0" : ""
      }`}
    >
      <div className="flex items-center gap-6">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3">
          <YunoLogo size="md" />
          <span
            className={`font-serif text-[16px] font-normal tracking-[-0.01em] sm:text-[17px] ${
              isDarkMode ? "text-white" : "text-[#171717]"
            }`}
          >
            Yuno icons
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 text-[13px] font-medium md:flex"
        >
          <Link href="/explore" className={navLinkClass}>
            Explore Icons
          </Link>
          <Link href="/docs" className={navLinkClass}>
            Documentation
          </Link>
          <a
            href={ISSUE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={navLinkClass}
          >
            Request Icon
          </a>
        </nav>
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5">
        {/* Dark / Light Mode Toggle */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          transition={HAPTIC_SPRING}
          onClick={onToggleTheme}
          aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-[10px] border backdrop-blur-md transition ${
            isDarkMode
              ? "border-white/20 bg-white/10 text-white/90 hover:border-white/35 hover:bg-white/15"
              : "border-black/10 bg-white/75 text-[#171717] hover:border-black/20 hover:bg-white"
          }`}
        >
          {isDarkMode ? <SunLu size={15} /> : <MoonLu size={15} />}
        </motion.button>

        {/* GitHub Star Button */}
        <motion.a
          href="https://github.com/jaysinghchauhanexe/yuno-icons"
          target="_blank"
          rel="noopener noreferrer"
          whileTap={{ scale: 0.94 }}
          transition={HAPTIC_SPRING}
          aria-label="Star on GitHub"
          className={`flex h-9 cursor-pointer items-center overflow-hidden rounded-[10px] border text-[12px] font-medium backdrop-blur-md transition ${
            isDarkMode
              ? "border-white/20 bg-white/10 text-white/90 hover:border-white/35 hover:bg-white/15"
              : "border-black/10 bg-white/75 text-[#171717] hover:border-black/20 hover:bg-white"
          }`}
        >
          <span className="flex items-center gap-1.5 px-2.5 sm:px-3">
            <BrandGithubTa size={15} />
            <span className="hidden sm:inline">Star</span>
          </span>
          {githubStars !== null && (
            <span
              className={`hidden h-full items-center border-l px-2.5 font-mono text-[11px] lining-nums tabular-nums sm:flex ${
                isDarkMode
                  ? "border-white/15 bg-black/20 text-white/85"
                  : "border-black/10 bg-black/[0.04] text-[#171717]/80"
              }`}
            >
              {githubStars.toLocaleString()}
            </span>
          )}
        </motion.a>

        {/* Figma Plugin (desktop Spotlight button) */}
        <div className="group relative hidden md:block">
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            transition={HAPTIC_SPRING}
            aria-label="Figma Plugin (Coming soon)"
            className="relative flex h-9 cursor-pointer items-center gap-2 overflow-hidden rounded-[10px] border border-white/15 bg-[#0e0e0e] px-3 text-[12px] font-medium text-white/90 transition hover:bg-[#1a1a1a]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[12px] overflow-hidden rounded-b-[10px]"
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
            <BrandFigmaTa size={14} className="relative z-10" />
            <span className="relative z-10">Figma Plugin</span>
          </motion.button>
          <span className="pointer-events-none absolute left-1/2 top-11 -translate-x-1/2 whitespace-nowrap rounded-[6px] border border-white/15 bg-[#141414] px-2.5 py-1 text-[11px] text-white/85 opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100">
            Coming soon
          </span>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-[10px] border backdrop-blur-md transition md:hidden ${
            isDarkMode
              ? "border-white/20 bg-white/10 text-white/90 hover:border-white/35 hover:bg-white/15"
              : "border-black/10 bg-white/75 text-[#171717] hover:border-black/20 hover:bg-white"
          }`}
        >
          {menuOpen ? <XLu size={16} /> : <MenuLu size={16} />}
        </button>
      </div>

      {/* Mobile Full-Width Dropdown Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ type: "spring", stiffness: 520, damping: 32, mass: 0.6 }}
            aria-label="Mobile navigation"
            className={`absolute top-[68px] z-40 rounded-[14px] border p-2.5 backdrop-blur-xl md:hidden ${
              inHero ? "inset-x-4" : "inset-x-0"
            }`}
            style={{
              backgroundColor: isDarkMode
                ? "rgba(20, 20, 20, 0.96)"
                : "rgba(255, 255, 255, 0.96)",
              borderColor: "var(--yuno-border-strong)",
              boxShadow: "var(--yuno-shadow-popover)",
            }}
          >
            <div className="flex flex-col gap-1 text-[14px] font-medium">
              <Link
                href="/explore"
                onClick={() => setMenuOpen(false)}
                className={`rounded-[10px] px-3.5 py-2.5 transition ${
                  isDarkMode
                    ? "text-white/90 hover:bg-white/10"
                    : "text-[#171717]/90 hover:bg-black/[0.06]"
                }`}
              >
                Explore Icons
              </Link>
              <Link
                href="/docs"
                onClick={() => setMenuOpen(false)}
                className={`rounded-[10px] px-3.5 py-2.5 transition ${
                  isDarkMode
                    ? "text-white/90 hover:bg-white/10"
                    : "text-[#171717]/90 hover:bg-black/[0.06]"
                }`}
              >
                Documentation
              </Link>
              <a
                href={ISSUE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className={`rounded-[10px] px-3.5 py-2.5 transition ${
                  isDarkMode
                    ? "text-white/90 hover:bg-white/10"
                    : "text-[#171717]/90 hover:bg-black/[0.06]"
                }`}
              >
                Request Icon
              </a>
              <div
                className="my-1 h-px"
                style={{ backgroundColor: "var(--yuno-border)" }}
              />
              <div
                className={`flex items-center justify-between rounded-[10px] px-3.5 py-2.5 text-[13px] ${
                  isDarkMode ? "text-white/55" : "text-black/55"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <BrandFigmaTa size={14} />
                  Figma Plugin
                </span>
                <span
                  className={`rounded px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-wide ${
                    isDarkMode
                      ? "bg-white/10 text-white/60"
                      : "bg-black/[0.06] text-black/55"
                  }`}
                >
                  Soon
                </span>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
