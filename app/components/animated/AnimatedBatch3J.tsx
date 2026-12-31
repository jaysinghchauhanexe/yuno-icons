"use client";

import { motion } from "framer-motion";
import type { ReactElement } from "react";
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

/* 1. LinkHorizontalOff — LinkHorizontalOffLu */
export function LinkHorizontalOffIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M9 17H7A5 5 0 0 1 7 7m8 0h2a5 5 0 0 1 4 8M8 12h4M2 2l20 20" />
      </motion.g>
    </IconSvg>
  );
}

/* 2. LinkInterlocked — LinkInterlockedLu */
export function LinkInterlockedIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10 13a5 5 0 0 0 7.54.54l2-2a5 5 0 0 0-7.07-7.07l-.72.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-2 2a5 5 0 0 0 7.07 7.07l.71-.71" />
      </motion.g>
    </IconSvg>
  );
}

/* 3. LinkOff — LinkOffLu */
export function LinkOffIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M11.328 5.672L12.5 4.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5l-1.172 1.172M13 18l-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11m8.828-1.828L15 9M2 2l20 20M9 15l3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 4. List — ListLu */
export function ListIcon({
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
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M3 5h.01M3 12h.01M3 19h.01M8 5h13M8 12h13M8 19h13" />
      </motion.g>
    </IconSvg>
  );
}

/* 5. ListChecks — ListChecksLu */
export function ListChecksIcon({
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
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M13 5h8m-8 7h8m-8 7h8M3 17l2 2l4-4M3 7l2 2l4-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 6. ListChevronsDownUp — ListChevronsDownUpLu */
export function ListChevronsDownUpIcon({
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
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M3 5h8m-8 7h8m-8 7h8m4-14l3 3l3-3m-6 14l3-3l3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 7. ListChevronsUpDown — ListChevronsUpDownLu */
export function ListChevronsUpDownIcon({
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
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M3 5h8m-8 7h8m-8 7h8m4-11l3-3l3 3m-6 8l3 3l3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 8. ListClock — ListClockLu */
export function ListClockIcon({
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
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M17 13.5v1.7l1 .625M3 12h5.341M3 19h5.462M3 5h18" /><circle cx="17" cy="15" r="5" />
      </motion.g>
    </IconSvg>
  );
}

/* 9. ListCollapse — ListCollapseLu */
export function ListCollapseIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scaleY: [1, 1.09, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10 5h11m-11 7h11m-11 7h11M3 10l3-3l-3-3m0 16l3-3l-3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 10. ListEnd — ListEndLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M16 5H3m13 7H3m6 7H3m13-3l-3 3l3 3" /><path d="M21 5v12a2 2 0 0 1-2 2h-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 11. ListFilterPlus — ListFilterPlusLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 5H2m4 7h12m-9 7h6m1-14h6m-3 3V2" />
      </motion.g>
    </IconSvg>
  );
}

/* 12. ListIndentIncrease — ListIndentIncreaseLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M21 5H11m10 7H11m10 7H11M3 8l4 4l-4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 13. ListMinus — ListMinusLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M16 5H3m8 7H3m13 7H3m18-7h-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 14. ListMusic — ListMusicLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M16 5H3m8 7H3m8 7H3m18-3V5" /><circle cx="18" cy="16" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 15. ListOrdered — ListOrderedLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M11 5h10m-10 7h10m-10 7h10M4 4h1v5M4 9h2m.5 11H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02" />
      </motion.g>
    </IconSvg>
  );
}

/* 16. ListPlus — ListPlusLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M16 5H3m8 7H3m13 7H3M18 9v6m3-3h-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 17. ListRestart — ListRestartLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M21 5H3m4 7H3m4 7H3m9-1a5 5 0 0 0 9-3a4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L11 14" /><path d="M11 10v4h4" />
      </motion.g>
    </IconSvg>
  );
}

/* 18. ListSortAscending — ListSortAscendingLu */
export function ListSortAscendingIcon({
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
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M3 19h18m-6-7H3m6-7H3" />
      </motion.g>
    </IconSvg>
  );
}

/* 19. ListStart — ListStartLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, -2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M3 5h6m-6 7h13M3 19h13m0-11l-3-3l3-3" /><path d="M21 19V7a2 2 0 0 0-2-2h-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 20. ListTodo — ListTodoLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M13 5h8m-8 7h8m-8 7h8M3 17l2 2l4-4" /><rect width="6" height="6" x="3" y="4" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 21. ListTree — ListTreeLu */
export function ListTreeIcon({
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
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M8 5h13m-8 7h8m-8 7h8M3 10a2 2 0 0 0 2 2h3" /><path d="M3 5v12a2 2 0 0 0 2 2h3" />
      </motion.g>
    </IconSvg>
  );
}

/* 22. ListVideo — ListVideoLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M21 5H3m7 7H3m7 7H3m12-6.997a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z" />
      </motion.g>
    </IconSvg>
  );
}

/* 23. ListX — ListXLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M16 5H3m8 7H3m13 7H3m12.5-9.5l5 5m0-5l-5 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 24. ListXCorner — ListXCornerLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m15 16l5 5m-4-9H3m13-7H3m17 11l-5 5M3 19h8.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 25. LoaderCircle — LoaderCircleLu */
export function LoaderCircleIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 120 } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M21 12a9 9 0 1 1-6.219-8.56" />
      </motion.g>
    </IconSvg>
  );
}

/* 26. LoaderPinwheel — LoaderPinwheelLu */
export function LoaderPinwheelIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 120 } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M17 3.34A5 5 0 1 1 12 12a5 5 0 1 0-5 8.66" /><path d="M22 12a5 5 0 0 1-10 0a5 5 0 0 0-10 0" /><path d="M7 3.34A5 5 0 1 1 12 12a5 5 0 1 0 5 8.66" /><circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 27. Locate — LocateLu */
export function LocateIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M2 12h3m14 0h3M12 2v3m0 14v3" /><circle cx="12" cy="12" r="7" />
      </motion.g>
    </IconSvg>
  );
}

