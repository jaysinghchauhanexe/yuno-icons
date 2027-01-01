"use client";

import { motion } from "framer-motion";
import { type ReactElement } from "react";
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

export interface AnimatedBatch3JItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 3J";
  Icon: (props: AnimatedIconProps) => ReactElement;
}

/* 1. LinkHorizontalOff — LinkHorizontalOffIcon */
export function LinkHorizontalOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={active ? { opacity: 0.68 } : { opacity: 1 }}
        transition={easeOut}
      >
        <path d="M9 17H7A5 5 0 0 1 7 7" />
        <path d="M15 7h2a5 5 0 0 1 4 8" />
        <path d="M8 12h4" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.12, 1], opacity: [0.45, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 2. LinkInterlocked — LinkInterlockedIcon */
export function LinkInterlockedIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const tug = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE };
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M10 13a5 5 0 0 0 7.54.54l2-2a5 5 0 0 0-7.07-7.07l-.72.71"
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, 1.25, 0], y: [0, -1.25, 0] }
            : { x: 0, y: 0 }
        }
        transition={tug}
      />
      <motion.path
        d="M14 11a5 5 0 0 0-7.54-.54l-2 2a5 5 0 0 0 7.07 7.07l.71-.71"
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, -1.25, 0], y: [0, 1.25, 0] }
            : { x: 0, y: 0 }
        }
        transition={tug}
      />
    </IconSvg>
  );
}

/* 3. LinkOff — LinkOffIcon */
export function LinkOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={active ? { opacity: 0.68 } : { opacity: 1 }}
        transition={easeOut}
      >
        <path d="M11.328 5.672L12.5 4.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5l-1.172 1.172" />
        <path d="M13 18l-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" />
        <path d="M14.828 9.172L15 9" />
        <path d="M9 15l3-3" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.12, 1], opacity: [0.45, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 4. List — ListIcon */
export function ListIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const rows = [
    { dot: "M3 5h.01", line: "M8 5h13", y: 5, delay: 0 },
    { dot: "M3 12h.01", line: "M8 12h13", y: 12, delay: baseSec * 0.1 },
    { dot: "M3 19h.01", line: "M8 19h13", y: 19, delay: baseSec * 0.2 },
  ];
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      {rows.map((row) => (
        <g key={row.y}>
          <motion.path
            d={row.dot}
            initial={false}
            style={pivot(3, row.y)}
            animate={
              active && !reduced ? { scale: [1, 1.32, 1] } : { scale: 1 }
            }
            transition={
              reduced
                ? INSTANT
                : {
                    duration: baseSec * 0.65,
                    delay: row.delay,
                    times: [0, 0.45, 1],
                    ease: EASE_OUT_CURVE,
                  }
            }
          />
          <motion.path
            d={row.line}
            initial={false}
            animate={
              active && !reduced
                ? { pathLength: [0.22, 1] }
                : { pathLength: 1 }
            }
            transition={
              reduced
                ? INSTANT
                : {
                    duration: baseSec * 0.72,
                    delay: row.delay,
                    ease: EASE_OUT_CURVE,
                  }
            }
          />
        </g>
      ))}
    </IconSvg>
  );
}

/* 5. ListChecks — ListChecksIcon */
export function ListChecksIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M13 5h8" />
      <path d="M13 12h8" />
      <path d="M13 19h8" />
      <motion.path
        d="M3 7l2 2l4-4"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.1, 1], opacity: [0.4, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.68, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M3 17l2 2l4-4"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.1, 1], opacity: [0.4, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.68,
                delay: baseSec * 0.16,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 6. ListChevronsDownUp — ListChevronsDownUpIcon */
export function ListChevronsDownUpIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const glide = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE };
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 5h8" />
      <path d="M3 12h8" />
      <path d="M3 19h8" />
      <motion.path
        d="M15 5l3 3l3-3"
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={glide}
      />
      <motion.path
        d="M15 19l3-3l3 3"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={glide}
      />
    </IconSvg>
  );
}

/* 7. ListChevronsUpDown — ListChevronsUpDownIcon */
export function ListChevronsUpDownIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const glide = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE };
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 5h8" />
      <path d="M3 12h8" />
      <path d="M3 19h8" />
      <motion.path
        d="M15 8l3-3l3 3"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={glide}
      />
      <motion.path
        d="M15 16l3 3l3-3"
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={glide}
      />
    </IconSvg>
  );
}

/* 8. ListClock — ListClockIcon */
export function ListClockIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M3 5h18" />
      <path d="M3 12h5.341" />
      <path d="M3 19h5.462" />
      <circle cx="17" cy="15" r="5" />
      <motion.path
        d="M17 13.5v1.7l1 .625"
        initial={false}
        style={pivot(17, 15)}
        animate={active && !reduced ? { rotate: 360 } : { rotate: 0 }}
        transition={
          reduced || !active
            ? INSTANT
            : { duration: baseSec * 1.35, ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 9. ListCollapse — ListCollapseIcon */
export function ListCollapseIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const fold = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE };
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10 5h11" />
      <motion.path
        d="M10 12h11"
        initial={false}
        style={pivot(10, 12)}
        animate={active && !reduced ? { scaleX: [1, 0.86, 1] } : { scaleX: 1 }}
        transition={fold}
      />
      <path d="M10 19h11" />
      <motion.path
        d="M3 10l3-3l-3-3"
        initial={false}
        animate={active && !reduced ? { y: [0, 2.1, 0] } : { y: 0 }}
        transition={fold}
      />
      <motion.path
        d="M3 20l3-3l-3-3"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.1, 0] } : { y: 0 }}
        transition={fold}
      />
    </IconSvg>
  );
}

