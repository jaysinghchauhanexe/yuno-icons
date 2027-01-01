"use client";

import { motion, useReducedMotion } from "framer-motion";
import { type ReactElement } from "react";
import {
  pivot,
  useMotionTokens,
  INSTANT,
  DEFAULT_DURATION_MS,
  type AnimatedIconProps,
  IconSvg,
} from "../AnimatedIcons";

const DEFAULT_SIZE = 28;
const DEFAULT_STROKE = 1.75;

export interface AnimatedBatch4CItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 4C";
  Icon: (props: AnimatedIconProps) => ReactElement;
}

/* 1. RedoDot — RedoDotIcon */
export function RedoDotIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.circle cx="12" cy="17" r="1" initial={false} style={pivot(12, 17)} animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }} transition={reduced ? INSTANT : t.quick} />
      <motion.path d="M3 17a9 9 0 0 1 9 -9a9 9 0 0 1 6 2.3l3 2.7" initial={false} animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <motion.path d="M21 7v6h-6" initial={false} style={pivot(21, 13)} animate={active && !reduced ? { pathLength: [0.2, 1], scale: [1, 1.08, 1] } : { pathLength: 1, scale: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.14 }} />
    </svg>
  );
}

/* 2. Redo — RedoIcon */
export function RedoIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.path d="M3 17a9 9 0 0 1 9 -9a9 9 0 0 1 6 2.3l3 2.7" initial={false} animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <motion.path d="M21 7v6h-6" initial={false} style={pivot(21, 13)} animate={active && !reduced ? { pathLength: [0.2, 1], scale: [1, 1.08, 1] } : { pathLength: 1, scale: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.14 }} />
    </svg>
  );
}

/* 3. RefreshCcw — RefreshCcwIcon */
export function RefreshCcwIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.g initial={false} style={pivot(12, 12)} animate={active && !reduced ? { rotate: -120 } : { rotate: 0 }} transition={reduced ? INSTANT : t.easeInOut}>
        <path d="M21 12a9 9 0 0 0 -9 -9a9.75 9.75 0 0 0 -6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
        <path d="M3 12a9 9 0 0 0 9 9a9.75 9.75 0 0 0 6.74 -2.74L21 16" />
        <path d="M16 16h5v5" />
      </motion.g>
    </svg>
  );
}

/* 4. RefreshCwOff — RefreshCwOffIcon */
export function RefreshCwOffIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M21 8l-2.26 -2.26A9.75 9.75 0 0 0 12 3c-1 0 -1.97 .16 -2.87 .47" />
      <path d="M8 16H3v5" />
      <path d="M3 12c0 -2.49 1 -4.74 2.64 -6.36" />
      <path d="M3 16l2.26 2.26A9.75 9.75 0 0 0 12 21c2.49 0 4.74 -1 6.36 -2.64" />
      <path d="M21 12c0 1 -.16 1.97 -.47 2.87" />
      <path d="M21 3v5h-5" />
      <motion.path d="M22 22L2 2" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 5. Refrigerator — RefrigeratorIcon */
export function RefrigeratorIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 6a4 4 0 0 1 4 -4h6a4 4 0 0 1 4 4v14a2 2 0 0 1 -2 2H7a2 2 0 0 1 -2 -2z" />
      <path d="M5 10h14" />
      <motion.path d="M15 7v6" initial={false} animate={active && !reduced ? { x: [0, -1.2, 0] } : { x: 0 }} transition={reduced ? INSTANT : t.easeInOut} />
    </svg>
  );
}

/* 6. Regex — RegexIcon */
export function RegexIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.g initial={false} style={pivot(17, 8)} animate={active && !reduced ? { rotate: 60 } : { rotate: 0 }} transition={reduced ? INSTANT : t.easeInOut}>
        <path d="M17 3v10" />
        <path d="M12.67 5.5l8.66 5" />
        <path d="M12.67 10.5l8.66 -5" />
      </motion.g>
      <motion.path d="M9 17a2 2 0 0 0 -2 -2H5a2 2 0 0 0 -2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2 -2z" initial={false} style={pivot(6, 18)} animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 7. RemoveFormatting — RemoveFormattingIcon */
export function RemoveFormattingIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 7V4h16v3" />
      <path d="M5 20h6" />
      <path d="M13 4L8 20" />
      <motion.path d="M15 15l5 5" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.quick} />
      <motion.path d="M20 15l-5 5" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.1 }} />
    </svg>
  );
}

/* 8. Repeat1 — Repeat1Icon */
export function Repeat1Icon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.path d="M3 11v-1a4 4 0 0 1 4 -4h14" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <path d="M17 2l4 4l-4 4" />
      <motion.path d="M21 13v1a4 4 0 0 1 -4 4H3" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.easeOut, delay: t.baseSec * 0.08 }} />
      <path d="M7 22l-4 -4l4 -4" />
      <motion.path d="M11 10h1v4" initial={false} style={pivot(11.5, 12)} animate={active && !reduced ? { scale: [1, 1.2, 1] } : { scale: 1 }} transition={reduced ? INSTANT : t.quick} />
    </svg>
  );
}

/* 9. Repeat2 — Repeat2Icon */
export function Repeat2Icon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.path d="M13 18H7a2 2 0 0 1 -2 -2V6" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <path d="M2 9l3 -3l3 3" />
      <motion.path d="M11 6h6a2 2 0 0 1 2 2v10" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.easeOut, delay: t.baseSec * 0.08 }} />
      <path d="M22 15l-3 3l-3 -3" />
    </svg>
  );
}

/* 10. RepeatOff — RepeatOffIcon */
export function RepeatOffIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M11.656 6H21l-4 -4" />
      <path d="M17.898 17.898A4 4 0 0 1 17 18H3l4 -4" />
      <path d="M21 13v1a4 4 0 0 1 -.171 1.159" />
      <path d="M21 6l-4 4" />
      <path d="M3 11v-1a4 4 0 0 1 3.102 -3.898" />
      <path d="M7 22l-4 -4" />
      <motion.path d="M2 2l20 20" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 11. ReplaceAll — ReplaceAllIcon */
export function ReplaceAllIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M14 14a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1" />
      <path d="M14 4a1 1 0 0 1 1 -1" />
      <path d="M15 10a1 1 0 0 1 -1 -1" />
      <path d="M19 14a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1" />
      <path d="M21 4a1 1 0 0 0 -1 -1" />
      <path d="M21 9a1 1 0 0 1 -1 1" />
      <motion.rect width="7" height="7" x="3" y="14" rx="1" initial={false} style={pivot(6.5, 17.5)} animate={active && !reduced ? { scale: [1, 1.1, 1] } : { scale: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <motion.path d="M6 10V5a2 2 0 0 1 2 -2h2" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.quick} />
      <motion.path d="M3 7l3 3l3 -3" initial={false} animate={active && !reduced ? { y: [0, 1.5, 0] } : { y: 0 }} transition={reduced ? INSTANT : t.easeInOut} />
    </svg>
  );
}

/* 12. ReplyAll — ReplyAllIcon */
export function ReplyAllIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} animate={active && !reduced ? { x: [0, -1.8, 0] } : { x: 0 }} transition={reduced ? INSTANT : t.easeInOut}>
        <path d="M12 17l-5 -5l5 -5" />
        <path d="M22 18v-2a4 4 0 0 0 -4 -4H7" />
      </motion.g>
      <motion.path d="M7 17l-5 -5l5 -5" initial={false} animate={active && !reduced ? { x: [0, -2.2, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...t.easeInOut, delay: t.baseSec * 0.08 }} />
    </svg>
  );
}

/* 13. Ribbon — RibbonIcon */
export function RibbonIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.g initial={false} style={pivot(12, 7)} animate={active && !reduced ? { rotate: [0, -7, 5, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.15, ease: "easeInOut" }}>
        <path d="M12 11.22C11 9.997 10 9 10 8a2 2 0 0 1 4 0c0 1 -.998 2.002 -2.01 3.22" />
        <path d="M12 18l2.57 -3.5" />
        <path d="M6.243 9.016a7 7 0 0 1 11.507 -.009" />
        <path d="M9.35 14.53L12 11.22" />
        <path d="M9.35 14.53C7.728 12.246 6 10.221 6 7a6 6 0 0 1 12 0c-.005 3.22 -1.778 5.235 -3.43 7.5l3.557 4.527a1 1 0 0 1 -.203 1.43l-1.894 1.36a1 1 0 0 1 -1.384 -.215L12 18l-2.679 3.593a1 1 0 0 1 -1.39 .213l-1.865 -1.353a1 1 0 0 1 -.203 -1.422z" />
      </motion.g>
    </svg>
  );
}

/* 14. Road — RoadIcon */
export function RoadIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2.077 18.449A2 2 0 0 0 4 21h16a2 2 0 0 0 1.924 -2.55l-4 -14A2 2 0 0 0 16 3H8a2 2 0 0 0 -1.924 1.45z" />
      <motion.path d="M12 5V3" initial={false} animate={active && !reduced ? { y: [0, 1.4, 0] } : { y: 0 }} transition={reduced ? INSTANT : t.easeInOut} />
      <motion.path d="M12 9v3" initial={false} animate={active && !reduced ? { y: [0, 1.4, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...t.easeInOut, delay: t.baseSec * 0.08 }} />
      <motion.path d="M12 17v4" initial={false} animate={active && !reduced ? { y: [0, 1.4, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...t.easeInOut, delay: t.baseSec * 0.16 }} />
    </svg>
  );
}

/* 15. RobotArm — RobotArmIcon */
export function RobotArmIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M3.486 21h10" />
      <path d="M5 21V8.732" />
      <path d="M12 21L7.5 8.322" />
      <circle cx="6" cy="7" r="2" />
      <motion.g initial={false} style={pivot(6, 7)} animate={active && !reduced ? { rotate: [0, -12, 4, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.15, ease: "easeInOut" }}>
        <path d="M14 7l1.75 -3.767a.5 .5 0 0 1 .662 -.172L20 5.005" />
        <path d="M20 8.998l-3.588 1.944a.5 .5 0 0 1 -.662 -.172L14 7H8" />
      </motion.g>
    </svg>
  );
}

/* 16. RobotVacuum — RobotVacuumIcon */
export function RobotVacuumIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} animate={active && !reduced ? { x: [0, 1.8, 0] } : { x: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.15, ease: "easeInOut" }}>
        <circle cx="12" cy="12" r="10" />
        <path d="M11 17h2" />
        <path d="M17 12a5 5 0 0 0 -10 0" />
        <path d="M19 2v2.8" />
        <path d="M2 5h2.8" />
        <path d="M22 5h-2.8" />
        <path d="M5 2v2.8" />
        <motion.path d="M12 12h.01" initial={false} style={pivot(12, 12)} animate={active && !reduced ? { scale: [1, 1.4, 1], opacity: [1, 0.5, 1] } : { scale: 1, opacity: 1 }} transition={reduced ? INSTANT : t.quick} />
      </motion.g>
    </svg>
  );
}