/* 28. LocateOff — LocateOffLu */
export function LocateOffIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 19v3m0-20v3m6.89 8.24a7 7 0 0 0-8.13-8.13M19 12h3M2 12h3M2 2l20 20M7.05 7.05a7 7 0 0 0 9.9 9.9" />
      </motion.g>
    </IconSvg>
  );
}

/* 29. LockKeyhole — LockKeyholeLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <circle cx="12" cy="16" r="1" /><rect width="18" height="12" x="3" y="10" rx="2" /><path d="M7 10V7a5 5 0 0 1 10 0v3" />
      </motion.g>
    </IconSvg>
  );
}

/* 30. LockKeyholeOpen — LockKeyholeOpenLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <circle cx="12" cy="16" r="1" /><rect width="18" height="12" x="3" y="10" rx="2" /><path d="M7 10V7a5 5 0 0 1 9.33-2.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 31. Logs — LogsLu */
export function LogsIcon({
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
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M3 5h1m-1 7h1m-1 7h1M8 5h1m-1 7h1m-1 7h1m4-14h8m-8 7h8m-8 7h8" />
      </motion.g>
    </IconSvg>
  );
}

/* 32. Luggage — LuggageLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2" /><path d="M8 18V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14m-6 2h4" /><circle cx="16" cy="20" r="2" /><circle cx="8" cy="20" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 33. Magnet — MagnetLu */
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, -10, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="m12 15l4 4M2.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.029-6.029a1 1 0 1 1 3 3l-6.029 6.029a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.365-6.367A1 1 0 0 0 8.716 4.282zM5 8l4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 34. MailBadge — MailBadgeLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M22 7.7V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8.25" /><path d="M12 12.996a1.94 1.94 0 0 1-1.03-.296L2 7m18.69 9.479l1.29 4.88a.5.5 0 0 1-.698.591l-1.843-.849a1 1 0 0 0-.879.001l-1.846.85a.5.5 0 0 1-.692-.593l1.29-4.88" /><circle cx="19" cy="14" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 35. MailCheck — MailCheckLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" /><path d="m22 7l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7m14 12l2 2l4-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 36. MailClock — MailClockLu */
export function MailClockIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M17 15.5v1.7l1 .625M22 7l-2.244 1.43M22 9.516V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4.512m1.108-8.152L2 7" /><circle cx="17" cy="17" r="5" />
      </motion.g>
    </IconSvg>
  );
}

/* 37. MailDot — MailDotLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12.674 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4.675" /><path d="m2 7l9 5.701a2 2 0 0 0 2 0l1.084-.686" /><circle cx="19" cy="7" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 38. MailExclamationPoint — MailExclamationPointLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M22 10.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12.5" /><path d="m22 7l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7m18 7v4m0 4v.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 39. MailPen — MailPenLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M15.363 17.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l3.013-3.009a1 1 0 1 0-3.004-3.004zM22 10.38V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6.25" /><path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
      </motion.g>
    </IconSvg>
  );
}

/* 40. MailPlus — MailPlusLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" /><path d="m22 7l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7m17 9v6m-3-3h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 41. MailQuestionMark — MailQuestionMarkLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M22 10.35V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12.3" /><path d="m22 7l-8.97 5.7a2 2 0 0 1-2.06 0L2 7m18 11.5c.5-1 2-1 2-2.5a2 2 0 0 0-2-2a2.5 2.5 0 0 0-2 1m2 7h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 42. MailSearch — MailSearchLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M22 12.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h7.5" /><path d="m22 7l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7m16 14a3 3 0 1 0 0-6a3 3 0 0 0 0 6" /><circle cx="18" cy="18" r="3" /><path d="m22 22l-1.5-1.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 43. MailSend — MailSendLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M21.317 14.035a.5.5 0 0 1 .649.647l-2.75 7a.5.5 0 0 1-.928.01l-1.012-2.428a1 1 0 0 0-.54-.54l-2.427-1.008a.5.5 0 0 1 .008-.927z" /><path d="M22 10V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6.93" /><path d="m22 7l-8.97 5.7a2 2 0 0 1-2.06 0L2 7" />
      </motion.g>
    </IconSvg>
  );
}

/* 44. MailX — MailXLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M22 12.532V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8.792" /><path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7m14.5 9.5l5 5m0-5l-5 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 45. Mailbox — MailboxLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M22 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.5C2 7 4 5 6.5 5H18c2.2 0 4 1.8 4 4z" /><path d="M15 9h3v2M6.5 5C9 5 11 7 11 9.5V17a2 2 0 0 1-2 2m-3-9h1" />
      </motion.g>
    </IconSvg>
  );
}

/* 46. Mango — MangoLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m17 6l3-3M7 22a4 4 0 0 1-2.62-7.023A2 2 0 0 0 5 13.383V10a8 8 0 1 1 16 0A12 12 0 0 1 9 22z" />
      </motion.g>
    </IconSvg>
  );
}

/* 47. Map — MapLu */
export function MapIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0zm.894.211v15M9 3.236v15" />
      </motion.g>
    </IconSvg>
  );
}