/* 10. ListEnd — ListEndIcon */
export function ListEndIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M16 5H3" />
      <path d="M16 12H3" />
      <path d="M9 19H3" />
      <motion.path
        d="M21 5v12a2 2 0 0 1-2 2h-6"
        initial={false}
        animate={
          active && !reduced ? { pathLength: [0.16, 1] } : { pathLength: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 16l-3 3l3 3"
        initial={false}
        style={pivot(13, 19)}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], scale: [1, 1.14, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.65,
                delay: baseSec * 0.2,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 11. ListFilterPlus — ListFilterPlusIcon */
export function ListFilterPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 5H2" />
      <path d="M6 12h12" />
      <path d="M9 19h6" />
      <motion.g
        initial={false}
        style={pivot(19, 5)}
        animate={active && !reduced ? { scale: [1, 1.14, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.9, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <motion.path
          d="M16 5h6"
          initial={false}
          animate={
            active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.65, ease: EASE_OUT_CURVE }
          }
        />
        <motion.path
          d="M19 8V2"
          initial={false}
          animate={
            active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.65,
                  delay: baseSec * 0.12,
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 12. ListIndentIncrease — ListIndentIncreaseIcon */
export function ListIndentIncreaseIcon({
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
        d="M3 8l4 4l-4 4"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 1.5, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.92,
                delay: baseSec * 0.08,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      >
        <path d="M21 5H11" />
        <path d="M21 12H11" />
        <path d="M21 19H11" />
      </motion.g>
    </IconSvg>
  );
}

/* 13. ListMinus — ListMinusIcon */
export function ListMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M16 5H3" />
      <path d="M11 12H3" />
      <path d="M16 19H3" />
      <motion.path
        d="M21 12h-6"
        initial={false}
        style={pivot(18, 12)}
        animate={
          active && !reduced
            ? { pathLength: [0.18, 1], scaleX: [1, 1.16, 1] }
            : { pathLength: 1, scaleX: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 14. ListMusic — ListMusicIcon */
export function ListMusicIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M16 5H3" />
      <path d="M11 12H3" />
      <path d="M11 19H3" />
      <motion.g
        initial={false}
        style={pivot(18, 16)}
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], rotate: [0, -8, 0] }
            : { y: 0, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M21 16V5" />
        <circle cx="18" cy="16" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 15. ListOrdered — ListOrderedIcon */
export function ListOrderedIcon({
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
        d="M11 5h10"
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.55, 1] } : { opacity: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.65, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M11 12h10"
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.55, 1] } : { opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: baseSec * 0.1, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M11 19h10"
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.55, 1] } : { opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: baseSec * 0.2, ease: EASE_OUT_CURVE }
        }
      />
      <motion.g
        initial={false}
        style={pivot(5, 6.5)}
        animate={
          active && !reduced
            ? { scale: [1, 1.16, 1], y: [0, -0.7, 0] }
            : { scale: 1, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M4 4h1v5" />
        <path d="M4 9h2" />
      </motion.g>
      <motion.path
        d="M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02"
        initial={false}
        style={pivot(4.95, 17.74)}
        animate={
          active && !reduced
            ? { scale: [1, 1.16, 1], y: [0, -0.7, 0] }
            : { scale: 1, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.65,
                delay: baseSec * 0.18,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 16. ListPlus — ListPlusIcon */
export function ListPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M16 5H3" />
      <path d="M11 12H3" />
      <path d="M16 19H3" />
      <motion.g
        initial={false}
        style={pivot(18, 12)}
        animate={active && !reduced ? { scale: [1, 1.14, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.9, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <motion.path
          d="M18 9v6"
          initial={false}
          animate={
            active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.65, ease: EASE_OUT_CURVE }
          }
        />
        <motion.path
          d="M21 12h-6"
          initial={false}
          animate={
            active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.65,
                  delay: baseSec * 0.12,
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 17. ListRestart — ListRestartIcon */
export function ListRestartIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 5H3" />
      <path d="M7 12H3" />
      <path d="M7 19H3" />
      <motion.path
        d="M12 18a5 5 0 0 0 9-3a4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L11 14"
        initial={false}
        animate={
          active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.95, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M11 10v4h4"
        initial={false}
        style={pivot(11, 14)}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], scale: [1, 1.12, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.6,
                delay: baseSec * 0.25,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 18. ListSortAscending — ListSortAscendingIcon */
export function ListSortAscendingIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const bars = [
    { d: "M9 5H3", y: 5, sx: 1.24, delay: 0 },
    { d: "M15 12H3", y: 12, sx: 1.15, delay: baseSec * 0.1 },
    { d: "M3 19h18", y: 19, sx: 1.09, delay: baseSec * 0.2 },
  ];
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      {bars.map((bar) => (
        <motion.path
          key={bar.y}
          d={bar.d}
          initial={false}
          style={pivot(3, bar.y)}
          animate={
            active && !reduced ? { scaleX: [1, bar.sx, 1] } : { scaleX: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.78,
                  delay: bar.delay,
                  times: [0, 0.45, 1],
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      ))}
    </IconSvg>
  );
}

/* 19. ListStart — ListStartIcon */
export function ListStartIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 5h6" />
      <path d="M3 12h13" />
      <path d="M3 19h13" />
      <motion.path
        d="M21 19V7a2 2 0 0 0-2-2h-6"
        initial={false}
        animate={
          active && !reduced ? { pathLength: [0.16, 1] } : { pathLength: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 8l-3-3l3-3"
        initial={false}
        style={pivot(13, 5)}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], scale: [1, 1.14, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.65,
                delay: baseSec * 0.2,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 20. ListTodo — ListTodoIcon */
export function ListTodoIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M13 5h8" />
      <path d="M13 12h8" />
      <path d="M13 19h8" />
      <motion.rect
        width="6"
        height="6"
        x="3"
        y="4"
        rx="1"
        initial={false}
        style={pivot(6, 7)}
        animate={active && !reduced ? { scale: [1, 1.14, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M3 17l2 2l4-4"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.1, 1], opacity: [0.4, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.68,
                delay: baseSec * 0.14,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 21. ListTree — ListTreeIcon */
export function ListTreeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M8 5h13" />
      <motion.path
        d="M3 5v12a2 2 0 0 0 2 2h3"
        initial={false}
        animate={
          active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }
        }
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M3 10a2 2 0 0 0 2 2h3"
        initial={false}
        animate={
          active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.62,
                delay: baseSec * 0.1,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M13 12h8"
        initial={false}
        animate={
          active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.6,
                delay: baseSec * 0.16,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M13 19h8"
        initial={false}
        animate={
          active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.6,
                delay: baseSec * 0.24,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 22. ListVideo — ListVideoIcon */
export function ListVideoIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 5H3" />
      <path d="M10 12H3" />
      <path d="M10 19H3" />
      <motion.path
        d="M15 12.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z"
        initial={false}
        style={pivot(18.26, 15)}
        animate={
          active && !reduced
            ? { x: [0, 1.4, 0], scale: [1, 1.1, 1] }
            : { x: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 23. ListX — ListXIcon */
export function ListXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M16 5H3" />
      <path d="M11 12H3" />
      <path d="M16 19H3" />
      <motion.g
        initial={false}
        style={pivot(18, 12)}
        animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.9, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <motion.path
          d="M15.5 9.5l5 5"
          initial={false}
          animate={
            active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.65, ease: EASE_OUT_CURVE }
          }
        />
        <motion.path
          d="M20.5 9.5l-5 5"
          initial={false}
          animate={
            active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.65,
                  delay: baseSec * 0.12,
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 24. ListXCorner — ListXCornerIcon */
export function ListXCornerIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M16 5H3" />
      <path d="M16 12H3" />
      <path d="M3 19h8.5" />
      <motion.g
        initial={false}
        style={pivot(17.5, 18.5)}
        animate={active && !reduced ? { scale: [1, 1.14, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.9, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <motion.path
          d="M15 16l5 5"
          initial={false}
          animate={
            active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.65, ease: EASE_OUT_CURVE }
          }
        />
        <motion.path
          d="M20 16l-5 5"
          initial={false}
          animate={
            active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.65,
                  delay: baseSec * 0.12,
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 25. LoaderCircle — LoaderCircleIcon */
export function LoaderCircleIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M21 12a9 9 0 1 1-6.219-8.56"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 360 } : { rotate: 0 }}
        transition={
          reduced || !active
            ? INSTANT
            : { duration: baseSec * 1.35, ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 26. LoaderPinwheel — LoaderPinwheelIcon */
export function LoaderPinwheelIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 120 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M17 3.34A5 5 0 1 1 12 12a5 5 0 1 0-5 8.66" />
        <path d="M22 12a5 5 0 0 1-10 0a5 5 0 0 0-10 0" />
        <path d="M7 3.34A5 5 0 1 1 12 12a5 5 0 1 0 5 8.66" />
      </motion.g>
    </IconSvg>
  );
}

/* 27. Locate — LocateIcon */
export function LocateIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const lockTransition = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE };
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="7" />
      <motion.path
        d="M2 12h3"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.6, 0] } : { x: 0 }}
        transition={lockTransition}
      />
      <motion.path
        d="M19 12h3"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.6, 0] } : { x: 0 }}
        transition={lockTransition}
      />
      <motion.path
        d="M12 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, 1.6, 0] } : { y: 0 }}
        transition={lockTransition}
      />
      <motion.path
        d="M12 19v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={lockTransition}
      />
    </IconSvg>
  );
}

/* 28. LocateOff — LocateOffIcon */
export function LocateOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ opacity: active && !reduced ? 0.72 : 1 }}
        transition={easeOut}
      >
        <path d="M12 19v3" />
        <path d="M12 2v3" />
        <path d="M18.89 13.24a7 7 0 0 0-8.13-8.13" />
        <path d="M19 12h3" />
        <path d="M2 12h3" />
        <path d="M7.05 7.05a7 7 0 0 0 9.9 9.9" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 29. LockKeyhole — LockKeyholeIcon */
export function LockKeyholeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="18" height="12" x="3" y="10" rx="2" />
      <motion.path
        d="M7 10V7a5 5 0 0 1 10 0v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.circle
        cx="12"
        cy="16"
        r="1"
        initial={false}
        style={pivot(12, 16)}
        animate={active && !reduced ? { scale: [1, 1.25, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: baseSec * 0.1, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 30. LockKeyholeOpen — LockKeyholeOpenIcon */
export function LockKeyholeOpenIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="18" height="12" x="3" y="10" rx="2" />
      <motion.path
        d="M7 10V7a5 5 0 0 1 9.33-2.5"
        initial={false}
        style={pivot(7, 10)}
        animate={active && !reduced ? { rotate: [0, -15, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.circle
        cx="12"
        cy="16"
        r="1"
        initial={false}
        style={pivot(12, 16)}
        animate={active && !reduced ? { scale: [1, 1.22, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: baseSec * 0.08, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 31. Logs — LogsIcon */
export function LogsIcon({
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
          duration: baseSec * 0.78,
          delay: baseSec * step * 0.14,
          ease: EASE_OUT_CURVE,
        };
  const dotTransition = (step: number) =>
    reduced
      ? INSTANT
      : {
          duration: baseSec * 0.72,
          delay: baseSec * step * 0.14,
          times: [0, 0.4, 1],
          ease: EASE_IN_OUT_CURVE,
        };
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.4, 1] } : { opacity: 1 }}
        transition={dotTransition(0)}
      >
        <path d="M3 5h1" />
        <path d="M8 5h1" />
      </motion.g>
      <motion.path
        d="M13 5h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
        transition={rowTransition(0)}
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.4, 1] } : { opacity: 1 }}
        transition={dotTransition(1)}
      >
        <path d="M3 12h1" />
        <path d="M8 12h1" />
      </motion.g>
      <motion.path
        d="M13 12h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
        transition={rowTransition(1)}
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.4, 1] } : { opacity: 1 }}
        transition={dotTransition(2)}
      >
        <path d="M3 19h1" />
        <path d="M8 19h1" />
      </motion.g>
      <motion.path
        d="M13 19h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
        transition={rowTransition(2)}
      />
    </IconSvg>
  );
}

/* 32. Luggage — LuggageIcon */
export function LuggageIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2" />
      <path d="M10 20h4" />
      <circle cx="16" cy="20" r="2" />
      <circle cx="8" cy="20" r="2" />
      <motion.path
        d="M8 18V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14"
        initial={false}
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 33. Magnet — MagnetIcon */
export function MagnetIcon({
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
        style={pivot(15, 8)}
        animate={
          active && !reduced
            ? { x: [0, -1.5, 0], y: [0, 1.5, 0], rotate: [0, -7, 0] }
            : { x: 0, y: 0, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M2.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.029-6.029a1 1 0 1 1 3 3l-6.029 6.029a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.365-6.367A1 1 0 0 0 8.716 4.282z" />
        <path d="M12 15l4 4" />
        <path d="M5 8l4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 34. MailBadge — MailBadgeIcon */
export function MailBadgeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 7.7V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8.25" />
      <path d="M12 12.996a1.94 1.94 0 0 1-1.03-.296L2 7" />
      <motion.path
        d="M20.69 16.479l1.29 4.88a.5.5 0 0 1-.698.591l-1.843-.849a1 1 0 0 0-.879.001l-1.846.85a.5.5 0 0 1-.692-.593l1.29-4.88"
        initial={false}
        style={pivot(19, 16.5)}
        animate={active && !reduced ? { y: [0, 1.3, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.08, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.circle
        cx="19"
        cy="14"
        r="3"
        initial={false}
        style={pivot(19, 14)}
        animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 35. MailCheck — MailCheckIcon */
export function MailCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" />
      <path d="M22 7l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      <motion.path
        d="M16 19l2 2l4-4"
        initial={false}
        style={pivot(19, 19)}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], scale: [1, 1.1, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 36. MailClock — MailClockIcon */
export function MailClockIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M22 9.516V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4.512" />
      <path d="M22 7l-2.244 1.43" />
      <path d="M9.62 11.848L2 7" />
      <circle cx="17" cy="17" r="5" />
      <motion.path
        d="M17 15.5v1.7l1 .625"
        initial={false}
        style={pivot(17, 17)}
        animate={active && !reduced ? { rotate: [0, 60, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 37. MailDot — MailDotIcon */
export function MailDotIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12.674 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4.675" />
      <path d="M2 7l9 5.701a2 2 0 0 0 2 0l1.084-.686" />
      <motion.circle
        cx="19"
        cy="7"
        r="3"
        initial={false}
        style={pivot(19, 7)}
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

/* 38. MailExclamationPoint — MailExclamationPointIcon */
export function MailExclamationPointIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 10.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12.5" />
      <path d="M22 7l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      <motion.path
        d="M20 14v4"
        initial={false}
        style={pivot(20, 16)}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.4, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M20 22v.01"
        initial={false}
        style={pivot(20, 22)}
        animate={active && !reduced ? { scale: [1, 1.25, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: baseSec * 0.12, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 39. MailPen — MailPenIcon */
export function MailPenIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 10.38V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6.25" />
      <path d="M22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
      <motion.path
        d="M15.363 17.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l3.013-3.009a1 1 0 1 0-3.004-3.004z"
        initial={false}
        style={pivot(14.2, 21.8)}
        animate={
          active && !reduced
            ? { x: [0, 1.2, -0.4, 0], y: [0, -0.5, 0, 0], rotate: [0, -10, 4, 0] }
            : { x: 0, y: 0, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.35, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 40. MailPlus — MailPlusIcon */
export function MailPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" />
      <path d="M22 7l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      <motion.g
        initial={false}
        style={pivot(19, 19)}
        animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      >
        <motion.path
          d="M19 16v6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec * 0.7, ease: EASE_OUT_CURVE }}
        />
        <motion.path
          d="M16 19h6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.7, delay: baseSec * 0.12, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 41. MailQuestionMark — MailQuestionMarkIcon */
export function MailQuestionMarkIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 10.35V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12.3" />
      <path d="M22 7l-8.97 5.7a2 2 0 0 1-2.06 0L2 7" />
      <motion.path
        d="M20 18.5c.5-1 2-1 2-2.5a2 2 0 0 0-2-2a2.5 2.5 0 0 0-2 1"
        initial={false}
        style={pivot(20, 18.5)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], rotate: [0, -10, 6, 0] }
            : { pathLength: 1, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.35, 0.7, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M20 22h.01"
        initial={false}
        style={pivot(20, 22)}
        animate={active && !reduced ? { scale: [1, 1.25, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: baseSec * 0.14, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 42. MailSearch — MailSearchIcon */
export function MailSearchIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 12.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h7.5" />
      <path d="M22 7l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      <motion.g
        initial={false}
        style={pivot(18, 18)}
        animate={
          active && !reduced
            ? { x: [0, -1.6, 0.5, 0], y: [0, -1.2, 0.3, 0] }
            : { x: 0, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M18 21a3 3 0 1 0 0-6a3 3 0 0 0 0 6" />
        <circle cx="18" cy="18" r="3" />
        <path d="M22 22l-1.5-1.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 43. MailSend — MailSendIcon */
export function MailSendIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 10V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6.93" />
      <path d="M22 7l-8.97 5.7a2 2 0 0 1-2.06 0L2 7" />
      <motion.path
        d="M21.317 14.035a.5.5 0 0 1 .649.647l-2.75 7a.5.5 0 0 1-.928.01l-1.012-2.428a1 1 0 0 0-.54-.54l-2.427-1.008a.5.5 0 0 1 .008-.927z"
        initial={false}
        style={pivot(18.14, 17.86)}
        animate={
          active && !reduced
            ? { x: [0, 2.2, 0], y: [0, -2.2, 0], opacity: [1, 0.72, 1] }
            : { x: 0, y: 0, opacity: 1 }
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

/* 44. MailX — MailXIcon */
export function MailXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 12.532V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8.792" />
      <path d="M22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
      <motion.g
        initial={false}
        style={pivot(19, 19)}
        animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      >
        <motion.path
          d="M16.5 16.5l5 5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec * 0.7, ease: EASE_OUT_CURVE }}
        />
        <motion.path
          d="M21.5 16.5l-5 5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.7, delay: baseSec * 0.12, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 45. Mailbox — MailboxIcon */
export function MailboxIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.5C2 7 4 5 6.5 5H18c2.2 0 4 1.8 4 4z" />
      <path d="M6.5 5C9 5 11 7 11 9.5V17a2 2 0 0 1-2 2" />
      <path d="M6 10h1" />
      <motion.path
        d="M15 9h3v2"
        initial={false}
        style={pivot(15, 9)}
        animate={active && !reduced ? { rotate: [0, -42, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 46. Mango — MangoIcon */
export function MangoIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M17 6l3-3" />
      <motion.path
        d="M7 22a4 4 0 0 1-2.62-7.023A2 2 0 0 0 5 13.383V10a8 8 0 1 1 16 0A12 12 0 0 1 9 22z"
        initial={false}
        style={pivot(17, 6)}
        animate={active && !reduced ? { rotate: [0, -8, 5, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.35, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 47. Map — MapIcon */
export function MapIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scaleX: [1, 0.86, 1.03, 1] } : { scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.74, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
        <motion.path
          d="M9 3.236v15"
          initial={false}
          animate={active && !reduced ? { opacity: [1, 0.45, 1] } : { opacity: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.78, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
          }
        />
        <motion.path
          d="M15 5.764v15"
          initial={false}
          animate={active && !reduced ? { opacity: [1, 0.45, 1] } : { opacity: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.78, delay: baseSec * 0.12, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 48. MapMinus — MapMinusIcon */
export function MapMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M11 19l-1.106-.552a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0l4.212 2.106a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619V14" />
      <path d="M15 5.764V14" />
      <path d="M9 3.236v15" />
      <motion.path
        d="M21 18h-6"
        initial={false}
        style={pivot(18, 18)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], scaleX: [1, 1.12, 1] }
            : { pathLength: 1, scaleX: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 49. MapPinCheck — MapPinCheckIcon */
export function MapPinCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M19.43 12.935c.357-.967.57-1.955.57-2.935a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0a32 32 0 0 0 .813-.728" />
      <circle cx="12" cy="10" r="3" />
      <motion.path
        d="M16 18l2 2l4-4"
        initial={false}
        style={pivot(19, 18)}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], scale: [1, 1.1, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 50. MapPinCheckInside — MapPinCheckInsideIcon */
export function MapPinCheckInsideIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <motion.path
        d="M9 10l2 2l4-4"
        initial={false}
        style={pivot(12, 10)}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], scale: [1, 1.12, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 51. MapPinHouse — MapPinHouseIcon */
export function MapPinHouseIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M18 10a8 8 0 0 0 -16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 .601 .2" />
      <circle cx="10" cy="10" r="3" />
      <motion.g
        initial={false}
        style={pivot(18, 22)}
        animate={active && !reduced ? { scale: [1, 1.09, 1] } : { scale: 1 }}
        transition={easeOut}
      >
        <path d="M15 22a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 .445 -.832l3 -2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1 -1 1z" />
        <motion.path
          d="M18 22v-3"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 52. MapPinMinus — MapPinMinusIcon */
export function MapPinMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M18.977 14C19.6 12.701 20 11.343 20 10a8 8 0 0 0 -16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0a32 32 0 0 0 .824 -.738" />
      <circle cx="12" cy="10" r="3" />
      <motion.path
        d="M16 18h6"
        initial={false}
        style={pivot(19, 18)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], scale: [1, 1.12, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 53. MapPinOff — MapPinOffIcon */
export function MapPinOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ opacity: active && !reduced ? 0.78 : 1 }}
        transition={easeOut}
      >
        <path d="M12.75 7.09a3 3 0 0 1 2.16 2.16" />
        <path d="M17.072 17.072c-1.634 2.17 -3.527 3.912 -4.471 4.727a1 1 0 0 1 -1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 1.432 -4.568" />
        <path d="M8.475 2.818A8 8 0 0 1 20 10c0 1.183 -.31 2.377 -.81 3.533" />
        <path d="M9.13 9.13a3 3 0 0 0 3.74 3.74" />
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

/* 54. MapPinPen — MapPinPenIcon */
export function MapPinPenIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M17.97 9.304A8 8 0 0 0 2 10c0 4.69 4.887 9.562 7.022 11.468" />
      <circle cx="10" cy="10" r="3" />
      <motion.path
        d="M21.378 16.626a1 1 0 0 0 -3.004 -3.004l-4.01 4.012a2 2 0 0 0 -.506 .854l-.837 2.87a.5 .5 0 0 0 .62 .62l2.87 -.837a2 2 0 0 0 .854 -.506z"
        initial={false}
        style={pivot(13.2, 21.8)}
        animate={
          active && !reduced
            ? { rotate: [0, -10, 6, 0], x: [0, 0.7, -0.3, 0] }
            : { rotate: 0, x: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.36, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 55. MapPinPlus — MapPinPlusIcon */
export function MapPinPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M19.914 11.105A7 7 0 0 0 20 10a8 8 0 0 0 -16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0a32 32 0 0 0 .824 -.738" />
      <circle cx="12" cy="10" r="3" />
      <motion.g
        initial={false}
        style={pivot(19, 18)}
        animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={easeOut}
      >
        <motion.path
          d="M16 18h6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }
          }
        />
        <motion.path
          d="M19 15v6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 56. MapPinPlusInside — MapPinPlusInsideIcon */
export function MapPinPlusInsideIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M20 10c0 4.993 -5.539 10.193 -7.399 11.799a1 1 0 0 1 -1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <motion.g
        initial={false}
        style={pivot(12, 10)}
        animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={easeOut}
      >
        <motion.path
          d="M9 10h6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }
          }
        />
        <motion.path
          d="M12 7v6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 57. MapPinSearch — MapPinSearchIcon */
export function MapPinSearchIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12.248 21.969a1 1 0 0 1 -.849 -.17C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0q-.001 .63 -.112 1.262" />
      <circle cx="12" cy="10" r="3" />
      <motion.g
        initial={false}
        style={pivot(18, 18)}
        animate={
          active && !reduced
            ? { x: [0, -1.2, 0.8, 0], y: [0, -1, 0.4, 0], scale: [1, 1.07, 1.03, 1] }
            : { x: 0, y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.35, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <circle cx="18" cy="18" r="3" />
        <path d="M22 22l-1.88 -1.88" />
      </motion.g>
    </IconSvg>
  );
}

/* 58. MapPinX — MapPinXIcon */
export function MapPinXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M19.752 11.901A7.8 7.8 0 0 0 20 10a8 8 0 0 0 -16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0l.09 -.077" />
      <circle cx="12" cy="10" r="3" />
      <motion.g
        initial={false}
        style={pivot(19, 18)}
        animate={active && !reduced ? { scale: [1, 1.11, 1] } : { scale: 1 }}
        transition={easeOut}
      >
        <motion.path
          d="M21.5 15.5l-5 5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }
          }
        />
        <motion.path
          d="M21.5 20.5l-5 -5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 59. MapPinned — MapPinnedIcon */
export function MapPinnedIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4.474 15h-.197a1 1 0 0 0 -.969 .753l-1.097 4.35a1.5 1.5 0 0 0 1.444 1.898L20.344 22a1.5 1.5 0 0 0 1.446 -1.897l-1.098 -4.35a1 1 0 0 0 -.969 -.753h-.197" />
      <motion.g
        initial={false}
        style={pivot(12, 16.8)}
        animate={
          active && !reduced
            ? { y: [0, -2.6, 0.35, 0], scaleY: [1, 1.03, 0.96, 1] }
            : { y: 0, scaleY: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.42, 0.78, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M18 8c0 3.613 -3.869 7.429 -5.393 8.795a1 1 0 0 1 -1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0" />
        <circle cx="12" cy="8" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 60. MapPlus — MapPlusIcon */
export function MapPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M11 19l-1.106 -.552a2 2 0 0 0 -1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553 -.894l4.553 -2.277a2 2 0 0 1 1.788 0l4.212 2.106a2 2 0 0 0 1.788 0l3.659 -1.83A1 1 0 0 1 21 4.619V12" />
      <path d="M15 5.764V12" />
      <path d="M9 3.236v15" />
      <motion.g
        initial={false}
        style={pivot(18, 18)}
        animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={easeOut}
      >
        <motion.path
          d="M21 18h-6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }
          }
        />
        <motion.path
          d="M18 15v6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 61. Margin — MarginIcon */
export function MarginIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const glide = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE };
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="6" height="6" x="9" y="9" rx="1" />
      <motion.path
        d="M21 6v12"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.6, 0] } : { x: 0 }}
        transition={glide}
      />
      <motion.path
        d="M3 6v12"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.6, 0] } : { x: 0 }}
        transition={glide}
      />
      <motion.path
        d="M6 21h12"
        initial={false}
        animate={active && !reduced ? { y: [0, 1.6, 0] } : { y: 0 }}
        transition={glide}
      />
      <motion.path
        d="M6 3h12"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={glide}
      />
    </IconSvg>
  );
}

/* 62. MarginBottom — MarginBottomIcon */
export function MarginBottomIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="6" height="6" x="9" y="9" rx="1" />
      <motion.path
        d="M3 21h18"
        initial={false}
        style={pivot(12, 21)}
        animate={
          active && !reduced
            ? { y: [0, 1.8, 0], scaleX: [1, 0.92, 1] }
            : { y: 0, scaleX: 1 }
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

/* 63. MarginHorizontal — MarginHorizontalIcon */
export function MarginHorizontalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const glide = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE };
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="6" height="6" x="9" y="9" rx="1" />
      <motion.path
        d="M21 3v18"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.8, 0] } : { x: 0 }}
        transition={glide}
      />
      <motion.path
        d="M3 3v18"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.8, 0] } : { x: 0 }}
        transition={glide}
      />
    </IconSvg>
  );
}

/* 64. MarginLeft — MarginLeftIcon */
export function MarginLeftIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="6" height="6" x="9" y="9" rx="1" />
      <motion.path
        d="M3 3v18"
        initial={false}
        style={pivot(3, 12)}
        animate={
          active && !reduced
            ? { x: [0, -1.8, 0], scaleY: [1, 0.92, 1] }
            : { x: 0, scaleY: 1 }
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

/* 65. MarginRight — MarginRightIcon */
export function MarginRightIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="6" height="6" x="9" y="9" rx="1" />
      <motion.path
        d="M21 3v18"
        initial={false}
        style={pivot(21, 12)}
        animate={
          active && !reduced
            ? { x: [0, 1.8, 0], scaleY: [1, 0.92, 1] }
            : { x: 0, scaleY: 1 }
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

/* 66. MarginVertical — MarginVerticalIcon */
export function MarginVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const glide = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE };
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="6" height="6" x="9" y="9" rx="1" />
      <motion.path
        d="M3 21h18"
        initial={false}
        animate={active && !reduced ? { y: [0, 1.8, 0] } : { y: 0 }}
        transition={glide}
      />
      <motion.path
        d="M3 3h18"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={glide}
      />
    </IconSvg>
  );
}

/* 67. Mars — MarsIcon */
export function MarsIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="10" cy="14" r="6" />
      <motion.path
        d="M21 3l-6.75 6.75"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.22, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.78, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 3h5v5"
        initial={false}
        style={pivot(21, 3)}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], scale: [1, 1.09, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.78, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 68. MarsStroke — MarsStrokeIcon */
export function MarsStrokeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="9" cy="15" r="6" />
      <motion.path
        d="M21 3l-7.75 7.75"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.22, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.75, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M17 3h4v4"
        initial={false}
        style={pivot(21, 3)}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], scale: [1, 1.09, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M14 6l4 4"
        initial={false}
        style={pivot(16, 8)}
        animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.7, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 69. Martini — MartiniIcon */
export function MartiniIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M7 22h10" />
      <motion.g
        initial={false}
        style={pivot(12, 22)}
        animate={
          active && !reduced
            ? { rotate: [0, -10, 6, 0] }
            : { rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.74, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 12L4.207 4.207A.707 .707 0 0 1 4.707 3h14.586a.707 .707 0 0 1 .5 1.207z" />
        <path d="M12 12v10" />
      </motion.g>
    </IconSvg>
  );
}

/* 70. Maximize — MaximizeIcon */
export function MaximizeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const glide = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE };
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M8 3H5a2 2 0 0 0 -2 2v3"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.6, 0], y: [0, -1.6, 0] } : { x: 0, y: 0 }}
        transition={glide}
      />
      <motion.path
        d="M21 8V5a2 2 0 0 0 -2 -2h-3"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.6, 0], y: [0, -1.6, 0] } : { x: 0, y: 0 }}
        transition={glide}
      />
      <motion.path
        d="M3 16v3a2 2 0 0 0 2 2h3"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.6, 0], y: [0, 1.6, 0] } : { x: 0, y: 0 }}
        transition={glide}
      />
      <motion.path
        d="M16 21h3a2 2 0 0 0 2 -2v-3"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.6, 0], y: [0, 1.6, 0] } : { x: 0, y: 0 }}
        transition={glide}
      />
    </IconSvg>
  );
}

/* 71. Medal — MedalIcon */
export function MedalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M7.21 15L2.66 7.14a2 2 0 0 1 .13 -2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6 .8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" />
      <path d="M11 12L5.12 2.2" />
      <path d="M13 12l5.88 -9.8" />
      <path d="M8 7h8" />
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { rotate: [0, -12, 8, -3, 0] }
            : { rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.28, 0.56, 0.8, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <circle cx="12" cy="17" r="5" />
        <path d="M12 18v-2h-.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 72. MegaphoneOff — MegaphoneOffIcon */
export function MegaphoneOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ opacity: active && !reduced ? 0.78 : 1 }}
        transition={easeOut}
      >
        <path d="M11.636 6A13 13 0 0 0 19.4 3.2A1 1 0 0 1 21 4v11.344" />
        <path d="M14.378 14.357A13 13 0 0 0 11 14H5a2 2 0 0 1 -2 -2V8a2 2 0 0 1 2 -2h1" />
        <path d="M6 14a12 12 0 0 0 2.4 7.2a2 2 0 0 0 3.2 -2.4A8 8 0 0 1 10 14" />
        <path d="M8 8v6" />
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

/* 73. Merge — MergeIcon */
export function MergeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 2v10.3a4 4 0 0 1 -1.172 2.872L4 22" />
      <motion.path
        d="M20 22l-5 -5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.16, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.78, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M8 6l4 -4l4 4"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.3, 1], y: [0, -1, 0] }
            : { pathLength: 1, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, delay: active ? baseSec * 0.1 : 0, times: [0, 0.5, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 74. MessageCircleCheck — MessageCircleCheckIcon */
export function MessageCircleCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413 -.998a2 2 0 0 1 1.099 .092a10 10 0 1 0 -4.777 -4.719" />
      <motion.path
        d="M16 9l-5.5 5.5L8 12"
        initial={false}
        style={pivot(12, 11.75)}
        animate={
          active && !reduced
            ? { pathLength: [0.18, 1], scale: [1, 1.1, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 75. MessageCircleCode — MessageCircleCodeIcon */
export function MessageCircleCodeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const glide = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE };
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413 -.998a2 2 0 0 1 1.099 .092a10 10 0 1 0 -4.777 -4.719" />
      <motion.path
        d="M10 9l-3 3l3 3"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.3, 0] } : { x: 0 }}
        transition={glide}
      />
      <motion.path
        d="M14 15l3 -3l-3 -3"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.3, 0] } : { x: 0 }}
        transition={glide}
      />
    </IconSvg>
  );
}

/* 76. MessageCircleDashed — MessageCircleDashedIcon */
export function MessageCircleDashedIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6.163 21.117l-2.906 .85a1 1 0 0 1 -1.236 -1.169l.965 -2.98" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.45, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M10.1 2.182a10 10 0 0 1 3.8 0" />
        <path d="M21.818 10.1a10 10 0 0 1 0 3.8" />
        <path d="M13.9 21.818a10 10 0 0 1 -3.8 0" />
        <path d="M2.182 13.9a10 10 0 0 1 0 -3.8" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.45, 1] } : { opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.9, delay: active ? baseSec * 0.14 : 0, ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M17.609 3.72a10 10 0 0 1 2.69 2.7" />
        <path d="M20.28 17.61a10 10 0 0 1 -2.7 2.69" />
        <path d="M3.721 6.391a10 10 0 0 1 2.7 -2.69" />
      </motion.g>
    </IconSvg>
  );
}