/* 17. Rocket — RocketIcon */
export function RocketIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} animate={active && !reduced ? { x: [0, 2.2, 0], y: [0, -2.2, 0] } : { x: 0, y: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.15, ease: "easeInOut" }}>
        <path d="M12 15v5s3.03 -.55 4 -2c1.08 -1.62 0 -5 0 -5" />
        <path d="M9 12a22 22 0 0 1 2 -3.95A12.88 12.88 0 0 1 22 2c0 2.72 -.78 7.5 -6 11a22.4 22.4 0 0 1 -4 2z" />
        <path d="M9 12H4s.55 -3.03 2 -4c1.62 -1.08 5 .05 5 .05" />
        <motion.path d="M4.5 16.5c-1.5 1.26 -2 5 -2 5s3.74 -.5 5 -2c.71 -.84 .7 -2.13 -.09 -2.91a2.18 2.18 0 0 0 -2.91 -.09" initial={false} style={pivot(7.5, 16.5)} animate={active && !reduced ? { scale: [1, 1.18, 0.94, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { duration: t.baseSec * 0.9, ease: "easeInOut" }} />
      </motion.g>
    </svg>
  );
}

/* 18. RollerCoaster — RollerCoasterIcon */
export function RollerCoasterIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6 19V5" />
      <path d="M10 19V6.8" />
      <path d="M14 19v-7.8" />
      <path d="M18 5v4" />
      <path d="M18 19v-6" />
      <path d="M22 19V9" />
      <motion.path d="M2 19V9a4 4 0 0 1 4 -4c2 0 4 1.33 6 4s4 4 6 4a4 4 0 1 0 -3 -6.65" initial={false} animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.2, ease: "easeOut" }} />
    </svg>
  );
}

/* 19. Rose — RoseIcon */
export function RoseIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.g initial={false} style={pivot(2, 22)} animate={active && !reduced ? { rotate: [0, -5, 3, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.15, ease: "easeInOut" }}>
        <path d="M9.77 12C4 15 2 22 2 22" />
        <path d="M4.5 17c2.8 -.5 4.4 0 5.5 .8s1.8 2.2 2.3 3.7c-2 .4 -3.5 .4 -4.8 -.3c-1.2 -.6 -2.3 -1.9 -3 -4.2" />
        <motion.g initial={false} style={pivot(17, 8)} animate={active && !reduced ? { scale: [1, 1.09, 1] } : { scale: 1 }} transition={reduced ? INSTANT : t.easeOut}>
          <path d="M17 10h-1a4 4 0 1 1 4 -4v.534" />
          <path d="M17 6h1a4 4 0 0 1 1.42 7.74l-2.29 .87a6 6 0 0 1 -5.339 -10.68l2.069 -1.31" />
          <circle cx="17" cy="8" r="2" />
        </motion.g>
      </motion.g>
    </svg>
  );
}

/* 20. Rotate3d — Rotate3dIcon */
export function Rotate3dIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.path d="M16.472 7.528A5 10 0 1 0 13 21.798" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <motion.path d="M21.798 11A10 5 0 1 0 19 15.57" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.easeOut, delay: t.baseSec * 0.08 }} />
      <motion.path d="M15.194 13.707l3.814 1.86l-1.86 3.814" initial={false} style={pivot(17.1, 16.54)} animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.14 }} />
    </svg>
  );
}

/* 21. RotateCcwClock — RotateCcwClockIcon */
export function RotateCcwClockIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.path d="M3 12a9 9 0 1 0 9 -9a9.75 9.75 0 0 0 -6.74 2.74L3 8" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <path d="M3 3v5h5" />
      <motion.path d="M12 7v5l4 2" initial={false} style={pivot(12, 12)} animate={active && !reduced ? { rotate: [0, -24, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : t.easeInOut} />
    </svg>
  );
}

/* 22. RotateCcwKey — RotateCcwKeyIcon */
export function RotateCcwKeyIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.path d="M3 12a9 9 0 1 0 9 -9a9.74 9.74 0 0 0 -6.74 2.74L3 8" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <path d="M3 3v5h5" />
      <motion.g initial={false} style={pivot(12, 12)} animate={active && !reduced ? { scale: [1, 1.1, 1] } : { scale: 1 }} transition={reduced ? INSTANT : t.easeOut}>
        <path d="M12 7v6" />
        <path d="M12 9h2" />
        <circle cx="12" cy="15" r="2" />
      </motion.g>
    </svg>
  );
}

/* 23. RotateCcwSquare — RotateCcwSquareIcon */
export function RotateCcwSquareIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20 13v5a2 2 0 0 1 -2 2H6a2 2 0 0 1 -2 -2V7a2 2 0 0 1 2 -2h2" />
      <motion.path d="M20 9V7a2 2 0 0 0 -2 -2h-6" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <motion.path d="M15 2l-3 3l3 3" initial={false} animate={active && !reduced ? { x: [0, -1.6, 0] } : { x: 0 }} transition={reduced ? INSTANT : t.easeInOut} />
    </svg>
  );
}

/* 24. RotateCwClock — RotateCwClockIcon */
export function RotateCwClockIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.path d="M21 8l-2.3 -2.3A9.7 9.7 0 0 0 12 3a9 9 0 1 0 9 9" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <path d="M16 8h5V3" />
      <motion.path d="M12 7v5l4 2" initial={false} style={pivot(12, 12)} animate={active && !reduced ? { rotate: [0, 24, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : t.easeInOut} />
    </svg>
  );
}

/* 25. RotateCwSquare — RotateCwSquareIcon */
export function RotateCwSquareIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2V7a2 2 0 0 0 -2 -2h-2" />
      <motion.path d="M12 5H6a2 2 0 0 0 -2 2v3" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <motion.path d="M9 8l3 -3l-3 -3" initial={false} animate={active && !reduced ? { x: [0, 1.6, 0] } : { x: 0 }} transition={reduced ? INSTANT : t.easeInOut} />
    </svg>
  );
}

/* 26. RouteArrowRight — RouteArrowRightIcon */
export function RouteArrowRightIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="6" cy="5" r="3" />
      <motion.path d="M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H21" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.15, ease: "easeOut" }} />
      <motion.path d="M18 22l3 -3l-3 -3" initial={false} style={pivot(21, 19)} animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.14 }} />
    </svg>
  );
}

/* 27. RouteOff — RouteOffIcon */
export function RouteOffIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="6" cy="19" r="3" />
      <circle cx="18" cy="5" r="3" />
      <path d="M9 19h8.5c.4 0 .9 -.1 1.3 -.2" />
      <path d="M5.2 5.2A3.5 3.53 0 0 0 6.5 12H12" />
      <path d="M21 15.3a3.5 3.5 0 0 0 -3.3 -3.3" />
      <path d="M15 5h-4.3" />
      <motion.path d="M2 2l20 20" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 28. Router — RouterIcon */
export function RouterIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="8" x="2" y="14" rx="2" />
      <path d="M6.01 18H6" />
      <path d="M10.01 18H10" />
      <path d="M15 10v4" />
      <motion.path d="M17.84 7.17a4 4 0 0 0 -5.66 0" initial={false} animate={active && !reduced ? { opacity: [0.3, 1, 0.3, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : t.easeInOut} />
      <motion.path d="M20.66 4.34a8 8 0 0 0 -11.31 0" initial={false} animate={active && !reduced ? { opacity: [0.25, 1, 0.25, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { ...t.easeInOut, delay: t.baseSec * 0.14 }} />
    </svg>
  );
}

/* 29. Rows2PlusBottom — Rows2PlusBottomIcon */
export function Rows2PlusBottomIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M18.464 21H19a2 2 0 0 0 2 -2V5a2 2 0 0 0 -2 -2H5a2 2 0 0 0 -2 2v14a2 2 0 0 0 2 2h.535" />
      <path d="M21 12H3" />
      <motion.g initial={false} style={pivot(12, 19)} animate={active && !reduced ? { scale: [1, 1.14, 1] } : { scale: 1 }} transition={reduced ? INSTANT : t.easeOut}>
        <motion.path d="M12 22v-6" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.quick} />
        <motion.path d="M9 19h6" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.09 }} />
      </motion.g>
    </svg>
  );
}

/* 30. Rows2PlusTop — Rows2PlusTopIcon */
export function Rows2PlusTopIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M18.464 3H19a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2H5a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2h.535" />
      <path d="M21 12H3" />
      <motion.g initial={false} style={pivot(12, 5)} animate={active && !reduced ? { scale: [1, 1.14, 1] } : { scale: 1 }} transition={reduced ? INSTANT : t.easeOut}>
        <motion.path d="M12 2v6" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.quick} />
        <motion.path d="M9 5h6" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.09 }} />
      </motion.g>
    </svg>
  );
}

/* 31. Rows4 — Rows4Icon */
export function Rows4Icon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path d="M21 7.5H3" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.quick} />
      <motion.path d="M21 12H3" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.08 }} />
      <motion.path d="M21 16.5H3" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.16 }} />
    </svg>
  );
}

/* 32. RugbyBall — RugbyBallIcon */
export function RugbyBallIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.g initial={false} style={pivot(12, 12)} animate={active && !reduced ? { rotate: [0, -12, 8, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.15, ease: "easeInOut" }}>
        <path d="M15.34 2.138A15 15 0 0 0 2.138 15.34c-.357 2.94 .004 4.919 .805 5.717c.798 .8 2.778 1.162 5.718 .805A15 15 0 0 0 21.862 8.661c.357 -2.94 -.004 -4.92 -.805 -5.718c-.798 -.8 -2.778 -1.162 -5.717 -.805" />
        <path d="M10 10l4 4" />
        <path d="M13 7l4 4" />
        <path d="M17 7L7 17" />
        <path d="M7 13l4 4" />
      </motion.g>
    </svg>
  );
}