/* 48. MapMinus — MapMinusLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m11 19l-1.106-.552a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0l4.212 2.106a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619V14m-6-8.236V14m6 4h-6M9 3.236v15" />
      </motion.g>
    </IconSvg>
  );
}

/* 49. MapPinCheck — MapPinCheckLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M19.43 12.935c.357-.967.57-1.955.57-2.935a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0a32 32 0 0 0 .813-.728" /><circle cx="12" cy="10" r="3" /><path d="m16 18l2 2l4-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 50. MapPinCheckInside — MapPinCheckInsideLu */
export function MapPinCheckInsideIcon({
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
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><path d="m9 10l2 2l4-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 51. MapPinHouse — MapPinHouseLu */
export function MapPinHouseIcon({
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
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1zm3-12a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 .601.2M18 22v-3" /><circle cx="10" cy="10" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 52. MapPinMinus — MapPinMinusLu */
export function MapPinMinusIcon({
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
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M18.977 14C19.6 12.701 20 11.343 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0a32 32 0 0 0 .824-.738" /><circle cx="12" cy="10" r="3" /><path d="M16 18h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 53. MapPinOff — MapPinOffLu */
export function MapPinOffIcon({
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
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12.75 7.09a3 3 0 0 1 2.16 2.16m2.162 7.822c-1.634 2.17-3.527 3.912-4.471 4.727a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 1.432-4.568M2 2l20 20" /><path d="M8.475 2.818A8 8 0 0 1 20 10c0 1.183-.31 2.377-.81 3.533M9.13 9.13a3 3 0 0 0 3.74 3.74" />
      </motion.g>
    </IconSvg>
  );
}

/* 54. MapPinPen — MapPinPenLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M17.97 9.304A8 8 0 0 0 2 10c0 4.69 4.887 9.562 7.022 11.468m12.356-4.842a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" /><circle cx="10" cy="10" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 55. MapPinPlus — MapPinPlusLu */
export function MapPinPlusIcon({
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
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M19.914 11.105A7 7 0 0 0 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0a32 32 0 0 0 .824-.738" /><circle cx="12" cy="10" r="3" /><path d="M16 18h6m-3-3v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 56. MapPinPlusInside — MapPinPlusInsideLu */
export function MapPinPlusInsideIcon({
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
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0m-8-3v6m-3-3h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 57. MapPinSearch — MapPinSearchLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12.248 21.969a1 1 0 0 1-.849-.17C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0q-.001.63-.112 1.262M22 22l-1.88-1.88" /><circle cx="12" cy="10" r="3" /><circle cx="18" cy="18" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 58. MapPinX — MapPinXLu */
export function MapPinXIcon({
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
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M19.752 11.901A7.8 7.8 0 0 0 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0l.09-.077" /><circle cx="12" cy="10" r="3" /><path d="m21.5 15.5l-5 5m5 0l-5-5" />
      </motion.g>
    </IconSvg>
  );
}

/* 59. MapPinned — MapPinnedLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0" /><path d="M4.474 15h-.197a1 1 0 0 0-.969.753l-1.097 4.35a1.5 1.5 0 0 0 1.444 1.898L20.344 22a1.5 1.5 0 0 0 1.446-1.897l-1.098-4.35a1 1 0 0 0-.969-.753h-.197" /><circle cx="12" cy="8" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 60. MapPlus — MapPlusLu */
export function MapPlusIcon({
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
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m11 19l-1.106-.552a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0l4.212 2.106a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619V12m-6-6.236V12m3 3v6m3-3h-6M9 3.236v15" />
      </motion.g>
    </IconSvg>
  );
}

/* 61. Margin — MarginLu */
export function MarginIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="6" height="6" x="9" y="9" rx="1" /><path d="M21 6v12M3 6v12m3 3h12M6 3h12" />
      </motion.g>
    </IconSvg>
  );
}

/* 62. MarginBottom — MarginBottomLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <rect width="6" height="6" x="9" y="9" rx="1" /><path d="M3 21h18" />
      </motion.g>
    </IconSvg>
  );
}

/* 63. MarginHorizontal — MarginHorizontalLu */
export function MarginHorizontalIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scaleX: [1, 1.09, 1] } : { scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="6" height="6" x="9" y="9" rx="1" /><path d="M21 3v18M3 3v18" />
      </motion.g>
    </IconSvg>
  );
}

/* 64. MarginLeft — MarginLeftLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, -2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <rect width="6" height="6" x="9" y="9" rx="1" /><path d="M3 3v18" />
      </motion.g>
    </IconSvg>
  );
}

/* 65. MarginRight — MarginRightLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <rect width="6" height="6" x="9" y="9" rx="1" /><path d="M21 3v18" />
      </motion.g>
    </IconSvg>
  );
}

/* 66. MarginVertical — MarginVerticalLu */
export function MarginVerticalIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scaleY: [1, 1.09, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="6" height="6" x="9" y="9" rx="1" /><path d="M3 21h18M3 3h18" />
      </motion.g>
    </IconSvg>
  );
}

/* 67. Mars — MarsLu */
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
      <motion.g
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, 1.6, 0], y: [0, -1.6, 0] }
            : { x: 0, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M16 3h5v5m0-5l-6.75 6.75" /><circle cx="10" cy="14" r="6" />
      </motion.g>
    </IconSvg>
  );
}

/* 68. MarsStroke — MarsStrokeLu */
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
      <motion.g
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, 1.6, 0], y: [0, -1.6, 0] }
            : { x: 0, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="m14 6l4 4m-1-7h4v4m0-4l-7.75 7.75" /><circle cx="9" cy="15" r="6" />
      </motion.g>
    </IconSvg>
  );
}

