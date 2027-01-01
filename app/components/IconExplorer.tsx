"use client";

import { AnimatePresence, motion } from "framer-motion";
import { startTransition, useCallback, useEffect, useMemo, useRef, useState } from "react";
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
  FiSliders,
  FiStar,
  FiSun,
  FiX,
  FiZap,
} from "react-icons/fi";
import { ColorPickerPopover } from "./ColorPickerPopover";
import { RemoteIconBadge } from "./RemoteIconBadge";
import { StepperInput } from "./StepperInput";
import {
  StyledIconBadge,
  type IconStyleId,
} from "./StyledIconBadge";
import { YunoLogo } from "./YunoLogo";
import {
  ICON_CATEGORIES,
  inferCategory,
  type IconCategory,
} from "../data/icons";
import {
  copyRemoteStyledSvg,
  downloadRemoteStyledPng,
  downloadRemoteStyledSvg,
} from "../utils/exportIcon";
import {
  fetchAllHubIconIds,
  fetchIconSvg,
  fetchTotalFreeIcons,
  searchIcons,
} from "../utils/iconHub";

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
type LibraryFilterMode = "all" | "consistent";

const OUTLINE_PACK_PRIORITY = ["Lu", "Ta", "My", "Ic", "Hi", "Fe"] as const;
const FILLED_PACK_PRIORITY = ["Ta", "My", "Hi", "Ic", "Lu"] as const;
const PACK_LABELS: Record<string, string> = {
  Lu: "Lucide",
  Ta: "Tabler",
  Fe: "Feather",
  Hi: "Heroicons",
  Ic: "Iconoir",
  My: "Mynaui",
};

function getIconPack(iconId: string): string | null {
  const match = iconId.match(/(Lu|Ta|Fe|Hi|Ic|My)$/);
  return match ? match[1] : null;
}

const STYLE_OPTIONS: { id: IconStyleId; name: string }[] = [
  { id: "plain", name: "Plain" },
  { id: "pastel", name: "Pastel" },
  { id: "obsidian", name: "Obsidian" },
  { id: "chrome", name: "Diamond" },
  { id: "spotlight", name: "Spotlight" },
  { id: "metallic", name: "Metallic" },
  { id: "droplet", name: "Droplet" },
];

const INSTALL_COMMAND = "npm add yuno-icons";

const HAPTIC_SPRING = {
  type: "spring" as const,
  stiffness: 520,
  damping: 26,
  mass: 0.6,
};

interface IconExplorerProps {
  isDarkMode: boolean;
  onTotalIconsChange?: (total: number) => void;
}

