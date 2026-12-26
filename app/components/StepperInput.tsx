"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const HAPTIC_SPRING = {
  type: "spring" as const,
  stiffness: 520,
  damping: 26,
  mass: 0.6,
};

interface StepperInputProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (next: number) => void;
}

export function StepperInput({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: StepperInputProps) {
  const [draft, setDraft] = useState(String(value));
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) setDraft(String(value));
  }, [value, focused]);

  const clamp = (n: number) =>
    Math.min(max, Math.max(min, Number(n.toFixed(2))));

  const commit = (raw: string) => {
    const parsed = Number(raw);
    if (raw.trim() === "" || Number.isNaN(parsed)) {
      setDraft(String(value));
      return;
    }
    const next = clamp(parsed);
    onChange(next);
    setDraft(String(next));
  };

  return (
    <div className="flex items-center gap-1.5">
      <span className="text-[11px] font-medium tracking-wider text-white/40 uppercase">
        {label}
      </span>
      <div className="flex items-center gap-0.5 rounded-[8px] border border-white/10 bg-[#1a1a1a] px-1 py-1">
        <motion.button
          type="button"
          whileTap={{ scale: 0.88 }}
          transition={HAPTIC_SPRING}
          onClick={() => onChange(clamp(value - step))}
          aria-label={`Decrease ${label.toLowerCase()}`}
          className="flex h-5 w-5 cursor-pointer items-center justify-center rounded text-white/65 hover:bg-white/10 hover:text-white"
        >
          −
        </motion.button>
        <input
          type="text"
          inputMode="decimal"
          value={draft}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            commit(draft);
          }}
          onChange={(e) => {
            const next = e.target.value;
            setDraft(next);
            const parsed = Number(next);
            if (next.trim() !== "" && !Number.isNaN(parsed) && parsed >= min && parsed <= max) {
              onChange(Number(parsed.toFixed(2)));
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              (e.target as HTMLInputElement).blur();
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              const next = clamp(value + step);
              onChange(next);
              setDraft(String(next));
            } else if (e.key === "ArrowDown") {
              e.preventDefault();
              const next = clamp(value - step);
              onChange(next);
              setDraft(String(next));
            }
          }}
          aria-label={label}
          className="w-9 bg-transparent text-center font-mono text-[11px] text-white/85 focus:outline-none"
        />
        <motion.button
          type="button"
          whileTap={{ scale: 0.88 }}
          transition={HAPTIC_SPRING}
          onClick={() => onChange(clamp(value + step))}
          aria-label={`Increase ${label.toLowerCase()}`}
          className="flex h-5 w-5 cursor-pointer items-center justify-center rounded text-white/65 hover:bg-white/10 hover:text-white"
        >
          +
        </motion.button>
      </div>
    </div>
  );
}
