"use client";

import { motion } from "framer-motion";
import type { ComponentType } from "react";
import {
  IconSvg,
  pivot,
  useMotionTokens,
  EASE_OUT_CURVE,
  EASE_IN_OUT_CURVE,
  INSTANT,
  DEFAULT_DURATION_MS,
  type AnimatedIconProps,
} from "../AnimatedIcons";

// Keep shared curve/instant tokens referenced cleanly if needed by future refinements
void EASE_OUT_CURVE;
void EASE_IN_OUT_CURVE;
void INSTANT;

export interface AnimatedBatch3DItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 3D";
  Icon: ComponentType<AnimatedIconProps>;
}

/* 1. ChartColumnBig — ChartColumnBigLu */
export function ChartColumnBigIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M3 3v16a2 2 0 0 0 2 2h16" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
      <rect width="4" height="12" x="15" y="5" rx="1" />
      <rect width="4" height="9" x="7" y="8" rx="1" />
    </IconSvg>
  );
}

/* 2. ChartColumnDecreasing — ChartColumnDecreasingLu */
export function ChartColumnDecreasingIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M13 17V9m5 8v-3M3 3v16a2 2 0 0 0 2 2h16M8 17V5" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 3. ChartColumnIncreasing — ChartColumnIncreasingLu */
export function ChartColumnIncreasingIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M13 17V9m5 8V5M3 3v16a2 2 0 0 0 2 2h16M8 17v-3" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 4. ChartColumnStacked — ChartColumnStackedLu */
export function ChartColumnStackedIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M11 13H7m12-4h-4M3 3v16a2 2 0 0 0 2 2h16" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
      <rect width="4" height="12" x="15" y="5" rx="1" />
      <rect width="4" height="9" x="7" y="8" rx="1" />
    </IconSvg>
  );
}

/* 5. ChartGantt — ChartGanttLu */
export function ChartGanttIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M10 6h8m-6 10h6M3 3v16a2 2 0 0 0 2 2h16M8 11h7" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 6. ChartLine — ChartLineLu */
export function ChartLineIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M3 3v16a2 2 0 0 0 2 2h16" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
      <motion.path d="m19 9l-5 5l-4-4l-3 3" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 7. ChartNoAxesColumn — ChartNoAxesColumnLu */
export function ChartNoAxesColumnIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M5 21v-6m7 6V3m7 18V9" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 8. ChartNoAxesColumnDecreasing — ChartNoAxesColumnDecreasingLu */
export function ChartNoAxesColumnDecreasingIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M5 21V3m7 18V9m7 12v-6" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 9. ChartNoAxesColumnIncreasing — ChartNoAxesColumnIncreasingLu */
export function ChartNoAxesColumnIncreasingIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M5 21v-6m7 6V9m7 12V3" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 10. ChartNoAxesCombined — ChartNoAxesCombinedLu */
export function ChartNoAxesCombinedIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M12 16v5m4-6.361V21m4-10.344V21m2-18l-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15m2 3.463V21m4-6.344V21" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 11. ChartNoAxesGantt — ChartNoAxesGanttLu */
export function ChartNoAxesGanttIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M6 5h12M4 12h10m-2 7h8" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 12. ChartQuadrant — ChartQuadrantLu */
export function ChartQuadrantIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M13 3v18M3 12h18M3 3v16a2 2 0 0 0 2 2h16" />
        <circle cx="17.5" cy="5.5" r=".5" fill="currentColor" />
        <circle cx="19.5" cy="16.5" r=".5" fill="currentColor" />
        <circle cx="7.5" cy="16.5" r=".5" fill="currentColor" />
        <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
      </motion.g>
    </IconSvg>
  );
}

/* 13. ChartScatter — ChartScatterLu */
export function ChartScatterIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
        <circle cx="18.5" cy="5.5" r=".5" fill="currentColor" />
        <circle cx="11.5" cy="11.5" r=".5" fill="currentColor" />
        <circle cx="7.5" cy="16.5" r=".5" fill="currentColor" />
        <circle cx="17.5" cy="14.5" r=".5" fill="currentColor" />
        <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      </motion.g>
    </IconSvg>
  );
}

/* 14. ChartSpline — ChartSplineLu */
export function ChartSplineIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M3 3v16a2 2 0 0 0 2 2h16" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
      <motion.path d="M7 16c.5-2 1.5-7 4-7c2 0 2 3 4 3c2.5 0 4.5-5 5-7" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 15. CheckLine — CheckLineLu */
export function CheckLineIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M20 4L9 15m12 4H3m6-4l-5-5" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 16. Cheese — CheeseLu */
export function CheeseIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M14 11a3 3 0 0 1-6 0a5 5 0 0 1 6 0" />
        <path d="M14.292 2.436a1.55 1.55 0 0 1 1.463-.088l.278.13A10.33 10.33 0 0 1 22 11v8a2 2 0 0 1-2 2h-1.75a.28.28 0 0 1-.265-.25a2 2 0 0 0-3.97 0a.28.28 0 0 1-.265.25H4a2 2 0 0 1-2-2v-.75a.28.28 0 0 1 .25-.265a2 2 0 0 0-.046-3.975a.21.21 0 0 1-.204-.214v-2.678a2 2 0 0 1 .952-1.703l6.062-3.732a.3.3 0 0 1 .27-.002A2.5 2.5 0 0 0 13 3.5l-.002-.104a.3.3 0 0 1 .122-.24zM22 11h-8m-6 0H2" />
      </motion.g>
    </IconSvg>
  );
}

/* 17. ChefHat — ChefHatLu */
export function ChefHatIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M10 11v5m4-5v5m-8-3.35c0-.457-.316-.844-.727-1.041A4 4 0 0 1 7.52 4.034a1.53 1.53 0 0 0 1.367-.547a4 4 0 0 1 6.225 0a1.53 1.53 0 0 0 1.367.547a4 4 0 0 1 2.248 7.575c-.411.197-.727.584-.727 1.04V19a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2zM6 16h12" />
      </motion.g>
    </IconSvg>
  );
}

/* 18. Cherry — CherryLu */
export function CherryIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="M2 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3c-2.5-2-5 .24-5 3m10 0a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3c-2.5-2-5 .24-5 3" />
        <path d="M7 14c3.22-2.91 4.29-8.75 5-12c1.66 2.38 4.94 9 5 12" />
        <path d="M22 9c-4.29 0-7.14-2.33-10-7c5.71 0 10 4.67 10 7" />
      </motion.g>
    </IconSvg>
  );
}

