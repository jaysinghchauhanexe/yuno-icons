"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import { FiCheck, FiChevronDown, FiSearch, FiSliders, FiX } from "react-icons/fi";
import { ANIMATED_BATCH_2A_ITEMS } from "../components/animated/AnimatedBatch2A";
import { ANIMATED_BATCH_2B_ITEMS } from "../components/animated/AnimatedBatch2B";
import { ANIMATED_BATCH_2C_ITEMS } from "../components/animated/AnimatedBatch2C";
import { ANIMATED_BATCH_2D_ITEMS } from "../components/animated/AnimatedBatch2D";
import { ANIMATED_BATCH_2E_ITEMS } from "../components/animated/AnimatedBatch2E";
import { ANIMATED_BATCH_3A_ITEMS } from "../components/animated/AnimatedBatch3A";
import { ANIMATED_BATCH_3B_ITEMS } from "../components/animated/AnimatedBatch3B";
import { ANIMATED_BATCH_3C_ITEMS } from "../components/animated/AnimatedBatch3C";
import { ANIMATED_BATCH_3D_ITEMS } from "../components/animated/AnimatedBatch3D";
import { ANIMATED_BATCH_3E_ITEMS } from "../components/animated/AnimatedBatch3E";
import { ANIMATED_BATCH_3F_ITEMS } from "../components/animated/AnimatedBatch3F";
import { ANIMATED_BATCH_3G_ITEMS } from "../components/animated/AnimatedBatch3G";
import { ANIMATED_BATCH_3H_ITEMS } from "../components/animated/AnimatedBatch3H";
import { ANIMATED_BATCH_3I_ITEMS } from "../components/animated/AnimatedBatch3I";
import { ANIMATED_BATCH_3J_ITEMS } from "../components/animated/AnimatedBatch3J";
import { ANIMATED_BATCH_4A_ITEMS } from "../components/animated/AnimatedBatch4A";
import { ANIMATED_BATCH_4B_ITEMS } from "../components/animated/AnimatedBatch4B";
import { ANIMATED_BATCH_4C_ITEMS } from "../components/animated/AnimatedBatch4C";
import { ANIMATED_BATCH_4D_ITEMS } from "../components/animated/AnimatedBatch4D";
import { ANIMATED_BATCH_4E_ITEMS } from "../components/animated/AnimatedBatch4E";
import { ANIMATED_BATCH_4F_ITEMS } from "../components/animated/AnimatedBatch4F";
import { ANIMATED_BATCH_4G_ITEMS } from "../components/animated/AnimatedBatch4G";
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
  | "UI & System"
  | "Extended A"
  | "Extended B"
  | "Extended C"
  | "Extended D"
  | "Extended E"
  | "Batch 3A"
  | "Batch 3B"
  | "Batch 3C"
  | "Batch 3D"
  | "Batch 3E"
  | "Batch 3F"
  | "Batch 3G"
  | "Batch 3H"
  | "Batch 3I"
  | "Batch 3J"
  | "Batch 4A"
  | "Batch 4B"
  | "Batch 4C"
  | "Batch 4D"
  | "Batch 4E"
  | "Batch 4F"
  | "Batch 4G";

const CATEGORY_ORDER: Exclude<IconCategory, "All">[] = [
  "Core",
  "Navigation",
  "Media & Files",
  "Comm & Users",
  "UI & System",
  "Extended A",
  "Extended B",
  "Extended C",
  "Extended D",
  "Extended E",
  "Batch 3A",
  "Batch 3B",
  "Batch 3C",
  "Batch 3D",
  "Batch 3E",
  "Batch 3F",
  "Batch 3G",
  "Batch 3H",
  "Batch 3I",
  "Batch 3J",
  "Batch 4A",
  "Batch 4B",
  "Batch 4C",
  "Batch 4D",
  "Batch 4E",
  "Batch 4F",
  "Batch 4G",
];

const INITIAL_CATEGORY_LIMIT = 24;
const CATEGORY_LIMIT_STEP = 48;
const INITIAL_SEARCH_LIMIT = 60;
const SEARCH_LIMIT_STEP = 60;

const ALL_CATEGORIES: IconCategory[] = ["All", ...CATEGORY_ORDER];

const HAPTIC_SPRING = {
  type: "spring" as const,
  stiffness: 520,
  damping: 26,
  mass: 0.6,
};

interface AnimatedIconEntry {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: Exclude<IconCategory, "All">;
  Icon: ComponentType<AnimatedIconProps>;
}

