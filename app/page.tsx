"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import type { IconType } from "react-icons";
import { FaFigma, FaGithub } from "react-icons/fa";
import {
  FiCheck,
  FiChevronDown,
  FiCompass,
  FiCopy,
  FiDownload,
  FiHeart,
  FiMoon,
  FiSearch,
  FiShoppingBag,
  FiStar,
  FiSun,
  FiX,
  FiZap,
} from "react-icons/fi";
import { ColorPickerPopover } from "./components/ColorPickerPopover";
import { RemoteIconBadge } from "./components/RemoteIconBadge";
import {
  StyledIconBadge,
  type IconStyleId,
} from "./components/StyledIconBadge";
import { YunoLogo } from "./components/YunoLogo";
import {
  ICON_CATEGORIES,
  inferCategory,
  type IconCategory,
} from "./data/icons";
import {
  copyRemoteStyledSvg,
  copyStyledIconSvg,
  downloadStyledIconPng,
  downloadStyledIconSvg,
} from "./utils/exportIcon";
import {
  fetchAllHubIconIds,
  fetchIconSvg,
  fetchTotalFreeIcons,
  searchIcons,
} from "./utils/iconHub";

const YunoMarkIcon: IconType = ({ size = 18, className = "", style }) => {
  const color = style?.color;
  const isDark = Boolean(color && color !== "#ffffff");
  return (
    <img
      src="/yuno-mark.png"
      alt=""
      width={size}
      height={size}
      className={`object-contain ${isDark ? "brightness-0 sepia saturate-[6] hue-rotate-[280deg] opacity-90" : ""
        } ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    />
  );
};

const STYLE_PREVIEW_ICONS: IconType[] = [
  YunoMarkIcon,
  FiShoppingBag,
  FiHeart,
  FiStar,
  FiX,
  FiZap,
  FiCompass,
];

type CategoryType = "All" | IconCategory;

const STYLE_OPTIONS: { id: IconStyleId; name: string }[] = [
  { id: "plain", name: "Plain" },
  { id: "pastel", name: "Pastel" },
  { id: "obsidian", name: "Obsidian" },
  { id: "chrome", name: "Diamond" },
  { id: "spotlight", name: "Spotlight" },
  { id: "metallic", name: "Metallic" },
];

const INSTALL_COMMAND = "npm add yuno-icons";

const HAPTIC_SPRING = {
  type: "spring" as const,
  stiffness: 520,
  damping: 26,
  mass: 0.6,
};

export default function Home() {
  const [selectedStyle, setSelectedStyle] = useState<IconStyleId>("pastel");
  const [stylesCollapsed, setStylesCollapsed] = useState(false);
  const [query, setQuery] = useState("");
  const [copiedCommand, setCopiedCommand] = useState(false);
  const [copiedIcon, setCopiedIcon] = useState<string | null>(null);
  const [category, setCategory] = useState<CategoryType>("All");
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [iconSize, setIconSize] = useState<number>(24);
  const [strokeWidth, setStrokeWidth] = useState<number>(2);
  const [iconColor, setIconColor] = useState<string>("#ffffff");
  const [bgColor, setBgColor] = useState<string | null>(null);
  const [borderRadius, setBorderRadius] = useState<number>(13);
  const [isFilled, setIsFilled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [githubStars, setGithubStars] = useState<number | null>(null);

  useEffect(() => {
    fetch("https://api.github.com/repos/jaysinghchauhanexe/yuno-icons-style")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { stargazers_count?: number } | null) => {
        if (typeof data?.stargazers_count === "number") {
          setGithubStars(data.stargazers_count);
        }
      })
      .catch(() => {
        // Ignore network errors
      });
  }, []);
  const [categoryLimits, setCategoryLimits] = useState<Record<string, number>>({});
  const [searchLimit, setSearchLimit] = useState(60);
  const [remoteIcons, setRemoteIcons] = useState<string[]>([]);
  const [defaultHubIcons, setDefaultHubIcons] = useState<string[]>([]);
  const [remoteTotal, setRemoteTotal] = useState(0);
  const [remoteLoading, setRemoteLoading] = useState(false);
  const [totalHubIcons, setTotalHubIcons] = useState<number>(0);
  const [visibleCount, setVisibleCount] = useState<number>(48);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchTotalFreeIcons().then((total) => {
      if (total) setTotalHubIcons(total);
    });
    fetchAllHubIconIds().then((icons) => {
      setDefaultHubIcons(icons);
      if (icons.length > 0) setTotalHubIcons(icons.length);
    });
  }, []);
  const categoryRef = useRef<HTMLDivElement>(null);
  const activeRemoteSource = query.trim() ? remoteIcons : defaultHubIcons;

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryType, number> = {
      All: activeRemoteSource.length,
      Interface: 0,
      Arrows: 0,
      Commerce: 0,
      Communication: 0,
      Media: 0,
      "Files & Folders": 0,
      Development: 0,
      Security: 0,
      Users: 0,
      Devices: 0,
      "Weather & Nature": 0,
      "Maps & Travel": 0,
      Shapes: 0,
      "Brand & Social": 0,
    };
    for (const iconId of activeRemoteSource) {
      counts[inferCategory(iconId)] += 1;
    }
    return counts;
  }, [activeRemoteSource]);

  const showBgColorFilter = selectedStyle !== "plain";
  const effectiveIconColor =
    !isDarkMode &&
    (selectedStyle === "plain" ||
      selectedStyle === "spotlight" ||
      selectedStyle === "obsidian") &&
    iconColor.toLowerCase() === "#ffffff"
      ? "#171717"
      : iconColor;

  const filteredRemoteIcons = useMemo(() => {
    return activeRemoteSource.filter((iconId) => {
      const isItemFilled = /(?:^|[:_-])(fill|filled|solid)(?:$|[_-])/.test(
        iconId.toLowerCase()
      );
      if (isFilled !== isItemFilled) return false;
      if (category !== "All" && inferCategory(iconId) !== category) return false;
      return true;
    });
  }, [activeRemoteSource, isFilled, category]);

  const groupedRemoteIcons = useMemo(() => {
    const groups: { category: IconCategory; items: string[] }[] = [];
    for (const cat of ICON_CATEGORIES) {
      if (cat === "All") continue;
      const items = filteredRemoteIcons.filter(
        (iconId) => inferCategory(iconId) === cat
      );
      if (items.length > 0) {
        groups.push({ category: cat, items });
      }
    }
    return groups;
  }, [filteredRemoteIcons]);

  const visibleIcons = useMemo(
    () => filteredRemoteIcons.slice(0, visibleCount),
    [filteredRemoteIcons, visibleCount]
  );

  useEffect(() => {
    const el = loadMoreRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((c) => Math.min(c + 48, filteredRemoteIcons.length));
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [filteredRemoteIcons.length]);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
      } else if (e.key === "Escape") {
        setCategoryOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (categoryRef.current && !categoryRef.current.contains(e.target as Node)) {
        setCategoryOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setRemoteIcons([]);
      setRemoteTotal(0);
      setRemoteLoading(false);
      return;
    }
    const controller = new AbortController();
    setRemoteLoading(true);
    const timer = setTimeout(() => {
      searchIcons(trimmed, 300, controller.signal)
        .then((res) => {
          setRemoteIcons(res.icons);
          setRemoteTotal(res.total);
          setVisibleCount(48);
        })
        .catch(() => {
          // Ignore aborted requests
        })
        .finally(() => {
          setRemoteLoading(false);
        });
    }, 250);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const handleCopyRemoteIcon = async (iconId: string, idx: number) => {
    const rawSvg = await fetchIconSvg(iconId);
    if (!rawSvg) return;
    const ok = await copyRemoteStyledSvg(rawSvg, selectedStyle, idx, {
      iconSize,
      strokeWidth,
      iconColor,
      bgColor,
      borderRadius,
    });
    if (ok) {
      setCopiedIcon(iconId);
      setTimeout(() => setCopiedIcon(null), 1400);
    }
  };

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
        isDarkMode ? "bg-[#0f0f0f] text-white" : "light-theme bg-[#f5f5f4] text-[#171717]"
      }`}
    >
      {/* Hero Banner */}
      <section
        className={`hero-section relative mx-auto max-w-[120rem] overflow-hidden rounded-[20px] bg-[#1a0a05] ${
          isDarkMode
            ? "shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
            : "shadow-[0_10px_28px_rgba(0,0,0,0.12)]"
        }`}
      >
        {/* Background gradient image */}
        <img
          src="/hero-bg.jpg"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Subtle dark top vignette + grid + grain */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/10" />
        <div className="hero-grid-overlay pointer-events-none absolute inset-0" />
        <div className="hero-grain pointer-events-none absolute inset-0" />

        {/* Header */}
        <header className="relative z-10 mx-auto flex max-w-[100rem] items-center justify-between px-6 pt-6 sm:px-10 sm:pt-7">
          <div className="flex items-center gap-3">
            <YunoLogo size="md" />
            <span className="font-serif text-[17px] font-normal tracking-[-0.01em] text-white">
              Yuno icons
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {/* GitHub Star Button */}
            <motion.a
              href="https://github.com/jaysinghchauhanexe/yuno-icons-style"
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.94 }}
              transition={HAPTIC_SPRING}
              aria-label="Star on GitHub"
              className="flex h-9 cursor-pointer items-center overflow-hidden rounded-[10px] border border-white/20 bg-white/10 text-[12px] font-medium text-white/90 backdrop-blur-md transition hover:border-white/35 hover:bg-white/15"
            >
              <span className="flex items-center gap-1.5 px-3">
                <FaGithub size={14} />
                <span className="hidden sm:inline">Star</span>
              </span>
              {githubStars !== null && (
                <span className="flex h-full items-center border-l border-white/15 bg-black/20 px-2.5 font-mono text-[11px] text-white/85 lining-nums tabular-nums">
                  {githubStars.toLocaleString()}
                </span>
              )}
            </motion.a>

            {/* Figma Plugin (Coming soon tooltip) */}
            <div className="group relative">
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                transition={HAPTIC_SPRING}
                aria-label="Figma Plugin (Coming soon)"
                className="flex h-9 cursor-pointer items-center gap-2 rounded-[10px] border border-white/20 bg-white/10 px-3 text-[12px] font-medium text-white/90 backdrop-blur-md transition hover:border-white/35 hover:bg-white/15"
              >
                <FaFigma size={13} />
                <span className="hidden sm:inline">Figma Plugin</span>
              </motion.button>
              <span className="pointer-events-none absolute left-1/2 top-11 -translate-x-1/2 whitespace-nowrap rounded-[6px] border border-white/15 bg-[#141414] px-2.5 py-1 text-[11px] text-white/85 opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100">
                Coming soon
              </span>
            </div>

            {/* Dark / Light Mode Toggle */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              transition={HAPTIC_SPRING}
              onClick={() => setIsDarkMode((d) => !d)}
              aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
              title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[10px] border border-white/20 bg-white/10 text-white/90 backdrop-blur-md transition hover:border-white/35 hover:bg-white/15"
            >
              {isDarkMode ? <FiSun size={15} /> : <FiMoon size={15} />}
            </motion.button>
          </div>
        </header>

        {/* Hero Center Content */}
        <div className="relative z-10 flex flex-col items-center px-6 pb-20 pt-14 text-center sm:pb-24 sm:pt-16">
          <div className="frozen-glass mb-5 inline-flex items-center gap-2 rounded-[8px] p-1 pr-2.5">
            <YunoLogo size="sm" />
            <span className="text-[11px] font-semibold tracking-[0.01em] text-white/90">
              Because they deserve this.
            </span>
          </div>

          <h1 className="max-w-[680px] font-serif text-[36px] font-normal leading-[1.12] tracking-[-0.015em] text-[#faf6f3] sm:text-[46px]">
            The only tool you will ever
            <br />
            need for your icons
          </h1>

          {/* Install command pill */}
          <div className="mt-8 inline-flex items-center gap-3 rounded-[12px] border border-white/20 bg-white/10 py-1.5 pl-4 pr-1.5 backdrop-blur-md">
            <code className="font-mono text-[13px] text-white/95 sm:text-[14px]">
              <span className="mr-1.5 text-white/45">$</span>
              {INSTALL_COMMAND}
            </code>
            <motion.button
              type="button"
              onClick={handleCopyCommand}
              whileTap={{ scale: 0.92 }}
              transition={HAPTIC_SPRING}
              aria-label="Copy install command"
              className="relative flex h-9 w-9 cursor-pointer items-center justify-center overflow-hidden rounded-[8px] border border-white/15 bg-[#0e0e0e] text-white/90 transition hover:bg-[#1a1a1a]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[12px] overflow-hidden rounded-b-[8px]"
              >
                <span
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 72% 95% at 50% 0%, transparent 0%, rgba(255,255,255,0.03) 48%, rgba(255,255,255,0.18) 80%, rgba(255,255,255,0.34) 100%)",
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
                <FiCheck size={15} className="relative z-10 text-emerald-400" />
              ) : (
                <FiCopy size={15} className="relative z-10" />
              )}
            </motion.button>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <div className="mx-auto mt-10 max-w-[86.25rem]">
        {/* Filter & Search Toolbar */}
        <section
          className={`mb-8 flex flex-wrap items-center gap-3 rounded-[14px] border px-4 py-2.5 lining-nums tabular-nums transition-colors ${
            isDarkMode
              ? "border-white/10 bg-[#141414]"
              : "border-black/10 bg-white shadow-sm"
          }`}
        >
          {/* Custom Category Dropdown */}
          <div ref={categoryRef} className="relative flex items-center gap-2.5">
            <span
              className={`text-[11px] font-medium tracking-wider uppercase ${
                isDarkMode ? "text-white/40" : "text-black/45"
              }`}
            >
              Category
            </span>
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              transition={HAPTIC_SPRING}
              onClick={() => setCategoryOpen((o) => !o)}
              aria-haspopup="listbox"
              aria-expanded={categoryOpen}
              className={`flex min-w-[106px] cursor-pointer items-center justify-between gap-2 rounded-[8px] border px-3 py-1.5 text-[12px] transition ${
                isDarkMode
                  ? "border-white/10 bg-[#1a1a1a] text-white/90 hover:border-white/25"
                  : "border-black/10 bg-[#f4f4f5] text-[#171717] hover:border-black/25"
              }`}
            >
              <span>
                {category === "All" && totalHubIcons > 0
                  ? `All (${totalHubIcons.toLocaleString()})`
                  : `${category} (${categoryCounts[category].toLocaleString()})`}
              </span>
              <FiChevronDown
                size={13}
                className={`text-white/50 transition-transform duration-150 ${categoryOpen ? "rotate-180" : ""
                  }`}
              />
            </motion.button>

            <AnimatePresence>
              {categoryOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.96 }}
                  transition={HAPTIC_SPRING}
                  role="listbox"
                  className="absolute left-16 top-10 z-30 max-h-[260px] min-w-[190px] overflow-y-auto rounded-[10px] border border-white/15 bg-[#181818] p-1 shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
                >
                  {ICON_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      role="option"
                      aria-selected={category === cat}
                      onClick={() => {
                        setCategory(cat);
                        setCategoryOpen(false);
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-[7px] px-2.5 py-1.5 text-left text-[12px] transition ${category === cat
                        ? "bg-white/12 text-white"
                        : "text-white/65 hover:bg-white/[0.06] hover:text-white"
                        }`}
                    >
                      <span>{cat}</span>
                      <span className="flex items-center gap-1.5 text-[11px] text-white/40">
                        {cat === "All" && totalHubIcons > 0
                          ? totalHubIcons.toLocaleString()
                          : categoryCounts[cat].toLocaleString()}
                        {category === cat && <FiCheck size={12} className="text-white" />}
                      </span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <span className="hidden h-5 w-px bg-white/10 sm:block" />

          {/* Size */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-medium tracking-wider text-white/40 uppercase">
              Size
            </span>
            <div className="flex items-center rounded-[8px] border border-white/10 bg-[#1a1a1a] p-0.5">
              {[16, 20, 24, 32].map((s) => (
                <motion.button
                  key={s}
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  transition={HAPTIC_SPRING}
                  onClick={() => setIconSize(s)}
                  className={`cursor-pointer rounded-[6px] px-2 py-1 text-[11px] font-medium transition ${iconSize === s
                    ? "bg-white text-[#101010]"
                    : "text-white/60 hover:text-white"
                    }`}
                >
                  {s}
                </motion.button>
              ))}
            </div>
          </div>

          <span className="hidden h-5 w-px bg-white/10 sm:block" />

          {/* Stroke */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-medium tracking-wider text-white/40 uppercase">
              Stroke
            </span>
            <div className="flex items-center gap-1 rounded-[8px] border border-white/10 bg-[#1a1a1a] px-1.5 py-1">
              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                transition={HAPTIC_SPRING}
                onClick={() =>
                  setStrokeWidth((w) => Math.max(1, Number((w - 0.25).toFixed(2))))
                }
                aria-label="Decrease stroke width"
                className="flex h-5 w-5 cursor-pointer items-center justify-center rounded text-white/65 hover:bg-white/10 hover:text-white"
              >
                −
              </motion.button>
              <span className="w-8 text-center font-mono text-[11px] text-white/85">
                {strokeWidth}
              </span>
              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                transition={HAPTIC_SPRING}
                onClick={() =>
                  setStrokeWidth((w) => Math.min(3, Number((w + 0.25).toFixed(2))))
                }
                aria-label="Increase stroke width"
                className="flex h-5 w-5 cursor-pointer items-center justify-center rounded text-white/65 hover:bg-white/10 hover:text-white"
              >
                +
              </motion.button>
            </div>
          </div>

          <span className="hidden h-5 w-px bg-white/10 sm:block" />

          <span className="hidden h-5 w-px bg-white/10 sm:block" />

          {/* Outline / Filled Toggle */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-medium tracking-wider text-white/40 uppercase">
              Variant
            </span>
            <div className="flex items-center rounded-[8px] border border-white/10 bg-[#1a1a1a] p-0.5">
              {(["Outline", "Filled"] as const).map((variant) => {
                const active = variant === "Filled" ? isFilled : !isFilled;
                return (
                  <motion.button
                    key={variant}
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    transition={HAPTIC_SPRING}
                    onClick={() => setIsFilled(variant === "Filled")}
                    className={`cursor-pointer rounded-[6px] px-2.5 py-1 text-[11px] font-medium transition ${
                      active
                        ? "bg-white text-[#101010]"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    {variant}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Icon Color */}
          <span className="hidden h-5 w-px bg-white/10 sm:block" />
          <ColorPickerPopover
            label="Color"
            value={iconColor}
            onChange={setIconColor}
          />

          {/* Bg Color & Radius (for all styles except Plain) */}
          {showBgColorFilter && (
            <>
              <span className="hidden h-5 w-px bg-white/10 sm:block" />
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-medium tracking-wider text-white/40 uppercase">
                  Radius
                </span>
                <div className="flex items-center gap-1 rounded-[8px] border border-white/10 bg-[#1a1a1a] px-1.5 py-1">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.88 }}
                    transition={HAPTIC_SPRING}
                    onClick={() => setBorderRadius((r) => Math.max(0, r - 2))}
                    aria-label="Decrease border radius"
                    className="flex h-5 w-5 cursor-pointer items-center justify-center rounded text-white/65 hover:bg-white/10 hover:text-white"
                  >
                    −
                  </motion.button>
                  <span className="w-7 text-center font-mono text-[11px] text-white/85">
                    {borderRadius}
                  </span>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.88 }}
                    transition={HAPTIC_SPRING}
                    onClick={() => setBorderRadius((r) => Math.min(32, r + 2))}
                    aria-label="Increase border radius"
                    className="flex h-5 w-5 cursor-pointer items-center justify-center rounded text-white/65 hover:bg-white/10 hover:text-white"
                  >
                    +
                  </motion.button>
                </div>
              </div>
              <span className="hidden h-5 w-px bg-white/10 sm:block" />
              <ColorPickerPopover
                label="Bg Color"
                value={bgColor ?? "#242424"}
                onChange={setBgColor}
                onReset={() => setBgColor(null)}
                showReset={Boolean(bgColor)}
              />
            </>
          )}

          {/* Search input with Cmd+K */}
          <div className="ml-auto flex min-w-[200px] flex-1 items-center gap-2 rounded-[9px] border border-white/10 bg-[#1a1a1a] px-3 py-1.5 transition focus-within:border-white/30 sm:max-w-[280px]">
            <FiSearch size={14} className="shrink-0 text-white/45" />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => {
                const val = e.target.value;
                setQuery(val);
                if (val.trim()) setStylesCollapsed(true);
              }}
              placeholder="Search..."
              aria-label="Search icons"
              className="w-full bg-transparent text-[13px] text-white placeholder:text-white/45 focus:outline-none"
            />
            {query ? (
              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                transition={HAPTIC_SPRING}
                onClick={() => {
                  setQuery("");
                  searchInputRef.current?.focus();
                }}
                aria-label="Clear search"
                className="flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[5px] text-white/50 transition hover:bg-white/10 hover:text-white"
              >
                <FiX size={13} />
              </motion.button>
            ) : (
              <kbd className="shrink-0 rounded-[5px] border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-white/55">
                ⌘K
              </kbd>
            )}
          </div>
        </section>

        {/* Style Picker */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2
              className={`flex flex-wrap items-center gap-2 font-serif text-xl font-normal ${
                isDarkMode ? "text-[#d4d4d4]" : "text-[#262626]"
              }`}
            >
              <span>Choose from</span>
              <span
                className={`relative inline-flex items-center justify-center overflow-hidden rounded-[7px] border px-2.5 py-0.5 font-sans text-[14px] font-medium lining-nums tabular-nums ${
                  isDarkMode
                    ? "border-white/15 bg-[#0e0e0e] text-white"
                    : "border-black/15 bg-white text-[#171717] shadow-sm"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[8px] overflow-hidden rounded-b-[7px]"
                >
                  <span
                    className="absolute inset-0"
                    style={{
                      background: isDarkMode
                        ? "radial-gradient(ellipse 72% 95% at 50% 0%, transparent 0%, rgba(255,255,255,0.03) 48%, rgba(255,255,255,0.18) 80%, rgba(255,255,255,0.34) 100%)"
                        : "radial-gradient(ellipse 72% 95% at 50% 0%, transparent 0%, rgba(0,0,0,0.03) 48%, rgba(0,0,0,0.14) 80%, rgba(0,0,0,0.24) 100%)",
                    }}
                  />
                  <span
                    className="absolute inset-0"
                    style={{
                      backgroundImage: isDarkMode
                        ? "linear-gradient(to right, rgba(14,14,14,0.92) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,14,14,0.92) 1px, transparent 1px)"
                        : "linear-gradient(to right, rgba(255,255,255,0.92) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.92) 1px, transparent 1px)",
                      backgroundSize: "3px 3px",
                    }}
                  />
                </span>
                <span className="relative z-10">{STYLE_OPTIONS.length}</span>
              </span>
              <span>different styles of</span>
              <span
                className={`relative inline-flex items-center justify-center overflow-hidden rounded-[7px] border px-2.5 py-0.5 font-sans text-[14px] font-medium lining-nums tabular-nums ${
                  isDarkMode
                    ? "border-white/15 bg-[#0e0e0e] text-white"
                    : "border-black/15 bg-white text-[#171717] shadow-sm"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[8px] overflow-hidden rounded-b-[7px]"
                >
                  <span
                    className="absolute inset-0"
                    style={{
                      background: isDarkMode
                        ? "radial-gradient(ellipse 72% 95% at 50% 0%, transparent 0%, rgba(255,255,255,0.03) 48%, rgba(255,255,255,0.18) 80%, rgba(255,255,255,0.34) 100%)"
                        : "radial-gradient(ellipse 72% 95% at 50% 0%, transparent 0%, rgba(0,0,0,0.03) 48%, rgba(0,0,0,0.14) 80%, rgba(0,0,0,0.24) 100%)",
                    }}
                  />
                  <span
                    className="absolute inset-0"
                    style={{
                      backgroundImage: isDarkMode
                        ? "linear-gradient(to right, rgba(14,14,14,0.92) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,14,14,0.92) 1px, transparent 1px)"
                        : "linear-gradient(to right, rgba(255,255,255,0.92) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.92) 1px, transparent 1px)",
                      backgroundSize: "3px 3px",
                    }}
                  />
                </span>
                <span className="relative z-10">{totalHubIcons.toLocaleString()}</span>
              </span>
              <span>icons</span>
            </h2>
            {stylesCollapsed && (
              <motion.button
                type="button"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                whileTap={{ scale: 0.94 }}
                transition={HAPTIC_SPRING}
                onClick={() => setStylesCollapsed(false)}
                className="flex cursor-pointer items-center gap-1.5 text-[12px] text-white/45 transition hover:text-white/80"
              >
                <span>Expand previews</span>
                <FiChevronDown size={13} />
              </motion.button>
            )}
          </div>

          <div
            role="radiogroup"
            aria-label="Choose icon style"
            className="grid grid-cols-2 gap-3.5 md:grid-cols-6"
          >
            {STYLE_OPTIONS.map((style, styleIdx) => {
              const isSelected = selectedStyle === style.id;
              return (
                <motion.button
                  key={style.id}
                  layout
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  whileTap={{ scale: 0.96 }}
                  transition={HAPTIC_SPRING}
                  onClick={() => {
                    setSelectedStyle(style.id);
                    setStylesCollapsed(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight") {
                      e.preventDefault();
                      setSelectedStyle(
                        STYLE_OPTIONS[(styleIdx + 1) % STYLE_OPTIONS.length].id
                      );
                    } else if (e.key === "ArrowLeft") {
                      e.preventDefault();
                      setSelectedStyle(
                        STYLE_OPTIONS[
                          (styleIdx - 1 + STYLE_OPTIONS.length) %
                          STYLE_OPTIONS.length
                        ].id
                      );
                    }
                  }}
                  aria-label={`Select ${style.name} style`}
                  className={`group relative z-10 flex cursor-pointer items-center overflow-hidden rounded-[12px] border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${stylesCollapsed
                    ? isSelected
                      ? "justify-start border-white/55 bg-[#232323] px-4 py-2.5 shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
                      : "justify-start border-white/10 bg-[#141414] px-4 py-2.5 hover:border-white/25 hover:bg-[#181818]"
                    : isSelected
                      ? "flex-col justify-center gap-3 border-white/55 bg-[#232323] p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
                      : "flex-col justify-center gap-3 border-white/10 bg-[#141414] p-5 hover:border-white/25 hover:bg-[#181818]"
                    }`}
                >
                  <AnimatePresence mode="popLayout" initial={false}>
                    {stylesCollapsed ? (
                      <motion.div
                        key="collapsed"
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={HAPTIC_SPRING}
                        className="flex items-center gap-3"
                      >
                        <StyledIconBadge
                          icon={YunoMarkIcon}
                          styleId={style.id}
                          colorIndex={0}
                          size="sm"
                          isDarkMode={isDarkMode}
                        />
                        <span
                          className={`text-[13px] font-medium transition ${isSelected
                            ? "text-white"
                            : "text-white/65 group-hover:text-white"
                            }`}
                        >
                          {style.name}
                        </span>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="expanded"
                        layout
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.92 }}
                        transition={HAPTIC_SPRING}
                        className="flex flex-col items-center gap-3"
                      >
                        <div className="grid grid-cols-3 gap-2.5">
                          {STYLE_PREVIEW_ICONS.slice(0, 6).map((PreviewIcon, index) => (
                            <StyledIconBadge
                              key={index}
                              icon={PreviewIcon}
                              styleId={style.id}
                              colorIndex={index}
                              size="sm"
                              isDarkMode={isDarkMode}
                            />
                          ))}
                        </div>
                        <span className="text-[12px] tracking-[0.01em] text-white/50 transition group-hover:text-white/80">
                          {style.name}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* Icon Grid (Live Free Icon Hub) */}
        <section className="mt-8">
          {remoteLoading ? (
            <div className="rounded-[12px] border border-white/10 bg-[#141414] py-14 text-center text-[13px] text-white/50">
              Searching live icon hub...
            </div>
          ) : filteredRemoteIcons.length === 0 ? (
            <div className="rounded-[12px] border border-white/10 bg-[#141414] py-14 text-center text-[13px] text-white/50">
              {query.trim()
                ? `No ${isFilled ? "filled" : "outline"} icons found matching "${query.trim()}"`
                : `Loading ${isFilled ? "filled" : "outline"} icons...`}
            </div>
          ) : (
            <div>
              {query.trim() ? (
                <>
                  <h3 className="mb-3.5 flex flex-wrap items-baseline gap-2 font-serif text-[17px] font-normal text-white">
                    <span className="lining-nums tabular-nums">
                      {filteredRemoteIcons.length}
                    </span>
                    <span>
                      {filteredRemoteIcons.length === 1 ? "result" : "results"} for &ldquo;{query.trim()}&rdquo;
                    </span>
                  </h3>
                  <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-6">
                    {visibleIcons.map((iconId, idx) => {
                      const isCopied = copiedIcon === iconId;
                      return (
                        <div
                          key={iconId}
                          className="group relative flex h-[126px] flex-col items-center justify-center gap-3 rounded-[10px] border border-white/10 bg-[#141414] px-2 transition hover:border-white/25 hover:bg-[#191919]"
                        >
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.93 }}
                            transition={HAPTIC_SPRING}
                            onClick={() => handleCopyRemoteIcon(iconId, idx)}
                            title="Click to copy styled SVG"
                            className="flex cursor-pointer flex-col items-center justify-center gap-3"
                          >
                            <div className="transition-transform duration-150 group-hover:scale-105">
                              <RemoteIconBadge
                                iconId={iconId}
                                styleId={selectedStyle}
                                colorIndex={idx}
                                customIconSize={iconSize}
                                customStrokeWidth={strokeWidth}
                                customColor={iconColor}
                                customBgColor={bgColor}
                                customRadius={borderRadius}
                              />
                            </div>
                            <span className="max-w-full truncate text-[10px] text-white/35 transition group-hover:text-white/65">
                              {isCopied ? "SVG Copied!" : iconId}
                            </span>
                          </motion.button>
                        </div>
                      );
                    })}
                  </div>
                  {visibleCount < filteredRemoteIcons.length && (
                    <div
                      ref={loadMoreRef}
                      className="mt-6 py-4 text-center text-[12px] text-white/35 lining-nums tabular-nums"
                    >
                      Loading more ({visibleCount} of {filteredRemoteIcons.length})...
                    </div>
                  )}
                </>
              ) : (
                <div className="space-y-8">
                  {groupedRemoteIcons.map((group) => {
                    const limit = categoryLimits[group.category] ?? 24;
                    const groupItems = group.items.slice(0, limit);
                    const remaining = group.items.length - groupItems.length;
                    return (
                    <div key={group.category}>
                      <h3
                        className={`mb-3.5 flex items-baseline gap-2 font-serif text-[17px] font-normal ${
                          isDarkMode ? "text-white" : "text-[#171717]"
                        }`}
                      >
                        <span>{group.category}</span>
                        <span
                          className={`text-[13px] font-normal lining-nums tabular-nums ${
                            isDarkMode ? "text-white/35" : "text-black/40"
                          }`}
                        >
                          {group.items.length.toLocaleString()}
                        </span>
                      </h3>
                      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-6">
                        {groupItems.map((iconId, idx) => {
                          const isCopied = copiedIcon === iconId;
                          return (
                            <div
                              key={iconId}
                              className={`group relative flex h-[126px] flex-col items-center justify-center gap-3 rounded-[10px] border px-2 transition ${
                                isDarkMode
                                  ? "border-white/10 bg-[#141414] hover:border-white/25 hover:bg-[#191919]"
                                  : "border-black/10 bg-white hover:border-black/25 hover:bg-[#fafafa]"
                              }`}
                            >
                              <motion.button
                                type="button"
                                whileTap={{ scale: 0.93 }}
                                transition={HAPTIC_SPRING}
                                onClick={() => handleCopyRemoteIcon(iconId, idx)}
                                title="Click to copy styled SVG"
                                className="flex cursor-pointer flex-col items-center justify-center gap-3"
                              >
                                <div className="transition-transform duration-150 group-hover:scale-105">
                                  <RemoteIconBadge
                                    iconId={iconId}
                                    styleId={selectedStyle}
                                    colorIndex={idx}
                                    customIconSize={iconSize}
                                    customStrokeWidth={strokeWidth}
                                    customColor={effectiveIconColor}
                                    customBgColor={bgColor}
                                    customRadius={borderRadius}
                                    isDarkMode={isDarkMode}
                                  />
                                </div>
                                <span
                                  className={`max-w-full truncate text-[10px] transition ${
                                    isDarkMode
                                      ? "text-white/35 group-hover:text-white/65"
                                      : "text-black/45 group-hover:text-black/75"
                                  }`}
                                >
                                  {isCopied ? "SVG Copied!" : iconId}
                                </span>
                              </motion.button>
                            </div>
                          );
                        })}
                      </div>
                      {remaining > 0 && (
                        <div className="mt-4 flex justify-center">
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            transition={HAPTIC_SPRING}
                            onClick={() =>
                              setCategoryLimits((prev) => ({
                                ...prev,
                                [group.category]: limit + 24,
                              }))
                            }
                            className="cursor-pointer rounded-[10px] border border-white/10 bg-[#141414] px-4 py-1.5 text-[12px] text-white/65 transition hover:border-white/25 hover:text-white lining-nums tabular-nums"
                          >
                            Show more in {group.category} ({remaining.toLocaleString()} more)
                          </motion.button>
                        </div>
                      )}
                    </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </section>
      </div>
      {/* Footer */}
      <footer className="mx-auto mt-16 flex max-w-[100rem] items-center justify-between border-t border-white/10 px-6 pt-6 text-[13px] text-white/45 sm:px-10">
        <div className="flex items-center gap-2.5">
          <YunoLogo size="sm" />
          <span className="font-serif text-[14px] text-white/75">
            Yuno icons
          </span>
        </div>
        <p>Crafted with react-icons</p>
      </footer>
    </main>
  );
}