/* 77. MessageCircleDashedCheck — MessageCircleDashedCheckIcon */
export function MessageCircleDashedCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.72, 1] } : { opacity: 1 }}
        transition={easeOut}
      >
        <path d="M10.1 2.182a10 10 0 0 1 3.8 0" />
        <path d="M13.9 21.818a10 10 0 0 1 -3.8 0" />
        <path d="M17.609 3.72a10 10 0 0 1 2.69 2.7" />
        <path d="M2.182 13.9a10 10 0 0 1 0 -3.8" />
        <path d="M20.28 17.61a10 10 0 0 1 -2.7 2.69" />
        <path d="M21.818 10.1a10 10 0 0 1 0 3.8" />
        <path d="M3.721 6.391a10 10 0 0 1 2.7 -2.69" />
        <path d="M6.163 21.117l-2.906 .85a1 1 0 0 1 -1.236 -1.169l.965 -2.98" />
      </motion.g>
      <motion.path
        d="M16 9l-5.5 5.5L8 12"
        initial={false}
        style={pivot(12, 11.75)}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], scale: [1, 1.07, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 78. MessageCircleExclamationPoint — MessageCircleExclamationPointIcon */
export function MessageCircleExclamationPointIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413 -.998a2 2 0 0 1 1.099 .092a10 10 0 1 0 -4.777 -4.719" />
      <motion.path
        d="M12 8v4"
        initial={false}
        animate={
          active && !reduced
            ? { y: [0, -1.1, 0.25, 0], pathLength: [0.3, 1] }
            : { y: 0, pathLength: 1 }
        }
        transition={reduced ? INSTANT : { duration: baseSec * 0.78, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M12 16h.01"
        initial={false}
        style={pivot(12, 16)}
        animate={active && !reduced ? { scale: [1, 1.45, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 79. MessageCircleHeart — MessageCircleHeartIcon */
export function MessageCircleHeartIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413 -.998a2 2 0 0 1 1.099 .092a10 10 0 1 0 -4.777 -4.719" />
      <motion.path
        d="M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 5.004 2.224a3 3 0 0 1 -.832 2.083l-3.447 3.62a1 1 0 0 1 -1.45 -.001z"
        initial={false}
        style={pivot(12.4, 12.7)}
        animate={active && !reduced ? { scale: [1, 1.15, 0.96, 1.08, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.15, times: [0, 0.28, 0.52, 0.76, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 80. MessageCircleOff — MessageCircleOffIcon */
export function MessageCircleOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ opacity: active && !reduced ? 0.78 : 1 }}
        transition={easeOut}
      >
        <path d="M4.93 4.929a10 10 0 0 0 -1.938 11.412a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413 -.998a2 2 0 0 1 1.099 .092a10 10 0 0 0 11.302 -1.989" />
        <path d="M8.35 2.69A10 10 0 0 1 21.3 15.65" />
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

/* 81. MessageCirclePlus — MessageCirclePlusIcon */
export function MessageCirclePlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413 -.998a2 2 0 0 1 1.099 .092a10 10 0 1 0 -4.777 -4.719" />
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={easeOut}
      >
        <motion.path
          d="M8 12h8"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }}
        />
        <motion.path
          d="M12 8v8"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 82. MessageCircleQuestionMark — MessageCircleQuestionMarkIcon */
export function MessageCircleQuestionMarkIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413 -.998a2 2 0 0 1 1.099 .092a10 10 0 1 0 -4.777 -4.719" />
      <motion.path
        d="M9 9.5a3 2.5 0 0 1 6 0c0 2 -2 2 -3 3.5"
        initial={false}
        animate={
          active && !reduced
            ? { y: [0, -0.9, 0], pathLength: [0.2, 1] }
            : { y: 0, pathLength: 1 }
        }
        transition={reduced ? INSTANT : { duration: baseSec * 0.82, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M12 17h.01"
        initial={false}
        style={pivot(12, 17)}
        animate={active && !reduced ? { scale: [1, 1.45, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 83. MessageCircleReply — MessageCircleReplyIcon */
export function MessageCircleReplyIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413 -.998a2 2 0 0 1 1.099 .092a10 10 0 1 0 -4.777 -4.719" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, -1.6, 0.3, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.9, times: [0, 0.42, 0.78, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M8 12h6a2 2 0 0 1 2 2v1" />
        <path d="M11 15l-3 -3l3 -3" />
      </motion.g>
    </IconSvg>
  );
}

/* 84. MessageCircleText — MessageCircleTextIcon */
export function MessageCircleTextIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3.086 17.509a2 2 0 0 0 -.094 -1.167a10 10 0 1 1 4.777 4.719a2 2 0 0 0 -1.099 -.092l-3.413 .998a1 1 0 0 1 -1.236 -1.168z" />
      <motion.path
        d="M8 8h7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.7, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M8 12h9"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.7, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M8 16h5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.7, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 85. MessageCircleX — MessageCircleXIcon */
export function MessageCircleXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413 -.998a2 2 0 0 1 1.099 .092a10 10 0 1 0 -4.777 -4.719" />
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.11, 1] } : { scale: 1 }}
        transition={easeOut}
      >
        <motion.path
          d="M15 9l-6 6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }}
        />
        <motion.path
          d="M9 9l6 6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 86. MessageSquareCheck — MessageSquareCheckIcon */
export function MessageSquareCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 17a2 2 0 0 1 -2 2H6.828a2 2 0 0 0 -1.414 .586l-2.202 2.202A.7 .7 0 0 1 2 21.286V5a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2z" />
      <motion.path
        d="M9 11l2 2l4 -4"
        initial={false}
        style={pivot(12, 11)}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], scale: [1, 1.08, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={reduced ? INSTANT : { duration: baseSec * 0.82, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 87. MessageSquareDashed — MessageSquareDashedIcon */
export function MessageSquareDashedIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 16v5.286a.71 .71 0 0 0 1.212 .502l1.149 -1.149" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.45, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M4 3a2 2 0 0 0 -2 2v1" />
        <path d="M14 3h2" />
        <path d="M22 10v2" />
        <path d="M16 19h-2" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.45, 1] } : { opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.9, delay: active ? baseSec * 0.14 : 0, ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M8 3h2" />
        <path d="M22 6V5a2 2 0 0 0 -2 -2" />
        <path d="M20 19a2 2 0 0 0 2 -2v-1" />
        <path d="M8 19h2" />
        <path d="M2 12v-2" />
      </motion.g>
    </IconSvg>
  );
}

/* 88. MessageSquareDiff — MessageSquareDiffIcon */
export function MessageSquareDiffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 17a2 2 0 0 1 -2 2H6.828a2 2 0 0 0 -1.414 .586l-2.202 2.202A.71 .71 0 0 1 2 21.286V5a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2z" />
      <motion.path
        d="M10 9h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.65, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M12 7v4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M10 15h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 89. MessageSquareDot — MessageSquareDotIcon */
export function MessageSquareDotIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12.7 3H4a2 2 0 0 0 -2 2v16.286a.71 .71 0 0 0 1.212 .502l2.202 -2.202A2 2 0 0 1 6.828 19H20a2 2 0 0 0 2 -2v-4.7" />
      <motion.circle
        cx="19"
        cy="6"
        r="3"
        initial={false}
        style={pivot(19, 6)}
        animate={active && !reduced ? { scale: [1, 1.22, 0.96, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, times: [0, 0.4, 0.75, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 90. MessageSquareExclamationPoint — MessageSquareExclamationPointIcon */
export function MessageSquareExclamationPointIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 17a2 2 0 0 1 -2 2H6.828a2 2 0 0 0 -1.414 .586l-2.202 2.202A.71 .71 0 0 1 2 21.286V5a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2z" />
      <motion.path
        d="M12 7v4"
        initial={false}
        animate={
          active && !reduced
            ? { y: [0, -1.1, 0.25, 0], pathLength: [0.3, 1] }
            : { y: 0, pathLength: 1 }
        }
        transition={reduced ? INSTANT : { duration: baseSec * 0.78, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M12 15h.01"
        initial={false}
        style={pivot(12, 15)}
        animate={active && !reduced ? { scale: [1, 1.45, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 91. MessageSquareHeart — MessageSquareHeartIcon */
export function MessageSquareHeartIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 17a2 2 0 0 1 -2 2H6.828a2 2 0 0 0 -1.414 .586l-2.202 2.202A.71 .71 0 0 1 2 21.286V5a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2z" />
      <motion.path
        d="M7.5 9.5c0 .687 .265 1.383 .697 1.844l3.009 3.264a1.14 1.14 0 0 0 .407 .314a1 1 0 0 0 .783 -.004a1.14 1.14 0 0 0 .398 -.31l3.008 -3.264A2.77 2.77 0 0 0 16.5 9.5A2.5 2.5 0 0 0 12 8a2.5 2.5 0 0 0 -4.5 1.5"
        initial={false}
        style={pivot(12, 11.46)}
        animate={active && !reduced ? { scale: [1, 1.15, 0.96, 1.08, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.15, times: [0, 0.28, 0.52, 0.76, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 92. MessageSquareLock — MessageSquareLockIcon */
export function MessageSquareLockIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 8.5V5a2 2 0 0 0 -2 -2H4a2 2 0 0 0 -2 2v16.286a.71 .71 0 0 0 1.212 .502l2.202 -2.202A2 2 0 0 1 6.828 19H10" />
      <rect width="8" height="5" x="14" y="15" rx="1" />
      <motion.path
        d="M20 15v-2a2 2 0 0 0 -4 0v2"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 93. MessageSquareOff — MessageSquareOffIcon */
export function MessageSquareOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ opacity: active && !reduced ? 0.78 : 1 }}
        transition={easeOut}
      >
        <path d="M19 19H6.828a2 2 0 0 0 -1.414 .586l-2.202 2.202A.7 .7 0 0 1 2 21.286V5a2 2 0 0 1 1.184 -1.826" />
        <path d="M8.656 3H20a2 2 0 0 1 2 2v11.344" />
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

/* 94. MessageSquarePlus — MessageSquarePlusIcon */
export function MessageSquarePlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 17a2 2 0 0 1 -2 2H6.828a2 2 0 0 0 -1.414 .586l-2.202 2.202A.71 .71 0 0 1 2 21.286V5a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2z" />
      <motion.g
        initial={false}
        style={pivot(12, 11)}
        animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={easeOut}
      >
        <motion.path
          d="M9 11h6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }}
        />
        <motion.path
          d="M12 8v6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 95. MessageSquareQuote — MessageSquareQuoteIcon */
export function MessageSquareQuoteIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 17a2 2 0 0 1 -2 2H6.828a2 2 0 0 0 -1.414 .586l-2.202 2.202A.71 .71 0 0 1 2 21.286V5a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2z" />
      <motion.path
        d="M8 14a2 2 0 0 0 2 -2V8H8"
        initial={false}
        animate={
          active && !reduced
            ? { y: [0, -1.1, 0], pathLength: [0.35, 1] }
            : { y: 0, pathLength: 1 }
        }
        transition={reduced ? INSTANT : { duration: baseSec * 0.78, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M14 14a2 2 0 0 0 2 -2V8h-2"
        initial={false}
        animate={
          active && !reduced
            ? { y: [0, -1.1, 0], pathLength: [0.35, 1] }
            : { y: 0, pathLength: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.78, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 96. MessageSquareReply — MessageSquareReplyIcon */
export function MessageSquareReplyIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 17a2 2 0 0 1 -2 2H6.828a2 2 0 0 0 -1.414 .586l-2.202 2.202A.7 .7 0 0 1 2 21.286V5a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2z" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, -1.6, 0.3, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.9, times: [0, 0.42, 0.78, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M16 14v-1a2 2 0 0 0 -2 -2H8" />
        <path d="M11 8l-3 3l3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 97. MessageSquareShare — MessageSquareShareIcon */
export function MessageSquareShareIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 3H4a2 2 0 0 0 -2 2v16.286a.71 .71 0 0 0 1.212 .502l2.202 -2.202A2 2 0 0 1 6.828 19H20a2 2 0 0 0 2 -2v-4" />
      <motion.g
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, 1.5, 0], y: [0, -1.5, 0] }
            : { x: 0, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.9, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M16 3h6v6" />
        <path d="M16 9l6 -6" />
      </motion.g>
    </IconSvg>
  );
}

/* 98. MessageSquareText — MessageSquareTextIcon */
export function MessageSquareTextIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 17a2 2 0 0 1 -2 2H6.828a2 2 0 0 0 -1.414 .586l-2.202 2.202A.71 .71 0 0 1 2 21.286V5a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2z" />
      <motion.path
        d="M7 7h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.7, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M7 11h10"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.7, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M7 15h6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.7, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 99. MessageSquareX — MessageSquareXIcon */
export function MessageSquareXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 17a2 2 0 0 1 -2 2H6.828a2 2 0 0 0 -1.414 .586l-2.202 2.202A.71 .71 0 0 1 2 21.286V5a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2z" />
      <motion.g
        initial={false}
        style={pivot(12, 11)}
        animate={active && !reduced ? { scale: [1, 1.11, 1] } : { scale: 1 }}
        transition={easeOut}
      >
        <motion.path
          d="M14.5 8.5l-5 5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }}
        />
        <motion.path
          d="M9.5 8.5l5 5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 100. Metronome — MetronomeIcon */
export function MetronomeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M15.05 5.7l-.218 -.691a3 3 0 0 0 -5.663 0L4.418 19.695A1 1 0 0 0 5.37 21h13.253a1 1 0 0 0 .951 -1.31L18.45 16.2" />
      <path d="M12 11.4V9.1" />
      <motion.g
        initial={false}
        style={pivot(12, 17)}
        animate={active && !reduced ? { rotate: [0, -22, 12, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.15, times: [0, 0.36, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 17l6.59 -6.59" />
        <circle cx="20" cy="9" r="2" />
      </motion.g>
    </IconSvg>
  );
}

export const ANIMATED_BATCH_3J_ITEMS: AnimatedBatch3JItem[] = [
  { id: "link-horizontal-off", label: "Link Horizontal Off", componentName: "LinkHorizontalOffIcon", motionSpec: "Diagonal slash wipe over dimmed link", category: "Batch 3J", Icon: LinkHorizontalOffIcon },
  { id: "link-interlocked", label: "Link Interlocked", componentName: "LinkInterlockedIcon", motionSpec: "Opposing links tug and interlock", category: "Batch 3J", Icon: LinkInterlockedIcon },
  { id: "link-off", label: "Link Off", componentName: "LinkOffIcon", motionSpec: "Diagonal slash wipe over broken link", category: "Batch 3J", Icon: LinkOffIcon },
  { id: "list", label: "List", componentName: "ListIcon", motionSpec: "Staggered bullets and list lines", category: "Batch 3J", Icon: ListIcon },
  { id: "list-checks", label: "List Checks", componentName: "ListChecksIcon", motionSpec: "Sequential checkmark strokes on rows", category: "Batch 3J", Icon: ListChecksIcon },
  { id: "list-chevrons-down-up", label: "List Chevrons Down Up", componentName: "ListChevronsDownUpIcon", motionSpec: "Inward chevrons pinch toward center", category: "Batch 3J", Icon: ListChevronsDownUpIcon },
  { id: "list-chevrons-up-down", label: "List Chevrons Up Down", componentName: "ListChevronsUpDownIcon", motionSpec: "Outward chevrons expand vertically", category: "Batch 3J", Icon: ListChevronsUpDownIcon },
  { id: "list-clock", label: "List Clock", componentName: "ListClockIcon", motionSpec: "Clock hands sweep on anchored dial", category: "Batch 3J", Icon: ListClockIcon },
  { id: "list-collapse", label: "List Collapse", componentName: "ListCollapseIcon", motionSpec: "Chevrons converge while center trims", category: "Batch 3J", Icon: ListCollapseIcon },
  { id: "list-end", label: "List End", componentName: "ListEndIcon", motionSpec: "Bracket traces into locked arrowhead", category: "Batch 3J", Icon: ListEndIcon },
  { id: "list-filter-plus", label: "List Filter Plus", componentName: "ListFilterPlusIcon", motionSpec: "Upright plus draws beside filter bars", category: "Batch 3J", Icon: ListFilterPlusIcon },
  { id: "list-indent-increase", label: "List Indent Increase", componentName: "ListIndentIncreaseIcon", motionSpec: "Chevron pushes rows rightward", category: "Batch 3J", Icon: ListIndentIncreaseIcon },
  { id: "list-minus", label: "List Minus", componentName: "ListMinusIcon", motionSpec: "Minus stroke pulses on right edge", category: "Batch 3J", Icon: ListMinusIcon },
  { id: "list-music", label: "List Music", componentName: "ListMusicIcon", motionSpec: "Note lifts and tilts beside rows", category: "Batch 3J", Icon: ListMusicIcon },
  { id: "list-ordered", label: "List Ordered", componentName: "ListOrderedIcon", motionSpec: "Numerals 1 and 2 pulse in order", category: "Batch 3J", Icon: ListOrderedIcon },
  { id: "list-plus", label: "List Plus", componentName: "ListPlusIcon", motionSpec: "Upright plus draws beside rows", category: "Batch 3J", Icon: ListPlusIcon },
  { id: "list-restart", label: "List Restart", componentName: "ListRestartIcon", motionSpec: "Restart arc traces to locked arrow", category: "Batch 3J", Icon: ListRestartIcon },
  { id: "list-sort-ascending", label: "List Sort Ascending", componentName: "ListSortAscendingIcon", motionSpec: "Ascending bar pulse from left axis", category: "Batch 3J", Icon: ListSortAscendingIcon },
  { id: "list-start", label: "List Start", componentName: "ListStartIcon", motionSpec: "Bracket traces up to locked arrow", category: "Batch 3J", Icon: ListStartIcon },
  { id: "list-todo", label: "List Todo", componentName: "ListTodoIcon", motionSpec: "Checkbox latch and checkmark draw", category: "Batch 3J", Icon: ListTodoIcon },
  { id: "list-tree", label: "List Tree", componentName: "ListTreeIcon", motionSpec: "Trunk branches down into child rows", category: "Batch 3J", Icon: ListTreeIcon },
  { id: "list-video", label: "List Video", componentName: "ListVideoIcon", motionSpec: "Play triangle pulses beside rows", category: "Batch 3J", Icon: ListVideoIcon },
  { id: "list-x", label: "List X", componentName: "ListXIcon", motionSpec: "Upright X draws beside list rows", category: "Batch 3J", Icon: ListXIcon },
  { id: "list-x-corner", label: "List X Corner", componentName: "ListXCornerIcon", motionSpec: "Corner X draws sequentially upright", category: "Batch 3J", Icon: ListXCornerIcon },
  { id: "loader-circle", label: "Loader Circle", componentName: "LoaderCircleIcon", motionSpec: "Smooth clockwise 360° arc spin", category: "Batch 3J", Icon: LoaderCircleIcon },
  { id: "loader-pinwheel", label: "Loader Pinwheel", componentName: "LoaderPinwheelIcon", motionSpec: "Bezel fixed · blades spin 120°", category: "Batch 3J", Icon: LoaderPinwheelIcon },
  { id: "locate", label: "Locate", componentName: "LocateIcon", motionSpec: "Ring fixed · ticks lock inward", category: "Batch 3J", Icon: LocateIcon },
  { id: "locate-off", label: "Locate Off", componentName: "LocateOffIcon", motionSpec: "Target dims · slash draws", category: "Batch 3J", Icon: LocateOffIcon },
  { id: "lock-keyhole", label: "Lock Keyhole", componentName: "LockKeyholeIcon", motionSpec: "Body fixed · shackle lifts", category: "Batch 3J", Icon: LockKeyholeIcon },
  { id: "lock-keyhole-open", label: "Lock Keyhole Open", componentName: "LockKeyholeOpenIcon", motionSpec: "Shackle hinges at left socket", category: "Batch 3J", Icon: LockKeyholeOpenIcon },
  { id: "logs", label: "Logs", componentName: "LogsIcon", motionSpec: "Rows pulse · bars stream", category: "Batch 3J", Icon: LogsIcon },
  { id: "luggage", label: "Luggage", componentName: "LuggageIcon", motionSpec: "Body fixed · handle telescopes", category: "Batch 3J", Icon: LuggageIcon },
  { id: "magnet", label: "Magnet", componentName: "MagnetIcon", motionSpec: "Poles locked · magnetic tug", category: "Batch 3J", Icon: MagnetIcon },
  { id: "mail-badge", label: "Mail Badge", componentName: "MailBadgeIcon", motionSpec: "Mail fixed · seal stamps", category: "Batch 3J", Icon: MailBadgeIcon },
  { id: "mail-check", label: "Mail Check", componentName: "MailCheckIcon", motionSpec: "Mail fixed · check draws", category: "Batch 3J", Icon: MailCheckIcon },
  { id: "mail-clock", label: "Mail Clock", componentName: "MailClockIcon", motionSpec: "Mail fixed · clock hands tick", category: "Batch 3J", Icon: MailClockIcon },
  { id: "mail-dot", label: "Mail Dot", componentName: "MailDotIcon", motionSpec: "Mail fixed · dot pulses", category: "Batch 3J", Icon: MailDotIcon },
  { id: "mail-exclamation-point", label: "Mail Exclamation Point", componentName: "MailExclamationPointIcon", motionSpec: "Mail fixed · alert pops", category: "Batch 3J", Icon: MailExclamationPointIcon },
  { id: "mail-pen", label: "Mail Pen", componentName: "MailPenIcon", motionSpec: "Mail fixed · pen writes", category: "Batch 3J", Icon: MailPenIcon },
  { id: "mail-plus", label: "Mail Plus", componentName: "MailPlusIcon", motionSpec: "Mail fixed · plus draws upright", category: "Batch 3J", Icon: MailPlusIcon },
  { id: "mail-question-mark", label: "Mail Question Mark", componentName: "MailQuestionMarkIcon", motionSpec: "Mail fixed · query tilts", category: "Batch 3J", Icon: MailQuestionMarkIcon },
  { id: "mail-search", label: "Mail Search", componentName: "MailSearchIcon", motionSpec: "Mail fixed · lens sweeps", category: "Batch 3J", Icon: MailSearchIcon },
  { id: "mail-send", label: "Mail Send", componentName: "MailSendIcon", motionSpec: "Mail fixed · arrow launches", category: "Batch 3J", Icon: MailSendIcon },
  { id: "mail-x", label: "Mail X", componentName: "MailXIcon", motionSpec: "Mail fixed · cross draws upright", category: "Batch 3J", Icon: MailXIcon },
  { id: "mailbox", label: "Mailbox", componentName: "MailboxIcon", motionSpec: "Box fixed · flag raises", category: "Batch 3J", Icon: MailboxIcon },
  { id: "mango", label: "Mango", componentName: "MangoIcon", motionSpec: "Stem fixed · fruit sways", category: "Batch 3J", Icon: MangoIcon },
  { id: "map", label: "Map", componentName: "MapIcon", motionSpec: "Trifold flex · creases pulse", category: "Batch 3J", Icon: MapIcon },
  { id: "map-minus", label: "Map Minus", componentName: "MapMinusIcon", motionSpec: "Map fixed · minus draws", category: "Batch 3J", Icon: MapMinusIcon },
  { id: "map-pin-check", label: "Map Pin Check", componentName: "MapPinCheckIcon", motionSpec: "Pin fixed · check draws", category: "Batch 3J", Icon: MapPinCheckIcon },
  { id: "map-pin-check-inside", label: "Map Pin Check Inside", componentName: "MapPinCheckInsideIcon", motionSpec: "Pin fixed · inner check draws", category: "Batch 3J", Icon: MapPinCheckInsideIcon },
  { id: "map-pin-house", label: "Map Pin House", componentName: "MapPinHouseIcon", motionSpec: "House badge pops, door draws", category: "Batch 3J", Icon: MapPinHouseIcon },
  { id: "map-pin-minus", label: "Map Pin Minus", componentName: "MapPinMinusIcon", motionSpec: "Minus badge draws & pulses", category: "Batch 3J", Icon: MapPinMinusIcon },
  { id: "map-pin-off", label: "Map Pin Off", componentName: "MapPinOffIcon", motionSpec: "Pin dims, slash draws on", category: "Batch 3J", Icon: MapPinOffIcon },
  { id: "map-pin-pen", label: "Map Pin Pen", componentName: "MapPinPenIcon", motionSpec: "Pen nib writes beside pin", category: "Batch 3J", Icon: MapPinPenIcon },
  { id: "map-pin-plus", label: "Map Pin Plus", componentName: "MapPinPlusIcon", motionSpec: "Upright plus draws & pulses", category: "Batch 3J", Icon: MapPinPlusIcon },
  { id: "map-pin-plus-inside", label: "Map Pin Plus Inside", componentName: "MapPinPlusInsideIcon", motionSpec: "Upright inner plus draws", category: "Batch 3J", Icon: MapPinPlusInsideIcon },
  { id: "map-pin-search", label: "Map Pin Search", componentName: "MapPinSearchIcon", motionSpec: "Magnifier sweeps beside pin", category: "Batch 3J", Icon: MapPinSearchIcon },
  { id: "map-pin-x", label: "Map Pin X", componentName: "MapPinXIcon", motionSpec: "Upright X draws sequentially", category: "Batch 3J", Icon: MapPinXIcon },
  { id: "map-pinned", label: "Map Pinned", componentName: "MapPinnedIcon", motionSpec: "Pin lifts & seats onto map", category: "Batch 3J", Icon: MapPinnedIcon },
  { id: "map-plus", label: "Map Plus", componentName: "MapPlusIcon", motionSpec: "Upright plus draws on map", category: "Batch 3J", Icon: MapPlusIcon },
  { id: "margin", label: "Margin", componentName: "MarginIcon", motionSpec: "Four guides expand outward", category: "Batch 3J", Icon: MarginIcon },
  { id: "margin-bottom", label: "Margin Bottom", componentName: "MarginBottomIcon", motionSpec: "Bottom guide glides outward", category: "Batch 3J", Icon: MarginBottomIcon },
  { id: "margin-horizontal", label: "Margin Horizontal", componentName: "MarginHorizontalIcon", motionSpec: "Side guides expand outward", category: "Batch 3J", Icon: MarginHorizontalIcon },
  { id: "margin-left", label: "Margin Left", componentName: "MarginLeftIcon", motionSpec: "Left guide glides outward", category: "Batch 3J", Icon: MarginLeftIcon },
  { id: "margin-right", label: "Margin Right", componentName: "MarginRightIcon", motionSpec: "Right guide glides outward", category: "Batch 3J", Icon: MarginRightIcon },
  { id: "margin-vertical", label: "Margin Vertical", componentName: "MarginVerticalIcon", motionSpec: "Top & bottom guides expand", category: "Batch 3J", Icon: MarginVerticalIcon },
  { id: "mars", label: "Mars", componentName: "MarsIcon", motionSpec: "Shaft & tip trace locked", category: "Batch 3J", Icon: MarsIcon },
  { id: "mars-stroke", label: "Mars Stroke", componentName: "MarsStrokeIcon", motionSpec: "Shaft, tip & bar trace", category: "Batch 3J", Icon: MarsStrokeIcon },
  { id: "martini", label: "Martini", componentName: "MartiniIcon", motionSpec: "Glass tilts on foot joint", category: "Batch 3J", Icon: MartiniIcon },
  { id: "maximize", label: "Maximize", componentName: "MaximizeIcon", motionSpec: "Four corners slide outward", category: "Batch 3J", Icon: MaximizeIcon },
  { id: "medal", label: "Medal", componentName: "MedalIcon", motionSpec: "Medallion swings from ribbon", category: "Batch 3J", Icon: MedalIcon },
  { id: "megaphone-off", label: "Megaphone Off", componentName: "MegaphoneOffIcon", motionSpec: "Megaphone dims, slash draws", category: "Batch 3J", Icon: MegaphoneOffIcon },
  { id: "merge", label: "Merge", componentName: "MergeIcon", motionSpec: "Right branch traces into stem", category: "Batch 3J", Icon: MergeIcon },
  { id: "message-circle-check", label: "Message Circle Check", componentName: "MessageCircleCheckIcon", motionSpec: "Checkmark draws in bubble", category: "Batch 3J", Icon: MessageCircleCheckIcon },
  { id: "message-circle-code", label: "Message Circle Code", componentName: "MessageCircleCodeIcon", motionSpec: "Code brackets nudge apart", category: "Batch 3J", Icon: MessageCircleCodeIcon },
  { id: "message-circle-dashed", label: "Message Circle Dashed", componentName: "MessageCircleDashedIcon", motionSpec: "Alternating dashes ripple", category: "Batch 3J", Icon: MessageCircleDashedIcon },
  { id: "message-circle-dashed-check", label: "Message Circle Dashed Check", componentName: "MessageCircleDashedCheckIcon", motionSpec: "Ring pulses, check draws", category: "Batch 3J", Icon: MessageCircleDashedCheckIcon },
  { id: "message-circle-exclamation-point", label: "Message Circle Exclamation Point", componentName: "MessageCircleExclamationPointIcon", motionSpec: "Stem draws, dot pops", category: "Batch 3J", Icon: MessageCircleExclamationPointIcon },
  { id: "message-circle-heart", label: "Message Circle Heart", componentName: "MessageCircleHeartIcon", motionSpec: "Inner heart lub-dub pulse", category: "Batch 3J", Icon: MessageCircleHeartIcon },
  { id: "message-circle-off", label: "Message Circle Off", componentName: "MessageCircleOffIcon", motionSpec: "Bubble dims, slash draws", category: "Batch 3J", Icon: MessageCircleOffIcon },
  { id: "message-circle-plus", label: "Message Circle Plus", componentName: "MessageCirclePlusIcon", motionSpec: "Upright plus draws inside", category: "Batch 3J", Icon: MessageCirclePlusIcon },
  { id: "message-circle-question-mark", label: "Message Circle Question Mark", componentName: "MessageCircleQuestionMarkIcon", motionSpec: "Question draws, dot pops", category: "Batch 3J", Icon: MessageCircleQuestionMarkIcon },
  { id: "message-circle-reply", label: "Message Circle Reply", componentName: "MessageCircleReplyIcon", motionSpec: "Reply arrow nudges left", category: "Batch 3J", Icon: MessageCircleReplyIcon },
  { id: "message-circle-text", label: "Message Circle Text", componentName: "MessageCircleTextIcon", motionSpec: "Three text lines draw down", category: "Batch 3J", Icon: MessageCircleTextIcon },
  { id: "message-circle-x", label: "Message Circle X", componentName: "MessageCircleXIcon", motionSpec: "Upright X draws inside", category: "Batch 3J", Icon: MessageCircleXIcon },
  { id: "message-square-check", label: "Message Square Check", componentName: "MessageSquareCheckIcon", motionSpec: "Checkmark draws in bubble", category: "Batch 3J", Icon: MessageSquareCheckIcon },
  { id: "message-square-dashed", label: "Message Square Dashed", componentName: "MessageSquareDashedIcon", motionSpec: "Alternating dashes ripple", category: "Batch 3J", Icon: MessageSquareDashedIcon },
  { id: "message-square-diff", label: "Message Square Diff", componentName: "MessageSquareDiffIcon", motionSpec: "Plus then minus draw", category: "Batch 3J", Icon: MessageSquareDiffIcon },
  { id: "message-square-dot", label: "Message Square Dot", componentName: "MessageSquareDotIcon", motionSpec: "Unread dot pulses", category: "Batch 3J", Icon: MessageSquareDotIcon },
  { id: "message-square-exclamation-point", label: "Message Square Exclamation Point", componentName: "MessageSquareExclamationPointIcon", motionSpec: "Stem draws, dot pops", category: "Batch 3J", Icon: MessageSquareExclamationPointIcon },
  { id: "message-square-heart", label: "Message Square Heart", componentName: "MessageSquareHeartIcon", motionSpec: "Inner heart lub-dub pulse", category: "Batch 3J", Icon: MessageSquareHeartIcon },
  { id: "message-square-lock", label: "Message Square Lock", componentName: "MessageSquareLockIcon", motionSpec: "Lock shackle lifts & seats", category: "Batch 3J", Icon: MessageSquareLockIcon },
  { id: "message-square-off", label: "Message Square Off", componentName: "MessageSquareOffIcon", motionSpec: "Bubble dims, slash draws", category: "Batch 3J", Icon: MessageSquareOffIcon },
  { id: "message-square-plus", label: "Message Square Plus", componentName: "MessageSquarePlusIcon", motionSpec: "Upright plus draws inside", category: "Batch 3J", Icon: MessageSquarePlusIcon },
  { id: "message-square-quote", label: "Message Square Quote", componentName: "MessageSquareQuoteIcon", motionSpec: "Quote marks lift in sequence", category: "Batch 3J", Icon: MessageSquareQuoteIcon },
  { id: "message-square-reply", label: "Message Square Reply", componentName: "MessageSquareReplyIcon", motionSpec: "Reply arrow nudges left", category: "Batch 3J", Icon: MessageSquareReplyIcon },
  { id: "message-square-share", label: "Message Square Share", componentName: "MessageSquareShareIcon", motionSpec: "Share arrow glides up-right", category: "Batch 3J", Icon: MessageSquareShareIcon },
  { id: "message-square-text", label: "Message Square Text", componentName: "MessageSquareTextIcon", motionSpec: "Three text lines draw down", category: "Batch 3J", Icon: MessageSquareTextIcon },
  { id: "message-square-x", label: "Message Square X", componentName: "MessageSquareXIcon", motionSpec: "Upright X draws inside", category: "Batch 3J", Icon: MessageSquareXIcon },
  { id: "metronome", label: "Metronome", componentName: "MetronomeIcon", motionSpec: "Pendulum swings on base pivot", category: "Batch 3J", Icon: MetronomeIcon },
];