/* 19. ChessBishop — ChessBishopLu */
export function ChessBishopIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1zm10-2c1.5-.615 3-2.461 3-4.923C18 8.769 14.5 4.462 12 2C9.5 4.462 6 8.77 6 13.077C6 15.539 7.5 17.385 9 18m7-11l-2.5 2.5M9 2h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 20. ChessKnight — ChessKnightLu */
export function ChessKnightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1zm11.5-2c1-2 2.5-5 2.5-9a7 7 0 0 0-7-7H6.635a1 1 0 0 0-.768 1.64L7 5l-2.32 5.802a2 2 0 0 0 .95 2.526l2.87 1.456M15 5l1.425-1.425M17 8l1.53-1.53m-8.817 5.715L7 18" />
      </motion.g>
    </IconSvg>
  );
}

/* 21. ChessPawn — ChessPawnLu */
export function ChessPawnIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1zm9.5-10l1.5 8m-9-8h10m-9 8l1.5-8" />
        <circle cx="12" cy="6" r="4" />
      </motion.g>
    </IconSvg>
  );
}

/* 22. ChessQueen — ChessQueenLu */
export function ChessQueenIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="m10.68 5.499l-.996 4.982a.65.65 0 0 1-1.131.295L5.885 7.663M13.32 5.5l.995 4.98a.65.65 0 0 0 1.131.296l2.668-3.113m2.314 1.289L17.5 18M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zm2.5-2L3.571 8.952" />
        <circle cx="12" cy="4" r="2" />
        <circle cx="20" cy="7" r="2" />
        <circle cx="4" cy="7" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 23. ChessRook — ChessRookLu */
export function ChessRookIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1zm5-18v2m4-2v2m3 14l-1-9M6 2v5a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2M6 4h12M7 18l1-9" />
      </motion.g>
    </IconSvg>
  );
}

/* 24. ChevronFirst — ChevronFirstLu */
export function ChevronFirstIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? -2 : 0 }}
        transition={easeOut}
      >
        <path d="m17 18l-6-6l6-6M7 6v12" />
      </motion.g>
    </IconSvg>
  );
}

/* 25. ChevronLast — ChevronLastLu */
export function ChevronLastIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 2 : 0 }}
        transition={easeOut}
      >
        <path d="m7 18l6-6l-6-6m10 0v12" />
      </motion.g>
    </IconSvg>
  );
}

/* 26. ChevronsDownUp — ChevronsDownUpLu */
export function ChevronsDownUpIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -2 : 0 }}
        transition={easeOut}
      >
        <path d="m7 20l5-5l5 5M7 4l5 5l5-5" />
      </motion.g>
    </IconSvg>
  );
}

/* 27. ChevronsFromAxisDashedHorizontal — ChevronsFromAxisDashedHorizontalLu */
export function ChevronsFromAxisDashedHorizontalIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 2 : 0 }}
        transition={easeOut}
      >
        <path d="M10 12H8m8 0h-2m8 0h-2M4 12H2m6 5l4 4l4-4M8 7l4-4l4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 28. ChevronsFromAxisDashedVertical — ChevronsFromAxisDashedVerticalLu */
export function ChevronsFromAxisDashedVerticalIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -2 : 0 }}
        transition={easeOut}
      >
        <path d="M12 14v2m0 4v2m0-20v2m0 4v2m5-2l4 4l-4 4M7 8l-4 4l4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 29. ChevronsFromAxisHorizontal — ChevronsFromAxisHorizontalLu */
export function ChevronsFromAxisHorizontalIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 2 : 0 }}
        transition={easeOut}
      >
        <path d="M22 12H2m6 5l4 4l4-4M8 7l4-4l4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 30. ChevronsFromAxisVertical — ChevronsFromAxisVerticalLu */
export function ChevronsFromAxisVerticalIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -2 : 0 }}
        transition={easeOut}
      >
        <path d="M12 2v20m5-14l4 4l-4 4M7 8l-4 4l4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 31. ChevronsLeftRight — ChevronsLeftRightLu */
export function ChevronsLeftRightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 2 : 0 }}
        transition={easeOut}
      >
        <path d="m9 7l-5 5l5 5m6-10l5 5l-5 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 32. ChevronsLeftRightEllipsis — ChevronsLeftRightEllipsisLu */
export function ChevronsLeftRightEllipsisIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 2 : 0 }}
        transition={easeOut}
      >
        <path d="M12 12h.01M16 12h.01M17 7l5 5l-5 5M7 7l-5 5l5 5m1-5h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 33. ChevronsRightLeft — ChevronsRightLeftLu */
export function ChevronsRightLeftIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? -2 : 0 }}
        transition={easeOut}
      >
        <path d="m20 17l-5-5l5-5M4 17l5-5l-5-5" />
      </motion.g>
    </IconSvg>
  );
}

/* 34. ChevronsToAxisDashedHorizontal — ChevronsToAxisDashedHorizontalLu */
export function ChevronsToAxisDashedHorizontalIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 2 : 0 }}
        transition={easeOut}
      >
        <path d="M10 12H8m8 0h-2m2 9l-4-4l-4 4m8-18l-4 4l-4-4m14 9h-2M4 12H2" />
      </motion.g>
    </IconSvg>
  );
}

/* 35. ChevronsToAxisDashedVertical — ChevronsToAxisDashedVerticalLu */
export function ChevronsToAxisDashedVerticalIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -2 : 0 }}
        transition={easeOut}
      >
        <path d="M12 14v2m0 4v2m0-20v2m0 4v2m9-2l-4 4l4 4M3 8l4 4l-4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 36. ChevronsToAxisHorizontal — ChevronsToAxisHorizontalLu */
export function ChevronsToAxisHorizontalIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 2 : 0 }}
        transition={easeOut}
      >
        <path d="m16 21l-4-4l-4 4m8-18l-4 4l-4-4m14 9H2" />
      </motion.g>
    </IconSvg>
  );
}

/* 37. ChevronsToAxisVertical — ChevronsToAxisVerticalLu */
export function ChevronsToAxisVerticalIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -2 : 0 }}
        transition={easeOut}
      >
        <path d="M12 2v20m9-14l-4 4l4 4M3 8l4 4l-4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 38. ChevronsUpDown — ChevronsUpDownLu */
