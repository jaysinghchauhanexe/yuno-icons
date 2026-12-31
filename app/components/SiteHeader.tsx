"use client";

import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Link from "next/link";
import { useEffect, useState, type MouseEvent } from "react";
import {
  BrandFigmaTa,
  BrandGithubTa,
  MenuLu,
  MoonLu,
  SunLu,
  XLu,
} from "yuno-icons";
import { YunoLogo } from "./YunoLogo";
import { SparklesIcon } from "./AnimatedIconsMore";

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
  onToggleTheme: (event?: MouseEvent<HTMLButtonElement>) => void;
  githubStars?: number | null;
  inHero?: boolean;
}

export function SiteHeader({
  isDarkMode,
  onToggleTheme,
  githubStars,
  inHero = false,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [liveStars, setLiveStars] = useState<number | null>(null);
  const [animatedHovered, setAnimatedHovered] = useState(false);

  // Always fetch live star count via server route (avoids browser 60/hr GitHub IP rate limit)
  useEffect(() => {
    let active = true;
    fetch("/api/github-stars", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { stars?: number | null } | null) => {
        if (active && typeof data?.stars === "number") {
          setLiveStars(data.stars);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const displayedStars = liveStars ?? githubStars ?? null;

  // Continuous, subtle scroll-linked progress (0 at top -> 1 after 140px scroll)
  const { scrollY } = useScroll();
  const rawProgress = useTransform(scrollY, [0, 140], [0, 1], { clamp: true });
  const progress = useSpring(rawProgress, {
    stiffness: 260,
    damping: 32,
    mass: 0.4,
  });

  const barMaxWidth = useTransform(progress, [0, 1], [1380, 920]);
  const barTopOffset = useTransform(progress, [0, 1], [inHero ? 38 : 18, 12]);
  const barPaddingX = useTransform(progress, [0, 1], [0, 12]);
  const barPaddingY = useTransform(progress, [0, 1], [0, 12]);
  const barRadius = useTransform(progress, [0, 1], [14, 30]);
  const glassOpacity = useTransform(progress, [0.05, 0.9], [0, 1], {
    clamp: true,
  });

  const navLinkClass = `transition ${
    isDarkMode
      ? "text-white/70 hover:text-white"
      : "text-[#171717]/70 hover:text-[#171717]"
  }`;

  return (
    <>
      {/* Reserve vertical space on non-hero pages so content never sits under fixed header */}
      {!inHero && <div aria-hidden="true" className="h-[56px] sm:h-[60px]" />}

      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 sm:px-7">
        <motion.header
          style={{
            maxWidth: barMaxWidth,
            y: barTopOffset,
          }}
          className={`pointer-events-auto relative mx-auto ${
            inHero ? "px-1 sm:px-0" : ""
          }`}
        >
          <motion.div
            style={{
              paddingLeft: barPaddingX,
              paddingRight: barPaddingX,
              paddingTop: barPaddingY,
              paddingBottom: barPaddingY,
              borderRadius: barRadius,
            }}
            className="relative flex items-center justify-between"
          >
            {/* Continuous frosted-glass pill backdrop (GPU opacity fade) */}
            <motion.div
              aria-hidden="true"
              style={{
                opacity: glassOpacity,
                borderRadius: barRadius,
                background: isDarkMode
                  ? "linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.08) 100%)"
                  : "linear-gradient(180deg, rgba(255, 255, 255, 0.84) 0%, rgba(249, 246, 243, 0.76) 100%)",
                border: isDarkMode
                  ? "1px solid rgba(255, 255, 255, 0.28)"
                  : "1px solid rgba(0, 0, 0, 0.09)",
                backdropFilter: "blur(18px) saturate(155%)",
                WebkitBackdropFilter: "blur(18px) saturate(155%)",
                boxShadow: isDarkMode
                  ? "inset 0 1px 1px rgba(255, 255, 255, 0.5), inset 0 -1px 2px rgba(255, 255, 255, 0.2), inset 1px 0 8px rgba(255, 255, 255, 0.12), inset -1px 0 8px rgba(255, 255, 255, 0.12), inset 0 8px 18px rgba(255, 255, 255, 0.08), inset 0 -8px 16px rgba(255, 255, 255, 0.05), 0 10px 28px rgba(0, 0, 0, 0.28)"
                  : "inset 0 1px 1px rgba(255, 255, 255, 0.95), inset 0 -1px 1px rgba(0, 0, 0, 0.03), 0 10px 28px rgba(0, 0, 0, 0.08)",
              }}
              className="pointer-events-none absolute inset-0"
            />

            <div className="relative z-10 flex items-center gap-6">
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
                <Link
                  href="/animated"
                  onMouseEnter={() => setAnimatedHovered(true)}
                  onMouseLeave={() => setAnimatedHovered(false)}
                  onFocus={() => setAnimatedHovered(true)}
                  onBlur={() => setAnimatedHovered(false)}
                  className={`inline-flex items-center gap-1.5 ${navLinkClass}`}
                >
                  <SparklesIcon
                    size={14}
                    strokeWidth={1.9}
                    active={animatedHovered}
                    className="shrink-0"
                  />
                  <span>Animated</span>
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

            <div className="relative z-10 flex items-center gap-2 sm:gap-2.5">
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
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={isDarkMode ? "sun" : "moon"}
                    initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="flex items-center justify-center"
                  >
                    {isDarkMode ? <SunLu size={15} /> : <MoonLu size={15} />}
                  </motion.span>
                </AnimatePresence>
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
                {displayedStars !== null && (
                  <span
                    className={`hidden h-full items-center border-l px-2.5 font-mono text-[11px] lining-nums tabular-nums sm:flex ${
                      isDarkMode
                        ? "border-white/15 bg-black/20 text-white/85"
                        : "border-black/10 bg-black/[0.04] text-[#171717]/80"
                    }`}
                  >
                    {displayedStars.toLocaleString()}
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
                  style={{ color: "rgba(255, 255, 255, 0.9)" }}
                  className="relative flex h-9 cursor-pointer items-center gap-2 overflow-hidden rounded-[10px] border border-white/15 bg-[#0e0e0e] px-3 text-[12px] font-medium transition hover:bg-[#1a1a1a]"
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
                <span
                  style={{
                    backgroundColor: "#141414",
                    borderColor: "rgba(255, 255, 255, 0.15)",
                    color: "rgba(255, 255, 255, 0.85)",
                  }}
                  className="pointer-events-none absolute left-1/2 top-11 -translate-x-1/2 whitespace-nowrap rounded-[6px] border px-2.5 py-1 text-[11px] opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100"
                >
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
          </motion.div>

          {/* Mobile Full-Width Dropdown Menu */}
          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{
                  type: "spring",
                  stiffness: 520,
                  damping: 32,
                  mass: 0.6,
                }}
                aria-label="Mobile navigation"
                className="absolute inset-x-0 top-[56px] z-40 rounded-[14px] border p-2.5 backdrop-blur-xl md:hidden"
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
                    href="/animated"
                    onClick={() => setMenuOpen(false)}
                    onMouseEnter={() => setAnimatedHovered(true)}
                    onMouseLeave={() => setAnimatedHovered(false)}
                    onFocus={() => setAnimatedHovered(true)}
                    onBlur={() => setAnimatedHovered(false)}
                    className={`inline-flex items-center gap-2 rounded-[10px] px-3.5 py-2.5 transition ${
                      isDarkMode
                        ? "text-white/90 hover:bg-white/10"
                        : "text-[#171717]/90 hover:bg-black/[0.06]"
                    }`}
                  >
                    <SparklesIcon
                      size={15}
                      strokeWidth={1.9}
                      active={animatedHovered}
                      className="shrink-0"
                    />
                    <span>Animated Icons</span>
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
        </motion.header>
      </div>
    </>
  );
}