/* 69. Martini — MartiniLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, -10, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 12L4.207 4.207A.707.707 0 0 1 4.707 3h14.586a.707.707 0 0 1 .5 1.207zm0 0v10m-5 0h10" />
      </motion.g>
    </IconSvg>
  );
}

/* 70. Maximize — MaximizeLu */
export function MaximizeIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 71. Medal — MedalLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, -10, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M7.21 15L2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15M11 12L5.12 2.2M13 12l5.88-9.8M8 7h8" /><circle cx="12" cy="17" r="5" /><path d="M12 18v-2h-.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 72. MegaphoneOff — MegaphoneOffLu */
export function MegaphoneOffIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M11.636 6A13 13 0 0 0 19.4 3.2A1 1 0 0 1 21 4v11.344m-6.622-.987A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h1M2 2l20 20" /><path d="M6 14a12 12 0 0 0 2.4 7.2a2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14M8 8v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 73. Merge — MergeLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m8 6l4-4l4 4" /><path d="M12 2v10.3a4 4 0 0 1-1.172 2.872L4 22m16 0l-5-5" />
      </motion.g>
    </IconSvg>
  );
}

/* 74. MessageCircleCheck — MessageCircleCheckLu */
export function MessageCircleCheckIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719" /><path d="m16 9l-5.5 5.5L8 12" />
      </motion.g>
    </IconSvg>
  );
}

/* 75. MessageCircleCode — MessageCircleCodeLu */
export function MessageCircleCodeIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m10 9l-3 3l3 3m4 0l3-3l-3-3" /><path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719" />
      </motion.g>
    </IconSvg>
  );
}

/* 76. MessageCircleDashed — MessageCircleDashedLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10.1 2.182a10 10 0 0 1 3.8 0m0 19.636a10 10 0 0 1-3.8 0M17.609 3.72a10 10 0 0 1 2.69 2.7M2.182 13.9a10 10 0 0 1 0-3.8m18.098 7.51a10 10 0 0 1-2.7 2.69m4.238-10.2a10 10 0 0 1 0 3.8M3.721 6.391a10 10 0 0 1 2.7-2.69m-.258 17.416l-2.906.85a1 1 0 0 1-1.236-1.169l.965-2.98" />
      </motion.g>
    </IconSvg>
  );
}

/* 77. MessageCircleDashedCheck — MessageCircleDashedCheckLu */
export function MessageCircleDashedCheckIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10.1 2.182a10 10 0 0 1 3.8 0m0 19.636a10 10 0 0 1-3.8 0M17.609 3.72a10 10 0 0 1 2.69 2.7M2.182 13.9a10 10 0 0 1 0-3.8m18.098 7.51a10 10 0 0 1-2.7 2.69m4.238-10.2a10 10 0 0 1 0 3.8M3.721 6.391a10 10 0 0 1 2.7-2.69m-.258 17.416l-2.906.85a1 1 0 0 1-1.236-1.169l.965-2.98M16 9l-5.5 5.5L8 12" />
      </motion.g>
    </IconSvg>
  );
}

/* 78. MessageCircleExclamationPoint — MessageCircleExclamationPointLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719M12 8v4m0 4h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 79. MessageCircleHeart — MessageCircleHeartLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719" /><path d="M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 5.004 2.224a3 3 0 0 1-.832 2.083l-3.447 3.62a1 1 0 0 1-1.45-.001z" />
      </motion.g>
    </IconSvg>
  );
}

/* 80. MessageCircleOff — MessageCircleOffLu */
export function MessageCircleOffIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m2 2l20 20M4.93 4.929a10 10 0 0 0-1.938 11.412a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 0 0 11.302-1.989M8.35 2.69A10 10 0 0 1 21.3 15.65" />
      </motion.g>
    </IconSvg>
  );
}

/* 81. MessageCirclePlus — MessageCirclePlusLu */
export function MessageCirclePlusIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719M8 12h8m-4-4v8" />
      </motion.g>
    </IconSvg>
  );
}

/* 82. MessageCircleQuestionMark — MessageCircleQuestionMarkLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719" /><path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5m0 4h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 83. MessageCircleReply — MessageCircleReplyLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719" /><path d="M8 12h6a2 2 0 0 1 2 2v1" /><path d="m11 15l-3-3l3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 84. MessageCircleText — MessageCircleTextLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M3.086 17.509a2 2 0 0 0-.094-1.167a10 10 0 1 1 4.777 4.719a2 2 0 0 0-1.099-.092l-3.413.998a1 1 0 0 1-1.236-1.168zM8 12h9m-9 4h5M8 8h7" />
      </motion.g>
    </IconSvg>
  );
}

/* 85. MessageCircleX — MessageCircleXLu */
export function MessageCircleXIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719M15 9l-6 6m0-6l6 6" />
      </motion.g>
    </IconSvg>
  );
}