export function ChevronsUpDownIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -2 : 0 }}
        transition={easeOut}
      >
        <path d="m7 15l5 5l5-5M7 9l5-5l5 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 39. ChocolateBar — ChocolateBarLu */
export function ChocolateBarIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M12 2v10m5 0V4.4a.4.4 0 0 0-.4-.4A1.6 1.6 0 0 1 15 2.4a.4.4 0 0 0-.4-.4H9a2 2 0 0 0-2 2v8m-2 2a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1a2 2 0 0 1-.9-.203l-1.2-.594a2 2 0 0 0-1.8 0l-1.2.594a2 2 0 0 1-1.8 0l-1.2-.594a2 2 0 0 0-1.8 0l-1.2.594a2 2 0 0 1-.9.198A1 1 0 0 1 5 16z" />
        <path d="M7 16.748V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-3.252M7 7h10" />
      </motion.g>
    </IconSvg>
  );
}

/* 40. Church — ChurchLu */
export function ChurchIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M10 9h4m-2-2v5m2 9v-3a2 2 0 0 0-4 0v3" />
        <path d="m18 9l3.52 2.147a1 1 0 0 1 .48.854V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6.999a1 1 0 0 1 .48-.854L6 9" />
        <path d="M6 21V7a1 1 0 0 1 .376-.782l5-3.999a1 1 0 0 1 1.249.001l5 4A1 1 0 0 1 18 7v14" />
      </motion.g>
    </IconSvg>
  );
}

/* 41. CigaretteOff — CigaretteOffLu */
export function CigaretteOffIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="M12 12H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h13m2-8c0-2.5-2-2.5-2-5M2 2l20 20m-1-10a1 1 0 0 1 1 1v2a1 1 0 0 1-.5.866M22 8c0-2.5-2-2.5-2-5M7 12v4" />
      </motion.g>
    </IconSvg>
  );
}

/* 42. Cinema — CinemaLu */
export function CinemaIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="M14 22a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2M15.03 8.44a.65.65 0 0 1 0 1.12l-4.06 2.35a.64.64 0 0 1-.97-.56v-4.7a.647.647 0 0 1 .96-.56zM2 22a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2" />
        <rect width="20" height="14" x="2" y="2" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 43. Circle — CircleLu */
export function CircleIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 44. CircleArrowDown — CircleArrowDownLu */
export function CircleArrowDownIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? 2 : 0 }}
        transition={easeOut}
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v8m-4-4l4 4l4-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 45. CircleArrowDownLeftExit — CircleArrowDownLeftExitLu */
export function CircleArrowDownLeftExitIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? -1.8 : 0, y: active && !reduced ? 1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M2 12a10 10 0 1 1 10 10M2 22l10-10M8 22H2v-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 46. CircleArrowDownRightExit — CircleArrowDownRightExitLu */
export function CircleArrowDownRightExitIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 1.8 : 0, y: active && !reduced ? 1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M12 22a10 10 0 1 1 10-10m0 10L12 12m10 4v6h-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 47. CircleArrowRight — CircleArrowRightLu */
export function CircleArrowRightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 2 : 0 }}
        transition={easeOut}
      >
        <circle cx="12" cy="12" r="10" />
        <path d="m12 16l4-4l-4-4m-4 4h8" />
      </motion.g>
    </IconSvg>
  );
}

/* 48. CircleArrowUp — CircleArrowUpLu */
export function CircleArrowUpIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -2 : 0 }}
        transition={easeOut}
      >
        <circle cx="12" cy="12" r="10" />
        <path d="m16 12l-4-4l-4 4m4 4V8" />
      </motion.g>
    </IconSvg>
  );
}

/* 49. CircleArrowUpLeftExit — CircleArrowUpLeftExitLu */
export function CircleArrowUpLeftExitIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? -1.8 : 0, y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M2 8V2h6M2 2l10 10m0-10A10 10 0 1 1 2 12" />
      </motion.g>
    </IconSvg>
  );
}

/* 50. CircleArrowUpRightExit — CircleArrowUpRightExitLu */
export function CircleArrowUpRightExitIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 1.8 : 0, y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M22 12A10 10 0 1 1 12 2m10 0L12 12m4-10h6v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 51. CircleBounce — CircleBounceLu */
export function CircleBounceIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="M2 13c2.5.5 5 4 5 8c0-2.16 1.813-7.536 6-11.293" />
        <circle cx="19" cy="6" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 52. CircleCheckBig — CircleCheckBigLu */
export function CircleCheckBigIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M21.801 10A10 10 0 1 1 17 3.335" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
      <motion.path d="m9 11l3 3L22 4" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 53. CircleChevronDown — CircleChevronDownLu */
export function CircleChevronDownIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? 2 : 0 }}
        transition={easeOut}
      >
        <circle cx="12" cy="12" r="10" />
        <path d="m16 10l-4 4l-4-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 54. CircleChevronRight — CircleChevronRightLu */
export function CircleChevronRightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 2 : 0 }}
        transition={easeOut}
      >
        <circle cx="12" cy="12" r="10" />
        <path d="m10 8l4 4l-4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 55. CircleChevronUp — CircleChevronUpLu */
export function CircleChevronUpIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -2 : 0 }}
        transition={easeOut}
      >
        <circle cx="12" cy="12" r="10" />
        <path d="m8 14l4-4l4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 56. CircleChevronsDown — CircleChevronsDownLu */
export function CircleChevronsDownIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? 2 : 0 }}
        transition={easeOut}
      >
        <path d="m9 14l3 3l3-3M9 8l3 3l3-3" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 57. CircleChevronsLeft — CircleChevronsLeftLu */
export function CircleChevronsLeftIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? -2 : 0 }}
        transition={easeOut}
      >
        <path d="m10 9l-3 3l3 3m6-6l-3 3l3 3" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 58. CircleChevronsRight — CircleChevronsRightLu */
export function CircleChevronsRightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 2 : 0 }}
        transition={easeOut}
      >
        <path d="m14 15l3-3l-3-3m-6 6l3-3l-3-3" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 59. CircleChevronsUp — CircleChevronsUpLu */
export function CircleChevronsUpIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -2 : 0 }}
        transition={easeOut}
      >
        <path d="m15 10l-3-3l-3 3m6 6l-3-3l-3 3" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 60. CircleDashed — CircleDashedLu */