/* 33. RulerDimensionLine — RulerDimensionLineIcon */
export function RulerDimensionLineIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="8" x="2" y="12" rx="2" />
      <path d="M6 15v-3" />
      <path d="M10 15v-3" />
      <path d="M14 15v-3" />
      <path d="M18 15v-3" />
      <path d="M2 8V4" />
      <path d="M22 8V4" />
      <motion.path d="M22 6H2" initial={false} animate={active && !reduced ? { pathLength: [0.12, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 34. Ruler — RulerIcon */
export function RulerIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.g initial={false} style={pivot(12, 12)} animate={active && !reduced ? { rotate: [0, -12, 4, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.1, ease: "easeInOut" }}>
        <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1 -3.4 0L2.7 8.7a2.41 2.41 0 0 1 0 -3.4l2.6 -2.6a2.41 2.41 0 0 1 3.4 0Z" />
        <path d="M14.5 12.5l2 -2" />
        <path d="M11.5 9.5l2 -2" />
        <path d="M8.5 6.5l2 -2" />
        <path d="M17.5 15.5l2 -2" />
      </motion.g>
    </svg>
  );
}

/* 35. RussianRuble — RussianRubleIcon */
export function RussianRubleIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.path d="M7 20V5a1 1 0 0 1 1 -1h6a4 4 0 0 1 0 8H4" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <motion.path d="M4 16h6" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.12 }} />
    </svg>
  );
}

/* 36. Sailboat — SailboatIcon */
export function SailboatIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} style={pivot(12, 20)} animate={active && !reduced ? { x: [0, 1.6, 0], rotate: [0, 6, -3, 0] } : { x: 0, rotate: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.2, ease: "easeInOut" }}>
        <path d="M10 2v15" />
        <path d="M7 22a4 4 0 0 1 -4 -4a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1a4 4 0 0 1 -4 4z" />
        <path d="M9.159 2.46a1 1 0 0 1 1.521 -.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1 -.824 -1.567z" />
      </motion.g>
    </svg>
  );
}

/* 37. Salad — SaladIcon */
export function SaladIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 12a1 1 0 0 0 -.99 1.133A9 9 0 0 0 12 21a9 9 0 0 0 8.99 -7.867A1 1 0 0 0 20 12z" />
      <path d="M7 21h10" />
      <motion.g initial={false} style={pivot(12, 12)} animate={active && !reduced ? { y: [0, -1.8, 0], rotate: [0, -4, 0] } : { y: 0, rotate: 0 }} transition={reduced ? INSTANT : t.easeInOut}>
        <path d="M19.496 12a2.5 2.5 0 0 0 .399 -2.214A2 2 0 0 0 20.32 6.5A2 2 0 0 0 19 3a2 2 0 0 0 -1.5 .68a2 2 0 0 0 -3.287 .424a2.5 2.5 0 0 0 -3.189 2.06A3 3 0 0 0 12 12l4 -4" />
        <path d="M9.85 6.907A3.5 3.5 0 0 0 5.05 12" />
      </motion.g>
    </svg>
  );
}

/* 38. SatelliteDish — SatelliteDishIcon */
export function SatelliteDishIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2.824 10.459a8 8 0 0 0 10.717 10.717c.558 -.276 .623 -1.012 .183 -1.452l-9.448 -9.448c-.44 -.44 -1.176 -.375 -1.452 .183" />
      <path d="M9 15l4 -4" />
      <motion.path d="M18 12a6 6 0 0 0 -6 -6" initial={false} animate={active && !reduced ? { opacity: [0.3, 1, 0.3, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : t.easeInOut} />
      <motion.path d="M22 12A10 10 0 0 0 12 2" initial={false} animate={active && !reduced ? { opacity: [0.25, 1, 0.25, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { ...t.easeInOut, delay: t.baseSec * 0.14 }} />
    </svg>
  );
}

/* 39. Satellite — SatelliteIcon */
export function SatelliteIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} animate={active && !reduced ? { x: [0, 1.2, 0], y: [0, -1.2, 0] } : { x: 0, y: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.15, ease: "easeInOut" }}>
        <path d="M13.5 6.5l-3.148 -3.148a1.205 1.205 0 0 0 -1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5" />
        <path d="M16.5 7.5L19 5" />
        <path d="M17.5 10.5l3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1 -1.704 0L13.5 14.5" />
        <path d="M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296 -4.296a1.205 1.205 0 0 0 0 -1.704l-2.296 -2.296a1.205 1.205 0 0 0 -1.704 0z" />
      </motion.g>
      <motion.path d="M9 21a6 6 0 0 0 -6 -6" initial={false} animate={active && !reduced ? { opacity: [0.3, 1, 0.3, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : t.easeInOut} />
    </svg>
  );
}

/* 40. SaudiRiyal — SaudiRiyalIcon */
export function SaudiRiyalIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M10 2.977v13.19a2 2 0 0 1 -1.23 1.846L4 19.999" />
      <path d="M14 4v9.523a1 1 0 0 0 1.371 .928L19 13" />
      <motion.path d="M19 8L4 14" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.quick} />
      <motion.path d="M19 18l-5 2" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.1 }} />
    </svg>
  );
}

/* 41. SaveAll — SaveAllIcon */
export function SaveAllIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M18 22H4a2 2 0 0 1 -2 -2V6" />
      <motion.g initial={false} animate={active && !reduced ? { y: [0, 1.4, 0] } : { y: 0 }} transition={reduced ? INSTANT : t.easeInOut}>
        <path d="M8 18a2 2 0 0 1 -2 -2V4a2 2 0 0 1 2 -2h9.172a2 2 0 0 1 1.414 .586l2.828 2.828A2 2 0 0 1 22 6.828V16a2 2 0 0 1 -2.01 2z" />
        <path d="M10 2v3a1 1 0 0 0 1 1h5" />
        <path d="M18 18v-6a1 1 0 0 0 -1 -1h-6a1 1 0 0 0 -1 1v6" />
      </motion.g>
    </svg>
  );
}

/* 42. SaveCheck — SaveCheckIcon */
export function SaveCheckIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12.5 21H5a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2h10.2a2 2 0 0 1 1.4 .6l3.8 3.8a2 2 0 0 1 .6 1.4v4.35" />
      <path d="M17 15.13V14a1 1 0 0 0 -1 -1H8a1 1 0 0 0 -1 1v7" />
      <path d="M7 3v4a1 1 0 0 0 1 1h7" />
      <motion.path d="M16 19l2 2l4 -4" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 43. SaveOff — SaveOffIcon */
export function SaveOffIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M13 13H8a1 1 0 0 0 -1 1v7" />
      <path d="M14 8h1" />
      <path d="M17 21v-4" />
      <path d="M20.41 20.41A2 2 0 0 1 19 21H5a2 2 0 0 1 -2 -2V5a2 2 0 0 1 .59 -1.41" />
      <path d="M9 3h6.2a2 2 0 0 1 1.4 .6l3.8 3.8a2 2 0 0 1 .6 1.4V15" />
      <motion.path d="M2 2l20 20" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 44. SavePen — SavePenIcon */
export function SavePenIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M9 21H5a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2h10.2a2 2 0 0 1 1.4 .6l3.8 3.8a2 2 0 0 1 .6 1.4v.3" />
      <path d="M13.33 13H8a1 1 0 0 0 -1 1v7" />
      <path d="M7 3v4a1 1 0 0 0 1 1h7" />
      <motion.path d="M14.363 17.634a2 2 0 0 0 -.506 .854l-.837 2.87a.5 .5 0 0 0 .62 .62l2.87 -.837a2 2 0 0 0 .854 -.506l4.013 -4.009a1 1 0 1 0 -3.004 -3.004z" initial={false} style={pivot(13, 21.5)} animate={active && !reduced ? { rotate: [0, -10, 6, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : t.easeInOut} />
    </svg>
  );
}

/* 45. Scale3d — Scale3dIcon */
export function Scale3dIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 7v11a1 1 0 0 0 1 1h11" />
      <circle cx="5" cy="5" r="2" />
      <circle cx="19" cy="19" r="2" />
      <motion.path d="M5.293 18.707L11 13" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 46. Scale — ScaleIcon */
export function ScaleIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 3v18" />
      <path d="M7 21h10" />
      <motion.g initial={false} style={pivot(12, 5)} animate={active && !reduced ? { rotate: [0, -7, 5, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.2, ease: "easeInOut" }}>
        <path d="M3 7h1a17 17 0 0 0 8 -2a17 17 0 0 0 8 2h1" />
        <path d="M19 8l3 8a5 5 0 0 1 -6 0zV7" />
        <path d="M5 8l3 8a5 5 0 0 1 -6 0zV7" />
      </motion.g>
    </svg>
  );
}

/* 47. Scaling — ScalingIcon */
export function ScalingIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M12 3H5a2 2 0 0 0 -2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2 -2v-7" />
      <motion.g initial={false} animate={active && !reduced ? { x: [0, 1.4, 0], y: [0, -1.4, 0] } : { x: 0, y: 0 }} transition={reduced ? INSTANT : t.easeInOut}>
        <path d="M16 3h5v5" />
        <path d="M21 3L9 15" />
        <path d="M14 15H9v-5" />
      </motion.g>
    </svg>
  );
}

/* 48. ScanBarcode — ScanBarcodeIcon */
export function ScanBarcodeIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.g initial={false} style={pivot(12, 12)} animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }} transition={reduced ? INSTANT : t.easeInOut}>
        <path d="M3 7V5a2 2 0 0 1 2 -2h2" />
        <path d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path d="M21 17v2a2 2 0 0 1 -2 2h-2" />
        <path d="M7 21H5a2 2 0 0 1 -2 -2v-2" />
      </motion.g>
      <motion.path d="M8 7v10" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.quick} />
      <motion.path d="M12 7v10" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.08 }} />
      <motion.path d="M17 7v10" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.16 }} />
    </svg>
  );
}

/* 49. ScanBox — ScanBoxIcon */
export function ScanBoxIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7.995 8.514A2 2 0 0 0 7 10.244v3.516a2 2 0 0 0 .996 1.73l3 1.74a2 2 0 0 0 2.008 0l3 -1.74A2 2 0 0 0 17 13.76v-3.517a2 2 0 0 0 -.995 -1.73l-3 -1.742a2 2 0 0 0 -1.892 -.064z" />
      <path d="M7.264 9.252L12 12l4.737 -2.748" />
      <path d="M12 12v5.5" />
      <motion.g initial={false} style={pivot(12, 12)} animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }} transition={reduced ? INSTANT : t.easeInOut}>
        <path d="M3 7V5a2 2 0 0 1 2 -2h2" />
        <path d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path d="M21 17v2a2 2 0 0 1 -2 2h-2" />
        <path d="M7 21H5a2 2 0 0 1 -2 -2v-2" />
      </motion.g>
    </svg>
  );
}