export function IconExplorer({
  isDarkMode,
  onTotalIconsChange,
}: IconExplorerProps) {
  const [selectedStyle, setSelectedStyle] = useState<IconStyleId>("plain");
  const [stylesCollapsed, setStylesCollapsed] = useState(false);
  const [query, setQuery] = useState("");
  const [copiedIcon, setCopiedIcon] = useState<string | null>(null);
  const [category, setCategory] = useState<CategoryType>("All");
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [iconSize, setIconSize] = useState<number>(24);
  const [strokeWidth, setStrokeWidth] = useState<number>(1.75);
  const [iconColor, setIconColor] = useState<string>("#ffffff");
  const [bgColor, setBgColor] = useState<string | null>(null);
  const [borderRadius, setBorderRadius] = useState<number>(12);
  const [isFilled, setIsFilled] = useState(false);
  const [libraryMode, setLibraryMode] = useState<LibraryFilterMode>("all");
  const [prefsLoaded, setPrefsLoaded] = useState(false);

  const PREFS_KEY = "yuno-icons-prefs-v1";

  // Restore saved preferences on mount (client-only to avoid hydration mismatch)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Partial<{
          selectedStyle: IconStyleId;
          category: CategoryType;
          iconSize: number;
          strokeWidth: number;
          iconColor: string;
          bgColor: string | null;
          borderRadius: number;
          isFilled: boolean;
          libraryMode: LibraryFilterMode;
          isDarkMode: boolean;
        }>;
        if (saved.selectedStyle) setSelectedStyle(saved.selectedStyle);
        if (saved.category) setCategory(saved.category);
        if (typeof saved.iconSize === "number") setIconSize(saved.iconSize);
        if (typeof saved.strokeWidth === "number") setStrokeWidth(saved.strokeWidth);
        if (typeof saved.iconColor === "string") setIconColor(saved.iconColor);
        if (saved.bgColor === null || typeof saved.bgColor === "string") {
          setBgColor(saved.bgColor);
        }
        if (typeof saved.borderRadius === "number") setBorderRadius(saved.borderRadius);
        if (typeof saved.isFilled === "boolean") setIsFilled(saved.isFilled);
        if (saved.libraryMode === "all" || saved.libraryMode === "consistent") {
          setLibraryMode(saved.libraryMode);
        }
      }
    } catch {
      // Ignore corrupt storage
    } finally {
      setPrefsLoaded(true);
    }
  }, []);

  // Persist user selections to localStorage
  useEffect(() => {
    if (!prefsLoaded) return;
    try {
      const existingRaw = localStorage.getItem(PREFS_KEY);
      const existing = existingRaw ? (JSON.parse(existingRaw) as Record<string, unknown>) : {};
      localStorage.setItem(
        PREFS_KEY,
        JSON.stringify({
          ...existing,
          selectedStyle,
          category,
          iconSize,
          strokeWidth,
          iconColor,
          bgColor,
          borderRadius,
          isFilled,
          libraryMode,
        })
      );
    } catch {
      // Ignore quota errors
    }
  }, [
    prefsLoaded,
    selectedStyle,
    category,
    iconSize,
    strokeWidth,
    iconColor,
    bgColor,
    borderRadius,
    isFilled,
    libraryMode,
    ]);

  const hasCustomFilters =
    selectedStyle !== "plain" ||
    category !== "All" ||
    iconSize !== 24 ||
    strokeWidth !== 1.75 ||
    borderRadius !== 12 ||
    isFilled !== false ||
    libraryMode !== "all" ||
    iconColor.toLowerCase() !== "#ffffff" ||
    bgColor !== null;

  const handleResetFilters = useCallback(() => {
    setSelectedStyle("plain");
    setCategory("All");
    setIconSize(24);
    setStrokeWidth(1.75);
    setBorderRadius(12);
    setIsFilled(false);
    setLibraryMode("all");
    setIconColor("#ffffff");
    setBgColor(null);
    if (typeof document !== "undefined") {
      document.documentElement.style.removeProperty("--yuno-live-icon-color");
      document.documentElement.style.removeProperty("--yuno-live-bg-color");
    }
  }, []);

  const [categoryLimits, setCategoryLimits] = useState<Record<string, number>>({});
  const [searchLimit, setSearchLimit] = useState(60);
  const [remoteIcons, setRemoteIcons] = useState<string[]>([]);
  const [defaultHubIcons, setDefaultHubIcons] = useState<string[]>([]);
  const [remoteTotal, setRemoteTotal] = useState(0);
  const [remoteLoading, setRemoteLoading] = useState(false);
  const [totalHubIcons, setTotalHubIcons] = useState<number>(0);

  useEffect(() => {
    if (totalHubIcons > 0) onTotalIconsChange?.(totalHubIcons);
  }, [totalHubIcons, onTotalIconsChange]);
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

  const { filteredPool, activeConsistentPack } = useMemo(() => {
    const byVariant = activeRemoteSource.filter((iconId) => {
      const isItemFilled = /(Fill|Filled|Solid)(?:Lu|Ta|Fe|Ic|Hi|My)?$/.test(
        iconId
      );
      return isFilled === isItemFilled;
    });

    if (libraryMode === "all") {
      return { filteredPool: byVariant, activeConsistentPack: null };
    }

    // Consistent mode: keep exactly 1 icon per canonical concept, choosing the
    // highest-priority pack available for that concept (e.g. Bell -> BellLu,
    // Facebook -> BrandFacebookTa when absent from Lucide).
    const priority = isFilled ? FILLED_PACK_PRIORITY : OUTLINE_PACK_PRIORITY;
    const toCanonicalKey = (iconId: string) =>
      iconId
        .replace(/(Lu|Ta|My|Ic|Hi|Fe)$/, "")
        .replace(/(Fill|Filled|Solid)$/, "")
        .replace(/^Brand(?=[A-Z])/, "")
        .toLowerCase();

    const byConcept = new Map<string, string>();
    const yunoBrand = byVariant.filter((iconId) => iconId === "YunoLogo");
    for (const pack of priority) {
      for (const iconId of byVariant) {
        if (iconId === "YunoLogo" || getIconPack(iconId) !== pack) continue;
        const key = toCanonicalKey(iconId);
        if (!byConcept.has(key)) {
          byConcept.set(key, iconId);
        }
      }
    }

    const chosen = Array.from(byConcept.values());
    const usedPacks = new Set(chosen.map((id) => getIconPack(id)).filter(Boolean));
    const singlePack = usedPacks.size === 1 ? Array.from(usedPacks)[0] : null;

    return {
      filteredPool: [...yunoBrand, ...chosen],
      activeConsistentPack: singlePack,
    };
  }, [activeRemoteSource, isFilled, libraryMode]);

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryType, number> = {
      All: filteredPool.length,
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
    for (const iconId of filteredPool) {
      counts[inferCategory(iconId)] += 1;
    }
    return counts;
  }, [filteredPool]);

  const handleIconColorChange = useCallback((next: string) => {
    startTransition(() => setIconColor(next));
  }, []);

  const handleBgColorChange = useCallback((next: string) => {
    startTransition(() => setBgColor(next));
  }, []);

  const showBgColorFilter = selectedStyle !== "plain";
  const effectiveIconColor =
    !isDarkMode &&
      (selectedStyle === "plain" ||
        selectedStyle === "spotlight" ||
        selectedStyle === "obsidian" ||
        (selectedStyle === "droplet" && !bgColor)) &&
      iconColor.toLowerCase() === "#ffffff"
      ? "#171717"
      : iconColor;

  const filteredRemoteIcons = useMemo(() => {
    if (category === "All") return filteredPool;
    return filteredPool.filter((iconId) => inferCategory(iconId) === category);
  }, [filteredPool, category]);

  const groupedRemoteIcons = useMemo(() => {
    const bucket = new Map<IconCategory, string[]>();
    for (const iconId of filteredRemoteIcons) {
      const cat = inferCategory(iconId);
      let arr = bucket.get(cat);
      if (!arr) {
        arr = [];
        bucket.set(cat, arr);
      }
      arr.push(iconId);
    }
    const groups: { category: IconCategory; items: string[] }[] = [];
    for (const cat of ICON_CATEGORIES) {
      if (cat === "All") continue;
      const items = bucket.get(cat);
      if (items && items.length > 0) {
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
      iconColor: effectiveIconColor,
      bgColor,
      borderRadius,
    });
    if (ok) {
      setCopiedIcon(iconId);
      setTimeout(() => setCopiedIcon(null), 1400);
    }
  };

  const handleCopyJsx = async (iconId: string) => {
    const styleName = selectedStyle === "chrome" ? "diamond" : selectedStyle;
    const snippet =
      selectedStyle === "plain"
        ? `<${iconId} />`
        : `<${iconId} variant={${styleName}} />`;
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedIcon(`${iconId}:jsx`);
      setTimeout(() => setCopiedIcon(null), 1400);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleDownloadRemoteSvg = async (iconId: string, idx: number) => {
    const rawSvg = await fetchIconSvg(iconId);
    if (!rawSvg) return;
    await downloadRemoteStyledSvg(rawSvg, selectedStyle, idx, iconId, {
      iconSize,
      strokeWidth,
      iconColor: effectiveIconColor,
      bgColor,
      borderRadius,
    });
  };

  const handleDownloadRemotePng = async (iconId: string, idx: number) => {
    const rawSvg = await fetchIconSvg(iconId);
    if (!rawSvg) return;
    await downloadRemoteStyledPng(rawSvg, selectedStyle, idx, iconId, {
      iconSize,
      strokeWidth,
      iconColor: effectiveIconColor,
      bgColor,
      borderRadius,
    });
  };

  
  return (
      <div className="mx-auto mt-10 max-w-[86.25rem]">
        {/* Filter & Search Toolbar */}
        <section
          className={`mb-8 flex flex-wrap items-center gap-3 rounded-[14px] border px-3 py-2.5 lining-nums tabular-nums transition-colors sm:px-4 ${isDarkMode
              ? "border-white/10 bg-[#141414]"
              : "border-black/10 bg-white shadow-sm"
            }`}
        >
          {/* Desktop inline filters (hidden on mobile; opened via Customize drawer) */}
          <div className="hidden w-full flex-wrap items-center gap-3 md:flex">
          {/* Custom Category Dropdown */}
          <div ref={categoryRef} className="relative flex items-center gap-2.5">
            <span
              className={`text-[11px] font-medium tracking-wider uppercase ${isDarkMode ? "text-white/40" : "text-black/45"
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
              className={`flex min-w-[106px] cursor-pointer items-center justify-between gap-2 rounded-[8px] border px-3 py-1.5 text-[12px] transition ${isDarkMode
                  ? "border-white/10 bg-[#1a1a1a] text-white/90 hover:border-white/25"
                  : "border-black/10 bg-[#f4f4f5] text-[#171717] hover:border-black/25"
                }`}
            >
              <span>
                {category === "All" &&
                activeRemoteSource.length === 0 &&
                !query.trim() &&
                totalHubIcons > 0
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
                        {(cat === "All" &&
                        activeRemoteSource.length === 0 &&
                        !query.trim() &&
                        totalHubIcons > 0
                          ? totalHubIcons
                          : categoryCounts[cat]
                        ).toLocaleString()}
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
          <StepperInput
            label="Size"
            value={iconSize}
            min={12}
            max={48}
            step={1}
            onChange={setIconSize}
          />

          <span className="hidden h-5 w-px bg-white/10 sm:block" />

          {/* Stroke */}
          <StepperInput
            label="Stroke"
            value={strokeWidth}
            min={0.5}
            max={4}
            step={0.25}
            onChange={setStrokeWidth}
          />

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
                    className={`cursor-pointer rounded-[6px] px-2.5 py-1 text-[11px] font-medium transition ${active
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

          {/* All / Consistent Library Filter */}
          <span className="hidden h-5 w-px bg-white/10 sm:block" />
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-medium tracking-wider text-white/40 uppercase">
              Library
            </span>
            <div
              className="flex items-center rounded-[8px] border border-white/10 bg-[#1a1a1a] p-0.5"
              title="All shows all 6 libraries. Consistent shows one primary library (Lucide) and falls back down priority order only when a search has no match."
            >
              {(["all", "consistent"] as const).map((mode) => {
                const active = libraryMode === mode;
                return (
                  <motion.button
                    key={mode}
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    transition={HAPTIC_SPRING}
                    onClick={() => setLibraryMode(mode)}
                    className={`cursor-pointer rounded-[6px] px-2.5 py-1 text-[11px] font-medium transition ${
                      active
                        ? "bg-white text-[#101010]"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    {mode === "all" ? "All" : "Consistent"}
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
            onChange={handleIconColorChange}
            isDarkMode={isDarkMode}
            liveCssVar="--yuno-live-icon-color"
          />

          {/* Bg Color & Radius (for all styles except Plain) */}
          {showBgColorFilter && (
            <>
              <span className="hidden h-5 w-px bg-white/10 sm:block" />
              <StepperInput
                label="Radius"
                value={borderRadius}
                min={0}
                max={32}
                step={1}
                onChange={setBorderRadius}
              />
              <span className="hidden h-5 w-px bg-white/10 sm:block" />
              <ColorPickerPopover
                label="Bg Color"
                value={bgColor ?? "#242424"}
                onChange={handleBgColorChange}
                isDarkMode={isDarkMode}
                liveCssVar="--yuno-live-bg-color"
              />
            </>
          )}

          {hasCustomFilters && (
            <>
              <span className="hidden h-5 w-px bg-white/10 sm:block" />
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                transition={HAPTIC_SPRING}
                onClick={handleResetFilters}
                className={`cursor-pointer rounded-[8px] border px-2.5 py-1 text-[11px] font-medium transition ${
                  isDarkMode
                    ? "border-white/15 bg-white/5 text-white/75 hover:border-white/30 hover:bg-white/10 hover:text-white"
                    : "border-black/15 bg-black/[0.04] text-[#171717]/75 hover:border-black/25 hover:bg-black/[0.08] hover:text-[#171717]"
                }`}
              >
                Reset
              </motion.button>
            </>
          )}
          </div>

          {/* Search row: full width on desktop; Search (left) + Customize button (right) on mobile */}
          <div className="flex w-full items-center gap-2">
            <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-[9px] border border-white/10 bg-[#1a1a1a] px-3.5 py-2 transition focus-within:border-white/30">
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
                placeholder="Search any icon..."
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
                <kbd className="hidden shrink-0 rounded-[5px] border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-white/55 sm:inline-block">
                  ⌘K
                </kbd>
              )}
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              transition={HAPTIC_SPRING}
              onClick={() => setMobileFiltersOpen(true)}
              aria-label="Open filters"
              aria-expanded={mobileFiltersOpen}
              className={`relative flex h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-[9px] border px-3 text-[12px] font-medium transition md:hidden ${
                isDarkMode
                  ? "border-white/15 bg-[#1a1a1a] text-white/90 hover:border-white/30"
                  : "border-black/10 bg-[#f4f4f5] text-[#171717] hover:border-black/25"
              }`}
            >
              <FiSliders size={13} />
              <span>Customize</span>
              {hasCustomFilters && (
                <span
                  aria-hidden="true"
                  className="ml-0.5 h-1.5 w-1.5 rounded-full bg-[#f2561d]"
                />
              )}
            </motion.button>
          </div>
        </section>

        {/* Mobile Customize Slide-over Sidebar */}
        <AnimatePresence>
          {mobileFiltersOpen && (
            <div className="fixed inset-0 z-50 md:hidden">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setMobileFiltersOpen(false)}
                className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
              />
              <motion.aside
                role="dialog"
                aria-modal="true"
                aria-label="Customize filters"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", stiffness: 420, damping: 36, mass: 0.8 }}
                className={`absolute inset-y-0 right-0 flex w-[300px] max-w-[88vw] flex-col border-l shadow-2xl ${
                  isDarkMode
                    ? "border-white/15 bg-[#141414] text-white"
                    : "border-black/10 bg-white text-[#171717]"
                }`}
              >
                <div
                  className={`flex items-center justify-between border-b px-4 py-3.5 ${
                    isDarkMode ? "border-white/10" : "border-black/10"
                  }`}
                >
                  <span className="font-serif text-[16px] font-normal">
                    Customize
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(false)}
                    aria-label="Close filters"
                    className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-[8px] border transition ${
                      isDarkMode
                        ? "border-white/10 bg-[#1a1a1a] text-white/75 hover:text-white"
                        : "border-black/10 bg-[#f4f4f5] text-[#171717]/75 hover:text-[#171717]"
                    }`}
                  >
                    <FiX size={15} />
                  </button>
                </div>

                <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-4 py-5 lining-nums tabular-nums">
                  {/* Category */}
                  <div className="flex flex-col gap-2">
                    <span
                      className={`text-[11px] font-medium tracking-wider uppercase ${
                        isDarkMode ? "text-white/45" : "text-black/45"
                      }`}
                    >
                      Category
                    </span>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as CategoryType)}
                      aria-label="Filter by category"
                      className={`w-full cursor-pointer rounded-[9px] border px-3 py-2 text-[13px] outline-none ${
                        isDarkMode
                          ? "border-white/15 bg-[#1a1a1a] text-white"
                          : "border-black/10 bg-[#f4f4f5] text-[#171717]"
                      }`}
                    >
                      {ICON_CATEGORIES.map((cat) => {
                        const count =
                          cat === "All" &&
                          activeRemoteSource.length === 0 &&
                          !query.trim() &&
                          totalHubIcons > 0
                            ? totalHubIcons
                            : categoryCounts[cat];
                        return (
                          <option key={cat} value={cat}>
                            {cat} ({count.toLocaleString()})
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  {/* Variant */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-medium tracking-wider uppercase ${
                        isDarkMode ? "text-white/45" : "text-black/45"
                      }`}
                    >
                      Variant
                    </span>
                    <div
                      className={`flex items-center rounded-[8px] border p-0.5 ${
                        isDarkMode
                          ? "border-white/10 bg-[#1a1a1a]"
                          : "border-black/10 bg-[#f4f4f5]"
                      }`}
                    >
                      {(["Outline", "Filled"] as const).map((variant) => {
                        const active = variant === "Filled" ? isFilled : !isFilled;
                        return (
                          <button
                            key={variant}
                            type="button"
                            onClick={() => setIsFilled(variant === "Filled")}
                            className={`cursor-pointer rounded-[6px] px-2.5 py-1 text-[11px] font-medium transition ${
                              active
                                ? isDarkMode
                                  ? "bg-white text-[#101010]"
                                  : "bg-[#171717] text-white"
                                : isDarkMode
                                  ? "text-white/60"
                                  : "text-black/55"
                            }`}
                          >
                            {variant}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Library */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-medium tracking-wider uppercase ${
                        isDarkMode ? "text-white/45" : "text-black/45"
                      }`}
                    >
                      Library
                    </span>
                    <div
                      className={`flex items-center rounded-[8px] border p-0.5 ${
                        isDarkMode
                          ? "border-white/10 bg-[#1a1a1a]"
                          : "border-black/10 bg-[#f4f4f5]"
                      }`}
                    >
                      {(["all", "consistent"] as const).map((mode) => {
                        const active = libraryMode === mode;
                        return (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setLibraryMode(mode)}
                            className={`cursor-pointer rounded-[6px] px-2.5 py-1 text-[11px] font-medium transition ${
                              active
                                ? isDarkMode
                                  ? "bg-white text-[#101010]"
                                  : "bg-[#171717] text-white"
                                : isDarkMode
                                  ? "text-white/60"
                                  : "text-black/55"
                            }`}
                          >
                            {mode === "all" ? "All" : "Consistent"}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Size */}
                  <div className="flex items-center justify-between">
                    <StepperInput
                      label="Size"
                      value={iconSize}
                      min={12}
                      max={48}
                      step={1}
                      onChange={setIconSize}
                    />
                  </div>

                  {/* Stroke */}
                  <div className="flex items-center justify-between">
                    <StepperInput
                      label="Stroke"
                      value={strokeWidth}
                      min={0.5}
                      max={4}
                      step={0.25}
                      onChange={setStrokeWidth}
                    />
                  </div>

                  {/* Icon Color */}
                  <div className="flex items-center justify-between">
                    <ColorPickerPopover
                      label="Color"
                      value={iconColor}
                      onChange={handleIconColorChange}
                      isDarkMode={isDarkMode}
                      liveCssVar="--yuno-live-icon-color"
                    />
                  </div>

                  {showBgColorFilter && (
                    <>
                      <div className="flex items-center justify-between">
                        <StepperInput
                          label="Radius"
                          value={borderRadius}
                          min={0}
                          max={32}
                          step={1}
                          onChange={setBorderRadius}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <ColorPickerPopover
                          label="Bg Color"
                          value={bgColor ?? "#242424"}
                          onChange={handleBgColorChange}
                          isDarkMode={isDarkMode}
                          liveCssVar="--yuno-live-bg-color"
                        />
                      </div>
                    </>
                  )}
                </div>

                <div
                  className={`flex items-center gap-2 border-t px-4 py-3 ${
                    isDarkMode ? "border-white/10" : "border-black/10"
                  }`}
                >
                  {hasCustomFilters && (
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className={`cursor-pointer rounded-[9px] border px-3.5 py-2 text-[12px] font-medium transition ${
                        isDarkMode
                          ? "border-white/15 bg-white/5 text-white/80 hover:bg-white/10"
                          : "border-black/10 bg-[#f4f4f5] text-[#171717]/80 hover:bg-black/10"
                      }`}
                    >
                      Reset
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(false)}
                    className={`flex-1 cursor-pointer rounded-[9px] py-2 text-[12px] font-medium transition ${
                      isDarkMode
                        ? "bg-white text-[#101010]"
                        : "bg-[#171717] text-white"
                    }`}
                  >
                    Done
                  </button>
                </div>
              </motion.aside>
            </div>
          )}
        </AnimatePresence>

        {/* Style Picker */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2
              className={`flex flex-wrap items-center gap-2 font-serif text-xl font-normal ${isDarkMode ? "text-[#d4d4d4]" : "text-[#262626]"
                }`}
            >
              <span>Choose from</span>
              <span
                className={`relative inline-flex items-center justify-center overflow-hidden rounded-[7px] border px-2.5 py-0.5 font-sans text-[14px] font-medium lining-nums tabular-nums ${isDarkMode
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
                className={`relative inline-flex items-center justify-center overflow-hidden rounded-[7px] border px-2.5 py-0.5 font-sans text-[14px] font-medium lining-nums tabular-nums ${isDarkMode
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
                <span className="relative z-10">
                  {(activeRemoteSource.length > 0 || query.trim()
                    ? filteredRemoteIcons.length
                    : totalHubIcons
                  ).toLocaleString()}
                </span>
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
            className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7"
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
                    if (style.id === "droplet") setBorderRadius(32);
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
          {remoteLoading || (!query.trim() && filteredRemoteIcons.length === 0) ? (
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-6">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className={`flex h-[126px] flex-col items-center justify-center gap-3 rounded-[10px] border px-2 ${
                    isDarkMode
                      ? "border-white/10 bg-[#141414]"
                      : "border-black/10 bg-white"
                  }`}
                >
                  <span
                    className={`h-[44px] w-[44px] animate-pulse rounded-[12px] ${
                      isDarkMode ? "bg-white/10" : "bg-black/10"
                    }`}
                  />
                  <span
                    className={`h-2.5 w-14 animate-pulse rounded ${
                      isDarkMode ? "bg-white/10" : "bg-black/10"
                    }`}
                  />
                </div>
              ))}
            </div>
          ) : filteredRemoteIcons.length === 0 ? (
            <div className="rounded-[12px] border border-white/10 bg-[#141414] py-14 text-center text-[13px] text-white/50">
              {`No ${isFilled ? "filled" : "outline"} icons found matching "${query.trim()}"`}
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
                    {libraryMode === "consistent" && activeConsistentPack && (
                      <span
                        className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-normal ${
                          isDarkMode
                            ? "border-white/15 bg-white/[0.06] text-white/70"
                            : "border-black/10 bg-black/[0.04] text-[#171717]/70"
                        }`}
                      >
                        {PACK_LABELS[activeConsistentPack] ?? activeConsistentPack}
                      </span>
                    )}
                  </h3>
                  <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-6">
                    {visibleIcons.map((iconId, idx) => {
                      const isCopied = copiedIcon === iconId;
                      return (
                        <div
                          key={iconId}
                          className={`group relative flex h-[138px] flex-col items-center justify-center gap-3 rounded-[10px] border px-2 pt-6 transition sm:h-[126px] sm:pt-0 ${
                            isDarkMode
                              ? "border-white/10 bg-[#141414] hover:border-white/25 hover:bg-[#191919]"
                              : "border-black/10 bg-white hover:border-black/25 hover:bg-[#fafafa]"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => handleCopyRemoteIcon(iconId, idx)}
                            title="Click to copy styled SVG"
                            className="flex cursor-pointer flex-col items-center justify-center gap-3 transition-transform active:scale-95"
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
                                label={
                                  copiedIcon === `${iconId}:jsx`
                                    ? "JSX Copied!"
                                    : isCopied
                                      ? "SVG Copied!"
                                      : iconId
                                }
                              />
                            </div>
                          </button>

                          {/* Hover actions: always visible on mobile, hover-only on desktop */}
                          <div className="absolute right-1.5 top-1.5 flex items-center gap-1 opacity-100 transition-opacity duration-150 sm:opacity-0 sm:group-hover:opacity-100">
                            <button
                              type="button"
                              onClick={() => handleCopyRemoteIcon(iconId, idx)}
                              title="Copy SVG"
                              aria-label={`Copy ${iconId} SVG`}
                              className={`flex h-6 w-6 cursor-pointer items-center justify-center rounded-[5px] border transition active:scale-90 ${
                                isDarkMode
                                  ? "border-white/10 bg-[#222] text-white/75 hover:border-white/30 hover:text-white"
                                  : "border-black/10 bg-[#f4f4f5] text-[#171717]/80 hover:border-black/25 hover:text-[#171717]"
                              }`}
                            >
                              {isCopied ? <FiCheck size={11} className="text-emerald-500" /> : <FiCopy size={11} />}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleCopyJsx(iconId)}
                              title="Copy JSX"
                              aria-label={`Copy ${iconId} JSX`}
                              className={`flex h-6 cursor-pointer items-center justify-center rounded-[5px] border px-1.5 text-[9px] font-medium transition active:scale-90 ${
                                isDarkMode
                                  ? "border-white/10 bg-[#222] text-white/75 hover:border-white/30 hover:text-white"
                                  : "border-black/10 bg-[#f4f4f5] text-[#171717]/80 hover:border-black/25 hover:text-[#171717]"
                              }`}
                            >
                              JSX
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDownloadRemoteSvg(iconId, idx)}
                              title="Download SVG"
                              aria-label={`Download ${iconId} SVG`}
                              className={`flex h-6 cursor-pointer items-center justify-center rounded-[5px] border px-1.5 text-[9px] font-medium transition active:scale-90 ${
                                isDarkMode
                                  ? "border-white/10 bg-[#222] text-white/75 hover:border-white/30 hover:text-white"
                                  : "border-black/10 bg-[#f4f4f5] text-[#171717]/80 hover:border-black/25 hover:text-[#171717]"
                              }`}
                            >
                              <FiDownload size={9} className="mr-0.5" />
                              SVG
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDownloadRemotePng(iconId, idx)}
                              title="Download PNG"
                              aria-label={`Download ${iconId} PNG`}
                              className={`flex h-6 cursor-pointer items-center justify-center rounded-[5px] border px-1.5 text-[9px] font-medium transition active:scale-90 ${
                                isDarkMode
                                  ? "border-white/10 bg-[#222] text-white/75 hover:border-white/30 hover:text-white"
                                  : "border-black/10 bg-[#f4f4f5] text-[#171717]/80 hover:border-black/25 hover:text-[#171717]"
                              }`}
                            >
                              <FiDownload size={9} className="mr-0.5" />
                              PNG
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  {visibleCount < filteredRemoteIcons.length && (
                    <div
                      ref={loadMoreRef}
                      className={`mt-6 py-4 text-center text-[12px] lining-nums tabular-nums ${
                        isDarkMode ? "text-white/35" : "text-black/45"
                      }`}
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
                      <div
                        key={group.category}
                        style={{
                          contentVisibility: "auto",
                          containIntrinsicSize: "auto 480px",
                        }}
                      >
                        <h3
                          className={`mb-3.5 flex items-baseline gap-2 font-serif text-[17px] font-normal ${isDarkMode ? "text-white" : "text-[#171717]"
                            }`}
                        >
                          <span>{group.category}</span>
                          <span
                            className={`text-[13px] font-normal lining-nums tabular-nums ${isDarkMode ? "text-white/35" : "text-black/40"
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
                                className={`group relative flex h-[138px] flex-col items-center justify-center gap-3 rounded-[10px] border px-2 pt-6 transition sm:h-[126px] sm:pt-0 ${isDarkMode
                                    ? "border-white/10 bg-[#141414] hover:border-white/25 hover:bg-[#191919]"
                                    : "border-black/10 bg-white hover:border-black/25 hover:bg-[#fafafa]"
                                  }`}
                              >
                                <button
                                  type="button"
                                  onClick={() => handleCopyRemoteIcon(iconId, idx)}
                                  title="Click to copy styled SVG"
                                  className="flex cursor-pointer flex-col items-center justify-center gap-3 transition-transform active:scale-95"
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
                                      label={
                                        copiedIcon === `${iconId}:jsx`
                                          ? "JSX Copied!"
                                          : isCopied
                                            ? "SVG Copied!"
                                            : iconId
                                      }
                                    />
                                  </div>
                                </button>

                                {/* Hover actions: always visible on mobile, hover-only on desktop */}
                                <div className="absolute right-1.5 top-1.5 flex items-center gap-1 opacity-100 transition-opacity duration-150 sm:opacity-0 sm:group-hover:opacity-100">
                                  <button
                                    type="button"
                                    onClick={() => handleCopyRemoteIcon(iconId, idx)}
                                    title="Copy SVG"
                                    aria-label={`Copy ${iconId} SVG`}
                                    className={`flex h-6 w-6 cursor-pointer items-center justify-center rounded-[5px] border transition active:scale-90 ${
                                      isDarkMode
                                        ? "border-white/10 bg-[#222] text-white/75 hover:border-white/30 hover:text-white"
                                        : "border-black/10 bg-[#f4f4f5] text-[#171717]/80 hover:border-black/25 hover:text-[#171717]"
                                    }`}
                                  >
                                    {isCopied ? <FiCheck size={11} className="text-emerald-500" /> : <FiCopy size={11} />}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleCopyJsx(iconId)}
                                    title="Copy JSX"
                                    aria-label={`Copy ${iconId} JSX`}
                                    className={`flex h-6 cursor-pointer items-center justify-center rounded-[5px] border px-1.5 text-[9px] font-medium transition active:scale-90 ${
                                      isDarkMode
                                        ? "border-white/10 bg-[#222] text-white/75 hover:border-white/30 hover:text-white"
                                        : "border-black/10 bg-[#f4f4f5] text-[#171717]/80 hover:border-black/25 hover:text-[#171717]"
                                    }`}
                                  >
                                    JSX
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDownloadRemoteSvg(iconId, idx)}
                                    title="Download SVG"
                                    aria-label={`Download ${iconId} SVG`}
                                    className={`flex h-6 cursor-pointer items-center justify-center rounded-[5px] border px-1.5 text-[9px] font-medium transition active:scale-90 ${
                                      isDarkMode
                                        ? "border-white/10 bg-[#222] text-white/75 hover:border-white/30 hover:text-white"
                                        : "border-black/10 bg-[#f4f4f5] text-[#171717]/80 hover:border-black/25 hover:text-[#171717]"
                                    }`}
                                  >
                                    <FiDownload size={9} className="mr-0.5" />
                                    SVG
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDownloadRemotePng(iconId, idx)}
                                    title="Download PNG"
                                    aria-label={`Download ${iconId} PNG`}
                                    className={`flex h-6 cursor-pointer items-center justify-center rounded-[5px] border px-1.5 text-[9px] font-medium transition active:scale-90 ${
                                      isDarkMode
                                        ? "border-white/10 bg-[#222] text-white/75 hover:border-white/30 hover:text-white"
                                        : "border-black/10 bg-[#f4f4f5] text-[#171717]/80 hover:border-black/25 hover:text-[#171717]"
                                    }`}
                                  >
                                    <FiDownload size={9} className="mr-0.5" />
                                    PNG
                                  </button>
                                </div>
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
  );
}