export function CircleDashedIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      >
        <path d="M10.1 2.182a10 10 0 0 1 3.8 0m0 19.636a10 10 0 0 1-3.8 0m7.509-18.097a10 10 0 0 1 2.69 2.7M2.182 13.9a10 10 0 0 1 0-3.8m18.097 7.509a10 10 0 0 1-2.7 2.69M21.818 10.1a10 10 0 0 1 0 3.8M3.721 6.391a10 10 0 0 1 2.7-2.69m-.03 16.578a10 10 0 0 1-2.69-2.7" />
      </motion.g>
    </IconSvg>
  );
}

/* 61. CircleDivide — CircleDivideLu */
export function CircleDivideIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M8 12h8m-4 4zm0-8z" />
      </motion.g>
    </IconSvg>
  );
}

/* 62. CircleDollarSign — CircleDollarSignLu */
export function CircleDollarSignIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8m4 2V6" />
      </motion.g>
    </IconSvg>
  );
}

/* 63. CircleDollarSignOff — CircleDollarSignOffLu */
export function CircleDollarSignOffIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="M12 18v-2m0-9.656V6m3.414 9.414A2 2 0 0 1 14 16H8m8-8h-2.344" />
        <path d="M19.071 19.071A1 1 0 0 1 4.93 4.93M2 2l20 20M8.357 2.687a10 10 0 0 1 12.956 12.956" />
        <path d="M8.586 8.586A2 2 0 0 0 10 12h2" />
      </motion.g>
    </IconSvg>
  );
}

/* 64. CircleDot — CircleDotLu */
export function CircleDotIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="12" r="1" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 65. CircleDotDashed — CircleDotDashedLu */
export function CircleDotDashedIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      >
        <path d="M10.1 2.18a9.9 9.9 0 0 1 3.8 0m3.7 1.53a10 10 0 0 1 2.69 2.7m1.53 3.69a9.9 9.9 0 0 1 0 3.8m-1.53 3.7a10 10 0 0 1-2.7 2.69m-3.69 1.53a9.9 9.9 0 0 1-3.8 0m-3.7-1.53a10 10 0 0 1-2.69-2.7M2.18 13.9a9.9 9.9 0 0 1 0-3.8m1.53-3.7a10 10 0 0 1 2.7-2.69" />
        <circle cx="12" cy="12" r="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 66. CircleEllipsis — CircleEllipsisLu */
export function CircleEllipsisIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M17 12h.01M12 12h.01M7 12h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 67. CircleEqual — CircleEqualLu */
export function CircleEqualIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M7 10h10M7 14h10" />
      </motion.g>
    </IconSvg>
  );
}

/* 68. CircleFadingArrowUp — CircleFadingArrowUpLu */
export function CircleFadingArrowUpIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M12 2a10 10 0 0 1 7.38 16.75M16 12l-4-4l-4 4m4 4V8m-9.5.875a10 10 0 0 0-.5 3M2.83 16a10 10 0 0 0 2.43 3.4M4.636 5.235a10 10 0 0 1 .891-.857M8.644 21.42a10 10 0 0 0 7.631-.38" />
      </motion.g>
    </IconSvg>
  );
}

/* 69. CircleFadingCheck — CircleFadingCheckLu */
export function CircleFadingCheckIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="M12 2a10 10 0 0 1 7.38 16.75" />
        <path d="m16 9l-5.5 5.5L8 12M2.5 8.875a10 10 0 0 0-.5 3M2.83 16a10 10 0 0 0 2.43 3.4M4.636 5.235a10 10 0 0 1 .891-.857M8.644 21.42a10 10 0 0 0 7.631-.38" />
      </motion.g>
    </IconSvg>
  );
}

/* 70. CircleFadingPlay — CircleFadingPlayLu */
export function CircleFadingPlayIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M12 2a10 10 0 0 1 7.38 16.75M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996zm-6.5-.128a10 10 0 0 0-.5 3M2.83 16a10 10 0 0 0 2.43 3.4M4.636 5.235a10 10 0 0 1 .891-.857M8.644 21.42a10 10 0 0 0 7.631-.38" />
      </motion.g>
    </IconSvg>
  );
}

/* 71. CircleFadingPlus — CircleFadingPlusLu */
export function CircleFadingPlusIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="M12 2a10 10 0 0 1 7.38 16.75M12 8v8m4-4H8M2.5 8.875a10 10 0 0 0-.5 3M2.83 16a10 10 0 0 0 2.43 3.4M4.636 5.235a10 10 0 0 1 .891-.857M8.644 21.42a10 10 0 0 0 7.631-.38" />
      </motion.g>
    </IconSvg>
  );
}

/* 72. CircleGauge — CircleGaugeLu */
export function CircleGaugeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="M15.6 2.7a10 10 0 1 0 5.7 5.7" />
        <circle cx="12" cy="12" r="2" />
        <path d="M13.4 10.6L19 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 73. CircleLetterA — CircleLetterALu */
export function CircleLetterAIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M15 14H9" />
        <circle cx="12" cy="12" r="10" />
        <path d="m8 16l3.453-7.648a.6.6 0 0 1 1.094 0L16 16" />
      </motion.g>
    </IconSvg>
  );
}

/* 74. CircleLetterB — CircleLetterBLu */
export function CircleLetterBIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M9 12h4.846a2.24 2.24 0 0 1 1.523.586a2 2 0 0 1 .001 2.828a2.24 2.24 0 0 1-1.524.586H9.5a.5.5 0 0 1-.5-.5v-7a.5.5 0 0 1 .5-.5H13a2 2 0 0 1 0 4" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 75. CircleLetterD — CircleLetterDLu */
export function CircleLetterDIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M12 8a4 4 0 0 1 0 8H9.412A.41.41 0 0 1 9 15.588V8.412A.41.41 0 0 1 9.412 8z" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 76. CircleLetterE — CircleLetterELu */
export function CircleLetterEIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M15 8H9.5a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .5.5H15m-6-4h4" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 77. CircleLetterF — CircleLetterFLu */
export function CircleLetterFIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M9 16V8.5a.5.5 0 0 1 .5-.5H15m-6 4h4" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 78. CircleLetterG — CircleLetterGLu */
export function CircleLetterGIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M12.5 12H15v2.268a.88.88 0 0 1-.263.65A4 4 0 1 1 12 8h2.5" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 79. CircleLetterH — CircleLetterHLu */
export function CircleLetterHIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M9 16V8m6 8V8m-6 4h6" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 80. CircleLetterI — CircleLetterILu */
export function CircleLetterIIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M12 16V8" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 81. CircleLetterK — CircleLetterKLu */
export function CircleLetterKIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M9 16V8m2 4l4 4m0-8l-6 6" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 82. CircleLetterL — CircleLetterLLu */
export function CircleLetterLIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M9 8v7.5a.5.5 0 0 0 .5.5H15" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 83. CircleLetterM — CircleLetterMLu */
export function CircleLetterMIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M8 16.001v-7.5a.5.5 0 0 1 .9-.3l2.7 3.599a.5.5 0 0 0 .8 0l2.7-3.6a.5.5 0 0 1 .9.3v7.501" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 84. CircleLetterN — CircleLetterNLu */
export function CircleLetterNIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M9 16V8.576a.496.496 0 0 1 .937-.243l4.126 7.43A.496.496 0 0 0 15 15.52V8" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 85. CircleLetterO — CircleLetterOLu */
export function CircleLetterOIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <circle cx="12" cy="12" r="4" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 86. CircleLetterP — CircleLetterPLu */
export function CircleLetterPIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 87. CircleLetterPOff — CircleLetterPOffLu */
export function CircleLetterPOffIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="M12 12h1a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V9m6.652 12.31A10 10 0 0 1 2.691 8.348M22 22L2 2" />
        <path d="M4.929 4.929a10 10 0 0 1 16.729 4.483a10 10 0 0 1-2.588 9.658M9 14.657V16" />
      </motion.g>
    </IconSvg>
  );
}

