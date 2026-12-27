"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { FiCheck, FiRotateCcw } from "react-icons/fi";
import { TbColorPicker } from "react-icons/tb";

const PRESET_COLORS = [
  "#ffffff",
  "#242424",
  "#ff6b6b",
  "#f59e0b",
  "#10b981",
  "#3b82f6",
  "#8b5cf6",
  "#cc17bf",
  "#f2561d",
  "#e11d48",
];

interface HSV {
  h: number; // 0..360
  s: number; // 0..100
  v: number; // 0..100
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

function hexToHsv(hex: string): HSV {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean.padEnd(6, "0").slice(0, 6);
  const num = parseInt(full, 16);
  const r = ((num >> 16) & 255) / 255;
  const g = ((num >> 8) & 255) / 255;
  const b = (num & 255) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;

  let h = 0;
  if (d !== 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }

  const s = max === 0 ? 0 : (d / max) * 100;
  const v = max * 100;
  return { h, s, v };
}

function hsvToHex(h: number, s: number, v: number): string {
  const hh = ((h % 360) + 360) % 360;
  const ss = clamp(s, 0, 100) / 100;
  const vv = clamp(v, 0, 100) / 100;

  const c = vv * ss;
  const x = c * (1 - Math.abs(((hh / 60) % 2) - 1));
  const m = vv - c;

  let r = 0;
  let g = 0;
  let b = 0;

  if (hh < 60) [r, g, b] = [c, x, 0];
  else if (hh < 120) [r, g, b] = [x, c, 0];
  else if (hh < 180) [r, g, b] = [0, c, x];
  else if (hh < 240) [r, g, b] = [0, x, c];
  else if (hh < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];

  const toHex = (n: number) =>
    Math.round((n + m) * 255)
      .toString(16)
      .padStart(2, "0");

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

interface EyeDropperResult {
  sRGBHex: string;
}

interface EyeDropperConstructor {
  new (): { open: () => Promise<EyeDropperResult> };
}

interface ColorPickerPopoverProps {
  label: string;
  value: string;
  onChange: (color: string) => void;
  onReset?: () => void;
  showReset?: boolean;
  isDarkMode?: boolean;
  /** Optional CSS custom property updated directly at 60fps during drag (zero React re-renders). */
  liveCssVar?: string;
}

export function ColorPickerPopover({
  label,
  value,
  onChange,
  onReset,
  showReset = false,
  isDarkMode = true,
  liveCssVar,
}: ColorPickerPopoverProps) {
  const [open, setOpen] = useState(false);
  const [hsv, setHsv] = useState<HSV>(() => hexToHsv(value));
  const [hexDraft, setHexDraft] = useState(value.toLowerCase());
  const [supportsEyeDropper, setSupportsEyeDropper] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const svRef = useRef<HTMLDivElement>(null);
  const hueRef = useRef<HTMLDivElement>(null);
  const hsvRef = useRef<HSV>(hsv);
  const isDraggingRef = useRef(false);
  const lastEmittedRef = useRef(value.toLowerCase());
  const pendingHexRef = useRef<string | null>(null);
  const hasActivatedBgRef = useRef(false);

  hsvRef.current = hsv;

  useEffect(() => {
    setSupportsEyeDropper(
      typeof window !== "undefined" && "EyeDropper" in window
    );
  }, []);

  // Sync external value changes only when user is not actively dragging.
  useEffect(() => {
    const lower = value.toLowerCase();
    if (isDraggingRef.current) return;
    if (lower !== lastEmittedRef.current) {
      lastEmittedRef.current = lower;
      setHsv(hexToHsv(lower));
    }
    setHexDraft(lower);
  }, [value]);

  const setLiveCss = useCallback(
    (hex: string | null) => {
      if (!liveCssVar || typeof document === "undefined") return;
      if (hex) {
        document.documentElement.style.setProperty(liveCssVar, hex);
      } else {
        document.documentElement.style.removeProperty(liveCssVar);
      }
    },
    [liveCssVar]
  );

  const emitColor = useCallback(
    (nextHex: string, commit = false) => {
      const lower = nextHex.toLowerCase();
      setHexDraft(lower);
      setLiveCss(lower);
      pendingHexRef.current = lower;
      if (commit) {
        pendingHexRef.current = null;
        if (lower !== lastEmittedRef.current) {
          lastEmittedRef.current = lower;
          onChange(lower);
        }
      }
    },
    [onChange, setLiveCss]
  );

  useEffect(() => {
    return () => {
      setLiveCss(null);
    };
  }, [setLiveCss]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      window.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, [open]);

  const updateSvFromPointer = (
    clientX: number,
    clientY: number,
    isFirstDown = false
  ) => {
    const el = svRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const s = clamp(((clientX - rect.left) / rect.width) * 100, 0, 100);
    const v = clamp(100 - ((clientY - rect.top) / rect.height) * 100, 0, 100);
    const next = { h: hsvRef.current.h, s, v };
    hsvRef.current = next;
    setHsv(next);
    const hex = hsvToHex(next.h, next.s, next.v);
    const shouldActivate = isFirstDown && onReset && !showReset && !hasActivatedBgRef.current;
    if (shouldActivate) hasActivatedBgRef.current = true;
    emitColor(hex, Boolean(shouldActivate));
  };

  const updateHueFromPointer = (clientX: number, isFirstDown = false) => {
    const el = hueRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const h = clamp(((clientX - rect.left) / rect.width) * 360, 0, 360);
    const next = { h, s: hsvRef.current.s, v: hsvRef.current.v };
    hsvRef.current = next;
    setHsv(next);
    const hex = hsvToHex(next.h, next.s, next.v);
    const shouldActivate = isFirstDown && onReset && !showReset && !hasActivatedBgRef.current;
    if (shouldActivate) hasActivatedBgRef.current = true;
    emitColor(hex, Boolean(shouldActivate));
  };

  const finishDrag = () => {
    isDraggingRef.current = false;
    hasActivatedBgRef.current = false;
    if (pendingHexRef.current) {
      emitColor(pendingHexRef.current, true);
    }
  };

  const handleHexChange = (raw: string) => {
    let next = raw.trim();
    if (next && !next.startsWith("#")) next = `#${next}`;
    setHexDraft(next);
    if (/^#[0-9a-fA-F]{6}$/.test(next)) {
      const lower = next.toLowerCase();
      setHsv(hexToHsv(lower));
      emitColor(lower, true);
    }
  };

  const handlePresetClick = (preset: string) => {
    const lower = preset.toLowerCase();
    setHsv(hexToHsv(lower));
    emitColor(lower, true);
  };

  const handleEyeDropper = async () => {
    const Ctor = (
      window as unknown as { EyeDropper?: EyeDropperConstructor }
    ).EyeDropper;
    if (!Ctor) return;
    try {
      const picker = new Ctor();
      const result = await picker.open();
      if (result?.sRGBHex) {
        const lower = result.sRGBHex.toLowerCase();
        setHsv(hexToHsv(lower));
        emitColor(lower, true);
      }
    } catch {
      // User cancelled eyedropper
    }
  };

  const previewHex = hsvToHex(hsv.h, hsv.s, hsv.v);
  const pureHueHex = hsvToHex(hsv.h, 100, 100);

  return (
    <div ref={containerRef} className="relative flex items-center gap-2">
      <span
        className="text-[11px] font-medium tracking-wider uppercase"
        style={{ color: "var(--yuno-text-subtle)" }}
      >
        {label}
      </span>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={`Pick ${label.toLowerCase()}`}
        aria-expanded={open}
        className={`h-6 w-6 cursor-pointer rounded-full border shadow-inner transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 ${
          isDarkMode
            ? "border-white/30 focus-visible:ring-white/60"
            : "border-black/25 focus-visible:ring-black/40"
        }`}
        style={{ backgroundColor: open ? previewHex : value }}
      />
      {showReset && onReset && (
        <button
          type="button"
          onClick={() => {
            setLiveCss(null);
            onReset();
            setOpen(false);
          }}
          className="cursor-pointer text-[11px] transition hover:opacity-100"
          style={{ color: "var(--yuno-text-subtle)" }}
        >
          Reset
        </button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{
              type: "spring",
              stiffness: 520,
              damping: 28,
              mass: 0.6,
            }}
            className="absolute left-0 top-9 z-40 w-[236px] rounded-[14px] border p-3 select-none"
            style={{
              backgroundColor: "var(--yuno-surface-elevated)",
              borderColor: "var(--yuno-border-strong)",
              boxShadow: "var(--yuno-shadow-popover)",
            }}
          >
            {/* 2D Saturation / Brightness canvas */}
            <div
              ref={svRef}
              role="slider"
              aria-label={`${label} saturation and brightness`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(hsv.s)}
              tabIndex={0}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                isDraggingRef.current = true;
                updateSvFromPointer(e.clientX, e.clientY, true);
              }}
              onPointerMove={(e) => {
                if (!isDraggingRef.current) return;
                updateSvFromPointer(e.clientX, e.clientY);
              }}
              onPointerUp={finishDrag}
              onPointerCancel={finishDrag}
              className="relative h-[136px] w-full cursor-crosshair overflow-hidden rounded-[10px] border touch-none"
              style={{
                borderColor: "var(--yuno-border)",
                backgroundColor: pureHueHex,
                backgroundImage:
                  "linear-gradient(to top, #000 0%, transparent 100%), linear-gradient(to right, #fff 0%, transparent 100%)",
              }}
            >
              <span
                className="pointer-events-none absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.45),0_2px_6px_rgba(0,0,0,0.35)]"
                style={{
                  left: `${hsv.s}%`,
                  top: `${100 - hsv.v}%`,
                  backgroundColor: previewHex,
                }}
              />
            </div>

            {/* Hue slider + Eyedropper */}
            <div className="mt-3 flex items-center gap-2">
              {supportsEyeDropper && (
                <button
                  type="button"
                  onClick={handleEyeDropper}
                  title="Pick color from screen"
                  aria-label="Pick color from screen"
                  className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full border transition hover:scale-105"
                  style={{
                    backgroundColor: "var(--yuno-surface-input)",
                    borderColor: "var(--yuno-border)",
                    color: "var(--yuno-text-muted)",
                  }}
                >
                  <TbColorPicker size={13} />
                </button>
              )}
              <div
                ref={hueRef}
                role="slider"
                aria-label={`${label} hue`}
                aria-valuemin={0}
                aria-valuemax={360}
                aria-valuenow={Math.round(hsv.h)}
                tabIndex={0}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  isDraggingRef.current = true;
                  updateHueFromPointer(e.clientX, true);
                }}
                onPointerMove={(e) => {
                  if (!isDraggingRef.current) return;
                  updateHueFromPointer(e.clientX);
                }}
                onPointerUp={finishDrag}
                onPointerCancel={finishDrag}
                className="relative h-3 w-full cursor-pointer rounded-full border touch-none"
                style={{
                  borderColor: "var(--yuno-border)",
                  background:
                    "linear-gradient(to right, #ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%)",
                }}
              >
                <span
                  className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.4),0_2px_6px_rgba(0,0,0,0.3)]"
                  style={{
                    left: `${(hsv.h / 360) * 100}%`,
                    backgroundColor: pureHueHex,
                  }}
                />
              </div>
            </div>

            {/* Preset swatches */}
            <div className="mt-3 grid grid-cols-5 gap-2">
              {PRESET_COLORS.map((preset) => {
                const isSelected =
                  previewHex.toLowerCase() === preset.toLowerCase();
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handlePresetClick(preset)}
                    aria-label={`Select color ${preset}`}
                    className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border transition hover:scale-110 ${
                      isSelected
                        ? isDarkMode
                          ? "border-white ring-2 ring-white/30"
                          : "border-black/60 ring-2 ring-black/15"
                        : isDarkMode
                          ? "border-white/20"
                          : "border-black/15"
                    }`}
                    style={{ backgroundColor: preset }}
                  >
                    {isSelected && (
                      <FiCheck
                        size={12}
                        className={
                          preset.toLowerCase() === "#ffffff"
                            ? "text-[#111]"
                            : "text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.6)]"
                        }
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Live swatch + Hex input */}
            <div
              className="mt-3 flex items-center gap-2 rounded-[8px] border px-2.5 py-1.5"
              style={{
                backgroundColor: "var(--yuno-surface-subtle)",
                borderColor: "var(--yuno-border)",
              }}
            >
              <span
                className="h-4 w-4 shrink-0 rounded-full border"
                style={{
                  backgroundColor: previewHex,
                  borderColor: "var(--yuno-border-strong)",
                }}
              />
              <input
                type="text"
                value={hexDraft}
                onChange={(e) => handleHexChange(e.target.value)}
                placeholder="#ffffff"
                maxLength={7}
                aria-label="Hex color code"
                className="w-full bg-transparent font-mono text-[12px] lining-nums tabular-nums focus:outline-none"
                style={{ color: "var(--yuno-text)" }}
              />
              <button
                type="button"
                onClick={() => {
                  setLiveCss(null);
                  if (onReset) {
                    onReset();
                  } else {
                    setHsv(hexToHsv("#ffffff"));
                    emitColor("#ffffff", true);
                  }
                }}
                title="Reset to default"
                aria-label={`Reset ${label.toLowerCase()} to default`}
                className="flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[5px] transition hover:opacity-100"
                style={{ color: "var(--yuno-text-subtle)" }}
              >
                <FiRotateCcw size={12} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