/* 86. MessageSquareCheck — MessageSquareCheckLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.7.7 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" /><path d="m9 11l2 2l4-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 87. MessageSquareDashed — MessageSquareDashedLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M14 3h2m0 16h-2M2 12v-2m0 6v5.286a.71.71 0 0 0 1.212.502l1.149-1.149M20 19a2 2 0 0 0 2-2v-1m0-6v2m0-6V5a2 2 0 0 0-2-2M4 3a2 2 0 0 0-2 2v1m6 13h2M8 3h2" />
      </motion.g>
    </IconSvg>
  );
}

/* 88. MessageSquareDiff — MessageSquareDiffLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2zm-12-2h4m-4-6h4m-2-2v4" />
      </motion.g>
    </IconSvg>
  );
}

/* 89. MessageSquareDot — MessageSquareDotLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12.7 3H4a2 2 0 0 0-2 2v16.286a.71.71 0 0 0 1.212.502l2.202-2.202A2 2 0 0 1 6.828 19H20a2 2 0 0 0 2-2v-4.7" /><circle cx="19" cy="6" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 90. MessageSquareExclamationPoint — MessageSquareExclamationPointLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2zm-10-2h.01M12 7v4" />
      </motion.g>
    </IconSvg>
  );
}

/* 91. MessageSquareHeart — MessageSquareHeartLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" /><path d="M7.5 9.5c0 .687.265 1.383.697 1.844l3.009 3.264a1.14 1.14 0 0 0 .407.314a1 1 0 0 0 .783-.004a1.14 1.14 0 0 0 .398-.31l3.008-3.264A2.77 2.77 0 0 0 16.5 9.5A2.5 2.5 0 0 0 12 8a2.5 2.5 0 0 0-4.5 1.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 92. MessageSquareLock — MessageSquareLockLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M22 8.5V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v16.286a.71.71 0 0 0 1.212.502l2.202-2.202A2 2 0 0 1 6.828 19H10" /><path d="M20 15v-2a2 2 0 0 0-4 0v2" /><rect width="8" height="5" x="14" y="15" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 93. MessageSquareOff — MessageSquareOffLu */
export function MessageSquareOffIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M19 19H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.7.7 0 0 1 2 21.286V5a2 2 0 0 1 1.184-1.826M2 2l20 20M8.656 3H20a2 2 0 0 1 2 2v11.344" />
      </motion.g>
    </IconSvg>
  );
}

/* 94. MessageSquarePlus — MessageSquarePlusLu */
export function MessageSquarePlusIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2zM12 8v6m-3-3h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 95. MessageSquareQuote — MessageSquareQuoteLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M14 14a2 2 0 0 0 2-2V8h-2" /><path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" /><path d="M8 14a2 2 0 0 0 2-2V8H8" />
      </motion.g>
    </IconSvg>
  );
}

/* 96. MessageSquareReply — MessageSquareReplyLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.7.7 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" /><path d="M16 14v-1a2 2 0 0 0-2-2H8" /><path d="m11 8l-3 3l3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 97. MessageSquareShare — MessageSquareShareLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 3H4a2 2 0 0 0-2 2v16.286a.71.71 0 0 0 1.212.502l2.202-2.202A2 2 0 0 1 6.828 19H20a2 2 0 0 0 2-2v-4M16 3h6v6m-6 0l6-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 98. MessageSquareText — MessageSquareTextLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2zM7 11h10M7 15h6M7 7h8" />
      </motion.g>
    </IconSvg>
  );
}

/* 99. MessageSquareX — MessageSquareXLu */
export function MessageSquareXIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2zm-7.5-8.5l-5 5m0-5l5 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 100. Metronome — MetronomeLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 11.4V9.1m0 7.9l6.59-6.59M15.05 5.7l-.218-.691a3 3 0 0 0-5.663 0L4.418 19.695A1 1 0 0 0 5.37 21h13.253a1 1 0 0 0 .951-1.31L18.45 16.2" /><circle cx="20" cy="9" r="2" />
      </motion.g>
    </IconSvg>
  );
}