/* 88. CircleLetterR — CircleLetterRLu */
export function CircleLetterRIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="m11 12l4 4m-6-4h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 89. CircleLetterS — CircleLetterSLu */
export function CircleLetterSIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M14.5 8H11a2 2 0 1 0 0 4h2a2 2 0 1 1 0 4H9" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 90. CircleLetterT — CircleLetterTLu */
export function CircleLetterTIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M12 16V8M9 8h6" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 91. CircleLetterU — CircleLetterULu */
export function CircleLetterUIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M15 8v5a3 3 0 1 1-6 0V8" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 92. CircleLetterV — CircleLetterVLu */
export function CircleLetterVIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="m9 8l2.525 7.66a.5.5 0 0 0 .95 0L15 8" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 93. CircleLetterW — CircleLetterWLu */
export function CircleLetterWIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="m16 8l-1.591 7.598a.497.497 0 0 1-.97.038l-.96-3.276a.5.5 0 0 0-.959 0l-.96 3.276a.496.496 0 0 1-.969-.038L8 8" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 94. CircleLetterX — CircleLetterXLu */
export function CircleLetterXIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="m9 16l6-8M9 8l6 8" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 95. CircleLetterZ — CircleLetterZLu */
export function CircleLetterZIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M9 8h5.501a.5.5 0 0 1 .37.836L9.13 15.164A.5.5 0 0 0 9.5 16H15" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 96. CircleList — CircleListLu */
export function CircleListIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 12h4m-4 4h4m-4-8h4m-8 4h.01M8 16h.01M8 8h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 97. CircleMinus — CircleMinusLu */
export function CircleMinusIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M8 12h8" />
      </motion.g>
    </IconSvg>
  );
}

/* 98. CircleOff — CircleOffLu */
export function CircleOffIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="m2 2l20 20M8.35 2.69A10 10 0 0 1 21.3 15.65m-2.22 3.43A10 10 0 1 1 4.92 4.92" />
      </motion.g>
    </IconSvg>
  );
}

/* 99. CirclePause — CirclePauseLu */
export function CirclePauseIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M10 15V9m4 6V9" />
      </motion.g>
    </IconSvg>
  );
}

/* 100. CirclePercent — CirclePercentLu */
export function CirclePercentIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="12" r="10" />
        <path d="m15 9l-6 6m0-6h.01M15 15h.01" />
      </motion.g>
    </IconSvg>
  );
}

