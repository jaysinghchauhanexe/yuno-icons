"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FiCheck } from "react-icons/fi";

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

interface ColorPickerPopoverProps {
  label: string;
  value: string;
  onChange: (color: string) => void;
  onReset?: () => void;
  showReset?: boolean;
  isDarkMode?: boolean;
}

export function ColorPickerPopover({
  label,
  value,
  onChange,
  onReset,
  showReset = false,
  isDarkMode = true,
}: ColorPickerPopoverProps) {
  const [open, setOpen] = useState(false);
  const [hexDraft, setHexDraft] = useState(value);
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    setHexDraft(value);
  }, [value]);

  const handleNativeColorChange = (next: string) => {
    setHexDraft(next);
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      onChange(next);
      rafRef.current = null;
    });
  };

  useEffect(() => {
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
  }, []);

  const handleHexChange = (next: string) => {
    setHexDraft(next);
    if (/^#[0-9a-fA-F]{6}$/.test(next)) {
      onChange(next);
    }
  };

  return (
    <div ref={containerRef} className="relative flex items-center gap-2">
      <span
        className={`text-[11px] font-medium tracking-wider uppercase ${
          isDarkMode ? "text-white/40" : "text-black/45"
        }`}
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
        style={{ backgroundColor: value }}
      />
      {showReset && onReset && (
        <button
          type="button"
          onClick={() => {
            onReset();
            setOpen(false);
          }}
          className="cursor-pointer text-[11px] text-white/45 transition hover:text-white/80"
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
            transition={{ type: "spring", stiffness: 520, damping: 28, mass: 0.6 }}
            className="absolute left-0 top-9 z-40 w-[212px] rounded-[12px] border p-3"
            style={{
              backgroundColor: "var(--yuno-surface-elevated)",
              borderColor: "var(--yuno-border-strong)",
              boxShadow: "var(--yuno-shadow-popover)",
            }}
          >
            <div className="grid grid-cols-5 gap-2">
              {PRESET_COLORS.map((preset) => {
                const isSelected = value.toLowerCase() === preset.toLowerCase();
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => onChange(preset)}
                    aria-label={`Select color ${preset}`}
                    className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border transition hover:scale-110 ${
                      isSelected ? "border-white ring-2 ring-white/30" : "border-white/20"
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

            <div
              className="mt-3 flex items-center gap-2 rounded-[8px] border px-2.5 py-1.5"
              style={{
                backgroundColor: "var(--yuno-surface-subtle)",
                borderColor: "var(--yuno-border)",
              }}
            >
              <label
                className="relative h-4 w-4 shrink-0 cursor-pointer overflow-hidden rounded-full border border-white/30 transition hover:scale-110"
                style={{
                  background:
                    "conic-gradient(red, yellow, lime, aqua, blue, magenta, red)",
                }}
                title="Open full color picker"
              >
                <input
                  type="color"
                  value={value}
                  onChange={(e) => handleNativeColorChange(e.target.value)}
                  aria-label={`Open full ${label.toLowerCase()} picker`}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
              </label>
              <input
                type="text"
                value={hexDraft}
                onChange={(e) => handleHexChange(e.target.value)}
                placeholder="#ffffff"
                maxLength={7}
                aria-label="Hex color code"
                className="w-full bg-transparent font-mono text-[12px] text-white/90 focus:outline-none"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
