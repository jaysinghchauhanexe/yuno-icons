"use client";

import { motion } from "framer-motion";
import { useId, type ReactElement } from "react";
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

const DEFAULT_SIZE = 28;
const DEFAULT_STROKE = 1.75;

export interface AnimatedBatch3DItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 3D";
  Icon: (props: AnimatedIconProps) => ReactElement;
}

/* 1. ChartColumnBig — ChartColumnBigIcon */
export function ChartColumnBigIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <motion.rect
        width="4"
        height="9"
        x="7"
        y="8"
        rx="1"
        initial={false}
        style={pivot(9, 17)}
        animate={active && !reduced ? { scaleY: [0.3, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      />
      <motion.rect
        width="4"
        height="12"
        x="15"
        y="5"
        rx="1"
        initial={false}
        style={pivot(17, 17)}
        animate={active && !reduced ? { scaleY: [0.3, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.85,
                delay: active ? baseSec * 0.12 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 2. ChartColumnDecreasing — ChartColumnDecreasingIcon */
export function ChartColumnDecreasingIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <motion.path
        d="M8 17V5"
        initial={false}
        style={pivot(8, 17)}
        animate={active && !reduced ? { scaleY: [0.28, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M13 17V9"
        initial={false}
        style={pivot(13, 17)}
        animate={active && !reduced ? { scaleY: [0.28, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.8,
                delay: active ? baseSec * 0.09 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M18 17v-3"
        initial={false}
        style={pivot(18, 17)}
        animate={active && !reduced ? { scaleY: [0.28, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.8,
                delay: active ? baseSec * 0.18 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 3. ChartColumnIncreasing — ChartColumnIncreasingIcon */
export function ChartColumnIncreasingIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <motion.path
        d="M8 17v-3"
        initial={false}
        style={pivot(8, 17)}
        animate={active && !reduced ? { scaleY: [0.28, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M13 17V9"
        initial={false}
        style={pivot(13, 17)}
        animate={active && !reduced ? { scaleY: [0.28, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.8,
                delay: active ? baseSec * 0.09 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M18 17V5"
        initial={false}
        style={pivot(18, 17)}
        animate={active && !reduced ? { scaleY: [0.28, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.8,
                delay: active ? baseSec * 0.18 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 4. ChartColumnStacked — ChartColumnStackedIcon */
export function ChartColumnStackedIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <motion.g
        initial={false}
        style={pivot(9, 17)}
        animate={active && !reduced ? { scaleY: [0.3, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      >
        <rect width="4" height="9" x="7" y="8" rx="1" />
        <path d="M11 13H7" />
      </motion.g>
      <motion.g
        initial={false}
        style={pivot(17, 17)}
        animate={active && !reduced ? { scaleY: [0.3, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.85,
                delay: active ? baseSec * 0.12 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      >
        <rect width="4" height="12" x="15" y="5" rx="1" />
        <path d="M19 9h-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 5. ChartGantt — ChartGanttIcon */
export function ChartGanttIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <motion.path
        d="M10 6h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.78, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M8 11h7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.78,
                delay: active ? baseSec * 0.1 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M12 16h6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.78,
                delay: active ? baseSec * 0.2 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 6. ChartLine — ChartLineIcon */
export function ChartLineIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <motion.path
        d="M7 13l3-3l4 4l5-5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.12, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 7. ChartNoAxesColumn — ChartNoAxesColumnIcon */
export function ChartNoAxesColumnIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M5 21v-6"
        initial={false}
        style={pivot(5, 21)}
        animate={active && !reduced ? { scaleY: [0.28, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 21V3"
        initial={false}
        style={pivot(12, 21)}
        animate={active && !reduced ? { scaleY: [0.28, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.8,
                delay: active ? baseSec * 0.09 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M19 21V9"
        initial={false}
        style={pivot(19, 21)}
        animate={active && !reduced ? { scaleY: [0.28, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.8,
                delay: active ? baseSec * 0.18 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 8. ChartNoAxesColumnDecreasing — ChartNoAxesColumnDecreasingIcon */
export function ChartNoAxesColumnDecreasingIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M5 21V3"
        initial={false}
        style={pivot(5, 21)}
        animate={active && !reduced ? { scaleY: [0.28, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 21V9"
        initial={false}
        style={pivot(12, 21)}
        animate={active && !reduced ? { scaleY: [0.28, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.8,
                delay: active ? baseSec * 0.09 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M19 21v-6"
        initial={false}
        style={pivot(19, 21)}
        animate={active && !reduced ? { scaleY: [0.28, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.8,
                delay: active ? baseSec * 0.18 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 9. ChartNoAxesColumnIncreasing — ChartNoAxesColumnIncreasingIcon */
export function ChartNoAxesColumnIncreasingIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M5 21v-6"
        initial={false}
        style={pivot(5, 21)}
        animate={active && !reduced ? { scaleY: [0.28, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 21V9"
        initial={false}
        style={pivot(12, 21)}
        animate={active && !reduced ? { scaleY: [0.28, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.8,
                delay: active ? baseSec * 0.09 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M19 21V3"
        initial={false}
        style={pivot(19, 21)}
        animate={active && !reduced ? { scaleY: [0.28, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.8,
                delay: active ? baseSec * 0.18 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 10. ChartNoAxesCombined — ChartNoAxesCombinedIcon */
export function ChartNoAxesCombinedIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M4 18.463V21"
        initial={false}
        style={pivot(4, 21)}
        animate={active && !reduced ? { scaleY: [0.25, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M8 14.656V21"
        initial={false}
        style={pivot(8, 21)}
        animate={active && !reduced ? { scaleY: [0.25, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.05 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M12 16v5"
        initial={false}
        style={pivot(12, 21)}
        animate={active && !reduced ? { scaleY: [0.25, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.1 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M16 14.639V21"
        initial={false}
        style={pivot(16, 21)}
        animate={active && !reduced ? { scaleY: [0.25, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.15 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M20 10.656V21"
        initial={false}
        style={pivot(20, 21)}
        animate={active && !reduced ? { scaleY: [0.25, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.2 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M2 15l6.647-6.646a.5.5 0 0 1 .707 0l3.292 3.292a.5.5 0 0 0 .708 0L22 3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.12, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 11. ChartNoAxesGantt — ChartNoAxesGanttIcon */
export function ChartNoAxesGanttIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M6 5h12"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.78, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M4 12h10"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.78,
                delay: active ? baseSec * 0.1 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M12 19h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.78,
                delay: active ? baseSec * 0.2 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 12. ChartQuadrant — ChartQuadrantIcon */
export function ChartQuadrantIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <motion.path
        d="M13 3v18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M3 12h18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.06 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.circle
        cx="7.5"
        cy="7.5"
        r=".5"
        fill="currentColor"
        initial={false}
        style={pivot(7.5, 7.5)}
        animate={active && !reduced ? { scale: [0.6, 1.45, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.78,
                times: [0, 0.5, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.circle
        cx="17.5"
        cy="5.5"
        r=".5"
        fill="currentColor"
        initial={false}
        style={pivot(17.5, 5.5)}
        animate={active && !reduced ? { scale: [0.6, 1.45, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.78,
                delay: active ? baseSec * 0.07 : 0,
                times: [0, 0.5, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.circle
        cx="7.5"
        cy="16.5"
        r=".5"
        fill="currentColor"
        initial={false}
        style={pivot(7.5, 16.5)}
        animate={active && !reduced ? { scale: [0.6, 1.45, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.78,
                delay: active ? baseSec * 0.14 : 0,
                times: [0, 0.5, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.circle
        cx="19.5"
        cy="16.5"
        r=".5"
        fill="currentColor"
        initial={false}
        style={pivot(19.5, 16.5)}
        animate={active && !reduced ? { scale: [0.6, 1.45, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.78,
                delay: active ? baseSec * 0.21 : 0,
                times: [0, 0.5, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 13. ChartScatter — ChartScatterIcon */
export function ChartScatterIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <motion.circle
        cx="7.5"
        cy="7.5"
        r=".5"
        fill="currentColor"
        initial={false}
        style={pivot(7.5, 7.5)}
        animate={active && !reduced ? { scale: [0.6, 1.5, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.75,
                times: [0, 0.5, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.circle
        cx="7.5"
        cy="16.5"
        r=".5"
        fill="currentColor"
        initial={false}
        style={pivot(7.5, 16.5)}
        animate={active && !reduced ? { scale: [0.6, 1.5, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.75,
                delay: active ? baseSec * 0.06 : 0,
                times: [0, 0.5, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.circle
        cx="11.5"
        cy="11.5"
        r=".5"
        fill="currentColor"
        initial={false}
        style={pivot(11.5, 11.5)}
        animate={active && !reduced ? { scale: [0.6, 1.5, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.75,
                delay: active ? baseSec * 0.12 : 0,
                times: [0, 0.5, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.circle
        cx="17.5"
        cy="14.5"
        r=".5"
        fill="currentColor"
        initial={false}
        style={pivot(17.5, 14.5)}
        animate={active && !reduced ? { scale: [0.6, 1.5, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.75,
                delay: active ? baseSec * 0.18 : 0,
                times: [0, 0.5, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.circle
        cx="18.5"
        cy="5.5"
        r=".5"
        fill="currentColor"
        initial={false}
        style={pivot(18.5, 5.5)}
        animate={active && !reduced ? { scale: [0.6, 1.5, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.75,
                delay: active ? baseSec * 0.24 : 0,
                times: [0, 0.5, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 14. ChartSpline — ChartSplineIcon */
export function ChartSplineIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <motion.path
        d="M7 16c.5-2 1.5-7 4-7c2 0 2 3 4 3c2.5 0 4.5-5 5-7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.12, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 15. CheckLine — CheckLineIcon */
export function CheckLineIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 19H3" />
      <motion.path
        d="M4 10l5 5L20 4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.12, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 16. Cheese — CheeseIcon */
export function CheeseIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(12, 21)}
        animate={
          active && !reduced
            ? { scaleY: [1, 0.93, 1], scaleX: [1, 1.03, 1] }
            : { scaleY: 1, scaleX: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.4, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M14.292 2.436a1.55 1.55 0 0 1 1.463-.088l.278.13A10.33 10.33 0 0 1 22 11v8a2 2 0 0 1-2 2h-1.75a.28.28 0 0 1-.265-.25a2 2 0 0 0-3.97 0a.28.28 0 0 1-.265.25H4a2 2 0 0 1-2-2v-.75a.28.28 0 0 1 .25-.265a2 2 0 0 0-.046-3.975a.21.21 0 0 1-.204-.214v-2.678a2 2 0 0 1 .952-1.703l6.062-3.732a.3.3 0 0 1 .27-.002A2.5 2.5 0 0 0 13 3.5l-.002-.104a.3.3 0 0 1 .122-.24z" />
        <path d="M22 11h-8" />
        <path d="M8 11H2" />
        <motion.path
          d="M14 11a3 3 0 0 1-6 0a5 5 0 0 1 6 0"
          initial={false}
          style={pivot(11, 11)}
          animate={active && !reduced ? { scale: [1, 1.16, 1] } : { scale: 1 }}
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.9,
                  times: [0, 0.45, 1],
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 17. ChefHat — ChefHatIcon */
export function ChefHatIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(12, 19)}
        animate={active && !reduced ? { rotate: [0, -7, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M6 12.65c0-.457-.316-.844-.727-1.041A4 4 0 0 1 7.52 4.034a1.53 1.53 0 0 0 1.367-.547a4 4 0 0 1 6.225 0a1.53 1.53 0 0 0 1.367.547a4 4 0 0 1 2.248 7.575c-.411.197-.727.584-.727 1.04V19a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" />
        <path d="M6 16h12" />
        <motion.path
          d="M10 11v5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }
          }
        />
        <motion.path
          d="M14 11v5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.72,
                  delay: active ? baseSec * 0.1 : 0,
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 18. Cherry — CherryIcon */
export function CherryIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M22 9c-4.29 0-7.14-2.33-10-7c5.71 0 10 4.67 10 7"
        initial={false}
        style={pivot(12, 2)}
        animate={active && !reduced ? { rotate: [0, 7, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.g
        initial={false}
        style={pivot(12, 2)}
        animate={active && !reduced ? { rotate: [0, -8, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M7 14c3.22-2.91 4.29-8.75 5-12c1.66 2.38 4.94 9 5 12" />
        <path d="M2 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3c-2.5-2-5 .24-5 3" />
        <path d="M12 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3c-2.5-2-5 .24-5 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 19. ChessBishop — ChessBishopIcon */
export function ChessBishopIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
      <motion.g
        initial={false}
        style={pivot(12, 18)}
        animate={active && !reduced ? { rotate: [0, 8, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M15 18c1.5-.615 3-2.461 3-4.923C18 8.769 14.5 4.462 12 2C9.5 4.462 6 8.77 6 13.077C6 15.539 7.5 17.385 9 18" />
        <path d="M9 2h6" />
        <motion.path
          d="M16 7l-2.5 2.5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 20. ChessKnight — ChessKnightIcon */
export function ChessKnightIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
      <motion.g
        initial={false}
        style={pivot(12, 18)}
        animate={active && !reduced ? { rotate: [0, -9, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.44, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M16.5 18c1-2 2.5-5 2.5-9a7 7 0 0 0-7-7H6.635a1 1 0 0 0-.768 1.64L7 5l-2.32 5.802a2 2 0 0 0 .95 2.526l2.87 1.456" />
        <path d="M9.713 12.185L7 18" />
        <motion.path
          d="M15 5l1.425-1.425"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.68, ease: EASE_OUT_CURVE }
          }
        />
        <motion.path
          d="M17 8l1.53-1.53"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.68,
                  delay: active ? baseSec * 0.1 : 0,
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 21. ChessPawn — ChessPawnIcon */
export function ChessPawnIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
      <motion.g
        initial={false}
        style={pivot(12, 18)}
        animate={active && !reduced ? { rotate: [0, 8, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M14.5 10l1.5 8" />
        <path d="M7 10h10" />
        <path d="M8 18l1.5-8" />
        <motion.circle
          cx="12"
          cy="6"
          r="4"
          initial={false}
          style={pivot(12, 6)}
          animate={active && !reduced ? { scale: [1, 1.09, 1] } : { scale: 1 }}
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.9,
                  times: [0, 0.45, 1],
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 22. ChessQueen — ChessQueenIcon */
export function ChessQueenIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
      <path d="M6.5 18L3.571 8.952" />
      <path d="M20.428 8.952L17.5 18" />
      <path d="M10.68 5.499l-.996 4.982a.65.65 0 0 1-1.131.295L5.885 7.663" />
      <path d="M13.32 5.5l.995 4.98a.65.65 0 0 0 1.131.296l2.668-3.113" />
      <motion.circle
        cx="4"
        cy="7"
        r="2"
        initial={false}
        style={pivot(4, 7)}
        animate={active && !reduced ? { scale: [1, 1.28, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.78,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.circle
        cx="12"
        cy="4"
        r="2"
        initial={false}
        style={pivot(12, 4)}
        animate={active && !reduced ? { scale: [1, 1.28, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.78,
                delay: active ? baseSec * 0.1 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.circle
        cx="20"
        cy="7"
        r="2"
        initial={false}
        style={pivot(20, 7)}
        animate={active && !reduced ? { scale: [1, 1.28, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.78,
                delay: active ? baseSec * 0.2 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 23. ChessRook — ChessRookIcon */
export function ChessRookIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
      <motion.g
        initial={false}
        style={pivot(12, 18)}
        animate={active && !reduced ? { scaleY: [1, 0.9, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.42, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M7 18l1-9" />
        <path d="M17 18l-1-9" />
        <path d="M6 2v5a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2" />
        <path d="M6 4h12" />
        <motion.path
          d="M10 2v2"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.68, ease: EASE_OUT_CURVE }
          }
        />
        <motion.path
          d="M14 2v2"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.68,
                  delay: active ? baseSec * 0.1 : 0,
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 24. ChevronFirst — ChevronFirstIcon */
export function ChevronFirstIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M7 6v12"
        initial={false}
        style={pivot(7, 12)}
        animate={active && !reduced ? { scaleY: [1, 1.08, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="m17 18l-6-6l6-6"
        initial={false}
        animate={active && !reduced ? { x: [0, -2.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 25. ChevronLast — ChevronLastIcon */
export function ChevronLastIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M17 6v12"
        initial={false}
        style={pivot(17, 12)}
        animate={active && !reduced ? { scaleY: [1, 1.08, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="m7 18l6-6l-6-6"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 26. ChevronsDownUp — ChevronsDownUpIcon */
export function ChevronsDownUpIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const glide = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M7 4l5 5l5 -5"
        initial={false}
        animate={active && !reduced ? { y: [0, 2, 0] } : { y: 0 }}
        transition={glide}
      />
      <motion.path
        d="M7 20l5 -5l5 5"
        initial={false}
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={glide}
      />
    </IconSvg>
  );
}

/* 27. ChevronsFromAxisDashedHorizontal — ChevronsFromAxisDashedHorizontalIcon */
export function ChevronsFromAxisDashedHorizontalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const glide = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10 12H8m8 0h-2m8 0h-2M4 12H2" />
      <motion.path
        d="M8 7l4 -4l4 4"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={glide}
      />
      <motion.path
        d="M8 17l4 4l4 -4"
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={glide}
      />
    </IconSvg>
  );
}

/* 28. ChevronsFromAxisDashedVertical — ChevronsFromAxisDashedVerticalIcon */
export function ChevronsFromAxisDashedVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const glide = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 14v2m0 4v2m0-20v2m0 4v2" />
      <motion.path
        d="M7 8l-4 4l4 4"
        initial={false}
        animate={active && !reduced ? { x: [0, -2.2, 0] } : { x: 0 }}
        transition={glide}
      />
      <motion.path
        d="M17 8l4 4l-4 4"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={glide}
      />
    </IconSvg>
  );
}

/* 29. ChevronsFromAxisHorizontal — ChevronsFromAxisHorizontalIcon */
export function ChevronsFromAxisHorizontalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const glide = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 12H2" />
      <motion.path
        d="M8 7l4 -4l4 4"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={glide}
      />
      <motion.path
        d="M8 17l4 4l4 -4"
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={glide}
      />
    </IconSvg>
  );
}

/* 30. ChevronsFromAxisVertical — ChevronsFromAxisVerticalIcon */
export function ChevronsFromAxisVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const glide = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 2v20" />
      <motion.path
        d="M7 8l-4 4l4 4"
        initial={false}
        animate={active && !reduced ? { x: [0, -2.2, 0] } : { x: 0 }}
        transition={glide}
      />
      <motion.path
        d="M17 8l4 4l-4 4"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={glide}
      />
    </IconSvg>
  );
}

/* 31. ChevronsLeftRight — ChevronsLeftRightIcon */
export function ChevronsLeftRightIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const glide = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M9 7l-5 5l5 5"
        initial={false}
        animate={active && !reduced ? { x: [0, -2.2, 0] } : { x: 0 }}
        transition={glide}
      />
      <motion.path
        d="M15 7l5 5l-5 5"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={glide}
      />
    </IconSvg>
  );
}

/* 32. ChevronsLeftRightEllipsis — ChevronsLeftRightEllipsisIcon */
export function ChevronsLeftRightEllipsisIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const bracketGlide = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M7 7l-5 5l5 5"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.6, 0] } : { x: 0 }}
        transition={bracketGlide}
      />
      <motion.path
        d="M17 7l5 5l-5 5"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.6, 0] } : { x: 0 }}
        transition={bracketGlide}
      />
      <motion.path
        d="M8 12h.01"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 12h.01"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.14 : 0,
                times: [0, 0.5, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M16 12h.01"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.28 : 0,
                times: [0, 0.5, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 33. ChevronsRightLeft — ChevronsRightLeftIcon */
export function ChevronsRightLeftIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const glide = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M4 17l5 -5l-5 -5"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={glide}
      />
      <motion.path
        d="M20 17l-5 -5l5 -5"
        initial={false}
        animate={active && !reduced ? { x: [0, -2.2, 0] } : { x: 0 }}
        transition={glide}
      />
    </IconSvg>
  );
}

/* 34. ChevronsToAxisDashedHorizontal — ChevronsToAxisDashedHorizontalIcon */
export function ChevronsToAxisDashedHorizontalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const glide = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10 12H8M16 12h-2M22 12h-2M4 12H2" />
      <motion.path
        d="M16 3l-4 4l-4 -4"
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={glide}
      />
      <motion.path
        d="M16 21l-4 -4l-4 4"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={glide}
      />
    </IconSvg>
  );
}

/* 35. ChevronsToAxisDashedVertical — ChevronsToAxisDashedVerticalIcon */
export function ChevronsToAxisDashedVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const glide = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 14v2m0 4v2m0-20v2m0 4v2" />
      <motion.path
        d="M3 8l4 4l-4 4"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={glide}
      />
      <motion.path
        d="M21 8l-4 4l4 4"
        initial={false}
        animate={active && !reduced ? { x: [0, -2.2, 0] } : { x: 0 }}
        transition={glide}
      />
    </IconSvg>
  );
}

/* 36. ChevronsToAxisHorizontal — ChevronsToAxisHorizontalIcon */
export function ChevronsToAxisHorizontalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const glide = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 12H2" />
      <motion.path
        d="M16 3l-4 4l-4 -4"
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={glide}
      />
      <motion.path
        d="M16 21l-4 -4l-4 4"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={glide}
      />
    </IconSvg>
  );
}

/* 37. ChevronsToAxisVertical — ChevronsToAxisVerticalIcon */
export function ChevronsToAxisVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const glide = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 2v20" />
      <motion.path
        d="M3 8l4 4l-4 4"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={glide}
      />
      <motion.path
        d="M21 8l-4 4l4 4"
        initial={false}
        animate={active && !reduced ? { x: [0, -2.2, 0] } : { x: 0 }}
        transition={glide}
      />
    </IconSvg>
  );
}

/* 38. ChevronsUpDown — ChevronsUpDownIcon */
export function ChevronsUpDownIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const glide = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M7 9l5 -5l5 5"
        initial={false}
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={glide}
      />
      <motion.path
        d="M7 15l5 5l5 -5"
        initial={false}
        animate={active && !reduced ? { y: [0, 2, 0] } : { y: 0 }}
        transition={glide}
      />
    </IconSvg>
  );
}

/* 39. ChocolateBar — ChocolateBarIcon */
export function ChocolateBarIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const clipId = useId();
  const { reduced, baseSec } = useMotionTokens(duration);
  const beat = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width="24" height="12.5" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <motion.g
          initial={false}
          animate={active && !reduced ? { y: [0, 1.8, 0] } : { y: 0 }}
          transition={beat}
        >
          <path d="M12 2v10" />
          <path d="M17 12V4.4a.4 .4 0 0 0 -.4 -.4A1.6 1.6 0 0 1 15 2.4a.4 .4 0 0 0 -.4 -.4H9a2 2 0 0 0 -2 2v8" />
          <path d="M7 7h10" />
        </motion.g>
      </g>
      <motion.path
        d="M5 14a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v2a1 1 0 0 1 -1 1a2 2 0 0 1 -.9 -.203l-1.2 -.594a2 2 0 0 0 -1.8 0l-1.2 .594a2 2 0 0 1 -1.8 0l-1.2 -.594a2 2 0 0 0 -1.8 0l-1.2 .594a2 2 0 0 1 -.9 .198A1 1 0 0 1 5 16z"
        initial={false}
        style={pivot(12, 14.5)}
        animate={active && !reduced ? { scaleX: [1, 1.04, 1] } : { scaleX: 1 }}
        transition={beat}
      />
      <path d="M7 16.748V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2 -2v-3.252" />
    </IconSvg>
  );
}

/* 40. Church — ChurchIcon */
export function ChurchIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="m18 9l3.52 2.147a1 1 0 0 1 .48.854V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6.999a1 1 0 0 1 .48-.854L6 9" />
      <path d="M6 21V7a1 1 0 0 1 .376-.782l5-3.999a1 1 0 0 1 1.249.001l5 4A1 1 0 0 1 18 7v14" />
      <motion.path
        d="M12 7v5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M10 9h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M14 21v-3a2 2 0 0 0 -4 0v3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 41. CigaretteOff — CigaretteOffIcon */
export function CigaretteOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ opacity: active && !reduced ? 0.78 : 1 }}
        transition={easeOut}
      >
        <path d="M12 12H3a1 1 0 0 0 -1 1v2a1 1 0 0 0 1 1h13" />
        <path d="M18 8c0 -2.5 -2 -2.5 -2 -5" />
        <path d="M21 12a1 1 0 0 1 1 1v2a1 1 0 0 1 -.5 .866" />
        <path d="M22 8c0 -2.5 -2 -2.5 -2 -5" />
        <path d="M7 12v4" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 42. Cinema — CinemaIcon */
export function CinemaIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="20" height="14" x="2" y="2" rx="2" />
      <path d="M14 22a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2M2 22a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2" />
      <motion.path
        d="M15.03 8.44a.65 .65 0 0 1 0 1.12l-4.06 2.35a.64 .64 0 0 1 -.97 -.56v-4.7a.647 .647 0 0 1 .96 -.56z"
        initial={false}
        style={pivot(12, 9)}
        animate={
          active && !reduced
            ? { x: [0, 1.1, 0], scale: [1, 1.1, 1] }
            : { x: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 43. Circle — CircleIcon */
export function CircleIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.circle
        cx="12"
        cy="12"
        r="10"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 44. CircleArrowDown — CircleArrowDownIcon */
export function CircleArrowDownIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M12 8v8m-4-4l4 4l4-4"
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 45. CircleArrowDownLeftExit — CircleArrowDownLeftExitIcon */
export function CircleArrowDownLeftExitIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 12a10 10 0 1 1 10 10" />
      <motion.g
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, -2.4, 0], y: [0, 2.4, 0] }
            : { x: 0, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M2 22l10 -10" />
        <path d="M8 22H2v-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 46. CircleArrowDownRightExit — CircleArrowDownRightExitIcon */
export function CircleArrowDownRightExitIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 22a10 10 0 1 1 10 -10" />
      <motion.g
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, 2.4, 0], y: [0, 2.4, 0] }
            : { x: 0, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M22 22L12 12" />
        <path d="M22 16v6h-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 47. CircleArrowRight — CircleArrowRightIcon */
export function CircleArrowRightIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="m12 16l4-4l-4-4m-4 4h8"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 48. CircleArrowUp — CircleArrowUpIcon */
export function CircleArrowUpIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="m16 12l-4-4l-4 4m4 4V8"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 49. CircleArrowUpLeftExit — CircleArrowUpLeftExitIcon */
export function CircleArrowUpLeftExitIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 2A10 10 0 1 1 2 12" />
      <motion.g
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, -2.4, 0], y: [0, -2.4, 0] }
            : { x: 0, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M2 8V2h6" />
        <path d="M2 2l10 10" />
      </motion.g>
    </IconSvg>
  );
}

/* 50. CircleArrowUpRightExit — CircleArrowUpRightExitIcon */
export function CircleArrowUpRightExitIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 12A10 10 0 1 1 12 2" />
      <motion.g
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, 2.4, 0], y: [0, -2.4, 0] }
            : { x: 0, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M22 2L12 12" />
        <path d="M16 2h6v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 51. CircleBounce — CircleBounceIcon */
export function CircleBounceIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M2 13c2.5.5 5 4 5 8c0-2.16 1.813-7.536 6-11.293"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.circle
        cx="19"
        cy="6"
        r="3"
        initial={false}
        style={pivot(19, 6)}
        animate={
          active && !reduced
            ? { y: [0, -2.4, 0.7, 0], scaleY: [1, 1.06, 0.9, 1], scaleX: [1, 0.96, 1.08, 1] }
            : { y: 0, scaleY: 1, scaleX: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.42, 0.76, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 52. CircleCheckBig — CircleCheckBigIcon */
export function CircleCheckBigIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21.801 10A10 10 0 1 1 17 3.335" />
      <motion.path
        d="m9 11l3 3L22 4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 53. CircleChevronDown — CircleChevronDownIcon */
export function CircleChevronDownIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="m16 10l-4 4l-4-4"
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 54. CircleChevronRight — CircleChevronRightIcon */
export function CircleChevronRightIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="m10 8l4 4l-4 4"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 55. CircleChevronUp — CircleChevronUpIcon */
export function CircleChevronUpIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="m8 14l4-4l4 4"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 56. CircleChevronsDown — CircleChevronsDownIcon */
export function CircleChevronsDownIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M9 8l3 3l3-3"
        initial={false}
        animate={active && !reduced ? { y: [0, 2.0, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M9 14l3 3l3-3"
        initial={false}
        animate={active && !reduced ? { y: [0, 2.0, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.08 : 0,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 57. CircleChevronsLeft — CircleChevronsLeftIcon */
export function CircleChevronsLeftIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M16 9l-3 3l3 3"
        initial={false}
        animate={active && !reduced ? { x: [0, -2.0, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M10 9l-3 3l3 3"
        initial={false}
        animate={active && !reduced ? { x: [0, -2.0, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.08 : 0,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 58. CircleChevronsRight — CircleChevronsRightIcon */
export function CircleChevronsRightIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M8 15l3-3l-3-3"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.0, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M14 15l3-3l-3-3"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.0, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.08 : 0,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 59. CircleChevronsUp — CircleChevronsUpIcon */
export function CircleChevronsUpIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M15 16l-3-3l-3 3"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.0, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M15 10l-3-3l-3 3"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.0, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.08 : 0,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 60. CircleDashed — CircleDashedIcon */
export function CircleDashedIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M10.1 2.182a10 10 0 0 1 3.8 0m0 19.636a10 10 0 0 1-3.8 0m7.509-18.097a10 10 0 0 1 2.69 2.7M2.182 13.9a10 10 0 0 1 0-3.8m18.097 7.509a10 10 0 0 1-2.7 2.69M21.818 10.1a10 10 0 0 1 0 3.8M3.721 6.391a10 10 0 0 1 2.7-2.69m-.03 16.578a10 10 0 0 1-2.69-2.7"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 61. CircleDivide — CircleDivideIcon */
export function CircleDivideIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M8 12h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M12 8z"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 16z"
        initial={false}
        animate={active && !reduced ? { y: [0, 1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 62. CircleDollarSign — CircleDollarSignIcon */
export function CircleDollarSignIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M12 18V6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 63. CircleDollarSignOff — CircleDollarSignOffIcon */
export function CircleDollarSignOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ opacity: active && !reduced ? 0.78 : 1 }}
        transition={quick}
      >
        <path d="M12 18v-2m0-9.656V6m3.414 9.414A2 2 0 0 1 14 16H8m8-8h-2.344" />
        <path d="M19.071 19.071A1 1 0 0 1 4.93 4.93M8.357 2.687a10 10 0 0 1 12.956 12.956" />
        <path d="M8.586 8.586A2 2 0 0 0 10 12h2" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 64. CircleDot — CircleDotIcon */
export function CircleDotIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.circle
        cx="12"
        cy="12"
        r="1"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.45, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 65. CircleDotDashed — CircleDotDashedIcon */
export function CircleDotDashedIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M10.1 2.18a9.9 9.9 0 0 1 3.8 0m3.7 1.53a10 10 0 0 1 2.69 2.7m1.53 3.69a9.9 9.9 0 0 1 0 3.8m-1.53 3.7a10 10 0 0 1-2.7 2.69m-3.69 1.53a9.9 9.9 0 0 1-3.8 0m-3.7-1.53a10 10 0 0 1-2.69-2.7M2.18 13.9a9.9 9.9 0 0 1 0-3.8m1.53-3.7a10 10 0 0 1 2.7-2.69"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      />
      <motion.circle
        cx="12"
        cy="12"
        r="1"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.4, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 66. CircleEllipsis — CircleEllipsisIcon */
export function CircleEllipsisIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M7 12h.01"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 12h.01"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.85,
                delay: active ? baseSec * 0.12 : 0,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M17 12h.01"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.85,
                delay: active ? baseSec * 0.24 : 0,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 67. CircleEqual — CircleEqualIcon */
export function CircleEqualIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M7 10h10"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M7 14h10"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.12 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 68. CircleFadingArrowUp — CircleFadingArrowUpIcon */
export function CircleFadingArrowUpIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 2a10 10 0 0 1 7.38 16.75M2.5 8.875a10 10 0 0 0-.5 3M2.83 16a10 10 0 0 0 2.43 3.4M4.636 5.235a10 10 0 0 1 .891-.857M8.644 21.42a10 10 0 0 0 7.631-.38" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M16 12l-4-4l-4 4" />
        <path d="M12 16V8" />
      </motion.g>
    </IconSvg>
  );
}

/* 69. CircleFadingCheck — CircleFadingCheckIcon */
export function CircleFadingCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 2a10 10 0 0 1 7.38 16.75" />
      <path d="M2.5 8.875a10 10 0 0 0-.5 3M2.83 16a10 10 0 0 0 2.43 3.4M4.636 5.235a10 10 0 0 1 .891-.857M8.644 21.42a10 10 0 0 0 7.631-.38" />
      <motion.path
        d="m16 9l-5.5 5.5L8 12"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 70. CircleFadingPlay — CircleFadingPlayIcon */
export function CircleFadingPlayIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 2a10 10 0 0 1 7.38 16.75M2.5 8.875a10 10 0 0 0-.5 3M2.83 16a10 10 0 0 0 2.43 3.4M4.636 5.235a10 10 0 0 1 .891-.857M8.644 21.42a10 10 0 0 0 7.631-.38" />
      <motion.path
        d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { x: [0, 1.8, 0], scale: [1, 1.07, 1] }
            : { x: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 71. CircleFadingPlus — CircleFadingPlusIcon */
export function CircleFadingPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 2a10 10 0 0 1 7.38 16.75M2.5 8.875a10 10 0 0 0-.5 3M2.83 16a10 10 0 0 0 2.43 3.4M4.636 5.235a10 10 0 0 1 .891-.857M8.644 21.42a10 10 0 0 0 7.631-.38" />
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 90 : 0 }}
        transition={easeInOut}
      >
        <path d="M12 8v8" />
        <path d="M16 12H8" />
      </motion.g>
    </IconSvg>
  );
}

/* 72. CircleGauge — CircleGaugeIcon */
export function CircleGaugeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M15.6 2.7a10 10 0 1 0 5.7 5.7" />
      <circle cx="12" cy="12" r="2" />
      <motion.path
        d="M13.4 10.6L19 5"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, -52, 10, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.44, 0.78, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 73. CircleLetterA — CircleLetterAIcon */
export function CircleLetterAIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="m8 16l3.453-7.648a.6.6 0 0 1 1.094 0L16 16"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M15 14H9"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.68,
                delay: active ? baseSec * 0.14 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 74. CircleLetterB — CircleLetterBIcon */
export function CircleLetterBIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M9 12h4.846a2.24 2.24 0 0 1 1.523.586a2 2 0 0 1 .001 2.828a2.24 2.24 0 0 1-1.524.586H9.5a.5.5 0 0 1-.5-.5v-7a.5.5 0 0 1 .5-.5H13a2 2 0 0 1 0 4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 75. CircleLetterD — CircleLetterDIcon */
export function CircleLetterDIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M12 8a4 4 0 0 1 0 8H9.412A.41.41 0 0 1 9 15.588V8.412A.41.41 0 0 1 9.412 8z"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 76. CircleLetterE — CircleLetterEIcon */
export function CircleLetterEIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M15 8H9.5a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .5.5H15"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M9 12h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 77. CircleLetterF — CircleLetterFIcon */
export function CircleLetterFIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M9 16V8.5a.5.5 0 0 1 .5-.5H15"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M9 12h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.15 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 78. CircleLetterG — CircleLetterGIcon */
export function CircleLetterGIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M12.5 12H15v2.268a.88.88 0 0 1-.263.65A4 4 0 1 1 12 8h2.5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.12, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 79. CircleLetterH — CircleLetterHIcon */
export function CircleLetterHIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M9 16V8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M15 16V8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M9 12h6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 80. CircleLetterI — CircleLetterIIcon */
export function CircleLetterIIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M12 16V8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 81. CircleLetterK — CircleLetterKIcon */
export function CircleLetterKIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M9 16V8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M15 8l-6 6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M11 12l4 4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 82. CircleLetterL — CircleLetterLIcon */
export function CircleLetterLIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M9 8v7.5a.5.5 0 0 0 .5.5H15"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 83. CircleLetterM — CircleLetterMIcon */
export function CircleLetterMIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M8 16.001v-7.5a.5.5 0 0 1 .9-.3l2.7 3.599a.5.5 0 0 0 .8 0l2.7-3.6a.5.5 0 0 1 .9.3v7.501"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.12, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 84. CircleLetterN — CircleLetterNIcon */
export function CircleLetterNIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M9 16V8.576a.496.496 0 0 1 .937-.243l4.126 7.43A.496.496 0 0 0 15 15.52V8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.12, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 85. CircleLetterO — CircleLetterOIcon */
export function CircleLetterOIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.circle
        cx="12"
        cy="12"
        r="4"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.18, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 86. CircleLetterP — CircleLetterPIcon */
export function CircleLetterPIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 87. CircleLetterPOff — CircleLetterPOffIcon */
export function CircleLetterPOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ opacity: active && !reduced ? 0.78 : 1 }}
        transition={easeOut}
      >
        <path d="M12 12h1a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V9" />
        <path d="M15.652 21.31A10 10 0 0 1 2.691 8.348" />
        <path d="M4.929 4.929a10 10 0 0 1 16.729 4.483a10 10 0 0 1-2.588 9.658" />
        <path d="M9 14.657V16" />
      </motion.g>
      <motion.path
        d="M22 22L2 2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 88. CircleLetterR — CircleLetterRIcon */
export function CircleLetterRIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M11 12l4 4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 89. CircleLetterS — CircleLetterSIcon */
export function CircleLetterSIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M14.5 8H11a2 2 0 1 0 0 4h2a2 2 0 1 1 0 4H9"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.12, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 90. CircleLetterT — CircleLetterTIcon */
export function CircleLetterTIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M12 16V8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M9 8h6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 91. CircleLetterU — CircleLetterUIcon */
export function CircleLetterUIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M15 8v5a3 3 0 1 1-6 0V8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 92. CircleLetterV — CircleLetterVIcon */
export function CircleLetterVIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="m9 8l2.525 7.66a.5.5 0 0 0 .95 0L15 8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 93. CircleLetterW — CircleLetterWIcon */
export function CircleLetterWIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="m16 8l-1.591 7.598a.497.497 0 0 1-.97.038l-.96-3.276a.5.5 0 0 0-.959 0l-.96 3.276a.496.496 0 0 1-.969-.038L8 8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.12, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 94. CircleLetterX — CircleLetterXIcon */
export function CircleLetterXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M9 8l6 8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M9 16l6-8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 95. CircleLetterZ — CircleLetterZIcon */
export function CircleLetterZIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M9 8h5.501a.5.5 0 0 1 .37.836L9.13 15.164A.5.5 0 0 0 9.5 16H15"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.12, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 96. CircleList — CircleListIcon */
export function CircleListIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const rowTransition = (step: number) =>
    reduced
      ? INSTANT
      : {
          duration: baseSec * 0.72,
          delay: active ? baseSec * step : 0,
          ease: EASE_OUT_CURVE,
        };
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M8 8h.01"
        initial={false}
        style={pivot(8, 8)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={rowTransition(0)}
      />
      <motion.path
        d="M12 8h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={rowTransition(0)}
      />
      <motion.path
        d="M8 12h.01"
        initial={false}
        style={pivot(8, 12)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={rowTransition(0.1)}
      />
      <motion.path
        d="M12 12h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={rowTransition(0.1)}
      />
      <motion.path
        d="M8 16h.01"
        initial={false}
        style={pivot(8, 16)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={rowTransition(0.2)}
      />
      <motion.path
        d="M12 16h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={rowTransition(0.2)}
      />
    </IconSvg>
  );
}

/* 97. CircleMinus — CircleMinusIcon */
export function CircleMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M8 12h8"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scaleX: [1, 0.58, 1.12, 1] } : { scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.36, 0.72, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 98. CircleOff — CircleOffIcon */
export function CircleOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ opacity: active && !reduced ? 0.78 : 1 }}
        transition={easeOut}
      >
        <path d="M8.35 2.69A10 10 0 0 1 21.3 15.65" />
        <path d="M19.08 19.08A10 10 0 1 1 4.92 4.92" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 99. CirclePause — CirclePauseIcon */
export function CirclePauseIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M10 15V9"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M14 15V9"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.85,
                delay: active ? baseSec * 0.12 : 0,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 100. CirclePercent — CirclePercentIcon */
export function CirclePercentIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M15 9l-6 6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M9 9h.01"
        initial={false}
        style={pivot(9, 9)}
        animate={active && !reduced ? { scale: [1, 1.4, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M15 15h.01"
        initial={false}
        style={pivot(15, 15)}
        animate={active && !reduced ? { scale: [1, 1.4, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.12 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

export const ANIMATED_BATCH_3D_ITEMS: AnimatedBatch3DItem[] = [
  { id: "chart-column-big", label: "Chart Column Big", componentName: "ChartColumnBigIcon", motionSpec: "Staggered columns grow from baseline", category: "Batch 3D", Icon: ChartColumnBigIcon },
  { id: "chart-column-decreasing", label: "Chart Column Decreasing", componentName: "ChartColumnDecreasingIcon", motionSpec: "Decreasing bars rise from baseline", category: "Batch 3D", Icon: ChartColumnDecreasingIcon },
  { id: "chart-column-increasing", label: "Chart Column Increasing", componentName: "ChartColumnIncreasingIcon", motionSpec: "Increasing bars rise from baseline", category: "Batch 3D", Icon: ChartColumnIncreasingIcon },
  { id: "chart-column-stacked", label: "Chart Column Stacked", componentName: "ChartColumnStackedIcon", motionSpec: "Stacked columns rise from baseline", category: "Batch 3D", Icon: ChartColumnStackedIcon },
  { id: "chart-gantt", label: "Chart Gantt", componentName: "ChartGanttIcon", motionSpec: "Staggered Gantt bars draw across", category: "Batch 3D", Icon: ChartGanttIcon },
  { id: "chart-line", label: "Chart Line", componentName: "ChartLineIcon", motionSpec: "Trend line draws left-to-right", category: "Batch 3D", Icon: ChartLineIcon },
  { id: "chart-no-axes-column", label: "Chart No Axes Column", componentName: "ChartNoAxesColumnIcon", motionSpec: "Columns rise from y=21 baseline", category: "Batch 3D", Icon: ChartNoAxesColumnIcon },
  { id: "chart-no-axes-column-decreasing", label: "Chart No Axes Column Decreasing", componentName: "ChartNoAxesColumnDecreasingIcon", motionSpec: "Decreasing bars rise from y=21", category: "Batch 3D", Icon: ChartNoAxesColumnDecreasingIcon },
  { id: "chart-no-axes-column-increasing", label: "Chart No Axes Column Increasing", componentName: "ChartNoAxesColumnIncreasingIcon", motionSpec: "Increasing bars rise from y=21", category: "Batch 3D", Icon: ChartNoAxesColumnIncreasingIcon },
  { id: "chart-no-axes-combined", label: "Chart No Axes Combined", componentName: "ChartNoAxesCombinedIcon", motionSpec: "Bars rise as trend draws across", category: "Batch 3D", Icon: ChartNoAxesCombinedIcon },
  { id: "chart-no-axes-gantt", label: "Chart No Axes Gantt", componentName: "ChartNoAxesGanttIcon", motionSpec: "Timeline bars draw top-to-bottom", category: "Batch 3D", Icon: ChartNoAxesGanttIcon },
  { id: "chart-quadrant", label: "Chart Quadrant", componentName: "ChartQuadrantIcon", motionSpec: "Crosshairs draw, dots pulse in sequence", category: "Batch 3D", Icon: ChartQuadrantIcon },
  { id: "chart-scatter", label: "Chart Scatter", componentName: "ChartScatterIcon", motionSpec: "Scatter dots pulse left-to-right", category: "Batch 3D", Icon: ChartScatterIcon },
  { id: "chart-spline", label: "Chart Spline", componentName: "ChartSplineIcon", motionSpec: "Spline curve draws left-to-right", category: "Batch 3D", Icon: ChartSplineIcon },
  { id: "check-line", label: "Check Line", componentName: "CheckLineIcon", motionSpec: "Checkmark draws over static rule", category: "Batch 3D", Icon: CheckLineIcon },
  { id: "cheese", label: "Cheese", componentName: "CheeseIcon", motionSpec: "Soft wedge settle and eye pulse", category: "Batch 3D", Icon: CheeseIcon },
  { id: "chef-hat", label: "Chef Hat", componentName: "ChefHatIcon", motionSpec: "Crown tips as pleats trace up", category: "Batch 3D", Icon: ChefHatIcon },
  { id: "cherry", label: "Cherry", componentName: "CherryIcon", motionSpec: "Cherries sway from stem apex", category: "Batch 3D", Icon: CherryIcon },
  { id: "chess-bishop", label: "Chess Bishop", componentName: "ChessBishopIcon", motionSpec: "Mitre leans diagonally on base", category: "Batch 3D", Icon: ChessBishopIcon },
  { id: "chess-knight", label: "Chess Knight", componentName: "ChessKnightIcon", motionSpec: "Knight rears from base collar", category: "Batch 3D", Icon: ChessKnightIcon },
  { id: "chess-pawn", label: "Chess Pawn", componentName: "ChessPawnIcon", motionSpec: "Pawn leans forward on base", category: "Batch 3D", Icon: ChessPawnIcon },
  { id: "chess-queen", label: "Chess Queen", componentName: "ChessQueenIcon", motionSpec: "Crown pearls pulse sequentially", category: "Batch 3D", Icon: ChessQueenIcon },
  { id: "chess-rook", label: "Chess Rook", componentName: "ChessRookIcon", motionSpec: "Turret fortifies onto base", category: "Batch 3D", Icon: ChessRookIcon },
  { id: "chevron-first", label: "Chevron First", componentName: "ChevronFirstIcon", motionSpec: "Chevron glides left to stop bar", category: "Batch 3D", Icon: ChevronFirstIcon },
  { id: "chevron-last", label: "Chevron Last", componentName: "ChevronLastIcon", motionSpec: "Chevron glides right to stop bar", category: "Batch 3D", Icon: ChevronLastIcon },
  { id: "chevrons-down-up", label: "Chevrons Down Up", componentName: "ChevronsDownUpIcon", motionSpec: "Chevrons converge inward ±2px", category: "Batch 3D", Icon: ChevronsDownUpIcon },
  { id: "chevrons-from-axis-dashed-horizontal", label: "Chevrons From Axis Dashed Horizontal", componentName: "ChevronsFromAxisDashedHorizontalIcon", motionSpec: "Chevrons expand from dashed axis", category: "Batch 3D", Icon: ChevronsFromAxisDashedHorizontalIcon },
  { id: "chevrons-from-axis-dashed-vertical", label: "Chevrons From Axis Dashed Vertical", componentName: "ChevronsFromAxisDashedVerticalIcon", motionSpec: "Chevrons expand from vertical axis", category: "Batch 3D", Icon: ChevronsFromAxisDashedVerticalIcon },
  { id: "chevrons-from-axis-horizontal", label: "Chevrons From Axis Horizontal", componentName: "ChevronsFromAxisHorizontalIcon", motionSpec: "Chevrons push outward from axis", category: "Batch 3D", Icon: ChevronsFromAxisHorizontalIcon },
  { id: "chevrons-from-axis-vertical", label: "Chevrons From Axis Vertical", componentName: "ChevronsFromAxisVerticalIcon", motionSpec: "Chevrons expand horizontally from axis", category: "Batch 3D", Icon: ChevronsFromAxisVerticalIcon },
  { id: "chevrons-left-right", label: "Chevrons Left Right", componentName: "ChevronsLeftRightIcon", motionSpec: "Chevrons spread outward ±2.2px", category: "Batch 3D", Icon: ChevronsLeftRightIcon },
  { id: "chevrons-left-right-ellipsis", label: "Chevrons Left Right Ellipsis", componentName: "ChevronsLeftRightEllipsisIcon", motionSpec: "Brackets open with dot wave", category: "Batch 3D", Icon: ChevronsLeftRightEllipsisIcon },
  { id: "chevrons-right-left", label: "Chevrons Right Left", componentName: "ChevronsRightLeftIcon", motionSpec: "Chevrons converge inward ±2.2px", category: "Batch 3D", Icon: ChevronsRightLeftIcon },
  { id: "chevrons-to-axis-dashed-horizontal", label: "Chevrons To Axis Dashed Horizontal", componentName: "ChevronsToAxisDashedHorizontalIcon", motionSpec: "Chevrons converge toward dashed axis", category: "Batch 3D", Icon: ChevronsToAxisDashedHorizontalIcon },
  { id: "chevrons-to-axis-dashed-vertical", label: "Chevrons To Axis Dashed Vertical", componentName: "ChevronsToAxisDashedVerticalIcon", motionSpec: "Chevrons converge toward vertical axis", category: "Batch 3D", Icon: ChevronsToAxisDashedVerticalIcon },
  { id: "chevrons-to-axis-horizontal", label: "Chevrons To Axis Horizontal", componentName: "ChevronsToAxisHorizontalIcon", motionSpec: "Chevrons converge toward solid axis", category: "Batch 3D", Icon: ChevronsToAxisHorizontalIcon },
  { id: "chevrons-to-axis-vertical", label: "Chevrons To Axis Vertical", componentName: "ChevronsToAxisVerticalIcon", motionSpec: "Chevrons converge toward vertical axis", category: "Batch 3D", Icon: ChevronsToAxisVerticalIcon },
  { id: "chevrons-up-down", label: "Chevrons Up Down", componentName: "ChevronsUpDownIcon", motionSpec: "Chevrons separate vertically ±2px", category: "Batch 3D", Icon: ChevronsUpDownIcon },
  { id: "chocolate-bar", label: "Chocolate Bar", componentName: "ChocolateBarIcon", motionSpec: "Bar tucks behind foil cuff", category: "Batch 3D", Icon: ChocolateBarIcon },
  { id: "church", label: "Church", componentName: "ChurchIcon", motionSpec: "Walls anchored; cross and door trace", category: "Batch 3D", Icon: ChurchIcon },
  { id: "cigarette-off", label: "Cigarette Off", componentName: "CigaretteOffIcon", motionSpec: "Slash draws over dimmed cigarette", category: "Batch 3D", Icon: CigaretteOffIcon },
  { id: "cinema", label: "Cinema", componentName: "CinemaIcon", motionSpec: "Play triangle pulses in screen", category: "Batch 3D", Icon: CinemaIcon },
  { id: "circle", label: "Circle", componentName: "CircleIcon", motionSpec: "Circle perimeter traces smoothly", category: "Batch 3D", Icon: CircleIcon },
  { id: "circle-arrow-down", label: "Circle Arrow Down", componentName: "CircleArrowDownIcon", motionSpec: "Arrow glides down inside ring", category: "Batch 3D", Icon: CircleArrowDownIcon },
  { id: "circle-arrow-down-left-exit", label: "Circle Arrow Down Left Exit", componentName: "CircleArrowDownLeftExitIcon", motionSpec: "Arrow exits down-left through arc", category: "Batch 3D", Icon: CircleArrowDownLeftExitIcon },
  { id: "circle-arrow-down-right-exit", label: "Circle Arrow Down Right Exit", componentName: "CircleArrowDownRightExitIcon", motionSpec: "Arrow exits down-right through arc", category: "Batch 3D", Icon: CircleArrowDownRightExitIcon },
  { id: "circle-arrow-right", label: "Circle Arrow Right", componentName: "CircleArrowRightIcon", motionSpec: "Arrow glides right inside ring", category: "Batch 3D", Icon: CircleArrowRightIcon },
  { id: "circle-arrow-up", label: "Circle Arrow Up", componentName: "CircleArrowUpIcon", motionSpec: "Arrow glides up inside ring", category: "Batch 3D", Icon: CircleArrowUpIcon },
  { id: "circle-arrow-up-left-exit", label: "Circle Arrow Up Left Exit", componentName: "CircleArrowUpLeftExitIcon", motionSpec: "Arrow exits up-left through arc", category: "Batch 3D", Icon: CircleArrowUpLeftExitIcon },
  { id: "circle-arrow-up-right-exit", label: "Circle Arrow Up Right Exit", componentName: "CircleArrowUpRightExitIcon", motionSpec: "Arrow exits up-right through arc", category: "Batch 3D", Icon: CircleArrowUpRightExitIcon },
  { id: "circle-bounce", label: "Circle Bounce", componentName: "CircleBounceIcon", motionSpec: "Trajectory traces while ball bounces", category: "Batch 3D", Icon: CircleBounceIcon },
  { id: "circle-check-big", label: "Circle Check Big", componentName: "CircleCheckBigIcon", motionSpec: "Checkmark draws cleanly across open ring", category: "Batch 3D", Icon: CircleCheckBigIcon },
  { id: "circle-chevron-down", label: "Circle Chevron Down", componentName: "CircleChevronDownIcon", motionSpec: "Chevron glides down +2.2px inside ring", category: "Batch 3D", Icon: CircleChevronDownIcon },
  { id: "circle-chevron-right", label: "Circle Chevron Right", componentName: "CircleChevronRightIcon", motionSpec: "Chevron glides right +2.2px inside ring", category: "Batch 3D", Icon: CircleChevronRightIcon },
  { id: "circle-chevron-up", label: "Circle Chevron Up", componentName: "CircleChevronUpIcon", motionSpec: "Chevron glides up -2.2px inside ring", category: "Batch 3D", Icon: CircleChevronUpIcon },
  { id: "circle-chevrons-down", label: "Circle Chevrons Down", componentName: "CircleChevronsDownIcon", motionSpec: "Staggered chevrons glide down inside ring", category: "Batch 3D", Icon: CircleChevronsDownIcon },
  { id: "circle-chevrons-left", label: "Circle Chevrons Left", componentName: "CircleChevronsLeftIcon", motionSpec: "Staggered chevrons glide left inside ring", category: "Batch 3D", Icon: CircleChevronsLeftIcon },
  { id: "circle-chevrons-right", label: "Circle Chevrons Right", componentName: "CircleChevronsRightIcon", motionSpec: "Staggered chevrons glide right inside ring", category: "Batch 3D", Icon: CircleChevronsRightIcon },
  { id: "circle-chevrons-up", label: "Circle Chevrons Up", componentName: "CircleChevronsUpIcon", motionSpec: "Staggered chevrons glide up inside ring", category: "Batch 3D", Icon: CircleChevronsUpIcon },
  { id: "circle-dashed", label: "Circle Dashed", componentName: "CircleDashedIcon", motionSpec: "Dashed ring turns 45° detent", category: "Batch 3D", Icon: CircleDashedIcon },
  { id: "circle-divide", label: "Circle Divide", componentName: "CircleDivideIcon", motionSpec: "Division bar draws as dots separate", category: "Batch 3D", Icon: CircleDivideIcon },
  { id: "circle-dollar-sign", label: "Circle Dollar Sign", componentName: "CircleDollarSignIcon", motionSpec: "Dollar stem and curve trace in ring", category: "Batch 3D", Icon: CircleDollarSignIcon },
  { id: "circle-dollar-sign-off", label: "Circle Dollar Sign Off", componentName: "CircleDollarSignOffIcon", motionSpec: "Diagonal slash draws as coin dims", category: "Batch 3D", Icon: CircleDollarSignOffIcon },
  { id: "circle-dot", label: "Circle Dot", componentName: "CircleDotIcon", motionSpec: "Center dot pings inside anchored ring", category: "Batch 3D", Icon: CircleDotIcon },
  { id: "circle-dot-dashed", label: "Circle Dot Dashed", componentName: "CircleDotDashedIcon", motionSpec: "Dashed ring turns 45° as dot pulses", category: "Batch 3D", Icon: CircleDotDashedIcon },
  { id: "circle-ellipsis", label: "Circle Ellipsis", componentName: "CircleEllipsisIcon", motionSpec: "Three dots ripple left-to-right", category: "Batch 3D", Icon: CircleEllipsisIcon },
  { id: "circle-equal", label: "Circle Equal", componentName: "CircleEqualIcon", motionSpec: "Equals bars draw sequentially", category: "Batch 3D", Icon: CircleEqualIcon },
  { id: "circle-fading-arrow-up", label: "Circle Fading Arrow Up", componentName: "CircleFadingArrowUpIcon", motionSpec: "Inner arrow glides up inside ring", category: "Batch 3D", Icon: CircleFadingArrowUpIcon },
  { id: "circle-fading-check", label: "Circle Fading Check", componentName: "CircleFadingCheckIcon", motionSpec: "Checkmark draws inside fading ring", category: "Batch 3D", Icon: CircleFadingCheckIcon },
  { id: "circle-fading-play", label: "Circle Fading Play", componentName: "CircleFadingPlayIcon", motionSpec: "Play triangle nudges forward in ring", category: "Batch 3D", Icon: CircleFadingPlayIcon },
  { id: "circle-fading-plus", label: "Circle Fading Plus", componentName: "CircleFadingPlusIcon", motionSpec: "Inner plus turns 90° detent in ring", category: "Batch 3D", Icon: CircleFadingPlusIcon },
  { id: "circle-gauge", label: "Circle Gauge", componentName: "CircleGaugeIcon", motionSpec: "Needle sweeps smoothly on center axle", category: "Batch 3D", Icon: CircleGaugeIcon },
  { id: "circle-letter-a", label: "Circle Letter A", componentName: "CircleLetterAIcon", motionSpec: "Letter A strokes trace inside ring", category: "Batch 3D", Icon: CircleLetterAIcon },
  { id: "circle-letter-b", label: "Circle Letter B", componentName: "CircleLetterBIcon", motionSpec: "Letter B stroke traces inside ring", category: "Batch 3D", Icon: CircleLetterBIcon },
  { id: "circle-letter-d", label: "Circle Letter D", componentName: "CircleLetterDIcon", motionSpec: "Letter D stroke traces inside ring", category: "Batch 3D", Icon: CircleLetterDIcon },
  { id: "circle-letter-e", label: "Circle Letter E", componentName: "CircleLetterEIcon", motionSpec: "Staggered E frame and crossbar trace", category: "Batch 3D", Icon: CircleLetterEIcon },
  { id: "circle-letter-f", label: "Circle Letter F", componentName: "CircleLetterFIcon", motionSpec: "F stem trace with staggered crossbar", category: "Batch 3D", Icon: CircleLetterFIcon },
  { id: "circle-letter-g", label: "Circle Letter G", componentName: "CircleLetterGIcon", motionSpec: "Continuous G spur and bowl draw", category: "Batch 3D", Icon: CircleLetterGIcon },
  { id: "circle-letter-h", label: "Circle Letter H", componentName: "CircleLetterHIcon", motionSpec: "Staggered pillars with bridging crossbar", category: "Batch 3D", Icon: CircleLetterHIcon },
  { id: "circle-letter-i", label: "Circle Letter I", componentName: "CircleLetterIIcon", motionSpec: "Vertical stem draw-on inside ring", category: "Batch 3D", Icon: CircleLetterIIcon },
  { id: "circle-letter-k", label: "Circle Letter K", componentName: "CircleLetterKIcon", motionSpec: "Sequential stem and diagonal strokes", category: "Batch 3D", Icon: CircleLetterKIcon },
  { id: "circle-letter-l", label: "Circle Letter L", componentName: "CircleLetterLIcon", motionSpec: "Down-and-right L stroke trace", category: "Batch 3D", Icon: CircleLetterLIcon },
  { id: "circle-letter-m", label: "Circle Letter M", componentName: "CircleLetterMIcon", motionSpec: "Continuous double-peak M trace", category: "Batch 3D", Icon: CircleLetterMIcon },
  { id: "circle-letter-n", label: "Circle Letter N", componentName: "CircleLetterNIcon", motionSpec: "Continuous N stem and diagonal trace", category: "Batch 3D", Icon: CircleLetterNIcon },
  { id: "circle-letter-o", label: "Circle Letter O", componentName: "CircleLetterOIcon", motionSpec: "Concentric inner O radial pulse", category: "Batch 3D", Icon: CircleLetterOIcon },
  { id: "circle-letter-p", label: "Circle Letter P", componentName: "CircleLetterPIcon", motionSpec: "P bowl-to-stem continuous trace", category: "Batch 3D", Icon: CircleLetterPIcon },
  { id: "circle-letter-p-off", label: "Circle Letter P Off", componentName: "CircleLetterPOffIcon", motionSpec: "Host dims as slash draws across", category: "Batch 3D", Icon: CircleLetterPOffIcon },
  { id: "circle-letter-r", label: "Circle Letter R", componentName: "CircleLetterRIcon", motionSpec: "R loop trace with staggered leg kick", category: "Batch 3D", Icon: CircleLetterRIcon },
  { id: "circle-letter-s", label: "Circle Letter S", componentName: "CircleLetterSIcon", motionSpec: "Serpentine S curve draw-on", category: "Batch 3D", Icon: CircleLetterSIcon },
  { id: "circle-letter-t", label: "Circle Letter T", componentName: "CircleLetterTIcon", motionSpec: "T stem rise with top cap draw", category: "Batch 3D", Icon: CircleLetterTIcon },
  { id: "circle-letter-u", label: "Circle Letter U", componentName: "CircleLetterUIcon", motionSpec: "Continuous U-bend arc draw-on", category: "Batch 3D", Icon: CircleLetterUIcon },
  { id: "circle-letter-v", label: "Circle Letter V", componentName: "CircleLetterVIcon", motionSpec: "V vertex-to-apex draw-on", category: "Batch 3D", Icon: CircleLetterVIcon },
  { id: "circle-letter-w", label: "Circle Letter W", componentName: "CircleLetterWIcon", motionSpec: "Continuous double-valley W trace", category: "Batch 3D", Icon: CircleLetterWIcon },
  { id: "circle-letter-x", label: "Circle Letter X", componentName: "CircleLetterXIcon", motionSpec: "Sequential crisscross X strokes", category: "Batch 3D", Icon: CircleLetterXIcon },
  { id: "circle-letter-z", label: "Circle Letter Z", componentName: "CircleLetterZIcon", motionSpec: "Continuous Z sweep draw-on", category: "Batch 3D", Icon: CircleLetterZIcon },
  { id: "circle-list", label: "Circle List", componentName: "CircleListIcon", motionSpec: "Staggered top-to-bottom list rows", category: "Batch 3D", Icon: CircleListIcon },
  { id: "circle-minus", label: "Circle Minus", componentName: "CircleMinusIcon", motionSpec: "Minus bar horizontal compression snap", category: "Batch 3D", Icon: CircleMinusIcon },
  { id: "circle-off", label: "Circle Off", componentName: "CircleOffIcon", motionSpec: "Host arcs dim as slash draws", category: "Batch 3D", Icon: CircleOffIcon },
  { id: "circle-pause", label: "Circle Pause", componentName: "CirclePauseIcon", motionSpec: "Staggered twin pause bar beat", category: "Batch 3D", Icon: CirclePauseIcon },
  { id: "circle-percent", label: "Circle Percent", componentName: "CirclePercentIcon", motionSpec: "Percent slash draw and corner dot pulse", category: "Batch 3D", Icon: CirclePercentIcon },
];