/* 50. ScanEye — ScanEyeIcon */
export function ScanEyeIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.g initial={false} style={pivot(12, 12)} animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }} transition={reduced ? INSTANT : t.easeInOut}>
        <path d="M3 7V5a2 2 0 0 1 2 -2h2" />
        <path d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path d="M21 17v2a2 2 0 0 1 -2 2h-2" />
        <path d="M7 21H5a2 2 0 0 1 -2 -2v-2" />
      </motion.g>
      <motion.g initial={false} style={pivot(12, 12)} animate={active && !reduced ? { scaleY: [1, 0.25, 1] } : { scaleY: 1 }} transition={reduced ? INSTANT : t.easeInOut}>
        <path d="M18.944 12.33a1 1 0 0 0 0 -.66a7.5 7.5 0 0 0 -13.888 0a1 1 0 0 0 0 .66a7.5 7.5 0 0 0 13.888 0" />
        <circle cx="12" cy="12" r="1" />
      </motion.g>
    </svg>
  );
}

/* 51. ScanFace — ScanFaceIcon */
export function ScanFaceIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 7V5a2 2 0 0 1 2 -2h2" />
      <path d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path d="M21 17v2a2 2 0 0 1 -2 2h-2" />
      <path d="M7 21H5a2 2 0 0 1 -2 -2v-2" />
      <motion.path
        d="M8 14s1.5 2 4 2s4 -2 4 -2"
        initial={false}
        animate={active ? { pathLength: [0.25, 1], y: [0, 0.5, 0] } : { pathLength: 1, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M9 9h.01"
        style={pivot(9, 9)}
        initial={false}
        animate={active ? { scaleY: [1, 0.25, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.08, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M15 9h.01"
        style={pivot(15, 9)}
        initial={false}
        animate={active ? { scaleY: [1, 0.25, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.14, ease: [0.45, 0, 0.55, 1] }}
      />
    </svg>
  );
}

/* 52. ScanLine — ScanLineIcon */
export function ScanLineIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 7V5a2 2 0 0 1 2 -2h2" />
      <path d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path d="M21 17v2a2 2 0 0 1 -2 2h-2" />
      <path d="M7 21H5a2 2 0 0 1 -2 -2v-2" />
      <motion.path
        d="M7 12h10"
        initial={false}
        animate={active ? { y: [0, -4, 4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: base * 1.15, times: [0, 0.3, 0.72, 1], ease: [0.45, 0, 0.55, 1] }
        }
      />
    </svg>
  );
}

/* 53. ScanQrCode — ScanQrCodeIcon */
export function ScanQrCodeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path d="M21 17v2a2 2 0 0 1 -2 2h-2" />
      <path d="M3 7V5a2 2 0 0 1 2 -2h2" />
      <path d="M7 21H5a2 2 0 0 1 -2 -2v-2" />
      <motion.rect
        width="5"
        height="5"
        x="7"
        y="7"
        rx="1"
        style={pivot(9.5, 9.5)}
        initial={false}
        animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M17 12v4a1 1 0 0 1 -1 1h-4"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M17 8V7"
        initial={false}
        animate={active ? { opacity: [1, 0.35, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.15, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M7 17h.01"
        initial={false}
        animate={active ? { opacity: [1, 0.35, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.22, ease: [0.45, 0, 0.55, 1] }}
      />
    </svg>
  );
}

/* 54. ScanSearch — ScanSearchIcon */
export function ScanSearchIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 7V5a2 2 0 0 1 2 -2h2" />
      <path d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path d="M21 17v2a2 2 0 0 1 -2 2h-2" />
      <path d="M7 21H5a2 2 0 0 1 -2 -2v-2" />
      <motion.g
        style={pivot(12, 12)}
        initial={false}
        animate={
          active
            ? { x: [0, 1.1, -0.9, 0], y: [0, -0.8, 0.9, 0] }
            : { x: 0, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: base * 1.1, times: [0, 0.35, 0.72, 1], ease: [0.45, 0, 0.55, 1] }
        }
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M16 16l-1.9 -1.9" />
      </motion.g>
    </svg>
  );
}

/* 55. ScanSquare — ScanSquareIcon */
export function ScanSquareIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 7V5a2 2 0 0 1 2 -2h2" />
      <path d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path d="M21 17v2a2 2 0 0 1 -2 2h-2" />
      <path d="M7 21H5a2 2 0 0 1 -2 -2v-2" />
      <motion.rect
        width="8"
        height="8"
        x="8"
        y="8"
        rx="1"
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 56. ScanText — ScanTextIcon */
export function ScanTextIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 7V5a2 2 0 0 1 2 -2h2" />
      <path d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path d="M21 17v2a2 2 0 0 1 -2 2h-2" />
      <path d="M7 21H5a2 2 0 0 1 -2 -2v-2" />
      <motion.path
        d="M7 8h8"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M7 12h10"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.09, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M7 16h6"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.18, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 57. School — SchoolIcon */
export function SchoolIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 4.933V21" />
      <path d="M6 4.933V21" />
      <path d="M6 11l-3.52 2.147a1 1 0 0 0 -.48 .854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2 -2v-5a1 1 0 0 0 -.48 -.853L18 11" />
      <motion.path
        d="M4 6l7.106 -3.79a2 2 0 0 1 1.788 0L20 6"
        initial={false}
        animate={active ? { y: [0, -1, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        cx="12"
        cy="9"
        r="2"
        style={pivot(12, 9)}
        initial={false}
        animate={active ? { scale: [1, 1.16, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M14 21v-3a2 2 0 0 0 -4 0v3"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, delay: base * 0.12, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 58. ScissorsLineDashed — ScissorsLineDashedIcon */
export function ScissorsLineDashedIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.g
        style={pivot(9.4, 12)}
        initial={false}
        animate={active ? { rotate: [0, -10, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.45, 0, 0.55, 1] }}
      >
        <circle cx="4" cy="8" r="2" />
        <path d="M5.42 9.42L8 12" />
        <path d="M10.8 14.8L14 18" />
      </motion.g>
      <motion.g
        style={pivot(9.4, 12)}
        initial={false}
        animate={active ? { rotate: [0, 10, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.45, 0, 0.55, 1] }}
      >
        <circle cx="4" cy="16" r="2" />
        <path d="M14 6l-8.58 8.58" />
      </motion.g>
      <motion.path
        d="M16 12h-2"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.1, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M22 12h-2"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.2, ease: [0.45, 0, 0.55, 1] }}
      />
    </svg>
  );
}

/* 59. ScratchBlocks — ScratchBlocksIcon */
export function ScratchBlocksIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.g
        initial={false}
        animate={active ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M19 5a2 2 0 0 1 2 2v11a2 2 0 0 1 -2 2h-5.586a1 1 0 0 0 -.707 .293l-1.414 1.414a1 1 0 0 1 -.707 .293H8.414a1 1 0 0 1 -.707 -.293l-1.414 -1.414A1 1 0 0 0 5.586 20H5a2 2 0 0 1 -2 -2V5.286c0 -.394 .11 -.785 .36 -1.09a6 6 0 0 1 9.168 -.133C12.996 4.6 13.637 5 14.35 5z" />
        <motion.path
          d="M21 12h-7.586a1 1 0 0 0 -.707 .293l-1.414 1.414a1 1 0 0 1 -.707 .293H8.414a1 1 0 0 1 -.707 -.293l-1.414 -1.414A1 1 0 0 0 5.586 12H3"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.g>
    </svg>
  );
}

/* 60. ScreenShare — ScreenShareIcon */
export function ScreenShareIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M13 3H4a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2 -2v-3" />
      <path d="M8 21h8" />
      <path d="M12 17v4" />
      <motion.g
        initial={false}
        animate={active ? { x: [0, 1.5, 0], y: [0, -1.5, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M17 8l5 -5" />
        <path d="M17 3h5v5" />
      </motion.g>
    </svg>
  );
}

/* 61. ScreenShareOff — ScreenShareOffIcon */
export function ScreenShareOffIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M13 3H4a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2 -2v-3" />
      <path d="M8 21h8" />
      <path d="M12 17v4" />
      <motion.path
        d="M22 3l-5 5"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M17 3l5 5"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 62. Screw — ScrewIcon */
export function ScrewIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.g
        initial={false}
        animate={active ? { x: [0, -1.2, 0], y: [0, 1.2, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M16.5 10.5L5.706 21.294A2.4 2.4 0 0 1 4.002 22H2.5a.5 .5 0 0 1 -.5 -.5v-1.502a2.4 2.4 0 0 1 .706 -1.704L13.5 7.5" />
        <path d="M20.819 11.575a6 6 0 0 0 .969 -5.162a.6 .6 0 0 0 -.981 -.219l-.455 .454a1.2 1.2 0 0 1 -1.704 0l-1.296 -1.296a1.2 1.2 0 0 1 0 -1.704l.454 -.453a.595 .595 0 0 0 -.219 -.98a6 6 0 0 0 -5.162 .967a2 2 0 0 0 -.222 3.019l5.596 5.597a2 2 0 0 0 3.02 -.222" />
        <motion.path
          d="M14 13v2"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.55, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M10 9v10"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.55, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M6 13v8"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.55, delay: base * 0.16, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.g>
    </svg>
  );
}

/* 63. Screwdriver — ScrewdriverIcon */
export function ScrewdriverIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.g
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { rotate: [0, -14, 6, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: base * 0.95, times: [0, 0.4, 0.75, 1], ease: [0.45, 0, 0.55, 1] }
        }
      >
        <path d="M17 7h2.75a1 1 0 0 0 .874 -.515l1.25 -2.253a1 1 0 0 0 -.168 -1.194l-.75 -.747a1 1 0 0 0 -1.041 -.233l-2.4 1.318A1 1 0 0 0 17 4.25zl-5 5" />
        <path d="M9.648 11.351a1.2 1.2 0 0 1 1.703 0l1.295 1.297a1.2 1.2 0 0 1 0 1.704l-.312 .312c-.264 .264 -.605 .43 -.94 .595a2.5 2.5 0 0 0 -1.135 1.136c-.166 .335 -.332 .677 -.597 .94L5.623 21.38a2.1 2.1 0 0 1 -3.462 -2.312a2.1 2.1 0 0 1 .46 -.688l4.04 -4.042c.264 -.265 .607 -.432 .943 -.597a2.5 2.5 0 0 0 1.136 -1.137c.166 -.337 .333 -.68 .598 -.945z" />
      </motion.g>
    </svg>
  );
}

/* 64. Scroll — ScrollIcon */
export function ScrollIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M19 17V5a2 2 0 0 0 -2 -2H4"
        initial={false}
        animate={active ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M8 21h12a2 2 0 0 0 2 -2v-1a1 1 0 0 0 -1 -1H11a1 1 0 0 0 -1 1v1a2 2 0 1 1 -4 0V5a2 2 0 1 0 -4 0v2a1 1 0 0 0 1 1h3"
        initial={false}
        animate={active ? { y: [0, 1, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 65. SearchCheck — SearchCheckIcon */
export function SearchCheckIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.g
        style={pivot(11, 11)}
        initial={false}
        animate={active ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.3 -4.3" />
      </motion.g>
      <motion.path
        d="M8 11l2 2l4 -4"
        initial={false}
        animate={active ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 66. SearchCode — SearchCodeIcon */
export function SearchCodeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="M21 21l-4.3 -4.3" />
      <motion.path
        d="M9 8.5L7 11l2 2.5"
        initial={false}
        animate={active ? { x: [0, -1, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M13 13.5l2 -2.5l-2 -2.5"
        initial={false}
        animate={active ? { x: [0, 1, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 67. SearchExclamationPoint — SearchExclamationPointIcon */
export function SearchExclamationPointIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.g
        style={pivot(11, 11)}
        initial={false}
        animate={active ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.3 -4.3" />
      </motion.g>
      <motion.path
        d="M11 7v4"
        initial={false}
        animate={active ? { y: [0, -1, 0], pathLength: [0.25, 1] } : { y: 0, pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M11 15h.01"
        style={pivot(11, 15)}
        initial={false}
        animate={active ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.14, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 68. SearchPlus — SearchPlusIcon */
export function SearchPlusIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.766 12.926a8 8 0 1 1 -6.519 -9.828" />
      <path d="M21 21l-4.34 -4.34" />
      <motion.g
        style={pivot(18, 6)}
        initial={false}
        animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.path
          d="M15 6h6"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M18 3v6"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.g>
    </svg>
  );
}

/* 69. SearchSlash — SearchSlashIcon */
export function SearchSlashIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="M21 21l-4.3 -4.3" />
      <motion.path
        d="M13.5 8.5l-5 5"
        initial={false}
        animate={active ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 70. SearchSparkles — SearchSparklesIcon */
export function SearchSparklesIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.419 14A8 8 0 1 1 10 3.062" />
      <path d="M21 21l-4.34 -4.34" />
      <motion.g
        style={pivot(15, 3)}
        initial={false}
        animate={active ? { scale: [1, 1.28, 1], opacity: [1, 0.7, 1] } : { scale: 1, opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M14 3h2" />
        <path d="M15 2v2" />
      </motion.g>
      <motion.g
        style={pivot(19, 8)}
        initial={false}
        animate={active ? { scale: [1, 1.22, 1], opacity: [1, 0.7, 1] } : { scale: 1, opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.14, ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M19 6v4" />
        <path d="M21 8h-4" />
      </motion.g>
    </svg>
  );
}

/* 71. SearchX — SearchXIcon */
export function SearchXIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="M21 21l-4.3 -4.3" />
      <motion.path
        d="M13.5 8.5l-5 5"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M8.5 8.5l5 5"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 72. SendHorizontal — SendHorizontalIcon */
export function SendHorizontalIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.g
        initial={false}
        animate={active ? { x: [0, 2.4, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: base * 0.95, times: [0, 0.45, 1], ease: [0.22, 1, 0.36, 1] }
        }
      >
        <path d="M22 12H6" />
        <path d="M3.1 5.43a1 1 0 0 1 1.28 -1.35l17 7a1 1 0 0 1 0 1.84l-17 7a1 1 0 0 1 -1.28 -1.35l2.5 -5.28a3 3 0 0 0 0 -2.58z" />
      </motion.g>
    </svg>
  );
}

/* 73. SendToBack — SendToBackIcon */
export function SendToBackIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.rect
        width="8"
        height="8"
        x="2"
        y="2"
        rx="2"
        initial={false}
        animate={active ? { x: [0, -0.8, 0], y: [0, -0.8, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.rect
        width="8"
        height="8"
        x="14"
        y="14"
        rx="2"
        initial={false}
        animate={active ? { x: [0, 0.8, 0], y: [0, 0.8, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M7 14v1a2 2 0 0 0 2 2h1"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M14 7h1a2 2 0 0 1 2 2v1"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.14, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 74. SeparatorHorizontal — SeparatorHorizontalIcon */
export function SeparatorHorizontalIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 12h18" />
      <motion.path
        d="M8 8l4 -4l4 4"
        initial={false}
        animate={active ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M16 16l-4 4l-4 -4"
        initial={false}
        animate={active ? { y: [0, 1.6, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 75. SeparatorVertical — SeparatorVerticalIcon */
export function SeparatorVerticalIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3v18" />
      <motion.path
        d="M8 8l-4 4l4 4"
        initial={false}
        animate={active ? { x: [0, -1.6, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M16 16l4 -4l-4 -4"
        initial={false}
        animate={active ? { x: [0, 1.6, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 76. ServerCog — ServerCogIcon */
export function ServerCogIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 10H4a2 2 0 0 1 -2 -2V4a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-.5" />
      <path d="M4.5 14H4a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2 -2v-4a2 2 0 0 0 -2 -2h-.5" />
      <motion.path
        d="M6 6h.01"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M6 18h.01"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.14, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.g
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { rotate: [0, 45, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 1.05, ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M10.852 14.772l-.383 .923" />
        <path d="M13.148 14.772a3 3 0 1 0 -2.296 -5.544l-.383 -.923" />
        <path d="M13.148 9.228l.383 -.923" />
        <path d="M13.53 15.696l-.382 -.924a3 3 0 1 1 -2.296 -5.544" />
        <path d="M14.772 10.852l.923 -.383" />
        <path d="M14.772 13.148l.923 .383" />
        <path d="M9.228 10.852l-.923 -.383" />
        <path d="M9.228 13.148l-.923 .383" />
      </motion.g>
    </svg>
  );
}

/* 77. ServerCrash — ServerCrashIcon */
export function ServerCrashIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6 10H4a2 2 0 0 1 -2 -2V4a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-2" />
      <path d="M6 14H4a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2 -2v-4a2 2 0 0 0 -2 -2h-2" />
      <motion.path
        d="M6 6h.01"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M6 18h.01"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.14, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M13 6l-4 6h6l-4 6"
        initial={false}
        animate={active ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 78. ServerNas — ServerNasIcon */
export function ServerNasIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <motion.path
        d="M10 16V8"
        style={pivot(10, 16)}
        initial={false}
        animate={active ? { scaleY: [1, 0.6, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.7, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M14 16V8"
        style={pivot(14, 16)}
        initial={false}
        animate={active ? { scaleY: [1, 0.6, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.1, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M18 16V8"
        style={pivot(18, 16)}
        initial={false}
        animate={active ? { scaleY: [1, 0.6, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.2, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M6 12h.01"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M6 16h.01"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.14, ease: [0.45, 0, 0.55, 1] }}
      />
    </svg>
  );
}

/* 79. ServerPlus — ServerPlusIcon */
export function ServerPlusIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.5 10H4a2 2 0 0 1 -2 -2V4a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2v2" />
      <path d="M22 18v2a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2h8.5" />
      <motion.path
        d="M6 6h.01"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M6 18h.01"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.14, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.g
        style={pivot(19, 12)}
        initial={false}
        animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.path
          d="M16 12h6"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M19 9v6"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.g>
    </svg>
  );
}

/* 80. Settings2 — Settings2Icon */
export function Settings2Icon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 7h-9" />
      <path d="M14 17H5" />
      <motion.circle
        cx="7"
        cy="7"
        r="3"
        initial={false}
        animate={active ? { x: [0, 3.2, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.circle
        cx="17"
        cy="17"
        r="3"
        initial={false}
        animate={active ? { x: [0, -3.2, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, delay: base * 0.08, ease: [0.45, 0, 0.55, 1] }}
      />
    </svg>
  );
}

/* 81. Shapes — ShapesIcon */
export function ShapesIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M8.3 10a.7 .7 0 0 1 -.626 -1.079L11.4 3a.7 .7 0 0 1 1.198 -.043L16.3 8.9a.7 .7 0 0 1 -.572 1.1Z"
        style={pivot(12, 6.5)}
        initial={false}
        animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.7, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.rect
        width="7"
        height="7"
        x="3"
        y="14"
        rx="1"
        style={pivot(6.5, 17.5)}
        initial={false}
        animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        cx="17.5"
        cy="17.5"
        r="3.5"
        style={pivot(17.5, 17.5)}
        initial={false}
        animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.2, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 82. Share2 — Share2Icon */
export function Share2Icon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.circle
        cx="6"
        cy="12"
        r="3"
        style={pivot(6, 12)}
        initial={false}
        animate={active ? { scale: [1, 1.14, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M15.41 6.51l-6.82 3.98"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.06, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M8.59 13.51l6.83 3.98"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.12, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        cx="18"
        cy="5"
        r="3"
        style={pivot(18, 5)}
        initial={false}
        animate={active ? { scale: [1, 1.14, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.14, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        cx="18"
        cy="19"
        r="3"
        style={pivot(18, 19)}
        initial={false}
        animate={active ? { scale: [1, 1.14, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.2, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 83. Sheet — SheetIcon */
export function SheetIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <motion.path
        d="M3 9h18"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M3 15h18"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M9 9v12"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.14, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M15 9v12"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.2, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 84. Shell — ShellIcon */
export function ShellIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M14 11a2 2 0 1 1 -4 0a4 4 0 0 1 8 0a6 6 0 0 1 -12 0a8 8 0 0 1 16 0a10 10 0 1 1 -20 0a11.93 11.93 0 0 1 2.42 -7.22a2 2 0 1 1 3.16 2.44"
        style={pivot(12, 11)}
        initial={false}
        animate={active ? { pathLength: [0.3, 1], scale: [1, 1.05, 1] } : { pathLength: 1, scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 1.15, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 85. ShelvingUnit — ShelvingUnitIcon */
export function ShelvingUnitIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 2v20" />
      <path d="M20 22V2" />
      <path d="M4 4h16" />
      <path d="M4 12h16" />
      <path d="M4 20h16" />
      <motion.path
        d="M12 12V9a1 1 0 0 0 -1 -1H9a1 1 0 0 0 -1 1v3"
        initial={false}
        animate={active ? { y: [0, -1.2, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M16 20v-3a1 1 0 0 0 -1 -1h-2a1 1 0 0 0 -1 1v3"
        initial={false}
        animate={active ? { y: [0, -1.2, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.14, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 86. ShieldBan — ShieldBanIcon */
export function ShieldBanIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M20 13c0 5 -3.5 7.5 -7.66 8.95a1 1 0 0 1 -.67 -.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1 -1c2 0 4.5 -1.2 6.24 -2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { scale: [1, 1.05, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M4.243 5.21l14.39 12.472"
        initial={false}
        animate={active ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 87. ShieldCogCorner — ShieldCogCornerIcon */
export function ShieldCogCornerIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M11 22c-3.806 -1.45 -7 -3.966 -7 -9V6a1 1 0 0 1 1 -1c2 0 4.5 -1.2 6.24 -2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v4" />
      <motion.g
        style={pivot(17.695, 17.695)}
        initial={false}
        animate={active ? { rotate: [0, 45, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 1.05, ease: [0.45, 0, 0.55, 1] }}
      >
        <circle cx="17.695" cy="17.695" r="3" />
        <path d="M14.923 16.547L14 16.164" />
        <path d="M14.923 18.843l-.923 .383" />
        <path d="M16.547 14.923L16.164 14" />
        <path d="M16.547 20.467l-.383 .924" />
        <path d="M18.843 14.923l.383 -.923" />
        <path d="M19.225 21.391l-.382 -.924" />
        <path d="M20.467 16.547l.923 -.383" />
        <path d="M20.467 18.843l.923 .383" />
      </motion.g>
    </svg>
  );
}

/* 88. ShieldCog — ShieldCogIcon */
export function ShieldCogIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 13c0 5 -3.5 7.5 -7.66 8.95a1 1 0 0 1 -.67 -.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1 -1c2 0 4.5 -1.2 6.24 -2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <motion.g
        style={pivot(12.077, 11.695)}
        initial={false}
        animate={active ? { rotate: [0, 45, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 1.05, ease: [0.45, 0, 0.55, 1] }}
      >
        <circle cx="12.077" cy="11.695" r="3" />
        <path d="M10.929 14.467l-.383 .924" />
        <path d="M10.929 8.923L10.546 8" />
        <path d="M13.225 8.923L13.608 8" />
        <path d="M13.607 15.391l-.382 -.924" />
        <path d="M14.849 10.547l.923 -.383" />
        <path d="M14.849 12.843l.923 .383" />
        <path d="M9.305 10.547l-.923 -.383" />
        <path d="M9.305 12.843l-.923 .383" />
      </motion.g>
    </svg>
  );
}

/* 89. ShieldEllipsis — ShieldEllipsisIcon */
export function ShieldEllipsisIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 13c0 5 -3.5 7.5 -7.66 8.95a1 1 0 0 1 -.67 -.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1 -1c2 0 4.5 -1.2 6.24 -2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <motion.path
        d="M8 12h.01"
        initial={false}
        animate={active ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M12 12h.01"
        initial={false}
        animate={active ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.09, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M16 12h.01"
        initial={false}
        animate={active ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.18, ease: [0.45, 0, 0.55, 1] }}
      />
    </svg>
  );
}

/* 90. ShieldHalf — ShieldHalfIcon */
export function ShieldHalfIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M20 13c0 5 -3.5 7.5 -7.66 8.95a1 1 0 0 1 -.67 -.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1 -1c2 0 4.5 -1.2 6.24 -2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { scale: [1, 1.05, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M12 22V2"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 91. ShieldHouse — ShieldHouseIcon */
export function ShieldHouseIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 10.418V6a1 1 0 0 0 -1 -1c-2 0 -4.49 -1.19 -6.24 -2.72a1.17 1.17 0 0 0 -1.52 0C9.5 3.8 7 5 5 5a1 1 0 0 0 -1 1v7c0 4.602 2.67 7.1 6.037 8.603" />
      <motion.g
        style={pivot(18, 18.1)}
        initial={false}
        animate={active ? { scale: [1, 1.1, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M15 22a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 .445 -.832l3 -2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1 -1 1z" />
        <motion.path
          d="M18 22v-3"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.g>
    </svg>
  );
}

/* 92. ShieldKeyhole — ShieldKeyholeIcon */
export function ShieldKeyholeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 13c0 5 -3.5 7.5 -7.66 8.95a1 1 0 0 1 -.67 -.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1 -1c2 0 4.5 -1.2 6.24 -2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <motion.circle
        cx="12"
        cy="11"
        r="2"
        style={pivot(12, 11)}
        initial={false}
        animate={active ? { scale: [1, 1.18, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.7, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M12 13v3"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 93. ShieldMinus — ShieldMinusIcon */
export function ShieldMinusIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M20 13c0 5 -3.5 7.5 -7.66 8.95a1 1 0 0 1 -.67 -.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1 -1c2 0 4.5 -1.2 6.24 -2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { scale: [1, 1.04, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M9 12h6"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 94. ShieldOff — ShieldOffIcon */
export function ShieldOffIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 5a1 1 0 0 0 -1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67 .01c2.35 -.82 4.48 -1.97 5.9 -3.71" />
      <path d="M9.309 3.652A12.3 12.3 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a10 10 0 0 1 -.08 1.264" />
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 95. ShieldPlus — ShieldPlusIcon */
export function ShieldPlusIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 13c0 5 -3.5 7.5 -7.66 8.95a1 1 0 0 1 -.67 -.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1 -1c2 0 4.5 -1.2 6.24 -2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <motion.g
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.path
          d="M9 12h6"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M12 9v6"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.g>
    </svg>
  );
}

/* 96. ShieldQuestionMark — ShieldQuestionMarkIcon */
export function ShieldQuestionMarkIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 13c0 5 -3.5 7.5 -7.66 8.95a1 1 0 0 1 -.67 -.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1 -1c2 0 4.5 -1.2 6.24 -2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <motion.path
        d="M9 9.5a3 2.5 0 0 1 6 0c0 2 -2 2 -3 3.5"
        initial={false}
        animate={active ? { pathLength: [0.2, 1], y: [0, -0.8, 0] } : { pathLength: 1, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M12 17h.01"
        style={pivot(12, 17)}
        initial={false}
        animate={active ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.14, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 97. ShieldUser — ShieldUserIcon */
export function ShieldUserIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 13c0 5 -3.5 7.5 -7.66 8.95a1 1 0 0 1 -.67 -.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1 -1c2 0 4.5 -1.2 6.24 -2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <motion.circle
        cx="12"
        cy="11"
        r="4"
        style={pivot(12, 11)}
        initial={false}
        animate={active ? { y: [0, -1, 0], scale: [1, 1.06, 1] } : { y: 0, scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M6.376 18.91a6 6 0 0 1 11.249 .003"
        initial={false}
        animate={active ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 98. ShieldX — ShieldXIcon */
export function ShieldXIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 13c0 5 -3.5 7.5 -7.66 8.95a1 1 0 0 1 -.67 -.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1 -1c2 0 4.5 -1.2 6.24 -2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <motion.path
        d="M14.5 9.5l-5 5"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M9.5 9.5l5 5"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 99. ShipCargo — ShipCargoIcon */
export function ShipCargoIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.g
        style={pivot(12, 18)}
        initial={false}
        animate={active ? { rotate: [0, -3.5, 3, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 1.15, times: [0, 0.35, 0.72, 1], ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M12 15v-3" />
        <path d="M12 2v2" />
        <path d="M16.5 12V9a1 1 0 0 1 1 -1h1a1 1 0 0 0 1 -1V5a1 1 0 0 0 -1 -1h-13a1 1 0 0 0 -1 1v2a1 1 0 0 0 1 1h1a1 1 0 0 1 1 1v3" />
        <path d="M19.38 19c1.076 -1.815 1.636 -4.89 1.628 -6.008a1 1 0 0 0 -1 -.992H3.984a1 1 0 0 0 -1 .984c-.03 1.86 .97 5.621 2.826 7.776" />
      </motion.g>
      <motion.path
        d="M2 20c.6 .5 1.2 1 2.5 1c2.5 0 2.5 -2 5 -2c1.3 0 1.9 .5 2.5 1s1.2 1 2.5 1c2.5 0 2.5 -2 5 -2c1.3 0 1.9 .5 2.5 1"
        initial={false}
        animate={active ? { x: [0, 1.2, -1, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 1.15, times: [0, 0.35, 0.72, 1], ease: [0.45, 0, 0.55, 1] }}
      />
    </svg>
  );
}

/* 100. ShipWheel — ShipWheelIcon */
export function ShipWheelIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.g
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { rotate: [0, 45, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 1.05, ease: [0.45, 0, 0.55, 1] }}
      >
        <circle cx="12" cy="12" r="8" />
        <path d="M12 2v7.5" />
        <path d="M19 5l-5.23 5.23" />
        <path d="M22 12h-7.5" />
        <path d="M19 19l-5.23 -5.23" />
        <path d="M12 14.5V22" />
        <path d="M10.23 13.77L5 19" />
        <path d="M9.5 12H2" />
        <path d="M10.23 10.23L5 5" />
        <circle cx="12" cy="12" r="2.5" />
      </motion.g>
    </svg>
  );
}

export const ANIMATED_BATCH_4C_ITEMS: AnimatedBatch4CItem[] = [
  { id: "redo-dot", label: "Redo Dot", componentName: "RedoDotIcon", motionSpec: "Arc pathLength draw + dot pulse", category: "Batch 4C", Icon: RedoDotIcon },
  { id: "redo", label: "Redo", componentName: "RedoIcon", motionSpec: "Arc pathLength draw + head settle", category: "Batch 4C", Icon: RedoIcon },
  { id: "refresh-ccw", label: "Refresh Ccw", componentName: "RefreshCcwIcon", motionSpec: "Cohesive -120° detent around (12, 12)", category: "Batch 4C", Icon: RefreshCcwIcon },
  { id: "refresh-cw-off", label: "Refresh Cw Off", componentName: "RefreshCwOffIcon", motionSpec: "Arcs anchored + slash draw", category: "Batch 4C", Icon: RefreshCwOffIcon },
  { id: "refrigerator", label: "Refrigerator", componentName: "RefrigeratorIcon", motionSpec: "Body anchored + handle shift -1.2px", category: "Batch 4C", Icon: RefrigeratorIcon },
  { id: "regex", label: "Regex", componentName: "RegexIcon", motionSpec: "Asterisk 60° detent at (17, 8) + box pulse", category: "Batch 4C", Icon: RegexIcon },
  { id: "remove-formatting", label: "Remove Formatting", componentName: "RemoveFormattingIcon", motionSpec: "T anchored + sequential X draw", category: "Batch 4C", Icon: RemoveFormattingIcon },
  { id: "repeat1", label: "Repeat 1", componentName: "Repeat1Icon", motionSpec: "Dual loop trace + center '1' scale", category: "Batch 4C", Icon: Repeat1Icon },
  { id: "repeat2", label: "Repeat 2", componentName: "Repeat2Icon", motionSpec: "Dual vertical loop trace", category: "Batch 4C", Icon: Repeat2Icon },
  { id: "repeat-off", label: "Repeat Off", componentName: "RepeatOffIcon", motionSpec: "Tracks anchored + slash draw", category: "Batch 4C", Icon: RepeatOffIcon },
  { id: "replace-all", label: "Replace All", componentName: "ReplaceAllIcon", motionSpec: "Boxes anchored + arrow trace + box pulse", category: "Batch 4C", Icon: ReplaceAllIcon },
  { id: "reply-all", label: "Reply All", componentName: "ReplyAllIcon", motionSpec: "Staggered dual chevron glide -2.0px", category: "Batch 4C", Icon: ReplyAllIcon },
  { id: "ribbon", label: "Ribbon", componentName: "RibbonIcon", motionSpec: "Top loop pivot sway -8°/+5°", category: "Batch 4C", Icon: RibbonIcon },
  { id: "road", label: "Road", componentName: "RoadIcon", motionSpec: "Road anchored + staggered lane dash shift", category: "Batch 4C", Icon: RoadIcon },
  { id: "robot-arm", label: "Robot Arm", componentName: "RobotArmIcon", motionSpec: "Base anchored + forearm pivot -12° at (6, 7)", category: "Batch 4C", Icon: RobotArmIcon },
  { id: "robot-vacuum", label: "Robot Vacuum", componentName: "RobotVacuumIcon", motionSpec: "Glide x +1.8px + LED scale pulse", category: "Batch 4C", Icon: RobotVacuumIcon },
  { id: "rocket", label: "Rocket", componentName: "RocketIcon", motionSpec: "Diagonal launch (+2.2, -2.2) + flame pulse", category: "Batch 4C", Icon: RocketIcon },
  { id: "roller-coaster", label: "Roller Coaster", componentName: "RollerCoasterIcon", motionSpec: "Pillars anchored + track pathLength draw", category: "Batch 4C", Icon: RollerCoasterIcon },
  { id: "rose", label: "Rose", componentName: "RoseIcon", motionSpec: "Base pivot sway -6°/+4° + blossom pulse", category: "Batch 4C", Icon: RoseIcon },
  { id: "rotate3d", label: "Rotate 3d", componentName: "Rotate3dIcon", motionSpec: "Dual orbital ellipse trace", category: "Batch 4C", Icon: Rotate3dIcon },
  { id: "rotate-ccw-clock", label: "Rotate Ccw Clock", componentName: "RotateCcwClockIcon", motionSpec: "Arc pathLength trace + hand tick", category: "Batch 4C", Icon: RotateCcwClockIcon },
  { id: "rotate-ccw-key", label: "Rotate Ccw Key", componentName: "RotateCcwKeyIcon", motionSpec: "Arc trace + interior key scale", category: "Batch 4C", Icon: RotateCcwKeyIcon },
  { id: "rotate-ccw-square", label: "Rotate Ccw Square", componentName: "RotateCcwSquareIcon", motionSpec: "Square detent rotate -12° at (12, 12)", category: "Batch 4C", Icon: RotateCcwSquareIcon },
  { id: "rotate-cw-clock", label: "Rotate Cw Clock", componentName: "RotateCwClockIcon", motionSpec: "Arc pathLength trace + hand tick", category: "Batch 4C", Icon: RotateCwClockIcon },
  { id: "rotate-cw-square", label: "Rotate Cw Square", componentName: "RotateCwSquareIcon", motionSpec: "Frame anchored + CW arrow draw & nudge", category: "Batch 4C", Icon: RotateCwSquareIcon },
  { id: "route-arrow-right", label: "Route Arrow Right", componentName: "RouteArrowRightIcon", motionSpec: "Node anchored + route trace + head pop", category: "Batch 4C", Icon: RouteArrowRightIcon },
  { id: "route-off", label: "Route Off", componentName: "RouteOffIcon", motionSpec: "Route anchored + diagonal slash draw", category: "Batch 4C", Icon: RouteOffIcon },
  { id: "router", label: "Router", componentName: "RouterIcon", motionSpec: "Chassis anchored + staggered wifi arcs", category: "Batch 4C", Icon: RouterIcon },
  { id: "rows2-plus-bottom", label: "Rows 2 Plus Bottom", componentName: "Rows2PlusBottomIcon", motionSpec: "Grid anchored + upright + draw at (12, 19)", category: "Batch 4C", Icon: Rows2PlusBottomIcon },
  { id: "rows2-plus-top", label: "Rows 2 Plus Top", componentName: "Rows2PlusTopIcon", motionSpec: "Grid anchored + upright + draw at (12, 5)", category: "Batch 4C", Icon: Rows2PlusTopIcon },
  { id: "rows4", label: "Rows 4", componentName: "Rows4Icon", motionSpec: "Frame anchored + staggered 3-row draw", category: "Batch 4C", Icon: Rows4Icon },
  { id: "rugby-ball", label: "Rugby Ball", componentName: "RugbyBallIcon", motionSpec: "Center pivot wobble -12°/+8°", category: "Batch 4C", Icon: RugbyBallIcon },
  { id: "ruler-dimension-line", label: "Ruler Dimension Line", componentName: "RulerDimensionLineIcon", motionSpec: "Ruler anchored + dimension span draw", category: "Batch 4C", Icon: RulerDimensionLineIcon },
  { id: "ruler", label: "Ruler", componentName: "RulerIcon", motionSpec: "Center pivot tilt -12°/+4°", category: "Batch 4C", Icon: RulerIcon },
  { id: "russian-ruble", label: "Russian Ruble", componentName: "RussianRubleIcon", motionSpec: "Glyph draw + lower bar draw", category: "Batch 4C", Icon: RussianRubleIcon },
  { id: "sailboat", label: "Sailboat", componentName: "SailboatIcon", motionSpec: "Hull rock +6°/-4° + glide x +1.6px", category: "Batch 4C", Icon: SailboatIcon },
  { id: "salad", label: "Salad", componentName: "SaladIcon", motionSpec: "Bowl anchored + greens lift -1.8px", category: "Batch 4C", Icon: SaladIcon },
  { id: "satellite-dish", label: "Satellite Dish", componentName: "SatelliteDishIcon", motionSpec: "Dish anchored + staggered signal arcs", category: "Batch 4C", Icon: SatelliteDishIcon },
  { id: "satellite", label: "Satellite", componentName: "SatelliteIcon", motionSpec: "Craft drift (+1.2, -1.2) + signal pulse", category: "Batch 4C", Icon: SatelliteIcon },
  { id: "saudi-riyal", label: "Saudi Riyal", componentName: "SaudiRiyalIcon", motionSpec: "Stems anchored + staggered slash draw", category: "Batch 4C", Icon: SaudiRiyalIcon },
  { id: "save-all", label: "Save All", componentName: "SaveAllIcon", motionSpec: "Back disk anchored + front disk y +1.4px", category: "Batch 4C", Icon: SaveAllIcon },
  { id: "save-check", label: "Save Check", componentName: "SaveCheckIcon", motionSpec: "Disk anchored + check pathLength draw", category: "Batch 4C", Icon: SaveCheckIcon },
  { id: "save-off", label: "Save Off", componentName: "SaveOffIcon", motionSpec: "Disk anchored + diagonal slash draw", category: "Batch 4C", Icon: SaveOffIcon },
  { id: "save-pen", label: "Save Pen", componentName: "SavePenIcon", motionSpec: "Disk anchored + pen rock around (13, 21)", category: "Batch 4C", Icon: SavePenIcon },
  { id: "scale3d", label: "Scale 3d", componentName: "Scale3dIcon", motionSpec: "Diagonal draw + handle pulse", category: "Batch 4C", Icon: Scale3dIcon },
  { id: "scale", label: "Scale", componentName: "ScaleIcon", motionSpec: "Pillar anchored + beam tip -8°/+5°", category: "Batch 4C", Icon: ScaleIcon },
  { id: "scaling", label: "Scaling", componentName: "ScalingIcon", motionSpec: "Frame anchored + arrow glide (+1.5, -1.5)", category: "Batch 4C", Icon: ScalingIcon },
  { id: "scan-barcode", label: "Scan Barcode", componentName: "ScanBarcodeIcon", motionSpec: "Bars anchored + bracket scale 1.07", category: "Batch 4C", Icon: ScanBarcodeIcon },
  { id: "scan-box", label: "Scan Box", componentName: "ScanBoxIcon", motionSpec: "Box anchored + bracket scale 1.06", category: "Batch 4C", Icon: ScanBoxIcon },
  { id: "scan-eye", label: "Scan Eye", componentName: "ScanEyeIcon", motionSpec: "Frame breathe + vertical eye blink", category: "Batch 4C", Icon: ScanEyeIcon },
  { id: "scan-face", label: "Scan Face", componentName: "ScanFaceIcon", motionSpec: "Eyes scaleY [1,0.2,1] at (9,9) & (15,9) · smile pathLength [0.2,1] · frame anchored", category: "Batch 4C", Icon: ScanFaceIcon },
  { id: "scan-line", label: "Scan Line", componentName: "ScanLineIcon", motionSpec: "Scan bar y [0, -3.5, 3.5, 0] inside anchored corner brackets", category: "Batch 4C", Icon: ScanLineIcon },
  { id: "scan-qr-code", label: "Scan Qr Code", componentName: "ScanQrCodeIcon", motionSpec: "Finder rect scale [1,1.1,1] at (9.5,9.5) · data pathLength [0.2,1] · dot pulse", category: "Batch 4C", Icon: ScanQrCodeIcon },
  { id: "scan-search", label: "Scan Search", componentName: "ScanSearchIcon", motionSpec: "Lens+handle sweep x [0,1.2,-0.8,0] y [0,-0.8,1,0] inside anchored corners", category: "Batch 4C", Icon: ScanSearchIcon },
  { id: "scan-square", label: "Scan Square", componentName: "ScanSquareIcon", motionSpec: "Inner square scale [1,1.12,1] at (12,12) · corner brackets steady", category: "Batch 4C", Icon: ScanSquareIcon },
  { id: "scan-text", label: "Scan Text", componentName: "ScanTextIcon", motionSpec: "Lines y=8,12,16 sequential pathLength [0.15,1] stagger 0.08×base", category: "Batch 4C", Icon: ScanTextIcon },
  { id: "school", label: "School", componentName: "SchoolIcon", motionSpec: "Clock scale [1,1.15,1] at (12,9) · door pathLength [0.2,1] · roof y [0,-1,0]", category: "Batch 4C", Icon: SchoolIcon },
  { id: "scissors-line-dashed", label: "Scissors Line Dashed", componentName: "ScissorsLineDashedIcon", motionSpec: "Upper/lower blades rotate ±12° at (9.5,12) · cut dashes draw sequentially", category: "Batch 4C", Icon: ScissorsLineDashedIcon },
  { id: "scratch-blocks", label: "Scratch Blocks", componentName: "ScratchBlocksIcon", motionSpec: "Outer block y [0,-1.4,0] · seam pathLength [0.2,1]", category: "Batch 4C", Icon: ScratchBlocksIcon },
  { id: "screen-share", label: "Screen Share", componentName: "ScreenShareIcon", motionSpec: "Arrow x [0,1.5,0] y [0,-1.5,0] · monitor anchored", category: "Batch 4C", Icon: ScreenShareIcon },
  { id: "screen-share-off", label: "Screen Share Off", componentName: "ScreenShareOffIcon", motionSpec: "Upright X pathLength [0.15,1] sequential stagger 0.08×base · monitor anchored", category: "Batch 4C", Icon: ScreenShareOffIcon },
  { id: "screw", label: "Screw", componentName: "ScrewIcon", motionSpec: "Screw body x [0,-1.2,0] y [0,1.2,0] · threads draw in sequence", category: "Batch 4C", Icon: ScrewIcon },
  { id: "screwdriver", label: "Screwdriver", componentName: "ScrewdriverIcon", motionSpec: "Cohesive torque rotate [0, -14, 6, 0] around pivot(12,12)", category: "Batch 4C", Icon: ScrewdriverIcon },
  { id: "scroll", label: "Scroll", componentName: "ScrollIcon", motionSpec: "Back sheet pathLength [0.25,1] · rolled bottom settles y [0,0.8,0]", category: "Batch 4C", Icon: ScrollIcon },
  { id: "search-check", label: "Search Check", componentName: "SearchCheckIcon", motionSpec: "Lens+handle scale [1,1.05,1] at (12,12) · check pathLength [0,1]", category: "Batch 4C", Icon: SearchCheckIcon },
  { id: "search-code", label: "Search Code", componentName: "SearchCodeIcon", motionSpec: "Left chevron x [0,-1,0] · right chevron x [0,1,0] · lens anchored", category: "Batch 4C", Icon: SearchCodeIcon },
  { id: "search-exclamation-point", label: "Search Exclamation Point", componentName: "SearchExclamationPointIcon", motionSpec: "Lens pulse 1.05 · stem y [0,-1,0] & pathLength · dot opacity pulse", category: "Batch 4C", Icon: SearchExclamationPointIcon },
  { id: "search-plus", label: "Search Plus", componentName: "SearchPlusIcon", motionSpec: "Plus pathLength [0.2,1] staggered · scale [1,1.1,1] at (18,6) · lens anchored", category: "Batch 4C", Icon: SearchPlusIcon },
  { id: "search-slash", label: "Search Slash", componentName: "SearchSlashIcon", motionSpec: "Slash pathLength [0.1,1] · lens & handle anchored", category: "Batch 4C", Icon: SearchSlashIcon },
  { id: "search-sparkles", label: "Search Sparkles", componentName: "SearchSparklesIcon", motionSpec: "Sparkle 1 at (15,3) & Sparkle 2 at (19,8) staggered scale [1,1.25,1]", category: "Batch 4C", Icon: SearchSparklesIcon },
  { id: "search-x", label: "Search X", componentName: "SearchXIcon", motionSpec: "Upright X pathLength [0.15,1] staggered 0.09×base · lens anchored", category: "Batch 4C", Icon: SearchXIcon },
  { id: "send-horizontal", label: "Send Horizontal", componentName: "SendHorizontalIcon", motionSpec: "Plane + centerline glide x [0, 2.6, 0] smoothly along horizontal axis", category: "Batch 4C", Icon: SendHorizontalIcon },
  { id: "send-to-back", label: "Send To Back", componentName: "SendToBackIcon", motionSpec: "Connectors shift gently · corner squares anchored", category: "Batch 4C", Icon: SendToBackIcon },
  { id: "separator-horizontal", label: "Separator Horizontal", componentName: "SeparatorHorizontalIcon", motionSpec: "Top chevron y [0,-1.6,0] · bottom chevron y [0,1.6,0] · divider anchored", category: "Batch 4C", Icon: SeparatorHorizontalIcon },
  { id: "separator-vertical", label: "Separator Vertical", componentName: "SeparatorVerticalIcon", motionSpec: "Left chevron x [0,-1.6,0] · right chevron x [0,1.6,0] · divider anchored", category: "Batch 4C", Icon: SeparatorVerticalIcon },
  { id: "server-cog", label: "Server Cog", componentName: "ServerCogIcon", motionSpec: "Center cog rotate [0,45,0] around pivot(12,12) · status LEDs blink", category: "Batch 4C", Icon: ServerCogIcon },
  { id: "server-crash", label: "Server Crash", componentName: "ServerCrashIcon", motionSpec: "Fault bolt pathLength [0.15,1] · LEDs blink staggered", category: "Batch 4C", Icon: ServerCrashIcon },
  { id: "server-nas", label: "Server Nas", componentName: "ServerNasIcon", motionSpec: "Bay lines x=10,14,18 staggered scaleY [1,0.65,1] at baseline y=16 · LEDs blink", category: "Batch 4C", Icon: ServerNasIcon },
  { id: "server-plus", label: "Server Plus", componentName: "ServerPlusIcon", motionSpec: "Plus pathLength [0.2,1] staggered · scale [1,1.12,1] at (19,12) · LEDs blink", category: "Batch 4C", Icon: ServerPlusIcon },
  { id: "settings2", label: "Settings 2", componentName: "Settings2Icon", motionSpec: "Top knob x [0,3,0] · bottom knob x [0,-3,0] along anchored rails", category: "Batch 4C", Icon: Settings2Icon },
  { id: "shapes", label: "Shapes", componentName: "ShapesIcon", motionSpec: "Triangle (12,6.5), square (6.5,17.5), circle (17.5,17.5) staggered scale [1,1.12,1]", category: "Batch 4C", Icon: ShapesIcon },
  { id: "share2", label: "Share 2", componentName: "Share2Icon", motionSpec: "Source (6,12) pulse · branches pathLength [0.15,1] · target nodes pop staggered", category: "Batch 4C", Icon: Share2Icon },
  { id: "sheet", label: "Sheet", componentName: "SheetIcon", motionSpec: "Horizontal lines then vertical dividers pathLength [0.2,1] staggered", category: "Batch 4C", Icon: SheetIcon },
  { id: "shell", label: "Shell", componentName: "ShellIcon", motionSpec: "Spiral pathLength [0.25,1] · subtle scale [1,1.06,1] at (12,11)", category: "Batch 4C", Icon: ShellIcon },
  { id: "shelving-unit", label: "Shelving Unit", componentName: "ShelvingUnitIcon", motionSpec: "Upper box y [0,-1.4,0] · lower box y [0,-1.4,0] staggered · frame anchored", category: "Batch 4C", Icon: ShelvingUnitIcon },
  { id: "shield-ban", label: "Shield Ban", componentName: "ShieldBanIcon", motionSpec: "Shield scale [1,1.05,1] at (12,12) · slash pathLength [0.1,1]", category: "Batch 4C", Icon: ShieldBanIcon },
  { id: "shield-cog-corner", label: "Shield Cog Corner", componentName: "ShieldCogCornerIcon", motionSpec: "Corner cog rotate [0,45,0] around pivot(17.695,17.695) · shield anchored", category: "Batch 4C", Icon: ShieldCogCornerIcon },
  { id: "shield-cog", label: "Shield Cog", componentName: "ShieldCogIcon", motionSpec: "Interior cog rotate [0,45,0] around pivot(12.077,11.695) · shield anchored", category: "Batch 4C", Icon: ShieldCogIcon },
  { id: "shield-ellipsis", label: "Shield Ellipsis", componentName: "ShieldEllipsisIcon", motionSpec: "Dots x=8,12,16 y [0,-1.4,0] staggered 0.08×base · shield anchored", category: "Batch 4C", Icon: ShieldEllipsisIcon },
  { id: "shield-half", label: "Shield Half", componentName: "ShieldHalfIcon", motionSpec: "Shield scale [1,1.05,1] at (12,12) · divider pathLength [0.15,1]", category: "Batch 4C", Icon: ShieldHalfIcon },
  { id: "shield-house", label: "Shield House", componentName: "ShieldHouseIcon", motionSpec: "House badge scale [1,1.1,1] at (18,18) · door pathLength [0.2,1] · shield anchored", category: "Batch 4C", Icon: ShieldHouseIcon },
  { id: "shield-keyhole", label: "Shield Keyhole", componentName: "ShieldKeyholeIcon", motionSpec: "Keyhole circle scale [1,1.16,1] at (12,11) · slot pathLength [0.2,1]", category: "Batch 4C", Icon: ShieldKeyholeIcon },
  { id: "shield-minus", label: "Shield Minus", componentName: "ShieldMinusIcon", motionSpec: "Minus pathLength [0.15,1] · shield scale [1,1.04,1] at (12,12)", category: "Batch 4C", Icon: ShieldMinusIcon },
  { id: "shield-off", label: "Shield Off", componentName: "ShieldOffIcon", motionSpec: "Slash pathLength [0.1,1] · split shield halves steady", category: "Batch 4C", Icon: ShieldOffIcon },
  { id: "shield-plus", label: "Shield Plus", componentName: "ShieldPlusIcon", motionSpec: "Upright plus pathLength [0.2,1] staggered · scale [1,1.12,1] at (12,12)", category: "Batch 4C", Icon: ShieldPlusIcon },
  { id: "shield-question-mark", label: "Shield Question Mark", componentName: "ShieldQuestionMarkIcon", motionSpec: "Question curve pathLength [0.2,1] & y [0,-0.8,0] · dot scale [1,1.3,1]", category: "Batch 4C", Icon: ShieldQuestionMarkIcon },
  { id: "shield-user", label: "Shield User", componentName: "ShieldUserIcon", motionSpec: "Head y [0,-1,0] at (12,11) · shoulders pathLength [0.25,1]", category: "Batch 4C", Icon: ShieldUserIcon },
  { id: "shield-x", label: "Shield X", componentName: "ShieldXIcon", motionSpec: "Upright X pathLength [0.15,1] staggered 0.09×base · shield anchored", category: "Batch 4C", Icon: ShieldXIcon },
  { id: "ship-cargo", label: "Ship Cargo", componentName: "ShipCargoIcon", motionSpec: "Hull+deck rotate [0,-3.5,3,0] at (12,18) · wave x [0,1.4,-1,0]", category: "Batch 4C", Icon: ShipCargoIcon },
  { id: "ship-wheel", label: "Ship Wheel", componentName: "ShipWheelIcon", motionSpec: "Entire wheel rotate [0,45,0] around pivot(12,12)", category: "Batch 4C", Icon: ShipWheelIcon },
];
