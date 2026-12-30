"use client";

import { useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import { ANIMATED_COMM_USERS_ITEMS } from "../components/animated/AnimatedCommUsers";
import { ANIMATED_MEDIA_FILES_ITEMS } from "../components/animated/AnimatedMediaFiles";
import { ANIMATED_NAVIGATION_ITEMS } from "../components/animated/AnimatedNavigation";
import { ANIMATED_UI_SYSTEM_ITEMS } from "../components/animated/AnimatedUiSystem";
import {
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  BellIcon,
  BookmarkIcon,
  CalendarIcon,
  CameraIcon,
  CheckIcon,
  ChevronDownIcon,
  ClockIcon,
  CompassIcon,
  CopyIcon,
  DownloadIcon,
  ExternalLinkIcon,
  EyeIcon,
  FlameIcon,
  FolderIcon,
  GlobeIcon,
  HeartIcon,
  HomeIcon,
  LinkIcon,
  LockIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  MicIcon,
  PaperclipIcon,
  PencilIcon,
  PlayIcon,
  PlusIcon,
  RefreshIcon,
  ScissorsIcon,
  SearchIcon,
  SendIcon,
  SettingsIcon,
  ShareIcon,
  ShieldIcon,
  ShoppingBagIcon,
  SlidersIcon,
  SparklesIcon,
  StarIcon,
  SunMoonIcon,
  TerminalIcon,
  TrashIcon,
  UploadIcon,
  Volume2Icon,
  WifiIcon,
  XIcon,
  ZapIcon,
  type AnimatedIconProps,
} from "../components/AnimatedIcons";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { useYunoTheme } from "../components/ThemeProvider";

type PreviewMode = "hover" | "click" | "loop";
type IconSize = 16 | 24 | 32;
type StrokeWidth = 1.5 | 1.75 | 2;
type IconCategory =
  | "All"
  | "Core"
  | "Navigation"
  | "Media & Files"
  | "Comm & Users"
  | "UI & System";

const CATEGORY_ORDER: Exclude<IconCategory, "All">[] = [
  "Core",
  "Navigation",
  "Media & Files",
  "Comm & Users",
  "UI & System",
];

interface AnimatedIconEntry {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: Exclude<IconCategory, "All">;
  Icon: ComponentType<AnimatedIconProps>;
}

const CORE_ANIMATED_ICONS: Omit<AnimatedIconEntry, "category">[] = [
  {
    id: "sun-moon",
    label: "Sun / Moon",
    componentName: "SunMoonIcon",
    motionSpec: "Rays contract, crescent fades in",
    Icon: SunMoonIcon,
  },
  {
    id: "folder",
    label: "Folder",
    componentName: "FolderIcon",
    motionSpec: "Opens cleanly to FolderOpen",
    Icon: FolderIcon,
  },
  {
    id: "trash",
    label: "Trash",
    componentName: "TrashIcon",
    motionSpec: "Lid pivots on left pin",
    Icon: TrashIcon,
  },
  {
    id: "copy",
    label: "Copy",
    componentName: "CopyIcon",
    motionSpec: "Sheets separate on diagonal",
    Icon: CopyIcon,
  },
  {
    id: "lock",
    label: "Lock",
    componentName: "LockIcon",
    motionSpec: "Shackle lifts, keyhole latches",
    Icon: LockIcon,
  },
  {
    id: "download",
    label: "Download",
    componentName: "DownloadIcon",
    motionSpec: "Arrow enters tray, resets from top",
    Icon: DownloadIcon,
  },
  {
    id: "upload",
    label: "Upload",
    componentName: "UploadIcon",
    motionSpec: "Arrow launches, tray stays still",
    Icon: UploadIcon,
  },
  {
    id: "send",
    label: "Send",
    componentName: "SendIcon",
    motionSpec: "Plane glides out, re-enters",
    Icon: SendIcon,
  },
  {
    id: "search",
    label: "Search",
    componentName: "SearchIcon",
    motionSpec: "Lens makes inspection sweep",
    Icon: SearchIcon,
  },
  {
    id: "eye",
    label: "Eye",
    componentName: "EyeIcon",
    motionSpec: "Lid and iris blink together",
    Icon: EyeIcon,
  },
  {
    id: "refresh",
    label: "Refresh",
    componentName: "RefreshIcon",
    motionSpec: "Partial mechanical detent turn",
    Icon: RefreshIcon,
  },
  {
    id: "bell",
    label: "Bell",
    componentName: "BellIcon",
    motionSpec: "Crown sway, lagging clapper",
    Icon: BellIcon,
  },
  {
    id: "check",
    label: "Check",
    componentName: "CheckIcon",
    motionSpec: "Stroke draws left-to-right",
    Icon: CheckIcon,
  },
  {
    id: "settings",
    label: "Settings",
    componentName: "SettingsIcon",
    motionSpec: "Gear rotates one 45° detent",
    Icon: SettingsIcon,
  },
  {
    id: "home",
    label: "Home",
    componentName: "HomeIcon",
    motionSpec: "Door reveals cleanly along path",
    Icon: HomeIcon,
  },
  {
    id: "mail",
    label: "Mail",
    componentName: "MailIcon",
    motionSpec: "Opens cleanly to MailOpenLu",
    Icon: MailIcon,
  },
  {
    id: "heart",
    label: "Heart",
    componentName: "HeartIcon",
    motionSpec: "Quiet lub-dub pulse",
    Icon: HeartIcon,
  },
  {
    id: "bookmark",
    label: "Bookmark",
    componentName: "BookmarkIcon",
    motionSpec: "Ribbon drops and settles",
    Icon: BookmarkIcon,
  },
  {
    id: "calendar",
    label: "Calendar",
    componentName: "CalendarIcon",
    motionSpec: "Rings lift, 3 date dots settle",
    Icon: CalendarIcon,
  },
  {
    id: "sliders",
    label: "Sliders",
    componentName: "SlidersIcon",
    motionSpec: "Knobs slide on split rails",
    Icon: SlidersIcon,
  },
  {
    id: "plus",
    label: "Plus",
    componentName: "PlusIcon",
    motionSpec: "Crisp 90° turn",
    Icon: PlusIcon,
  },
  {
    id: "x",
    label: "Close",
    componentName: "XIcon",
    motionSpec: "Calm 90° detent turn",
    Icon: XIcon,
  },
  {
    id: "menu",
    label: "Menu",
    componentName: "MenuIcon",
    motionSpec: "Bars slide and compact",
    Icon: MenuIcon,
  },
  {
    id: "arrow-right",
    label: "Arrow Right",
    componentName: "ArrowRightIcon",
    motionSpec: "Glides right and settles",
    Icon: ArrowRightIcon,
  },
  {
    id: "arrow-left",
    label: "Arrow Left",
    componentName: "ArrowLeftIcon",
    motionSpec: "Glides left and settles",
    Icon: ArrowLeftIcon,
  },
  {
    id: "arrow-up",
    label: "Arrow Up",
    componentName: "ArrowUpIcon",
    motionSpec: "Glides up and settles",
    Icon: ArrowUpIcon,
  },
  {
    id: "arrow-down",
    label: "Arrow Down",
    componentName: "ArrowDownIcon",
    motionSpec: "Glides down and settles",
    Icon: ArrowDownIcon,
  },
  {
    id: "chevron-down",
    label: "Chevron Down",
    componentName: "ChevronDownIcon",
    motionSpec: "Smooth downward press",
    Icon: ChevronDownIcon,
  },
  {
    id: "external-link",
    label: "External Link",
    componentName: "ExternalLinkIcon",
    motionSpec: "Arrow launches upper-right",
    Icon: ExternalLinkIcon,
  },
  {
    id: "link",
    label: "Link",
    componentName: "LinkIcon",
    motionSpec: "Halves latch toward center",
    Icon: LinkIcon,
  },
  {
    id: "pencil",
    label: "Pencil",
    componentName: "PencilIcon",
    motionSpec: "Writes a gentle stroke",
    Icon: PencilIcon,
  },
  {
    id: "share",
    label: "Share",
    componentName: "ShareIcon",
    motionSpec: "Arrow departs upward",
    Icon: ShareIcon,
  },
  {
    id: "paperclip",
    label: "Paperclip",
    componentName: "PaperclipIcon",
    motionSpec: "Sways from top bend",
    Icon: PaperclipIcon,
  },
  {
    id: "scissors",
    label: "Scissors",
    componentName: "ScissorsIcon",
    motionSpec: "Blades snip around screw",
    Icon: ScissorsIcon,
  },
  {
    id: "star",
    label: "Star",
    componentName: "StarIcon",
    motionSpec: "Radiant pulse and turn",
    Icon: StarIcon,
  },
  {
    id: "shield",
    label: "Shield",
    componentName: "ShieldIcon",
    motionSpec: "Grounded protective pulse",
    Icon: ShieldIcon,
  },
  {
    id: "zap",
    label: "Zap",
    componentName: "ZapIcon",
    motionSpec: "Energetic strike settle",
    Icon: ZapIcon,
  },
  {
    id: "flame",
    label: "Flame",
    componentName: "FlameIcon",
    motionSpec: "Living flicker from base",
    Icon: FlameIcon,
  },
  {
    id: "sparkles",
    label: "Sparkles",
    componentName: "SparklesIcon",
    motionSpec: "Staggered gentle glimmer",
    Icon: SparklesIcon,
  },
  {
    id: "clock",
    label: "Clock",
    componentName: "ClockIcon",
    motionSpec: "Hands sweep 60°",
    Icon: ClockIcon,
  },
  {
    id: "globe",
    label: "Globe",
    componentName: "GlobeIcon",
    motionSpec: "Meridian rotates smoothly",
    Icon: GlobeIcon,
  },
  {
    id: "compass",
    label: "Compass",
    componentName: "CompassIcon",
    motionSpec: "Needle seeks north",
    Icon: CompassIcon,
  },
  {
    id: "map-pin",
    label: "Map Pin",
    componentName: "MapPinIcon",
    motionSpec: "Lifts and settles on tip",
    Icon: MapPinIcon,
  },
  {
    id: "play",
    label: "Play",
    componentName: "PlayIcon",
    motionSpec: "Forward nudge along axis",
    Icon: PlayIcon,
  },
  {
    id: "volume-2",
    label: "Volume",
    componentName: "Volume2Icon",
    motionSpec: "Waves ripple outward",
    Icon: Volume2Icon,
  },
  {
    id: "mic",
    label: "Mic",
    componentName: "MicIcon",
    motionSpec: "Capsule lifts in cradle",
    Icon: MicIcon,
  },
  {
    id: "camera",
    label: "Camera",
    componentName: "CameraIcon",
    motionSpec: "Lens shutter click",
    Icon: CameraIcon,
  },
  {
    id: "shopping-bag",
    label: "Shopping Bag",
    componentName: "ShoppingBagIcon",
    motionSpec: "Handle lifts cleanly",
    Icon: ShoppingBagIcon,
  },
  {
    id: "terminal",
    label: "Terminal",
    componentName: "TerminalIcon",
    motionSpec: "Cursor draws left-to-right",
    Icon: TerminalIcon,
  },
  {
    id: "wifi",
    label: "Wi-Fi",
    componentName: "WifiIcon",
    motionSpec: "Waves radiate sequentially",
    Icon: WifiIcon,
  },
];

const ANIMATED_ICONS: AnimatedIconEntry[] = [
  ...CORE_ANIMATED_ICONS.map((item) => ({
    ...item,
    category: "Core" as const,
  })),
  ...ANIMATED_NAVIGATION_ITEMS.map((item) => ({
    ...item,
    category: "Navigation" as const,
  })),
  ...ANIMATED_MEDIA_FILES_ITEMS.map((item) => ({
    ...item,
    category: "Media & Files" as const,
  })),
  ...ANIMATED_COMM_USERS_ITEMS.map((item) => ({
    ...item,
    category: "Comm & Users" as const,
  })),
  ...ANIMATED_UI_SYSTEM_ITEMS.map((item) => ({
    ...item,
    category: "UI & System" as const,
  })),
];

const PREVIEW_MODES: { value: PreviewMode; label: string }[] = [
  { value: "hover", label: "Hover" },
  { value: "click", label: "Click" },
  { value: "loop", label: "Loop" },
];

const ICON_SIZES: IconSize[] = [16, 24, 32];
const STROKE_WIDTHS: StrokeWidth[] = [1.5, 1.75, 2];
const DURATION_PRESETS = [200, 420, 600, 900] as const;

export default function AnimatedIconsPage() {
  const { isDarkMode, toggleTheme } = useYunoTheme();
  const prefersReduced = Boolean(useReducedMotion());
  const [githubStars, setGithubStars] = useState<number | null>(null);
  const [mode, setMode] = useState<PreviewMode>("hover");
  const [size, setSize] = useState<IconSize>(32);
  const [strokeWidth, setStrokeWidth] = useState<StrokeWidth>(1.75);
  const [durationMs, setDurationMs] = useState<number>(420);
  const [activeState, setActiveState] = useState<Record<string, boolean>>({});
  const [loopPulse, setLoopPulse] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<IconCategory>("All");
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<IconCategory, number> = {
      All: ANIMATED_ICONS.length,
      Core: 0,
      Navigation: 0,
      "Media & Files": 0,
      "Comm & Users": 0,
      "UI & System": 0,
    };
    for (const item of ANIMATED_ICONS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const filteredIcons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ANIMATED_ICONS.filter((item) => {
      if (selectedCategory !== "All" && item.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.label.toLowerCase().includes(q) ||
        item.componentName.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.motionSpec.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedCategory]);

  useEffect(() => {
    fetch("https://api.github.com/repos/jaysinghchauhanexe/yuno-icons")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { stargazers_count?: number } | null) => {
        if (typeof data?.stargazers_count === "number") {
          setGithubStars(data.stargazers_count);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);

  useEffect(() => {
    if (mode !== "loop" || prefersReduced) {
      setLoopPulse(false);
      return;
    }

    let next = true;
    setLoopPulse(true);
    let timer: ReturnType<typeof setTimeout>;

    const activeHold = Math.max(1100, durationMs + 500);
    const restHold = Math.max(700, Math.round(durationMs * 0.9) + 300);

    const schedule = () => {
      next = !next;
      setLoopPulse(next);
      timer = setTimeout(schedule, next ? activeHold : restHold);
    };

    timer = setTimeout(schedule, activeHold);
    return () => clearTimeout(timer);
  }, [mode, prefersReduced, durationMs]);

  const setCardActive = (id: string, value: boolean) => {
    setActiveState((prev) =>
      prev[id] === value ? prev : { ...prev, [id]: value }
    );
  };

  const toggleCard = (id: string) => {
    setActiveState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAllCards = (value: boolean) => {
    setActiveState((prev) => {
      if (!value) {
        const next: Record<string, boolean> = { ...prev };
        for (const item of filteredIcons) delete next[item.id];
        return next;
      }
      const next: Record<string, boolean> = { ...prev };
      for (const item of filteredIcons) next[item.id] = true;
      return next;
    });
  };

  const resetAllCards = () => {
    setActiveState({});
  };

  const copySnippet = (item: AnimatedIconEntry) => {
    const code = `<${item.componentName} active={active} size={${size}} strokeWidth={${strokeWidth}} duration={${durationMs}} />`;
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedId(item.id);
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopiedId(null), 1400);
  };

  const switchMode = (next: PreviewMode) => {
    setMode(next);
    if (next !== "loop") {
      resetAllCards();
    }
  };

  const allPreviewing =
    filteredIcons.length > 0 &&
    (mode === "loop"
      ? loopPulse
      : filteredIcons.every((item) => Boolean(activeState[item.id])));

  const caption =
    mode === "hover"
      ? "Hover or focus a card to inspect its motion. Click to copy JSX."
      : mode === "click"
        ? "Click any card to toggle between resting and active states."
        : prefersReduced
          ? "Loop paused automatically to respect prefers-reduced-motion."
          : `All ${filteredIcons.length} visible icons cycling smoothly between rest and active states.`;

  const segmentBtn = (selected: boolean) =>
    `cursor-pointer rounded-[8px] px-2.5 py-1.5 text-[12px] transition ${
      selected ? "shadow-sm" : "opacity-65 hover:opacity-100"
    }`;

  return (
    <main
      className="min-h-screen px-4 pb-20 pt-5 transition-colors sm:px-7"
      style={{
        backgroundColor: "var(--yuno-bg)",
        color: "var(--yuno-text)",
      }}
    >
      <SiteHeader
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
        githubStars={githubStars}
      />

      <div className="mx-auto mt-10 max-w-[86.25rem]">
        {/* Page Heading */}
        <header
          className="flex flex-col justify-between gap-6 border-b pb-8 lg:flex-row lg:items-end"
          style={{ borderColor: "var(--yuno-border)" }}
        >
          <div className="max-w-[540px]">
            <div className="flex items-center gap-2">
              <span
                className="inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em]"
                style={{
                  borderColor: "var(--yuno-border-strong)",
                  color: "var(--yuno-text-muted)",
                }}
              >
                Motion System · v2
              </span>
              <span
                className="font-mono text-[11px] lining-nums tabular-nums"
                style={{ color: "var(--yuno-text-subtle)" }}
              >
                {ANIMATED_ICONS.length} animated icons
              </span>
            </div>

            <h1 className="mt-3 font-serif text-[34px] font-normal leading-[1.1] tracking-[-0.02em] sm:text-[42px]">
              Animated icons
            </h1>

            <p
              className="mt-2.5 text-[14px] leading-relaxed"
              style={{ color: "var(--yuno-text-muted)" }}
            >
              {caption}
            </p>
          </div>

          {/* Toolbar Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Preview Mode */}
            <div
              role="group"
              aria-label="Preview mode"
              className="flex items-center gap-0.5 rounded-[11px] border p-1"
              style={{
                backgroundColor: "var(--yuno-surface)",
                borderColor: "var(--yuno-border)",
              }}
            >
              {PREVIEW_MODES.map((opt) => {
                const active = mode === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => switchMode(opt.value)}
                    className={`${segmentBtn(active)} font-medium`}
                    style={{
                      backgroundColor: active
                        ? "var(--yuno-text)"
                        : "transparent",
                      color: active ? "var(--yuno-bg)" : "var(--yuno-text)",
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Icon Size */}
            <div
              role="group"
              aria-label="Icon size"
              className="flex items-center gap-0.5 rounded-[11px] border p-1"
              style={{
                backgroundColor: "var(--yuno-surface)",
                borderColor: "var(--yuno-border)",
              }}
            >
              {ICON_SIZES.map((opt) => {
                const active = size === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSize(opt)}
                    className={`${segmentBtn(active)} font-mono lining-nums tabular-nums`}
                    style={{
                      backgroundColor: active
                        ? "var(--yuno-text)"
                        : "transparent",
                      color: active ? "var(--yuno-bg)" : "var(--yuno-text)",
                    }}
                  >
                    {opt}px
                  </button>
                );
              })}
            </div>

            {/* Stroke Width */}
            <div
              role="group"
              aria-label="Stroke width"
              className="flex items-center gap-0.5 rounded-[11px] border p-1"
              style={{
                backgroundColor: "var(--yuno-surface)",
                borderColor: "var(--yuno-border)",
              }}
            >
              {STROKE_WIDTHS.map((opt) => {
                const active = strokeWidth === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setStrokeWidth(opt)}
                    className={`${segmentBtn(active)} font-mono lining-nums tabular-nums`}
                    style={{
                      backgroundColor: active
                        ? "var(--yuno-text)"
                        : "transparent",
                      color: active ? "var(--yuno-bg)" : "var(--yuno-text)",
                    }}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {/* Speed (ms) */}
            <div
              role="group"
              aria-label="Animation speed"
              className="flex items-center gap-0.5 rounded-[11px] border p-1"
              style={{
                backgroundColor: "var(--yuno-surface)",
                borderColor: "var(--yuno-border)",
              }}
            >
              {DURATION_PRESETS.map((opt) => {
                const active = durationMs === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDurationMs(opt)}
                    className={`${segmentBtn(active)} font-mono lining-nums tabular-nums`}
                    style={{
                      backgroundColor: active
                        ? "var(--yuno-text)"
                        : "transparent",
                      color: active ? "var(--yuno-bg)" : "var(--yuno-text)",
                    }}
                  >
                    {opt}ms
                  </button>
                );
              })}
            </div>

            {/* Preview all / Reset all */}
            <button
              type="button"
              onClick={() => {
                if (mode === "loop") {
                  setMode("hover");
                  resetAllCards();
                  return;
                }
                setAllCards(!allPreviewing);
              }}
              disabled={mode !== "loop" && filteredIcons.length === 0}
              className="cursor-pointer rounded-[11px] border px-3.5 py-2 text-[12px] font-medium transition hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-45"
              style={{
                backgroundColor: "var(--yuno-surface-elevated)",
                borderColor: "var(--yuno-border-strong)",
                color: "var(--yuno-text)",
              }}
            >
              {mode === "loop"
                ? "Reset all"
                : allPreviewing
                  ? "Reset all"
                  : "Preview all"}
            </button>

            <Link
              href="/explore"
              className="rounded-[11px] px-3 py-2 text-[12px] font-medium transition hover:opacity-80"
              style={{ color: "var(--yuno-text-muted)" }}
            >
              Explore all →
            </Link>
          </div>
        </header>

        {/* Search & Category Filter Bar */}
        <div
          className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between"
          role="region"
          aria-label="Filter animated icons"
        >
          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Icon categories"
            className="flex flex-wrap items-center gap-1 rounded-[12px] border p-1"
            style={{
              backgroundColor: "var(--yuno-surface)",
              borderColor: "var(--yuno-border)",
            }}
          >
            {(["All", ...CATEGORY_ORDER] as IconCategory[]).map((cat) => {
              const selected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedCategory(cat)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-[12px] font-medium transition ${
                    selected ? "shadow-sm" : "opacity-65 hover:opacity-100"
                  }`}
                  style={{
                    backgroundColor: selected
                      ? "var(--yuno-text)"
                      : "transparent",
                    color: selected ? "var(--yuno-bg)" : "var(--yuno-text)",
                  }}
                >
                  <span>{cat}</span>
                  <span
                    className="font-mono text-[10px] lining-nums tabular-nums"
                    style={{
                      opacity: selected ? 0.78 : 0.6,
                    }}
                  >
                    ({categoryCounts[cat]})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-[300px]">
            <span
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: "var(--yuno-text-subtle)" }}
            >
              <SearchIcon size={15} strokeWidth={1.75} />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${ANIMATED_ICONS.length} animated icons...`}
              aria-label="Search animated icons"
              className="h-[38px] w-full rounded-[11px] border pl-9 pr-16 text-[13px] outline-none transition"
              style={{
                backgroundColor: "var(--yuno-surface-input)",
                borderColor: "var(--yuno-border)",
                color: "var(--yuno-text)",
              }}
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-[6px] px-1.5 py-0.5 font-mono text-[10px] transition hover:opacity-100"
                style={{
                  color: "var(--yuno-text-subtle)",
                  opacity: 0.85,
                }}
              >
                Clear
              </button>
            ) : (
              <span
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[10px] lining-nums tabular-nums"
                style={{ color: "var(--yuno-text-subtle)" }}
              >
                {filteredIcons.length}
              </span>
            )}
          </div>
        </div>

        {/* Gallery Grid */}
        {filteredIcons.length === 0 ? (
          <div
            className="mt-8 flex flex-col items-center justify-center rounded-[16px] border px-6 py-16 text-center"
            style={{
              backgroundColor: "var(--yuno-surface)",
              borderColor: "var(--yuno-border)",
            }}
          >
            <p className="text-[14px] font-medium">No animated icons match &ldquo;{searchQuery}&rdquo;</p>
            <p
              className="mt-1 text-[12px]"
              style={{ color: "var(--yuno-text-subtle)" }}
            >
              Try another keyword or reset your filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="mt-4 cursor-pointer rounded-[10px] border px-3.5 py-1.5 text-[12px] font-medium transition hover:opacity-85"
              style={{
                backgroundColor: "var(--yuno-surface-elevated)",
                borderColor: "var(--yuno-border-strong)",
                color: "var(--yuno-text)",
              }}
            >
              Show all {ANIMATED_ICONS.length} icons
            </button>
          </div>
        ) : (
        <section
          aria-label="Animated icons gallery"
          className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
        >
          {filteredIcons.map((item) => {
            const { id, label, motionSpec, Icon } = item;
            const isActive =
              mode === "loop" ? loopPulse : Boolean(activeState[id]);
            const isCopied = copiedId === id;

            return (
              <button
                key={id}
                type="button"
                onMouseEnter={() => {
                  if (mode === "hover") setCardActive(id, true);
                }}
                onMouseLeave={() => {
                  if (mode === "hover") setCardActive(id, false);
                }}
                onFocus={() => {
                  if (mode === "hover") setCardActive(id, true);
                }}
                onBlur={() => {
                  if (mode === "hover") setCardActive(id, false);
                }}
                onClick={() => {
                  if (mode === "click") {
                    toggleCard(id);
                  } else {
                    copySnippet(item);
                  }
                }}
                aria-pressed={mode === "click" ? isActive : undefined}
                aria-label={
                  mode === "click"
                    ? `${label} — ${isActive ? "active" : "resting"}`
                    : `Copy ${item.componentName} JSX`
                }
                className="group flex h-[212px] cursor-pointer flex-col items-center justify-between rounded-[16px] border p-4 text-center transition outline-none sm:p-5"
                style={{
                  backgroundColor: "var(--yuno-surface)",
                  borderColor: isActive
                    ? "var(--yuno-border-strong)"
                    : "var(--yuno-border)",
                  boxShadow: isDarkMode ? "none" : "var(--yuno-shadow-card)",
                }}
              >
                {/* Top status row */}
                <div className="flex w-full items-center justify-between">
                  <span
                    className="h-1.5 w-1.5 rounded-full transition-colors"
                    style={{
                      backgroundColor: isActive
                        ? "var(--yuno-text)"
                        : "var(--yuno-border-strong)",
                    }}
                  />
                  {mode !== "click" ? (
                    <span
                      className="font-mono text-[10px] transition-opacity"
                      style={{
                        color: isCopied
                          ? "var(--yuno-text)"
                          : "var(--yuno-text-subtle)",
                        opacity: isCopied ? 1 : 0.65,
                      }}
                    >
                      {isCopied ? "Copied" : "Copy"}
                    </span>
                  ) : (
                    <span
                      className="font-mono text-[10px]"
                      style={{
                        color: isActive
                          ? "var(--yuno-text)"
                          : "var(--yuno-text-subtle)",
                      }}
                    >
                      {isActive ? "On" : "Off"}
                    </span>
                  )}
                </div>

                {/* Icon Stage */}
                <div
                  className="flex h-[68px] w-[68px] items-center justify-center rounded-[14px] border transition-colors"
                  style={{
                    backgroundColor: "var(--yuno-surface-subtle)",
                    borderColor: "var(--yuno-border)",
                    color: "var(--yuno-text)",
                  }}
                >
                  <Icon
                    active={isActive}
                    size={size}
                    strokeWidth={strokeWidth}
                    duration={durationMs}
                  />
                </div>

                {/* Metadata */}
                <div className="w-full min-w-0">
                  <div
                    className="text-[13px] font-medium tracking-[-0.01em]"
                    style={{ color: "var(--yuno-text)" }}
                  >
                    {label}
                  </div>
                  <div
                    className="mt-0.5 truncate text-[11px]"
                    style={{ color: "var(--yuno-text-subtle)" }}
                  >
                    {motionSpec}
                  </div>
                </div>
              </button>
            );
          })}
        </section>
        )}
      </div>

      <SiteFooter isDarkMode={isDarkMode} />
    </main>
  );
}