export const ANIMATED_BATCH_3D_ITEMS: AnimatedBatch3DItem[] = [
  {
    id: "chart-column-big",
    label: "Chart Column Big",
    componentName: "ChartColumnBigIcon",
    motionSpec: "Chart strokes draw cleanly in place with pathLength",
    category: "Batch 3D",
    Icon: ChartColumnBigIcon,
  },
  {
    id: "chart-column-decreasing",
    label: "Chart Column Decreasing",
    componentName: "ChartColumnDecreasingIcon",
    motionSpec: "Chart strokes draw cleanly in place with pathLength",
    category: "Batch 3D",
    Icon: ChartColumnDecreasingIcon,
  },
  {
    id: "chart-column-increasing",
    label: "Chart Column Increasing",
    componentName: "ChartColumnIncreasingIcon",
    motionSpec: "Chart strokes draw cleanly in place with pathLength",
    category: "Batch 3D",
    Icon: ChartColumnIncreasingIcon,
  },
  {
    id: "chart-column-stacked",
    label: "Chart Column Stacked",
    componentName: "ChartColumnStackedIcon",
    motionSpec: "Chart strokes draw cleanly in place with pathLength",
    category: "Batch 3D",
    Icon: ChartColumnStackedIcon,
  },
  {
    id: "chart-gantt",
    label: "Chart Gantt",
    componentName: "ChartGanttIcon",
    motionSpec: "Chart strokes draw cleanly in place with pathLength",
    category: "Batch 3D",
    Icon: ChartGanttIcon,
  },
  {
    id: "chart-line",
    label: "Chart Line",
    componentName: "ChartLineIcon",
    motionSpec: "Chart strokes draw cleanly in place with pathLength",
    category: "Batch 3D",
    Icon: ChartLineIcon,
  },
  {
    id: "chart-no-axes-column",
    label: "Chart No Axes Column",
    componentName: "ChartNoAxesColumnIcon",
    motionSpec: "Chart strokes draw cleanly in place with pathLength",
    category: "Batch 3D",
    Icon: ChartNoAxesColumnIcon,
  },
  {
    id: "chart-no-axes-column-decreasing",
    label: "Chart No Axes Column Decreasing",
    componentName: "ChartNoAxesColumnDecreasingIcon",
    motionSpec: "Chart strokes draw cleanly in place with pathLength",
    category: "Batch 3D",
    Icon: ChartNoAxesColumnDecreasingIcon,
  },
  {
    id: "chart-no-axes-column-increasing",
    label: "Chart No Axes Column Increasing",
    componentName: "ChartNoAxesColumnIncreasingIcon",
    motionSpec: "Chart strokes draw cleanly in place with pathLength",
    category: "Batch 3D",
    Icon: ChartNoAxesColumnIncreasingIcon,
  },
  {
    id: "chart-no-axes-combined",
    label: "Chart No Axes Combined",
    componentName: "ChartNoAxesCombinedIcon",
    motionSpec: "Chart strokes draw cleanly in place with pathLength",
    category: "Batch 3D",
    Icon: ChartNoAxesCombinedIcon,
  },
  {
    id: "chart-no-axes-gantt",
    label: "Chart No Axes Gantt",
    componentName: "ChartNoAxesGanttIcon",
    motionSpec: "Chart strokes draw cleanly in place with pathLength",
    category: "Batch 3D",
    Icon: ChartNoAxesGanttIcon,
  },
  {
    id: "chart-quadrant",
    label: "Chart Quadrant",
    componentName: "ChartQuadrantIcon",
    motionSpec: "Chart rises cleanly -1.8px keeping dots intact",
    category: "Batch 3D",
    Icon: ChartQuadrantIcon,
  },
  {
    id: "chart-scatter",
    label: "Chart Scatter",
    componentName: "ChartScatterIcon",
    motionSpec: "Chart rises cleanly -1.8px keeping dots intact",
    category: "Batch 3D",
    Icon: ChartScatterIcon,
  },
  {
    id: "chart-spline",
    label: "Chart Spline",
    componentName: "ChartSplineIcon",
    motionSpec: "Chart strokes draw cleanly in place with pathLength",
    category: "Batch 3D",
    Icon: ChartSplineIcon,
  },
  {
    id: "check-line",
    label: "Check Line",
    componentName: "CheckLineIcon",
    motionSpec: "Strokes draw cleanly in place with pathLength",
    category: "Batch 3D",
    Icon: CheckLineIcon,
  },
  {
    id: "cheese",
    label: "Cheese",
    componentName: "CheeseIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 3D",
    Icon: CheeseIcon,
  },
  {
    id: "chef-hat",
    label: "Chef Hat",
    componentName: "ChefHatIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 3D",
    Icon: ChefHatIcon,
  },
  {
    id: "cherry",
    label: "Cherry",
    componentName: "CherryIcon",
    motionSpec: "Restrained cohesive pulse 1.07× around center",
    category: "Batch 3D",
    Icon: CherryIcon,
  },
  {
    id: "chess-bishop",
    label: "Chess Bishop",
    componentName: "ChessBishopIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 3D",
    Icon: ChessBishopIcon,
  },
  {
    id: "chess-knight",
    label: "Chess Knight",
    componentName: "ChessKnightIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 3D",
    Icon: ChessKnightIcon,
  },
  {
    id: "chess-pawn",
    label: "Chess Pawn",
    componentName: "ChessPawnIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 3D",
    Icon: ChessPawnIcon,
  },
  {
    id: "chess-queen",
    label: "Chess Queen",
    componentName: "ChessQueenIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 3D",
    Icon: ChessQueenIcon,
  },
  {
    id: "chess-rook",
    label: "Chess Rook",
    componentName: "ChessRookIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 3D",
    Icon: ChessRookIcon,
  },
  {
    id: "chevron-first",
    label: "Chevron First",
    componentName: "ChevronFirstIcon",
    motionSpec: "Crisp horizontal glide -2.0px",
    category: "Batch 3D",
    Icon: ChevronFirstIcon,
  },
  {
    id: "chevron-last",
    label: "Chevron Last",
    componentName: "ChevronLastIcon",
    motionSpec: "Crisp horizontal glide +2.0px",
    category: "Batch 3D",
    Icon: ChevronLastIcon,
  },
  {
    id: "chevrons-down-up",
    label: "Chevrons Down Up",
    componentName: "ChevronsDownUpIcon",
    motionSpec: "Glides vertically -2.0px along axis",
    category: "Batch 3D",
    Icon: ChevronsDownUpIcon,
  },
  {
    id: "chevrons-from-axis-dashed-horizontal",
    label: "Chevrons From Axis Dashed Horizontal",
    componentName: "ChevronsFromAxisDashedHorizontalIcon",
    motionSpec: "Glides horizontally +2.0px along axis",
    category: "Batch 3D",
    Icon: ChevronsFromAxisDashedHorizontalIcon,
  },
  {
    id: "chevrons-from-axis-dashed-vertical",
    label: "Chevrons From Axis Dashed Vertical",
    componentName: "ChevronsFromAxisDashedVerticalIcon",
    motionSpec: "Glides vertically -2.0px along axis",
    category: "Batch 3D",
    Icon: ChevronsFromAxisDashedVerticalIcon,
  },
  {
    id: "chevrons-from-axis-horizontal",
    label: "Chevrons From Axis Horizontal",
    componentName: "ChevronsFromAxisHorizontalIcon",
    motionSpec: "Glides horizontally +2.0px along axis",
    category: "Batch 3D",
    Icon: ChevronsFromAxisHorizontalIcon,
  },
  {
    id: "chevrons-from-axis-vertical",
    label: "Chevrons From Axis Vertical",
    componentName: "ChevronsFromAxisVerticalIcon",
    motionSpec: "Glides vertically -2.0px along axis",
    category: "Batch 3D",
    Icon: ChevronsFromAxisVerticalIcon,
  },
  {
    id: "chevrons-left-right",
    label: "Chevrons Left Right",
    componentName: "ChevronsLeftRightIcon",
    motionSpec: "Crisp horizontal glide +2.0px",
    category: "Batch 3D",
    Icon: ChevronsLeftRightIcon,
  },
  {
    id: "chevrons-left-right-ellipsis",
    label: "Chevrons Left Right Ellipsis",
    componentName: "ChevronsLeftRightEllipsisIcon",
    motionSpec: "Crisp horizontal glide +2.0px",
    category: "Batch 3D",
    Icon: ChevronsLeftRightEllipsisIcon,
  },
  {
    id: "chevrons-right-left",
    label: "Chevrons Right Left",
    componentName: "ChevronsRightLeftIcon",
    motionSpec: "Crisp horizontal glide -2.0px",
    category: "Batch 3D",
    Icon: ChevronsRightLeftIcon,
  },
  {
    id: "chevrons-to-axis-dashed-horizontal",
    label: "Chevrons To Axis Dashed Horizontal",
    componentName: "ChevronsToAxisDashedHorizontalIcon",
    motionSpec: "Glides horizontally +2.0px along axis",
    category: "Batch 3D",
    Icon: ChevronsToAxisDashedHorizontalIcon,
  },
  {
    id: "chevrons-to-axis-dashed-vertical",
    label: "Chevrons To Axis Dashed Vertical",
    componentName: "ChevronsToAxisDashedVerticalIcon",
    motionSpec: "Glides vertically -2.0px along axis",
    category: "Batch 3D",
    Icon: ChevronsToAxisDashedVerticalIcon,
  },
  {
    id: "chevrons-to-axis-horizontal",
    label: "Chevrons To Axis Horizontal",
    componentName: "ChevronsToAxisHorizontalIcon",
    motionSpec: "Glides horizontally +2.0px along axis",
    category: "Batch 3D",
    Icon: ChevronsToAxisHorizontalIcon,
  },
  {
    id: "chevrons-to-axis-vertical",
    label: "Chevrons To Axis Vertical",
    componentName: "ChevronsToAxisVerticalIcon",
    motionSpec: "Glides vertically -2.0px along axis",
    category: "Batch 3D",
    Icon: ChevronsToAxisVerticalIcon,
  },
  {
    id: "chevrons-up-down",
    label: "Chevrons Up Down",
    componentName: "ChevronsUpDownIcon",
    motionSpec: "Glides vertically -2.0px along axis",
    category: "Batch 3D",
    Icon: ChevronsUpDownIcon,
  },
  {
    id: "chocolate-bar",
    label: "Chocolate Bar",
    componentName: "ChocolateBarIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 3D",
    Icon: ChocolateBarIcon,
  },
  {
    id: "church",
    label: "Church",
    componentName: "ChurchIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 3D",
    Icon: ChurchIcon,
  },
  {
    id: "cigarette-off",
    label: "Cigarette Off",
    componentName: "CigaretteOffIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3D",
    Icon: CigaretteOffIcon,
  },
  {
    id: "cinema",
    label: "Cinema",
    componentName: "CinemaIcon",
    motionSpec: "Restrained cohesive pulse 1.07× around center",
    category: "Batch 3D",
    Icon: CinemaIcon,
  },
  {
    id: "circle",
    label: "Circle",
    componentName: "CircleIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleIcon,
  },
  {
    id: "circle-arrow-down",
    label: "Circle Arrow Down",
    componentName: "CircleArrowDownIcon",
    motionSpec: "Glides down +2.0px along arrow vector",
    category: "Batch 3D",
    Icon: CircleArrowDownIcon,
  },
  {
    id: "circle-arrow-down-left-exit",
    label: "Circle Arrow Down Left Exit",
    componentName: "CircleArrowDownLeftExitIcon",
    motionSpec: "Cohesive glide (-1.8px, +1.8px) along exit vector",
    category: "Batch 3D",
    Icon: CircleArrowDownLeftExitIcon,
  },
  {
    id: "circle-arrow-down-right-exit",
    label: "Circle Arrow Down Right Exit",
    componentName: "CircleArrowDownRightExitIcon",
    motionSpec: "Cohesive glide (+1.8px, +1.8px) along exit vector",
    category: "Batch 3D",
    Icon: CircleArrowDownRightExitIcon,
  },
  {
    id: "circle-arrow-right",
    label: "Circle Arrow Right",
    componentName: "CircleArrowRightIcon",
    motionSpec: "Glides right +2.0px along arrow vector",
    category: "Batch 3D",
    Icon: CircleArrowRightIcon,
  },
  {
    id: "circle-arrow-up",
    label: "Circle Arrow Up",
    componentName: "CircleArrowUpIcon",
    motionSpec: "Glides up -2.0px along arrow vector",
    category: "Batch 3D",
    Icon: CircleArrowUpIcon,
  },
  {
    id: "circle-arrow-up-left-exit",
    label: "Circle Arrow Up Left Exit",
    componentName: "CircleArrowUpLeftExitIcon",
    motionSpec: "Cohesive glide (-1.8px, -1.8px) along exit vector",
    category: "Batch 3D",
    Icon: CircleArrowUpLeftExitIcon,
  },
  {
    id: "circle-arrow-up-right-exit",
    label: "Circle Arrow Up Right Exit",
    componentName: "CircleArrowUpRightExitIcon",
    motionSpec: "Cohesive glide (+1.8px, -1.8px) along exit vector",
    category: "Batch 3D",
    Icon: CircleArrowUpRightExitIcon,
  },
  {
    id: "circle-bounce",
    label: "Circle Bounce",
    componentName: "CircleBounceIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleBounceIcon,
  },
  {
    id: "circle-check-big",
    label: "Circle Check Big",
    componentName: "CircleCheckBigIcon",
    motionSpec: "Strokes draw cleanly in place with pathLength",
    category: "Batch 3D",
    Icon: CircleCheckBigIcon,
  },
  {
    id: "circle-chevron-down",
    label: "Circle Chevron Down",
    componentName: "CircleChevronDownIcon",
    motionSpec: "Glides down +2.0px along arrow vector",
    category: "Batch 3D",
    Icon: CircleChevronDownIcon,
  },
  {
    id: "circle-chevron-right",
    label: "Circle Chevron Right",
    componentName: "CircleChevronRightIcon",
    motionSpec: "Glides right +2.0px along arrow vector",
    category: "Batch 3D",
    Icon: CircleChevronRightIcon,
  },
  {
    id: "circle-chevron-up",
    label: "Circle Chevron Up",
    componentName: "CircleChevronUpIcon",
    motionSpec: "Glides up -2.0px along arrow vector",
    category: "Batch 3D",
    Icon: CircleChevronUpIcon,
  },
  {
    id: "circle-chevrons-down",
    label: "Circle Chevrons Down",
    componentName: "CircleChevronsDownIcon",
    motionSpec: "Glides down +2.0px along arrow vector",
    category: "Batch 3D",
    Icon: CircleChevronsDownIcon,
  },
  {
    id: "circle-chevrons-left",
    label: "Circle Chevrons Left",
    componentName: "CircleChevronsLeftIcon",
    motionSpec: "Glides left -2.0px along arrow vector",
    category: "Batch 3D",
    Icon: CircleChevronsLeftIcon,
  },
  {
    id: "circle-chevrons-right",
    label: "Circle Chevrons Right",
    componentName: "CircleChevronsRightIcon",
    motionSpec: "Glides right +2.0px along arrow vector",
    category: "Batch 3D",
    Icon: CircleChevronsRightIcon,
  },
  {
    id: "circle-chevrons-up",
    label: "Circle Chevrons Up",
    componentName: "CircleChevronsUpIcon",
    motionSpec: "Glides up -2.0px along arrow vector",
    category: "Batch 3D",
    Icon: CircleChevronsUpIcon,
  },
  {
    id: "circle-dashed",
    label: "Circle Dashed",
    componentName: "CircleDashedIcon",
    motionSpec: "Dashed ring turns 45° detent around center",
    category: "Batch 3D",
    Icon: CircleDashedIcon,
  },
  {
    id: "circle-divide",
    label: "Circle Divide",
    componentName: "CircleDivideIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleDivideIcon,
  },
  {
    id: "circle-dollar-sign",
    label: "Circle Dollar Sign",
    componentName: "CircleDollarSignIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleDollarSignIcon,
  },
  {
    id: "circle-dollar-sign-off",
    label: "Circle Dollar Sign Off",
    componentName: "CircleDollarSignOffIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleDollarSignOffIcon,
  },
  {
    id: "circle-dot",
    label: "Circle Dot",
    componentName: "CircleDotIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleDotIcon,
  },
  {
    id: "circle-dot-dashed",
    label: "Circle Dot Dashed",
    componentName: "CircleDotDashedIcon",
    motionSpec: "Dashed ring turns 45° detent around center",
    category: "Batch 3D",
    Icon: CircleDotDashedIcon,
  },
  {
    id: "circle-ellipsis",
    label: "Circle Ellipsis",
    componentName: "CircleEllipsisIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleEllipsisIcon,
  },
  {
    id: "circle-equal",
    label: "Circle Equal",
    componentName: "CircleEqualIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleEqualIcon,
  },
  {
    id: "circle-fading-arrow-up",
    label: "Circle Fading Arrow Up",
    componentName: "CircleFadingArrowUpIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleFadingArrowUpIcon,
  },
  {
    id: "circle-fading-check",
    label: "Circle Fading Check",
    componentName: "CircleFadingCheckIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleFadingCheckIcon,
  },
  {
    id: "circle-fading-play",
    label: "Circle Fading Play",
    componentName: "CircleFadingPlayIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleFadingPlayIcon,
  },
  {
    id: "circle-fading-plus",
    label: "Circle Fading Plus",
    componentName: "CircleFadingPlusIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleFadingPlusIcon,
  },
  {
    id: "circle-gauge",
    label: "Circle Gauge",
    componentName: "CircleGaugeIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleGaugeIcon,
  },
  {
    id: "circle-letter-a",
    label: "Circle Letter A",
    componentName: "CircleLetterAIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleLetterAIcon,
  },
  {
    id: "circle-letter-b",
    label: "Circle Letter B",
    componentName: "CircleLetterBIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleLetterBIcon,
  },
  {
    id: "circle-letter-d",
    label: "Circle Letter D",
    componentName: "CircleLetterDIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleLetterDIcon,
  },
  {
    id: "circle-letter-e",
    label: "Circle Letter E",
    componentName: "CircleLetterEIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleLetterEIcon,
  },
  {
    id: "circle-letter-f",
    label: "Circle Letter F",
    componentName: "CircleLetterFIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleLetterFIcon,
  },
  {
    id: "circle-letter-g",
    label: "Circle Letter G",
    componentName: "CircleLetterGIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleLetterGIcon,
  },
  {
    id: "circle-letter-h",
    label: "Circle Letter H",
    componentName: "CircleLetterHIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleLetterHIcon,
  },
  {
    id: "circle-letter-i",
    label: "Circle Letter I",
    componentName: "CircleLetterIIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleLetterIIcon,
  },
  {
    id: "circle-letter-k",
    label: "Circle Letter K",
    componentName: "CircleLetterKIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleLetterKIcon,
  },
  {
    id: "circle-letter-l",
    label: "Circle Letter L",
    componentName: "CircleLetterLIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleLetterLIcon,
  },
  {
    id: "circle-letter-m",
    label: "Circle Letter M",
    componentName: "CircleLetterMIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleLetterMIcon,
  },
  {
    id: "circle-letter-n",
    label: "Circle Letter N",
    componentName: "CircleLetterNIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleLetterNIcon,
  },
  {
    id: "circle-letter-o",
    label: "Circle Letter O",
    componentName: "CircleLetterOIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleLetterOIcon,
  },
  {
    id: "circle-letter-p",
    label: "Circle Letter P",
    componentName: "CircleLetterPIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleLetterPIcon,
  },
  {
    id: "circle-letter-p-off",
    label: "Circle Letter P Off",
    componentName: "CircleLetterPOffIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleLetterPOffIcon,
  },
  {
    id: "circle-letter-r",
    label: "Circle Letter R",
    componentName: "CircleLetterRIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleLetterRIcon,
  },
  {
    id: "circle-letter-s",
    label: "Circle Letter S",
    componentName: "CircleLetterSIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleLetterSIcon,
  },
  {
    id: "circle-letter-t",
    label: "Circle Letter T",
    componentName: "CircleLetterTIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleLetterTIcon,
  },
  {
    id: "circle-letter-u",
    label: "Circle Letter U",
    componentName: "CircleLetterUIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleLetterUIcon,
  },
  {
    id: "circle-letter-v",
    label: "Circle Letter V",
    componentName: "CircleLetterVIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleLetterVIcon,
  },
  {
    id: "circle-letter-w",
    label: "Circle Letter W",
    componentName: "CircleLetterWIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleLetterWIcon,
  },
  {
    id: "circle-letter-x",
    label: "Circle Letter X",
    componentName: "CircleLetterXIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleLetterXIcon,
  },
  {
    id: "circle-letter-z",
    label: "Circle Letter Z",
    componentName: "CircleLetterZIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleLetterZIcon,
  },
  {
    id: "circle-list",
    label: "Circle List",
    componentName: "CircleListIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleListIcon,
  },
  {
    id: "circle-minus",
    label: "Circle Minus",
    componentName: "CircleMinusIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleMinusIcon,
  },
  {
    id: "circle-off",
    label: "Circle Off",
    componentName: "CircleOffIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3D",
    Icon: CircleOffIcon,
  },
  {
    id: "circle-pause",
    label: "Circle Pause",
    componentName: "CirclePauseIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3D",
    Icon: CirclePauseIcon,
  },
  {
    id: "circle-percent",
    label: "Circle Percent",
    componentName: "CirclePercentIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3D",
    Icon: CirclePercentIcon,
  },
];