const CORE_ANIMATED_ICONS: Omit<AnimatedIconEntry, "category">[] = [
  { id: "sun-moon", label: "Sun / Moon", componentName: "SunMoonIcon", motionSpec: "Rays contract, crescent fades in", Icon: SunMoonIcon },
  { id: "folder", label: "Folder", componentName: "FolderIcon", motionSpec: "Opens cleanly to FolderOpen", Icon: FolderIcon },
  { id: "trash", label: "Trash", componentName: "TrashIcon", motionSpec: "Lid pivots on left pin", Icon: TrashIcon },
  { id: "copy", label: "Copy", componentName: "CopyIcon", motionSpec: "Sheets separate on diagonal", Icon: CopyIcon },
  { id: "lock", label: "Lock", componentName: "LockIcon", motionSpec: "Shackle lifts, keyhole latches", Icon: LockIcon },
  { id: "download", label: "Download", componentName: "DownloadIcon", motionSpec: "Arrow enters tray, resets from top", Icon: DownloadIcon },
  { id: "upload", label: "Upload", componentName: "UploadIcon", motionSpec: "Arrow launches, tray stays still", Icon: UploadIcon },
  { id: "send", label: "Send", componentName: "SendIcon", motionSpec: "Plane glides out, re-enters", Icon: SendIcon },
  { id: "search", label: "Search", componentName: "SearchIcon", motionSpec: "Lens makes inspection sweep", Icon: SearchIcon },
  { id: "eye", label: "Eye", componentName: "EyeIcon", motionSpec: "Lid and iris blink together", Icon: EyeIcon },
  { id: "refresh", label: "Refresh", componentName: "RefreshIcon", motionSpec: "Partial mechanical detent turn", Icon: RefreshIcon },
  { id: "bell", label: "Bell", componentName: "BellIcon", motionSpec: "Crown sway, lagging clapper", Icon: BellIcon },
  { id: "check", label: "Check", componentName: "CheckIcon", motionSpec: "Stroke draws left-to-right", Icon: CheckIcon },
  { id: "settings", label: "Settings", componentName: "SettingsIcon", motionSpec: "Gear rotates one 45° detent", Icon: SettingsIcon },
  { id: "home", label: "Home", componentName: "HomeIcon", motionSpec: "Door reveals cleanly along path", Icon: HomeIcon },
  { id: "mail", label: "Mail", componentName: "MailIcon", motionSpec: "Opens cleanly to MailOpenLu", Icon: MailIcon },
  { id: "heart", label: "Heart", componentName: "HeartIcon", motionSpec: "Quiet lub-dub pulse", Icon: HeartIcon },
  { id: "bookmark", label: "Bookmark", componentName: "BookmarkIcon", motionSpec: "Ribbon drops and settles", Icon: BookmarkIcon },
  { id: "calendar", label: "Calendar", componentName: "CalendarIcon", motionSpec: "Rings lift, 3 date dots settle", Icon: CalendarIcon },
  { id: "sliders", label: "Sliders", componentName: "SlidersIcon", motionSpec: "Knobs slide on split rails", Icon: SlidersIcon },
  { id: "plus", label: "Plus", componentName: "PlusIcon", motionSpec: "Crisp 90° turn", Icon: PlusIcon },
  { id: "x", label: "Close", componentName: "XIcon", motionSpec: "Calm 90° detent turn", Icon: XIcon },
  { id: "menu", label: "Menu", componentName: "MenuIcon", motionSpec: "Bars slide and compact", Icon: MenuIcon },
  { id: "arrow-right", label: "Arrow Right", componentName: "ArrowRightIcon", motionSpec: "Glides right and settles", Icon: ArrowRightIcon },
  { id: "arrow-left", label: "Arrow Left", componentName: "ArrowLeftIcon", motionSpec: "Glides left and settles", Icon: ArrowLeftIcon },
  { id: "arrow-up", label: "Arrow Up", componentName: "ArrowUpIcon", motionSpec: "Glides up and settles", Icon: ArrowUpIcon },
  { id: "arrow-down", label: "Arrow Down", componentName: "ArrowDownIcon", motionSpec: "Glides down and settles", Icon: ArrowDownIcon },
  { id: "chevron-down", label: "Chevron Down", componentName: "ChevronDownIcon", motionSpec: "Smooth downward press", Icon: ChevronDownIcon },
  { id: "external-link", label: "External Link", componentName: "ExternalLinkIcon", motionSpec: "Arrow launches upper-right", Icon: ExternalLinkIcon },
  { id: "link", label: "Link", componentName: "LinkIcon", motionSpec: "Halves latch toward center", Icon: LinkIcon },
  { id: "pencil", label: "Pencil", componentName: "PencilIcon", motionSpec: "Writes a gentle stroke", Icon: PencilIcon },
  { id: "share", label: "Share", componentName: "ShareIcon", motionSpec: "Arrow departs upward", Icon: ShareIcon },
  { id: "paperclip", label: "Paperclip", componentName: "PaperclipIcon", motionSpec: "Sways from top bend", Icon: PaperclipIcon },
  { id: "scissors", label: "Scissors", componentName: "ScissorsIcon", motionSpec: "Blades snip around screw", Icon: ScissorsIcon },
  { id: "star", label: "Star", componentName: "StarIcon", motionSpec: "Radiant pulse and turn", Icon: StarIcon },
  { id: "shield", label: "Shield", componentName: "ShieldIcon", motionSpec: "Grounded protective pulse", Icon: ShieldIcon },
  { id: "zap", label: "Zap", componentName: "ZapIcon", motionSpec: "Energetic strike settle", Icon: ZapIcon },
  { id: "flame", label: "Flame", componentName: "FlameIcon", motionSpec: "Living flicker from base", Icon: FlameIcon },
  { id: "sparkles", label: "Sparkles", componentName: "SparklesIcon", motionSpec: "Staggered gentle glimmer", Icon: SparklesIcon },
  { id: "clock", label: "Clock", componentName: "ClockIcon", motionSpec: "Hands sweep 60°", Icon: ClockIcon },
  { id: "globe", label: "Globe", componentName: "GlobeIcon", motionSpec: "Meridian rotates smoothly", Icon: GlobeIcon },
  { id: "compass", label: "Compass", componentName: "CompassIcon", motionSpec: "Needle seeks north", Icon: CompassIcon },
  { id: "map-pin", label: "Map Pin", componentName: "MapPinIcon", motionSpec: "Lifts and settles on tip", Icon: MapPinIcon },
  { id: "play", label: "Play", componentName: "PlayIcon", motionSpec: "Forward nudge along axis", Icon: PlayIcon },
  { id: "volume-2", label: "Volume", componentName: "Volume2Icon", motionSpec: "Waves ripple outward", Icon: Volume2Icon },
  { id: "mic", label: "Mic", componentName: "MicIcon", motionSpec: "Capsule lifts in cradle", Icon: MicIcon },
  { id: "camera", label: "Camera", componentName: "CameraIcon", motionSpec: "Lens shutter click", Icon: CameraIcon },
  { id: "shopping-bag", label: "Shopping Bag", componentName: "ShoppingBagIcon", motionSpec: "Handle lifts cleanly", Icon: ShoppingBagIcon },
  { id: "terminal", label: "Terminal", componentName: "TerminalIcon", motionSpec: "Cursor draws left-to-right", Icon: TerminalIcon },
  { id: "wifi", label: "Wi-Fi", componentName: "WifiIcon", motionSpec: "Waves radiate sequentially", Icon: WifiIcon },
];