export const ANIMATED_BATCH_3J_ITEMS: AnimatedBatch3JItem[] = [
  { id: "link-horizontal-off", label: "Link Horizontal Off", componentName: "LinkHorizontalOffIcon", motionSpec: "Subtle 1.06 acknowledgement pulse", category: "Batch 3J", Icon: LinkHorizontalOffIcon },
  { id: "link-interlocked", label: "Link Interlocked", componentName: "LinkInterlockedIcon", motionSpec: "Links pulse smoothly at center", category: "Batch 3J", Icon: LinkInterlockedIcon },
  { id: "link-off", label: "Link Off", componentName: "LinkOffIcon", motionSpec: "Subtle 1.06 acknowledgement pulse", category: "Batch 3J", Icon: LinkOffIcon },
  { id: "list", label: "List", componentName: "ListIcon", motionSpec: "Cohesive -1.6px lift with smooth settle", category: "Batch 3J", Icon: ListIcon },
  { id: "list-checks", label: "List Checks", componentName: "ListChecksIcon", motionSpec: "Cohesive -1.6px lift with smooth settle", category: "Batch 3J", Icon: ListChecksIcon },
  { id: "list-chevrons-down-up", label: "List Chevrons Down Up", componentName: "ListChevronsDownUpIcon", motionSpec: "Clean upward glide -2.2px", category: "Batch 3J", Icon: ListChevronsDownUpIcon },
  { id: "list-chevrons-up-down", label: "List Chevrons Up Down", componentName: "ListChevronsUpDownIcon", motionSpec: "Clean upward glide -2.2px", category: "Batch 3J", Icon: ListChevronsUpDownIcon },
  { id: "list-clock", label: "List Clock", componentName: "ListClockIcon", motionSpec: "Cohesive -1.8px lift keeping badge locked", category: "Batch 3J", Icon: ListClockIcon },
  { id: "list-collapse", label: "List Collapse", componentName: "ListCollapseIcon", motionSpec: "Gentle vertical breathing pulse", category: "Batch 3J", Icon: ListCollapseIcon },
  { id: "list-end", label: "List End", componentName: "ListEndIcon", motionSpec: "Clean rightward glide +2.0px", category: "Batch 3J", Icon: ListEndIcon },
  { id: "list-filter-plus", label: "List Filter Plus", componentName: "ListFilterPlusIcon", motionSpec: "Cohesive -1.8px lift keeping badge locked", category: "Batch 3J", Icon: ListFilterPlusIcon },
  { id: "list-indent-increase", label: "List Indent Increase", componentName: "ListIndentIncreaseIcon", motionSpec: "Clean rightward glide +2.0px", category: "Batch 3J", Icon: ListIndentIncreaseIcon },
  { id: "list-minus", label: "List Minus", componentName: "ListMinusIcon", motionSpec: "Subtle 1.06 acknowledgement pulse", category: "Batch 3J", Icon: ListMinusIcon },
  { id: "list-music", label: "List Music", componentName: "ListMusicIcon", motionSpec: "Cohesive -1.6px lift keeping geometry intact", category: "Batch 3J", Icon: ListMusicIcon },
  { id: "list-ordered", label: "List Ordered", componentName: "ListOrderedIcon", motionSpec: "Cohesive -1.6px lift keeping geometry intact", category: "Batch 3J", Icon: ListOrderedIcon },
  { id: "list-plus", label: "List Plus", componentName: "ListPlusIcon", motionSpec: "Cohesive -1.8px lift keeping badge locked", category: "Batch 3J", Icon: ListPlusIcon },
  { id: "list-restart", label: "List Restart", componentName: "ListRestartIcon", motionSpec: "Cohesive -1.6px lift keeping geometry intact", category: "Batch 3J", Icon: ListRestartIcon },
  { id: "list-sort-ascending", label: "List Sort Ascending", componentName: "ListSortAscendingIcon", motionSpec: "Clean upward glide -2.2px", category: "Batch 3J", Icon: ListSortAscendingIcon },
  { id: "list-start", label: "List Start", componentName: "ListStartIcon", motionSpec: "Clean leftward glide -2.0px", category: "Batch 3J", Icon: ListStartIcon },
  { id: "list-todo", label: "List Todo", componentName: "ListTodoIcon", motionSpec: "Cohesive -1.6px lift keeping geometry intact", category: "Batch 3J", Icon: ListTodoIcon },
  { id: "list-tree", label: "List Tree", componentName: "ListTreeIcon", motionSpec: "Cohesive -1.6px lift keeping geometry intact", category: "Batch 3J", Icon: ListTreeIcon },
  { id: "list-video", label: "List Video", componentName: "ListVideoIcon", motionSpec: "Cohesive -1.6px lift keeping geometry intact", category: "Batch 3J", Icon: ListVideoIcon },
  { id: "list-x", label: "List X", componentName: "ListXIcon", motionSpec: "Subtle 1.06 acknowledgement pulse", category: "Batch 3J", Icon: ListXIcon },
  { id: "list-x-corner", label: "List X Corner", componentName: "ListXCornerIcon", motionSpec: "Subtle 1.06 acknowledgement pulse", category: "Batch 3J", Icon: ListXCornerIcon },
  { id: "loader-circle", label: "Loader Circle", componentName: "LoaderCircleIcon", motionSpec: "Symmetric loader rotates 120° detent", category: "Batch 3J", Icon: LoaderCircleIcon },
  { id: "loader-pinwheel", label: "Loader Pinwheel", componentName: "LoaderPinwheelIcon", motionSpec: "Symmetric loader rotates 120° detent", category: "Batch 3J", Icon: LoaderPinwheelIcon },
  { id: "locate", label: "Locate", componentName: "LocateIcon", motionSpec: "Gentle 1.07 inspection pulse", category: "Batch 3J", Icon: LocateIcon },
  { id: "locate-off", label: "Locate Off", componentName: "LocateOffIcon", motionSpec: "Subtle 1.06 acknowledgement pulse", category: "Batch 3J", Icon: LocateOffIcon },
  { id: "lock-keyhole", label: "Lock Keyhole", componentName: "LockKeyholeIcon", motionSpec: "Lock lifts -1.8px cohesively", category: "Batch 3J", Icon: LockKeyholeIcon },
  { id: "lock-keyhole-open", label: "Lock Keyhole Open", componentName: "LockKeyholeOpenIcon", motionSpec: "Lock lifts -1.8px cohesively", category: "Batch 3J", Icon: LockKeyholeOpenIcon },
  { id: "logs", label: "Logs", componentName: "LogsIcon", motionSpec: "Cohesive -1.6px lift with smooth settle", category: "Batch 3J", Icon: LogsIcon },
  { id: "luggage", label: "Luggage", componentName: "LuggageIcon", motionSpec: "Cohesive -1.8px lift and settle", category: "Batch 3J", Icon: LuggageIcon },
  { id: "magnet", label: "Magnet", componentName: "MagnetIcon", motionSpec: "Object tilts -10° from center pivot", category: "Batch 3J", Icon: MagnetIcon },
  { id: "mail-badge", label: "Mail Badge", componentName: "MailBadgeIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MailBadgeIcon },
  { id: "mail-check", label: "Mail Check", componentName: "MailCheckIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MailCheckIcon },
  { id: "mail-clock", label: "Mail Clock", componentName: "MailClockIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MailClockIcon },
  { id: "mail-dot", label: "Mail Dot", componentName: "MailDotIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MailDotIcon },
  { id: "mail-exclamation-point", label: "Mail Exclamation Point", componentName: "MailExclamationPointIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MailExclamationPointIcon },
  { id: "mail-pen", label: "Mail Pen", componentName: "MailPenIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MailPenIcon },
  { id: "mail-plus", label: "Mail Plus", componentName: "MailPlusIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MailPlusIcon },
  { id: "mail-question-mark", label: "Mail Question Mark", componentName: "MailQuestionMarkIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MailQuestionMarkIcon },
  { id: "mail-search", label: "Mail Search", componentName: "MailSearchIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MailSearchIcon },
  { id: "mail-send", label: "Mail Send", componentName: "MailSendIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MailSendIcon },
  { id: "mail-x", label: "Mail X", componentName: "MailXIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MailXIcon },
  { id: "mailbox", label: "Mailbox", componentName: "MailboxIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MailboxIcon },
  { id: "mango", label: "Mango", componentName: "MangoIcon", motionSpec: "Cohesive -1.8px lift and settle", category: "Batch 3J", Icon: MangoIcon },
  { id: "map", label: "Map", componentName: "MapIcon", motionSpec: "Gentle 1.07 inspection pulse", category: "Batch 3J", Icon: MapIcon },
  { id: "map-minus", label: "Map Minus", componentName: "MapMinusIcon", motionSpec: "Subtle 1.06 acknowledgement pulse", category: "Batch 3J", Icon: MapMinusIcon },
  { id: "map-pin-check", label: "Map Pin Check", componentName: "MapPinCheckIcon", motionSpec: "Pin lifts -2.0px cohesively", category: "Batch 3J", Icon: MapPinCheckIcon },
  { id: "map-pin-check-inside", label: "Map Pin Check Inside", componentName: "MapPinCheckInsideIcon", motionSpec: "Pin lifts -2.0px cohesively", category: "Batch 3J", Icon: MapPinCheckInsideIcon },
  { id: "map-pin-house", label: "Map Pin House", componentName: "MapPinHouseIcon", motionSpec: "Pin lifts -2.0px cohesively", category: "Batch 3J", Icon: MapPinHouseIcon },
  { id: "map-pin-minus", label: "Map Pin Minus", componentName: "MapPinMinusIcon", motionSpec: "Pin lifts -2.0px cohesively", category: "Batch 3J", Icon: MapPinMinusIcon },
  { id: "map-pin-off", label: "Map Pin Off", componentName: "MapPinOffIcon", motionSpec: "Pin lifts -2.0px cohesively", category: "Batch 3J", Icon: MapPinOffIcon },
  { id: "map-pin-pen", label: "Map Pin Pen", componentName: "MapPinPenIcon", motionSpec: "Pin lifts -2.0px cohesively", category: "Batch 3J", Icon: MapPinPenIcon },
  { id: "map-pin-plus", label: "Map Pin Plus", componentName: "MapPinPlusIcon", motionSpec: "Pin lifts -2.0px cohesively", category: "Batch 3J", Icon: MapPinPlusIcon },
  { id: "map-pin-plus-inside", label: "Map Pin Plus Inside", componentName: "MapPinPlusInsideIcon", motionSpec: "Pin lifts -2.0px cohesively", category: "Batch 3J", Icon: MapPinPlusInsideIcon },
  { id: "map-pin-search", label: "Map Pin Search", componentName: "MapPinSearchIcon", motionSpec: "Pin lifts -2.0px cohesively", category: "Batch 3J", Icon: MapPinSearchIcon },
  { id: "map-pin-x", label: "Map Pin X", componentName: "MapPinXIcon", motionSpec: "Pin lifts -2.0px cohesively", category: "Batch 3J", Icon: MapPinXIcon },
  { id: "map-pinned", label: "Map Pinned", componentName: "MapPinnedIcon", motionSpec: "Pin lifts -2.0px cohesively", category: "Batch 3J", Icon: MapPinnedIcon },
  { id: "map-plus", label: "Map Plus", componentName: "MapPlusIcon", motionSpec: "Cohesive -1.8px lift keeping badge locked", category: "Batch 3J", Icon: MapPlusIcon },
  { id: "margin", label: "Margin", componentName: "MarginIcon", motionSpec: "Frame breathes cleanly to 1.07", category: "Batch 3J", Icon: MarginIcon },
  { id: "margin-bottom", label: "Margin Bottom", componentName: "MarginBottomIcon", motionSpec: "Clean downward glide +2.2px", category: "Batch 3J", Icon: MarginBottomIcon },
  { id: "margin-horizontal", label: "Margin Horizontal", componentName: "MarginHorizontalIcon", motionSpec: "Gentle horizontal breathing pulse", category: "Batch 3J", Icon: MarginHorizontalIcon },
  { id: "margin-left", label: "Margin Left", componentName: "MarginLeftIcon", motionSpec: "Clean leftward glide -2.0px", category: "Batch 3J", Icon: MarginLeftIcon },
  { id: "margin-right", label: "Margin Right", componentName: "MarginRightIcon", motionSpec: "Clean rightward glide +2.0px", category: "Batch 3J", Icon: MarginRightIcon },
  { id: "margin-vertical", label: "Margin Vertical", componentName: "MarginVerticalIcon", motionSpec: "Gentle vertical breathing pulse", category: "Batch 3J", Icon: MarginVerticalIcon },
  { id: "mars", label: "Mars", componentName: "MarsIcon", motionSpec: "Glides diagonally along vector", category: "Batch 3J", Icon: MarsIcon },
  { id: "mars-stroke", label: "Mars Stroke", componentName: "MarsStrokeIcon", motionSpec: "Glides diagonally along vector", category: "Batch 3J", Icon: MarsStrokeIcon },
  { id: "martini", label: "Martini", componentName: "MartiniIcon", motionSpec: "Object tilts -10° from center pivot", category: "Batch 3J", Icon: MartiniIcon },
  { id: "maximize", label: "Maximize", componentName: "MaximizeIcon", motionSpec: "Expands smoothly to 1.08 scale", category: "Batch 3J", Icon: MaximizeIcon },
  { id: "medal", label: "Medal", componentName: "MedalIcon", motionSpec: "Object tilts -10° from center pivot", category: "Batch 3J", Icon: MedalIcon },
  { id: "megaphone-off", label: "Megaphone Off", componentName: "MegaphoneOffIcon", motionSpec: "Subtle 1.06 acknowledgement pulse", category: "Batch 3J", Icon: MegaphoneOffIcon },
  { id: "merge", label: "Merge", componentName: "MergeIcon", motionSpec: "Expands smoothly to 1.08 scale", category: "Batch 3J", Icon: MergeIcon },
  { id: "message-circle-check", label: "Message Circle Check", componentName: "MessageCircleCheckIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageCircleCheckIcon },
  { id: "message-circle-code", label: "Message Circle Code", componentName: "MessageCircleCodeIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageCircleCodeIcon },
  { id: "message-circle-dashed", label: "Message Circle Dashed", componentName: "MessageCircleDashedIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageCircleDashedIcon },
  { id: "message-circle-dashed-check", label: "Message Circle Dashed Check", componentName: "MessageCircleDashedCheckIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageCircleDashedCheckIcon },
  { id: "message-circle-exclamation-point", label: "Message Circle Exclamation Point", componentName: "MessageCircleExclamationPointIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageCircleExclamationPointIcon },
  { id: "message-circle-heart", label: "Message Circle Heart", componentName: "MessageCircleHeartIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageCircleHeartIcon },
  { id: "message-circle-off", label: "Message Circle Off", componentName: "MessageCircleOffIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageCircleOffIcon },
  { id: "message-circle-plus", label: "Message Circle Plus", componentName: "MessageCirclePlusIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageCirclePlusIcon },
  { id: "message-circle-question-mark", label: "Message Circle Question Mark", componentName: "MessageCircleQuestionMarkIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageCircleQuestionMarkIcon },
  { id: "message-circle-reply", label: "Message Circle Reply", componentName: "MessageCircleReplyIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageCircleReplyIcon },
  { id: "message-circle-text", label: "Message Circle Text", componentName: "MessageCircleTextIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageCircleTextIcon },
  { id: "message-circle-x", label: "Message Circle X", componentName: "MessageCircleXIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageCircleXIcon },
  { id: "message-square-check", label: "Message Square Check", componentName: "MessageSquareCheckIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageSquareCheckIcon },
  { id: "message-square-dashed", label: "Message Square Dashed", componentName: "MessageSquareDashedIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageSquareDashedIcon },
  { id: "message-square-diff", label: "Message Square Diff", componentName: "MessageSquareDiffIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageSquareDiffIcon },
  { id: "message-square-dot", label: "Message Square Dot", componentName: "MessageSquareDotIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageSquareDotIcon },
  { id: "message-square-exclamation-point", label: "Message Square Exclamation Point", componentName: "MessageSquareExclamationPointIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageSquareExclamationPointIcon },
  { id: "message-square-heart", label: "Message Square Heart", componentName: "MessageSquareHeartIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageSquareHeartIcon },
  { id: "message-square-lock", label: "Message Square Lock", componentName: "MessageSquareLockIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageSquareLockIcon },
  { id: "message-square-off", label: "Message Square Off", componentName: "MessageSquareOffIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageSquareOffIcon },
  { id: "message-square-plus", label: "Message Square Plus", componentName: "MessageSquarePlusIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageSquarePlusIcon },
  { id: "message-square-quote", label: "Message Square Quote", componentName: "MessageSquareQuoteIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageSquareQuoteIcon },
  { id: "message-square-reply", label: "Message Square Reply", componentName: "MessageSquareReplyIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageSquareReplyIcon },
  { id: "message-square-share", label: "Message Square Share", componentName: "MessageSquareShareIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageSquareShareIcon },
  { id: "message-square-text", label: "Message Square Text", componentName: "MessageSquareTextIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageSquareTextIcon },
  { id: "message-square-x", label: "Message Square X", componentName: "MessageSquareXIcon", motionSpec: "Cohesive 1.07 pulse around center", category: "Batch 3J", Icon: MessageSquareXIcon },
  { id: "metronome", label: "Metronome", componentName: "MetronomeIcon", motionSpec: "Cohesive -1.8px lift and settle", category: "Batch 3J", Icon: MetronomeIcon },
];