const ANIMATED_ICONS: AnimatedIconEntry[] = [
  ...CORE_ANIMATED_ICONS.map((item) => ({ ...item, category: "Core" as const })),
  ...ANIMATED_NAVIGATION_ITEMS.map((item) => ({ ...item, category: "Navigation" as const })),
  ...ANIMATED_MEDIA_FILES_ITEMS.map((item) => ({ ...item, category: "Media & Files" as const })),
  ...ANIMATED_COMM_USERS_ITEMS.map((item) => ({ ...item, category: "Comm & Users" as const })),
  ...ANIMATED_UI_SYSTEM_ITEMS.map((item) => ({ ...item, category: "UI & System" as const })),
  ...ANIMATED_BATCH_2A_ITEMS.map((item) => ({ ...item, category: "Extended A" as const })),
  ...ANIMATED_BATCH_2B_ITEMS.map((item) => ({ ...item, category: "Extended B" as const })),
  ...ANIMATED_BATCH_2C_ITEMS.map((item) => ({ ...item, category: "Extended C" as const })),
  ...ANIMATED_BATCH_2D_ITEMS.map((item) => ({ ...item, category: "Extended D" as const })),
  ...ANIMATED_BATCH_2E_ITEMS.map((item) => ({ ...item, category: "Extended E" as const })),
  ...ANIMATED_BATCH_3A_ITEMS.map((item) => ({ ...item, category: "Batch 3A" as const })),
  ...ANIMATED_BATCH_3B_ITEMS.map((item) => ({ ...item, category: "Batch 3B" as const })),
  ...ANIMATED_BATCH_3C_ITEMS.map((item) => ({ ...item, category: "Batch 3C" as const })),
  ...ANIMATED_BATCH_3D_ITEMS.map((item) => ({ ...item, category: "Batch 3D" as const })),
  ...ANIMATED_BATCH_3E_ITEMS.map((item) => ({ ...item, category: "Batch 3E" as const })),
  ...ANIMATED_BATCH_3F_ITEMS.map((item) => ({ ...item, category: "Batch 3F" as const })),
  ...ANIMATED_BATCH_3G_ITEMS.map((item) => ({ ...item, category: "Batch 3G" as const })),
  ...ANIMATED_BATCH_3H_ITEMS.map((item) => ({ ...item, category: "Batch 3H" as const })),
  ...ANIMATED_BATCH_3I_ITEMS.map((item) => ({ ...item, category: "Batch 3I" as const })),
  ...ANIMATED_BATCH_3J_ITEMS.map((item) => ({ ...item, category: "Batch 3J" as const })),
  ...ANIMATED_BATCH_4A_ITEMS.map((item) => ({ ...item, category: "Batch 4A" as const })),
  ...ANIMATED_BATCH_4B_ITEMS.map((item) => ({ ...item, category: "Batch 4B" as const })),
  ...ANIMATED_BATCH_4C_ITEMS.map((item) => ({ ...item, category: "Batch 4C" as const })),
  ...ANIMATED_BATCH_4D_ITEMS.map((item) => ({ ...item, category: "Batch 4D" as const })),
  ...ANIMATED_BATCH_4E_ITEMS.map((item) => ({ ...item, category: "Batch 4E" as const })),
  ...ANIMATED_BATCH_4F_ITEMS.map((item) => ({ ...item, category: "Batch 4F" as const })),
  ...ANIMATED_BATCH_4G_ITEMS.map((item) => ({ ...item, category: "Batch 4G" as const })),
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
  const [mode, setMode] = useState<PreviewMode>("hover");
  const [size, setSize] = useState<IconSize>(24);
  const [strokeWidth, setStrokeWidth] = useState<StrokeWidth>(1.75);
  const [durationMs, setDurationMs] = useState<number>(420);
  const [activeState, setActiveState] = useState<Record<string, boolean>>({});
  const [loopPulse, setLoopPulse] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<IconCategory>("All");
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [visibleCategoryLimits, setVisibleCategoryLimits] = useState<
    Partial<Record<Exclude<IconCategory, "All">, number>>
  >({});
  const [visibleSearchLimit, setVisibleSearchLimit] = useState<number>(INITIAL_SEARCH_LIMIT);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const categoryRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.key === "Escape") {
        setCategoryOpen(false);
        setMobileFiltersOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (categoryRef.current && !categoryRef.current.contains(e.target as Node)) {
        setCategoryOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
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

  useEffect(() => {
    setVisibleSearchLimit(INITIAL_SEARCH_LIMIT);
  }, [searchQuery, selectedCategory]);

  const categoryCounts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const counts: Record<IconCategory, number> = {
      All: 0,
      Core: 0,
      Navigation: 0,
      "Media & Files": 0,
      "Comm & Users": 0,
      "UI & System": 0,
      "Extended A": 0,
      "Extended B": 0,
      "Extended C": 0,
      "Extended D": 0,
      "Extended E": 0,
      "Batch 3A": 0,
      "Batch 3B": 0,
      "Batch 3C": 0,
      "Batch 3D": 0,
      "Batch 3E": 0,
      "Batch 3F": 0,
      "Batch 3G": 0,
      "Batch 3H": 0,
      "Batch 3I": 0,
      "Batch 3J": 0,
      "Batch 4A": 0,
      "Batch 4B": 0,
      "Batch 4C": 0,
      "Batch 4D": 0,
      "Batch 4E": 0,
      "Batch 4F": 0,
      "Batch 4G": 0,
    };
    for (const item of ANIMATED_ICONS) {
      if (
        q &&
        !(
          item.label.toLowerCase().includes(q) ||
          item.componentName.toLowerCase().includes(q) ||
          item.id.toLowerCase().includes(q) ||
          item.motionSpec.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        )
      ) {
        continue;
      }
      counts.All += 1;
      counts[item.category] += 1;
    }
    return counts;
  }, [searchQuery]);

  const filteredIcons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ANIMATED_ICONS.filter((item) => {
      if (selectedCategory !== "All" && item.category !== selectedCategory) return false;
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

  const groupedIcons = useMemo(() => {
    const bucket = new Map<Exclude<IconCategory, "All">, AnimatedIconEntry[]>();
    for (const item of filteredIcons) {
      let arr = bucket.get(item.category);
      if (!arr) {
        arr = [];
        bucket.set(item.category, arr);
      }
      arr.push(item);
    }
    return CATEGORY_ORDER.filter((cat) => bucket.has(cat)).map((cat) => ({
      category: cat,
      items: bucket.get(cat)!,
    }));
  }, [filteredIcons]);

  const hasCustomFilters =
    selectedCategory !== "All" ||
    mode !== "hover" ||
    size !== 24 ||
    strokeWidth !== 1.75 ||
    durationMs !== 420;

  const handleResetFilters = () => {
    setSelectedCategory("All");
    setMode("hover");
    setSize(24);
    setStrokeWidth(1.75);
    setDurationMs(420);
    setActiveState({});
    setVisibleCategoryLimits({});
    setVisibleSearchLimit(INITIAL_SEARCH_LIMIT);
  };

  const setCardActive = (id: string, value: boolean) => {
    setActiveState((prev) => (prev[id] === value ? prev : { ...prev, [id]: value }));
  };

  const toggleCard = (id: string) => {
    setActiveState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const copySnippet = (item: AnimatedIconEntry) => {
    const code = `<${item.componentName} active={active} size={${size}} strokeWidth={${strokeWidth}} duration={${durationMs}} />`;
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedId(item.id);
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopiedId(null), 1400);
  };

  const allPreviewing =
    filteredIcons.length > 0 &&
    (mode === "loop"
      ? loopPulse
      : filteredIcons.every((item) => Boolean(activeState[item.id])));

  const togglePreviewAll = () => {
    if (mode === "loop") {
      setMode("hover");
      setActiveState({});
      return;
    }
    setActiveState((prev) => {
      const next = { ...prev };
      if (allPreviewing) {
        for (const item of filteredIcons) delete next[item.id];
      } else {
        for (const item of filteredIcons) next[item.id] = true;
      }
      return next;
    });
  };

  const renderCard = (item: AnimatedIconEntry) => {
    const { id, label, componentName, motionSpec, Icon } = item;
    const isActive = mode === "loop" ? loopPulse : Boolean(activeState[id]);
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
          if (mode === "click") toggleCard(id);
          else copySnippet(item);
        }}
        title={`${componentName} — ${motionSpec}`}
        aria-pressed={mode === "click" ? isActive : undefined}
        aria-label={
          mode === "click"
            ? `${label} — ${isActive ? "active" : "resting"}`
            : `Copy ${componentName} JSX`
        }
        className={`group relative flex h-[126px] cursor-pointer flex-col items-center justify-center gap-3 rounded-[10px] border px-2 transition active:scale-[0.97] ${
          isDarkMode
            ? isActive
              ? "border-white/25 bg-[#191919]"
              : "border-white/10 bg-[#141414] hover:border-white/25 hover:bg-[#191919]"
            : isActive
              ? "border-black/25 bg-[#fafafa]"
              : "border-black/10 bg-white hover:border-black/25 hover:bg-[#fafafa]"
        }`}
      >
        <div className="flex h-[44px] w-[44px] items-center justify-center">
          <Icon
            active={isActive}
            size={size}
            strokeWidth={strokeWidth}
            duration={durationMs}
          />
        </div>
        <span
          className={`max-w-[120px] truncate text-[10px] transition ${
            isCopied
              ? "text-emerald-500"
              : isDarkMode
                ? "text-white/35 group-hover:text-white/65"
                : "text-black/45 group-hover:text-black/75"
          }`}
        >
          {isCopied ? "JSX Copied!" : label}
        </span>
      </button>
    );
  };

  return (
    <main
      className={`min-h-screen px-4 pb-20 pt-5 transition-colors sm:px-7 ${
        isDarkMode
          ? "bg-[#0f0f0f] text-white"
          : "light-theme bg-[#f5f5f4] text-[#171717]"
      }`}
    >
      <SiteHeader isDarkMode={isDarkMode} onToggleTheme={toggleTheme} />

      <h1 className="sr-only">2,200 Animated Yuno icons</h1>

      <div className="mx-auto mt-10 max-w-[86.25rem]">
        {/* Filter & Search Toolbar — mirrors /explore */}
        <section
          className={`mb-8 flex flex-wrap items-center gap-3 rounded-[14px] border px-3 py-2.5 lining-nums tabular-nums transition-colors sm:px-4 ${
            isDarkMode
              ? "border-white/10 bg-[#141414]"
              : "border-black/10 bg-white shadow-sm"
          }`}
        >
          {/* Desktop inline filters */}
          <div className="hidden w-full flex-wrap items-center gap-3 md:flex">
            {/* Category Dropdown */}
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
                className={`flex min-w-[120px] cursor-pointer items-center justify-between gap-2 rounded-[8px] border px-3 py-1.5 text-[12px] transition ${
                  isDarkMode
                    ? "border-white/10 bg-[#1a1a1a] text-white/90 hover:border-white/25"
                    : "border-black/10 bg-[#f4f4f5] text-[#171717] hover:border-black/25"
                }`}
              >
                <span>
                  {selectedCategory} ({categoryCounts[selectedCategory]})
                </span>
                <FiChevronDown
                  size={13}
                  className={`transition-transform duration-150 ${
                    categoryOpen ? "rotate-180" : ""
                  } ${isDarkMode ? "text-white/50" : "text-black/45"}`}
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
                    className={`absolute left-16 top-10 z-30 min-w-[200px] rounded-[10px] border p-1 shadow-[0_12px_32px_rgba(0,0,0,0.65)] ${
                      isDarkMode
                        ? "border-white/15 bg-[#181818]"
                        : "border-black/10 bg-white shadow-[0_12px_32px_rgba(0,0,0,0.12)]"
                    }`}
                  >
                    {ALL_CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        role="option"
                        aria-selected={selectedCategory === cat}
                        onClick={() => {
                          setSelectedCategory(cat);
                          setCategoryOpen(false);
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-[7px] px-2.5 py-1.5 text-left text-[12px] transition ${
                          selectedCategory === cat
                            ? isDarkMode
                              ? "bg-white/12 text-white"
                              : "bg-black/[0.06] text-[#171717]"
                            : isDarkMode
                              ? "text-white/65 hover:bg-white/[0.06] hover:text-white"
                              : "text-black/60 hover:bg-black/[0.04] hover:text-[#171717]"
                        }`}
                      >
                        <span>{cat}</span>
                        <span className="flex items-center gap-1.5 text-[11px] opacity-60">
                          {categoryCounts[cat]}
                          {selectedCategory === cat && <FiCheck size={12} />}
                        </span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <span className="hidden h-5 w-px bg-white/10 sm:block" />

            {/* Mode */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-medium tracking-wider text-white/40 uppercase">
                Mode
              </span>
              <div className="flex items-center rounded-[8px] border border-white/10 bg-[#1a1a1a] p-0.5">
                {PREVIEW_MODES.map((opt) => {
                  const active = mode === opt.value;
                  return (
                    <motion.button
                      key={opt.value}
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      transition={HAPTIC_SPRING}
                      onClick={() => {
                        setMode(opt.value);
                        if (opt.value !== "loop") setActiveState({});
                      }}
                      className={`cursor-pointer rounded-[6px] px-2.5 py-1 text-[11px] font-medium transition ${
                        active
                          ? "bg-white text-[#101010]"
                          : "text-white/60 hover:text-white"
                      }`}
                    >
                      {opt.label}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <span className="hidden h-5 w-px bg-white/10 sm:block" />

            {/* Size */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-medium tracking-wider text-white/40 uppercase">
                Size
              </span>
              <div className="flex items-center rounded-[8px] border border-white/10 bg-[#1a1a1a] p-0.5">
                {ICON_SIZES.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSize(opt)}
                    className={`cursor-pointer rounded-[6px] px-2 py-1 font-mono text-[11px] transition ${
                      size === opt
                        ? "bg-white text-[#101010]"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <span className="hidden h-5 w-px bg-white/10 sm:block" />

            {/* Stroke */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-medium tracking-wider text-white/40 uppercase">
                Stroke
              </span>
              <div className="flex items-center rounded-[8px] border border-white/10 bg-[#1a1a1a] p-0.5">
                {STROKE_WIDTHS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setStrokeWidth(opt)}
                    className={`cursor-pointer rounded-[6px] px-2 py-1 font-mono text-[11px] transition ${
                      strokeWidth === opt
                        ? "bg-white text-[#101010]"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <span className="hidden h-5 w-px bg-white/10 sm:block" />

            {/* Speed */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-medium tracking-wider text-white/40 uppercase">
                Speed
              </span>
              <div className="flex items-center rounded-[8px] border border-white/10 bg-[#1a1a1a] p-0.5">
                {DURATION_PRESETS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setDurationMs(opt)}
                    className={`cursor-pointer rounded-[6px] px-2 py-1 font-mono text-[11px] transition ${
                      durationMs === opt
                        ? "bg-white text-[#101010]"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    {opt}ms
                  </button>
                ))}
              </div>
            </div>

            <span className="hidden h-5 w-px bg-white/10 sm:block" />

            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              transition={HAPTIC_SPRING}
              onClick={togglePreviewAll}
              className={`cursor-pointer rounded-[8px] border px-2.5 py-1 text-[11px] font-medium transition ${
                isDarkMode
                  ? "border-white/15 bg-white/5 text-white/80 hover:border-white/30 hover:text-white"
                  : "border-black/15 bg-black/[0.04] text-[#171717]/80 hover:border-black/25"
              }`}
            >
              {mode === "loop" || allPreviewing ? "Reset all" : "Preview all"}
            </motion.button>

            {hasCustomFilters && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                transition={HAPTIC_SPRING}
                onClick={handleResetFilters}
                className={`cursor-pointer rounded-[8px] border px-2.5 py-1 text-[11px] font-medium transition ${
                  isDarkMode
                    ? "border-white/15 bg-white/5 text-white/75 hover:border-white/30 hover:text-white"
                    : "border-black/15 bg-black/[0.04] text-[#171717]/75 hover:border-black/25"
                }`}
              >
                Reset
              </motion.button>
            )}
          </div>

          {/* Search row: full width desktop; Search left + Customize button right on mobile */}
          <div className="flex w-full items-center gap-2">
            <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-[9px] border border-white/10 bg-[#1a1a1a] px-3.5 py-2 transition focus-within:border-white/30">
              <FiSearch size={14} className="shrink-0 text-white/45" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any animated icon..."
                aria-label="Search animated icons"
                className="w-full bg-transparent text-[13px] text-white placeholder:text-white/45 focus:outline-none"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[5px] text-white/50 transition hover:bg-white/10 hover:text-white"
                >
                  <FiX size={13} />
                </button>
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
              className={`relative flex h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-[9px] border px-3 text-[12px] font-medium transition md:hidden ${
                isDarkMode
                  ? "border-white/15 bg-[#1a1a1a] text-white/90 hover:border-white/30"
                  : "border-black/10 bg-[#f4f4f5] text-[#171717] hover:border-black/25"
              }`}
            >
              <FiSliders size={13} />
              <span>Customize</span>
              {hasCustomFilters && (
                <span aria-hidden="true" className="ml-0.5 h-1.5 w-1.5 rounded-full bg-[#f2561d]" />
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
                onClick={() => setMobileFiltersOpen(false)}
                className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
              />
              <motion.aside
                role="dialog"
                aria-modal="true"
                aria-label="Customize animated icons"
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
                  <span className="font-serif text-[16px] font-normal">Customize</span>
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(false)}
                    aria-label="Close filters"
                    className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-[8px] border ${
                      isDarkMode
                        ? "border-white/10 bg-[#1a1a1a] text-white/75"
                        : "border-black/10 bg-[#f4f4f5] text-[#171717]/75"
                    }`}
                  >
                    <FiX size={15} />
                  </button>
                </div>

                <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-4 py-5 lining-nums tabular-nums">
                  <div className="flex flex-col gap-2">
                    <span className={`text-[11px] font-medium tracking-wider uppercase ${isDarkMode ? "text-white/45" : "text-black/45"}`}>
                      Category
                    </span>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value as IconCategory)}
                      className={`w-full rounded-[9px] border px-3 py-2 text-[13px] outline-none ${
                        isDarkMode
                          ? "border-white/15 bg-[#1a1a1a] text-white"
                          : "border-black/10 bg-[#f4f4f5] text-[#171717]"
                      }`}
                    >
                      {ALL_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat} ({categoryCounts[cat]})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className={`text-[11px] font-medium tracking-wider uppercase ${isDarkMode ? "text-white/45" : "text-black/45"}`}>
                      Mode
                    </span>
                    <div className={`flex items-center rounded-[8px] border p-0.5 ${isDarkMode ? "border-white/10 bg-[#1a1a1a]" : "border-black/10 bg-[#f4f4f5]"}`}>
                      {PREVIEW_MODES.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => {
                            setMode(opt.value);
                            if (opt.value !== "loop") setActiveState({});
                          }}
                          className={`cursor-pointer rounded-[6px] px-2.5 py-1 text-[11px] font-medium transition ${
                            mode === opt.value
                              ? isDarkMode ? "bg-white text-[#101010]" : "bg-[#171717] text-white"
                              : isDarkMode ? "text-white/60" : "text-black/55"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className={`text-[11px] font-medium tracking-wider uppercase ${isDarkMode ? "text-white/45" : "text-black/45"}`}>
                      Size
                    </span>
                    <div className={`flex items-center rounded-[8px] border p-0.5 ${isDarkMode ? "border-white/10 bg-[#1a1a1a]" : "border-black/10 bg-[#f4f4f5]"}`}>
                      {ICON_SIZES.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSize(opt)}
                          className={`cursor-pointer rounded-[6px] px-2.5 py-1 font-mono text-[11px] ${
                            size === opt
                              ? isDarkMode ? "bg-white text-[#101010]" : "bg-[#171717] text-white"
                              : isDarkMode ? "text-white/60" : "text-black/55"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className={`text-[11px] font-medium tracking-wider uppercase ${isDarkMode ? "text-white/45" : "text-black/45"}`}>
                      Stroke
                    </span>
                    <div className={`flex items-center rounded-[8px] border p-0.5 ${isDarkMode ? "border-white/10 bg-[#1a1a1a]" : "border-black/10 bg-[#f4f4f5]"}`}>
                      {STROKE_WIDTHS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setStrokeWidth(opt)}
                          className={`cursor-pointer rounded-[6px] px-2.5 py-1 font-mono text-[11px] ${
                            strokeWidth === opt
                              ? isDarkMode ? "bg-white text-[#101010]" : "bg-[#171717] text-white"
                              : isDarkMode ? "text-white/60" : "text-black/55"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className={`text-[11px] font-medium tracking-wider uppercase ${isDarkMode ? "text-white/45" : "text-black/45"}`}>
                      Speed
                    </span>
                    <div className={`flex items-center rounded-[8px] border p-0.5 ${isDarkMode ? "border-white/10 bg-[#1a1a1a]" : "border-black/10 bg-[#f4f4f5]"}`}>
                      {DURATION_PRESETS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setDurationMs(opt)}
                          className={`cursor-pointer rounded-[6px] px-2 py-1 font-mono text-[10px] ${
                            durationMs === opt
                              ? isDarkMode ? "bg-white text-[#101010]" : "bg-[#171717] text-white"
                              : isDarkMode ? "text-white/60" : "text-black/55"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className={`flex items-center gap-2 border-t px-4 py-3 ${isDarkMode ? "border-white/10" : "border-black/10"}`}>
                  {hasCustomFilters && (
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className={`cursor-pointer rounded-[9px] border px-3.5 py-2 text-[12px] font-medium ${
                        isDarkMode ? "border-white/15 bg-white/5 text-white/80" : "border-black/10 bg-[#f4f4f5] text-[#171717]/80"
                      }`}
                    >
                      Reset
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(false)}
                    className={`flex-1 cursor-pointer rounded-[9px] py-2 text-[12px] font-medium ${
                      isDarkMode ? "bg-white text-[#101010]" : "bg-[#171717] text-white"
                    }`}
                  >
                    Done
                  </button>
                </div>
              </motion.aside>
            </div>
          )}
        </AnimatePresence>

        {/* Heading row — matches /explore spotlight counter style */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2
            className={`flex flex-wrap items-center gap-2 font-serif text-xl font-normal ${
              isDarkMode ? "text-[#d4d4d4]" : "text-[#262626]"
            }`}
          >
            <span>Browse</span>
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
              <span className="relative z-10">{filteredIcons.length}</span>
            </span>
            <span>animated icons</span>
          </h2>

          <p className={`text-[12px] ${isDarkMode ? "text-white/45" : "text-black/45"}`}>
            {mode === "hover"
              ? "Hover to preview · Click to copy JSX"
              : mode === "click"
                ? "Click any icon to toggle state"
                : prefersReduced
                  ? "Loop paused (reduced motion)"
                  : "Looping all visible icons"}
          </p>
        </div>

        {/* Grouped / Search Results Grid — matches /explore 6-col rhythm */}
        {filteredIcons.length === 0 ? (
          <div
            className={`flex flex-col items-center justify-center rounded-[14px] border px-6 py-16 text-center ${
              isDarkMode
                ? "border-white/10 bg-[#141414]"
                : "border-black/10 bg-white"
            }`}
          >
            <p className="text-[14px] font-medium">
              No animated icons match &ldquo;{searchQuery.trim()}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className={`mt-4 cursor-pointer rounded-[8px] border px-3.5 py-1.5 text-[12px] font-medium transition ${
                isDarkMode
                  ? "border-white/15 bg-white/5 text-white hover:bg-white/10"
                  : "border-black/10 bg-[#f4f4f5] text-[#171717] hover:bg-black/10"
              }`}
            >
              Show all {ANIMATED_ICONS.length} icons
            </button>
          </div>
        ) : searchQuery.trim() ? (
          <section>
            <h3 className="mb-3.5 flex flex-wrap items-baseline gap-2 font-serif text-[17px] font-normal">
              <span className="lining-nums tabular-nums">{filteredIcons.length}</span>
              <span>
                {filteredIcons.length === 1 ? "result" : "results"} for &ldquo;{searchQuery.trim()}&rdquo;
              </span>
            </h3>
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-6">
              {filteredIcons.slice(0, visibleSearchLimit).map(renderCard)}
            </div>
            {filteredIcons.length > visibleSearchLimit && (
              <div className="mt-5 flex justify-center">
                <button
                  type="button"
                  onClick={() =>
                    setVisibleSearchLimit((prev) => prev + SEARCH_LIMIT_STEP)
                  }
                  className={`cursor-pointer rounded-[8px] border px-4 py-2 text-[12px] font-medium transition ${
                    isDarkMode
                      ? "border-white/15 bg-[#161616] text-white/80 hover:border-white/30 hover:bg-[#1e1e1e] hover:text-white"
                      : "border-black/15 bg-white text-[#171717]/80 hover:border-black/30 hover:bg-[#f4f4f5] hover:text-[#171717]"
                  }`}
                >
                  Show {Math.min(SEARCH_LIMIT_STEP, filteredIcons.length - visibleSearchLimit)} more (
                  {filteredIcons.length - visibleSearchLimit} remaining)
                </button>
              </div>
            )}
          </section>
        ) : (
          <div className="flex flex-col gap-10">
            {groupedIcons.map(({ category, items }) => {
              const limit = visibleCategoryLimits[category] ?? INITIAL_CATEGORY_LIMIT;
              const visibleItems = items.slice(0, limit);
              const remaining = items.length - visibleItems.length;
              return (
                <section key={category} style={{ contentVisibility: "auto" }}>
                  <h3 className="mb-3.5 flex items-baseline gap-2 font-serif text-[17px] font-normal">
                    <span>{category}</span>
                    <span
                      className={`font-sans text-[12px] lining-nums tabular-nums ${
                        isDarkMode ? "text-white/40" : "text-black/40"
                      }`}
                    >
                      {remaining > 0 ? `${visibleItems.length} / ${items.length}` : items.length}
                    </span>
                  </h3>
                  <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-6">
                    {visibleItems.map(renderCard)}
                  </div>
                  {remaining > 0 && (
                    <div className="mt-4 flex justify-center">
                      <button
                        type="button"
                        onClick={() =>
                          setVisibleCategoryLimits((prev) => ({
                            ...prev,
                            [category]: (prev[category] ?? INITIAL_CATEGORY_LIMIT) + CATEGORY_LIMIT_STEP,
                          }))
                        }
                        className={`cursor-pointer rounded-[8px] border px-4 py-1.5 text-[12px] font-medium transition ${
                          isDarkMode
                            ? "border-white/15 bg-[#161616] text-white/80 hover:border-white/30 hover:bg-[#1e1e1e] hover:text-white"
                            : "border-black/15 bg-white text-[#171717]/80 hover:border-black/30 hover:bg-[#f4f4f5] hover:text-[#171717]"
                        }`}
                      >
                        Show {Math.min(CATEGORY_LIMIT_STEP, remaining)} more ({remaining} remaining)
                      </button>
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}
      </div>

      <SiteFooter isDarkMode={isDarkMode} />
    </main>
  );
}
