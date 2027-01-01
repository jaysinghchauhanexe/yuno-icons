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

export interface AnimatedBatch3EItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 3E";
  Icon: (props: AnimatedIconProps) => ReactElement;
}

/* 1. CirclePersonArmsSpread — CirclePersonArmsSpreadIcon */
export function CirclePersonArmsSpreadIcon({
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
      <path d="M15 17l-3-3" />
      <path d="M9 17l3-3v-3" />
      <motion.path
        d="M8 10s2 1 4 1s4-1 4-1"
        initial={false}
        style={pivot(12, 11)}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 0.85, 1], scale: [1, 1.09, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.circle
        cx="12"
        cy="7"
        r=".5"
        fill="currentColor"
        initial={false}
        animate={active && !reduced ? { y: [0, -0.9, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 2. CirclePlay — CirclePlayIcon */
export function CirclePlayIcon({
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
        d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"
        initial={false}
        style={pivot(12.26, 12)}
        animate={
          active && !reduced
            ? { x: [0, 2.1, 0], scale: [1, 1.08, 1] }
            : { x: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 3. CirclePlus — CirclePlusIcon */
export function CirclePlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 90 : 0 }}
        transition={easeOut}
      >
        <path d="M8 12h8" />
        <path d="M12 8v8" />
      </motion.g>
    </IconSvg>
  );
}

/* 4. CirclePoundSterling — CirclePoundSterlingIcon */
export function CirclePoundSterlingIcon({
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
        d="M10 16V9.5a1 1 0 0 1 5 0"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M8 12h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M8 16h7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.22 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 5. CirclePower — CirclePowerIcon */
export function CirclePowerIcon({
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
        d="M12 7v4"
        initial={false}
        animate={active && !reduced ? { y: [0, 1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.42, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M7.998 9.003a5 5 0 1 0 8-.005"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.1, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 6. CircleSlash — CircleSlashIcon */
export function CircleSlashIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.circle
        cx="12"
        cy="12"
        r="10"
        initial={false}
        animate={{ opacity: active && !reduced ? 0.78 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M9 15l6-6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 7. CircleSlash2 — CircleSlash2Icon */
export function CircleSlash2Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.circle
        cx="12"
        cy="12"
        r="10"
        initial={false}
        animate={{ opacity: active && !reduced ? 0.78 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M22 2L2 22"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 8. CircleSmall — CircleSmallIcon */
export function CircleSmallIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.circle
        cx="12"
        cy="12"
        r="6"
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], rotate: [-25, 0] }
            : { pathLength: 1, rotate: 0 }
        }
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 9. CircleSpeedLines — CircleSpeedLinesIcon */
export function CircleSpeedLinesIcon({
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
        d="M6 12H2"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.8, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M7.338 7H3.5"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.08 : 0, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M7.338 17H4"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.14 : 0, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.circle
        cx="16"
        cy="12"
        r="6"
        initial={false}
        style={pivot(16, 12)}
        animate={
          active && !reduced
            ? { x: [0, 2.0, 0], scaleX: [1, 1.06, 1] }
            : { x: 0, scaleX: 1 }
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

/* 10. CircleStar — CircleStarIcon */
export function CircleStarIcon({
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
      <motion.path
        d="M11.051 7.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.867l-1.156-1.152a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z"
        initial={false}
        style={pivot(12.01, 12.04)}
        animate={{ rotate: active && !reduced ? 72 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 11. CircleStop — CircleStopIcon */
export function CircleStopIcon({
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
      <motion.rect
        width="6"
        height="6"
        x="9"
        y="9"
        rx="1"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 0.82, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.42, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 12. CircleUser — CircleUserIcon */
export function CircleUserIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <motion.circle
        cx="12"
        cy="10"
        r="3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 13. CircleUserRound — CircleUserRoundIcon */
export function CircleUserRoundIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <motion.circle
        cx="12"
        cy="11"
        r="4"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M17.925 20.056a6 6 0 0 0-11.851.001"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 14. CircleX — CircleXIcon */
export function CircleXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M15 9l-6 6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M9 9l6 6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 15. CircuitBoard — CircuitBoardIcon */
export function CircuitBoardIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M11 9h4a2 2 0 0 0 2-2V3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.circle
        cx="9"
        cy="9"
        r="2"
        initial={false}
        style={pivot(9, 9)}
        animate={active && !reduced ? { scale: [1, 1.18, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M7 21v-4a2 2 0 0 1 2-2h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.circle
        cx="15"
        cy="15"
        r="2"
        initial={false}
        style={pivot(15, 15)}
        animate={active && !reduced ? { scale: [1, 1.18, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 16. Citrus — CitrusIcon */
export function CitrusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M21.66 17.67a1.08 1.08 0 0 1-.04 1.6A12 12 0 0 1 4.73 2.38a1.1 1.1 0 0 1 1.61-.04z" />
      <motion.path
        d="M19.65 15.66A8 8 0 0 1 8.35 4.34"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M14 10v7.85"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M14 10l-5.5 5.5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M14 10H6.15"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.2 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 17. Clapperboard — ClapperboardIcon */
export function ClapperboardIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <motion.g
        initial={false}
        style={pivot(3, 11)}
        animate={active && !reduced ? { rotate: [0, -8, 16, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.28, 0.62, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M20.2 6L3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z" />
        <path d="M12.296 3.464l3.02 3.956" />
        <path d="M6.18 5.276l3.1 3.899" />
      </motion.g>
    </IconSvg>
  );
}

/* 18. ClefAlto — ClefAltoIcon */
export function ClefAltoIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M6 4v16" />
      <path d="M10 4v16" />
      <motion.path
        d="M14 4.764a3 3 0 1 1-.152 4.327A4 4 0 0 1 10 12a4 4 0 0 1 3.848 2.909A3 3 0 1 1 14 19.236"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 19. ClefBass — ClefBassIcon */
export function ClefBassIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="7" cy="8" r="2" />
      <motion.path
        d="M5 8c0-4 4-4 4-4c6 0 6 6 6 6c0 7-10 11-10 11"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
      <motion.path
        d="M19 6h.01"
        initial={false}
        style={pivot(19, 6)}
        animate={active && !reduced ? { scale: [1, 1.35, 1], x: [0, 1.2, 0] } : { scale: 1, x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M19 11h.01"
        initial={false}
        style={pivot(19, 11)}
        animate={active && !reduced ? { scale: [1, 1.35, 1], x: [0, 1.2, 0] } : { scale: 1, x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.2 : 0, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 20. ClefTreble — ClefTrebleIcon */
export function ClefTrebleIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M10.586 21.414a2 2 0 0 0 3.378-1.791L11.036 4.377a2 2 0 1 1 3.378 1.037C12.414 7.414 7 8 7 13a5 5 0 0 0 5 5a5 4 0 0 0 5-4a3 3 0 0 0-3-3a3 2 0 0 0-3 2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 21. ClipboardClock — ClipboardClockIcon */
export function ClipboardClockIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="8" height="4" x="8" y="2" rx="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v2.512" />
      <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.516" />
      <circle cx="17" cy="17" r="5" />
      <motion.path
        d="M17 15.5v1.7l1 .625"
        initial={false}
        style={pivot(17, 17)}
        animate={{ rotate: active && !reduced ? 60 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 22. ClipboardList — ClipboardListIcon */
export function ClipboardListIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <motion.path
        d="M8 11h.01"
        initial={false}
        style={pivot(8, 11)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 11h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M8 16h.01"
        initial={false}
        style={pivot(8, 16)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.14 : 0, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 16h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 23. ClipboardMinus — ClipboardMinusIcon */
export function ClipboardMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <motion.path
        d="M9 14h6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 24. ClipboardPaste — ClipboardPasteIcon */
export function ClipboardPasteIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="8" height="4" x="8" y="2" rx="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v2.37" />
      <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.37" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 2.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 14h8" />
        <path d="M17 17l3-3l-3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 25. ClipboardPen — ClipboardPenIcon */
export function ClipboardPenIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="8" height="4" x="8" y="2" rx="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v2" />
      <path d="M8 22H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <motion.path
        d="M21.34 15.664a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"
        initial={false}
        style={pivot(12, 22)}
        animate={
          active && !reduced
            ? { rotate: [0, -12, 5, 0], x: [0, 1.0, -0.4, 0] }
            : { rotate: 0, x: 0 }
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

/* 26. ClipboardPenLine — ClipboardPenLineIcon */
export function ClipboardPenLineIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="8" height="4" x="8" y="2" rx="1" />
      <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.5M16 4h2a2 2 0 0 1 1.73 1" />
      <motion.path
        d="M8 18h1"
        initial={false}
        style={pivot(8.5, 18)}
        animate={
          active && !reduced
            ? { pathLength: [0.1, 1], scaleX: [1, 1.35, 1] }
            : { pathLength: 1, scaleX: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"
        initial={false}
        style={pivot(13.2, 17.8)}
        animate={
          active && !reduced
            ? { rotate: [0, -10, 4, 0], x: [0, 1.6, 0.4, 0], y: [0, -0.5, 0.2, 0] }
            : { rotate: 0, x: 0, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.35, 0.7, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 27. ClipboardPlus — ClipboardPlusIcon */
export function ClipboardPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <motion.g
        initial={false}
        style={pivot(12, 14)}
        animate={{ rotate: active && !reduced ? 90 : 0 }}
        transition={easeOut}
      >
        <path d="M9 14h6" />
        <path d="M12 17v-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 28. ClipboardType — ClipboardTypeIcon */
export function ClipboardTypeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <motion.path
        d="M12 11v6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M9 12v-1h6v1"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M11 17h2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.6, delay: active ? baseSec * 0.2 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 29. Clock1 — Clock1Icon */
export function Clock1Icon({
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
      <motion.path
        d="M12 6v6"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M12 12l2-4"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 15 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 30. Clock10 — Clock10Icon */
export function Clock10Icon({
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
      <motion.path
        d="M12 6v6"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M12 12l-4-2"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 15 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 31. Clock11 — Clock11Icon */
export function Clock11Icon({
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
      <motion.path
        d="M12 6v6"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M12 12l-2-4"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 15 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 32. Clock12 — Clock12Icon */
export function Clock12Icon({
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
      <motion.path
        d="M12 6v6"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 30 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 33. Clock2 — Clock2Icon */
export function Clock2Icon({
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
      <motion.path
        d="M12 6v6"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M12 12l4-2"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 15 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 34. Clock3 — Clock3Icon */
export function Clock3Icon({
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
      <motion.path
        d="M12 6v6"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M12 12h4"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 15 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 35. Clock4 — Clock4Icon */
export function Clock4Icon({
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
      <motion.path
        d="M12 6v6"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M12 12l4 2"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 15 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 36. Clock6 — Clock6Icon */
export function Clock6Icon({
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
      <motion.path
        d="M12 6v6"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M12 12v4"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 15 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 37. Clock7 — Clock7Icon */
export function Clock7Icon({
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
      <motion.path
        d="M12 6v6"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M12 12l-2 4"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 15 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 38. Clock8 — Clock8Icon */
export function Clock8Icon({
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
      <motion.path
        d="M12 6v6"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M12 12l-4 2"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 15 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 39. Clock9 — Clock9Icon */
export function Clock9Icon({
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
      <motion.path
        d="M12 6v6"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M12 12H8"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 15 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 40. ClockArrowDown — ClockArrowDownIcon */
export function ClockArrowDownIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21.83 13.849a10 10 0 1 0-8.565 8.073" />
      <motion.path
        d="M12 6v6"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 30 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M12 12l2.422 1.211"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 12 : 0 }}
        transition={easeInOut}
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M18 21l-3-3" />
        <path d="M21 18l-3 3v-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 41. ClockArrowLeft — ClockArrowLeftIcon */
export function ClockArrowLeftIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M13.265 21.92a10 10 0 1 1 8.565-8.073" />
      <motion.path
        d="M12 6v6"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 30 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M12 12l2.229 1.114"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 12 : 0 }}
        transition={easeInOut}
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, -2.0, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M15 18h6" />
        <path d="m18 15l-3 3l3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 42. ClockArrowRight — ClockArrowRightIcon */
export function ClockArrowRightIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M13.85 21.83a10 10 0 1 1 8.07-8.566" />
      <motion.path
        d="M12 6v6"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 30 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M12 12l2.422 1.211"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 12 : 0 }}
        transition={easeInOut}
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 2.4, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M18 15l3 3l-3 3" />
        <path d="M21 18h-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 43. ClockCheck — ClockCheckIcon */
export function ClockCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21.95 13a10 10 0 1 0-8.685 8.92" />
      <motion.path
        d="M12 6v6"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 30 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M12 12l4 2"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 12 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M16 19l2 2l4-4"
        initial={false}
        style={pivot(19, 19)}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], scale: [0.94, 1.08, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={quick}
      />
    </IconSvg>
  );
}

/* 44. ClockExclamationPoint — ClockExclamationPointIcon */
export function ClockExclamationPointIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21.25 8.2A10 10 0 1 0 16 21.16" />
      <motion.path
        d="M12 6v6"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 30 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M12 12l4 2"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 12 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M20 12v5"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], y: [0, -1.6, 0] }
            : { pathLength: 1, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M20 21h.01"
        initial={false}
        style={pivot(20, 21)}
        animate={active && !reduced ? { scale: [1, 1.25, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 45. ClockFading — ClockFadingIcon */
export function ClockFadingIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M12 2a10 10 0 0 1 7.38 16.75" />
      <motion.path
        d="M12 6v6"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M12 12l4 2"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 15 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M4.636 5.235a10 10 0 0 1 .891-.857"
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M2.5 8.875a10 10 0 0 0-.5 3"
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.08 : 0,
                times: [0, 0.5, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M2.83 16a10 10 0 0 0 2.43 3.4"
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.16 : 0,
                times: [0, 0.5, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M8.644 21.42a10 10 0 0 0 7.631-.38"
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.24 : 0,
                times: [0, 0.5, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 46. ClockPlus — ClockPlusIcon */
export function ClockPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21.92 13.267a10 10 0 1 0-8.653 8.653" />
      <motion.path
        d="M12 6v6"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 30 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M12 12l3.644 1.822"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 12 : 0 }}
        transition={easeInOut}
      />
      <motion.g
        initial={false}
        style={pivot(19, 19)}
        animate={{ rotate: active && !reduced ? 90 : 0 }}
        transition={easeOut}
      >
        <path d="M16 19h6" />
        <path d="M19 16v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 47. ClockX — ClockXIcon */
export function ClockXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M13 21.95A10 10 0 1 1 21.95 13" />
      <motion.path
        d="M12 6v6"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 30 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M12 12l3.034 1.517"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 12 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M17 17l5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M22 17l-5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 48. ClosedCaption — ClosedCaptionIcon */
export function ClosedCaptionIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <motion.path
        d="M10 9.17a3 3 0 1 0 0 5.66"
        initial={false}
        style={pivot(8.5, 12)}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], scale: [0.94, 1.06, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={quick}
      />
      <motion.path
        d="M17 9.17a3 3 0 1 0 0 5.66"
        initial={false}
        style={pivot(15.5, 12)}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], scale: [0.94, 1.06, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 49. CloudCheck — CloudCheckIcon */
export function CloudCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327" />
      <motion.path
        d="m17 15l-5.5 5.5L9 18"
        initial={false}
        style={pivot(13, 17.75)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], scale: [1, 1.1, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={quick}
      />
    </IconSvg>
  );
}

/* 50. CloudCog — CloudCogIcon */
export function CloudCogIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4.2 15.1a7 7 0 1 1 9.93-9.858A7 7 0 0 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.2" />
      <motion.g
        initial={false}
        style={pivot(12, 17)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      >
        <path d="m10.852 19.772l-.383.924m2.679-6.468l.383-.923m-.383 6.467a3 3 0 1 0-2.296-5.544l-.383-.923" />
        <path d="m13.53 20.696l-.382-.924a3 3 0 1 1-2.296-5.544m3.92 1.624l.923-.383m-.923 2.679l.923.383" />
        <path d="M9.228 15.852l-.923-.383" />
        <path d="M9.228 18.148l-.923.383" />
      </motion.g>
    </IconSvg>
  );
}

/* 51. CloudDownload — CloudDownloadIcon */
export function CloudDownloadIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M5 16.748A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 2.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 21v-8" />
        <path d="M9 18l3 3l3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 52. CloudDrizzle — CloudDrizzleIcon */
export function CloudDrizzleIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <motion.g
        initial={false}
        animate={
          active && !reduced
            ? { y: [0, 2.2, 0], opacity: [1, 0.45, 1] }
            : { y: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M8 14v1" />
        <path d="M8 19v1" />
      </motion.g>
      <motion.g
        initial={false}
        animate={
          active && !reduced
            ? { y: [0, 2.2, 0], opacity: [1, 0.45, 1] }
            : { y: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.14 : 0,
                times: [0, 0.5, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      >
        <path d="M12 16v1" />
        <path d="M12 21v1" />
      </motion.g>
      <motion.g
        initial={false}
        animate={
          active && !reduced
            ? { y: [0, 2.2, 0], opacity: [1, 0.45, 1] }
            : { y: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.28 : 0,
                times: [0, 0.5, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      >
        <path d="M16 14v1" />
        <path d="M16 19v1" />
      </motion.g>
    </IconSvg>
  );
}

/* 53. CloudExclamationPoint — CloudExclamationPointIcon */
export function CloudExclamationPointIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M8.128 16.949A7 7 0 1 1 15.71 8h1.79a1 1 0 0 1 0 9h-1.642" />
      <motion.path
        d="M12 12v4"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], y: [0, -1.4, 0] }
            : { pathLength: 1, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 20h.01"
        initial={false}
        style={pivot(12, 20)}
        animate={active && !reduced ? { scale: [1, 1.4, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.12 : 0,
                times: [0, 0.5, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 54. CloudFog — CloudFogIcon */
export function CloudFogIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <motion.path
        d="M16 17H7"
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, 2.2, 0], opacity: [1, 0.65, 1] }
            : { x: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M17 21H9"
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, -2.2, 0], opacity: [1, 0.65, 1] }
            : { x: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.1 : 0,
                times: [0, 0.5, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 55. CloudHail — CloudHailIcon */
export function CloudHailIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <motion.g
        initial={false}
        animate={
          active && !reduced
            ? { y: [0, 2.0, 0], opacity: [1, 0.5, 1] }
            : { y: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M8 14v2" />
        <path d="M8 20h.01" />
      </motion.g>
      <motion.g
        initial={false}
        animate={
          active && !reduced
            ? { y: [0, 2.0, 0], opacity: [1, 0.5, 1] }
            : { y: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.14 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      >
        <path d="M12 16v2" />
        <path d="M12 22h.01" />
      </motion.g>
      <motion.g
        initial={false}
        animate={
          active && !reduced
            ? { y: [0, 2.0, 0], opacity: [1, 0.5, 1] }
            : { y: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.28 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      >
        <path d="M16 14v2" />
        <path d="M16 20h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 56. CloudMoon — CloudMoonIcon */
export function CloudMoonIcon({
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
        d="M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"
        initial={false}
        style={pivot(16, 8.76)}
        animate={
          active && !reduced
            ? { rotate: -10, x: 0.9, y: -0.7 }
            : { rotate: 0, x: 0, y: 0 }
        }
        transition={easeInOut}
      />
      <path d="M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6z" />
    </IconSvg>
  );
}

/* 57. CloudMoonRain — CloudMoonRainIcon */
export function CloudMoonRainIcon({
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
        d="M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"
        initial={false}
        style={pivot(16, 8.76)}
        animate={
          active && !reduced
            ? { rotate: -10, x: 0.9, y: -0.7 }
            : { rotate: 0, x: 0, y: 0 }
        }
        transition={easeInOut}
      />
      <path d="M3 20a5 5 0 1 1 8.9-4H13a3 3 0 0 1 2 5.24" />
      <motion.path
        d="M7 19v2"
        initial={false}
        animate={
          active && !reduced
            ? { y: [0, 2.2, 0], opacity: [1, 0.45, 1] }
            : { y: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M11 20v2"
        initial={false}
        animate={
          active && !reduced
            ? { y: [0, 2.2, 0], opacity: [1, 0.45, 1] }
            : { y: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.16 : 0,
                times: [0, 0.5, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 58. CloudOff — CloudOffIcon */
export function CloudOffIcon({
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
        animate={{ opacity: active ? 0.72 : 1 }}
        transition={easeOut}
      >
        <path d="M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057" />
        <path d="M18.796 18.81A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 59. CloudRainWind — CloudRainWindIcon */
export function CloudRainWindIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <motion.path
        d="M9 13l-3 7"
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, -1.0, 0], y: [0, 2.3, 0], opacity: [1, 0.5, 1] }
            : { x: 0, y: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M9.2 22l3-7"
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, -1.0, 0], y: [0, 2.3, 0], opacity: [1, 0.5, 1] }
            : { x: 0, y: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.12 : 0,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M17 13l-3 7"
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, -1.0, 0], y: [0, 2.3, 0], opacity: [1, 0.5, 1] }
            : { x: 0, y: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.24 : 0,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 60. CloudSnow — CloudSnowIcon */
export function CloudSnowIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <motion.g
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, -0.8, 0.6, 0], y: [0, 2.0, 0], opacity: [1, 0.5, 1] }
            : { x: 0, y: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.35, 0.7, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M8 15h.01" />
        <path d="M8 19h.01" />
      </motion.g>
      <motion.g
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, 0.8, -0.6, 0], y: [0, 2.0, 0], opacity: [1, 0.5, 1] }
            : { x: 0, y: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.14 : 0,
                times: [0, 0.35, 0.7, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      >
        <path d="M12 17h.01" />
        <path d="M12 21h.01" />
      </motion.g>
      <motion.g
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, -0.8, 0.6, 0], y: [0, 2.0, 0], opacity: [1, 0.5, 1] }
            : { x: 0, y: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.28 : 0,
                times: [0, 0.35, 0.7, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      >
        <path d="M16 15h.01" />
        <path d="M16 19h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 61. CloudSun — CloudSunIcon */
export function CloudSunIcon({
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
        d="M15.947 12.65a4 4 0 0 0-5.925-4.128"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: 1.07 } : { scale: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M12 2v2"
        initial={false}
        animate={active && !reduced ? { y: -1.4 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M4.93 4.93l1.41 1.41"
        initial={false}
        animate={active && !reduced ? { x: -1.0, y: -1.0 } : { x: 0, y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.06 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M19.07 4.93l-1.41 1.41"
        initial={false}
        animate={active && !reduced ? { x: 1.0, y: -1.0 } : { x: 0, y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M20 12h2"
        initial={false}
        animate={active && !reduced ? { x: 1.4 } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.18 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6" />
    </IconSvg>
  );
}

/* 62. CloudSunRain — CloudSunRainIcon */
export function CloudSunRainIcon({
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
        d="M15.947 12.65a4 4 0 0 0-5.925-4.128"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: 1.07 } : { scale: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M12 2v2"
        initial={false}
        animate={active && !reduced ? { y: -1.4 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M4.93 4.93l1.41 1.41"
        initial={false}
        animate={active && !reduced ? { x: -1.0, y: -1.0 } : { x: 0, y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.06 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M19.07 4.93l-1.41 1.41"
        initial={false}
        animate={active && !reduced ? { x: 1.0, y: -1.0 } : { x: 0, y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M20 12h2"
        initial={false}
        animate={active && !reduced ? { x: 1.4 } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.18 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <path d="M3 20a5 5 0 1 1 8.9-4H13a3 3 0 0 1 2 5.24" />
      <motion.path
        d="M7 19v2"
        initial={false}
        animate={
          active && !reduced
            ? { y: [0, 2.2, 0], opacity: [1, 0.45, 1] }
            : { y: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M11 20v2"
        initial={false}
        animate={
          active && !reduced
            ? { y: [0, 2.2, 0], opacity: [1, 0.45, 1] }
            : { y: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.16 : 0,
                times: [0, 0.5, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 63. CloudUpload — CloudUploadIcon */
export function CloudUploadIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M5 16.75A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 13v8" />
        <path d="M9 16l3-3l3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 64. Cloudy — CloudyIcon */
export function CloudyIcon({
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
        d="M21.832 9A3 3 0 0 0 19 7h-2.207a5.5 5.5 0 0 0-10.72.61"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <path d="M17.5 12a1 1 0 1 1 0 9H9.006a7 7 0 1 1 6.702-9z" />
    </IconSvg>
  );
}

/* 65. Clover — CloverIcon */
export function CloverIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(2, 22)}
        animate={active && !reduced ? { rotate: -7 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M16.17 7.83L2 22" />
        <path d="M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 1 1-4.17-3.81A1 1 0 1 1 4 12" />
        <motion.path
          d="M7.83 7.83l8.34 8.34"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={easeOut}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 66. Club — ClubIcon */
export function ClubIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 17.66V22" />
      <motion.path
        d="M17.28 9.05a5.5 5.5 0 1 0-10.56 0A5.5 5.5 0 1 0 12 17.66a5.5 5.5 0 1 0 5.28-8.6Z"
        initial={false}
        style={pivot(12, 17.66)}
        animate={active && !reduced ? { rotate: -10 } : { rotate: 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 67. Coffee — CoffeeIcon */
export function CoffeeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" />
      <motion.path
        d="M6 2v2"
        initial={false}
        animate={
          active && !reduced
            ? { y: [0, -2.0, 0], opacity: [1, 0.45, 1] }
            : { y: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M10 2v2"
        initial={false}
        animate={
          active && !reduced
            ? { y: [0, -2.0, 0], opacity: [1, 0.45, 1] }
            : { y: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.14 : 0,
                times: [0, 0.5, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M14 2v2"
        initial={false}
        animate={
          active && !reduced
            ? { y: [0, -2.0, 0], opacity: [1, 0.45, 1] }
            : { y: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.28 : 0,
                times: [0, 0.5, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 68. Cog — CogIcon */
export function CogIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="2" />
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 60 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="12" r="8" />
        <path d="M11 10.27L7 3.34m4 10.39l-4 6.93M12 22v-2m0-18v2m2 8h8m-5 8.66l-1-1.73m1-15.59l-1 1.73M2 12h2m16.66 5l-1.73-1m1.73-9l-1.73 1M3.34 17l1.73-1M3.34 7l1.73 1" />
      </motion.g>
    </IconSvg>
  );
}

/* 69. Columns2PlusLeft — Columns2PlusLeftIcon */
export function Columns2PlusLeftIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 5.536V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-.535" />
      <motion.path
        d="M12 3v18"
        initial={false}
        animate={active && !reduced ? { x: 1.4 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.g
        initial={false}
        style={pivot(5, 12)}
        animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <motion.path
          d="M5 15V9"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={quick}
        />
        <motion.path
          d="M8 12H2"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.72,
                  delay: active ? baseSec * 0.08 : 0,
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 70. Columns3 — Columns3Icon */
export function Columns3Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M9 3v18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M15 3v18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.14 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 71. Columns3Cog — Columns3CogIcon */
export function Columns3CogIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10.6 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.6" />
      <path d="M9 3v18" />
      <path d="M15 3v7.6" />
      <motion.g
        initial={false}
        style={pivot(18, 18)}
        animate={active && !reduced ? { rotate: 45 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <circle cx="18" cy="18" r="3" />
        <path d="M14.305 19.53l.923-.382" />
        <path d="M15.229 16.852l-.924-.383" />
        <path d="M16.852 15.228l-.383-.923" />
        <path d="M16.852 20.772l-.383.924" />
        <path d="M19.148 15.228l.383-.923" />
        <path d="M19.53 21.696l-.382-.924" />
        <path d="M20.773 16.852l.922-.383" />
        <path d="M20.773 19.148l.922.383" />
      </motion.g>
    </IconSvg>
  );
}

/* 72. Columns4 — Columns4Icon */
export function Columns4Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M7.5 3v18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M12 3v18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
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
        d="M16.5 3v18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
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
    </IconSvg>
  );
}

/* 73. Combine — CombineIcon */
export function CombineIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="7" height="7" x="3" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="14" rx="1" />
      <motion.path
        d="M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1"
        initial={false}
        animate={active && !reduced ? { x: [0, -2.0, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.08 : 0,
                times: [0, 0.45, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 1.8, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M7 15l3 3" />
        <path d="M7 21l3-3H5a2 2 0 0 1-2-2v-2" />
      </motion.g>
    </IconSvg>
  );
}

/* 74. Component — ComponentIcon */
export function ComponentIcon({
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
        d="M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"
        initial={false}
        animate={active && !reduced ? { y: -1.4 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"
        initial={false}
        animate={active && !reduced ? { x: 1.4 } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.06 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z"
        initial={false}
        animate={active && !reduced ? { y: 1.4 } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z"
        initial={false}
        animate={active && !reduced ? { x: -1.4 } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.18 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 75. Computer — ComputerIcon */
export function ComputerIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="20" height="8" x="2" y="14" rx="2" />
      <rect width="16" height="12" x="4" y="2" rx="2" />
      <motion.path
        d="M6 18h.01"
        initial={false}
        style={pivot(6, 18)}
        animate={
          active && !reduced
            ? { scale: [1, 1.5, 1], opacity: [1, 0.45, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, times: [0, 0.5, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 18h6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M8 6h1"
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, 3.0, 0], opacity: [1, 0.45, 1] }
            : { x: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.1 : 0,
                times: [0, 0.5, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 76. ConciergeBell — ConciergeBellIcon */
/* 76. ConciergeBell — ConciergeBellLu */
export function ConciergeBellIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Z" />
      <motion.path
        d="M20 16a8 8 0 1 0-16 0"
        initial={false}
        style={pivot(12, 16)}
        animate={active && !reduced ? { scale: [1, 1.03, 0.99, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.14 : 0,
                times: [0, 0.45, 0.78, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M12 4v4"
        initial={false}
        style={pivot(12, 8)}
        animate={active && !reduced ? { scaleY: [1, 0.45, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.4, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M10 4h4"
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.4, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 77. Construction — ConstructionIcon */
/* 77. Construction — ConstructionLu */
export function ConstructionIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="20" height="8" x="2" y="6" rx="1" />
      <path d="M17 14v7" />
      <path d="M7 14v7" />
      <path d="M17 3v3" />
      <path d="M7 3v3" />
      <motion.path
        d="M10 14L2.3 6.3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M8 6l8 8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.08 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M14 6l7.7 7.7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.16 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 78. ContactRound — ContactRoundIcon */
/* 78. ContactRound — ContactRoundLu */
export function ContactRoundIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M16 2v2" />
      <path d="M8 2v2" />
      <motion.path
        d="M17.915 21a6 6 0 1 0-12 0"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.22, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.circle
        cx="12"
        cy="11"
        r="4"
        initial={false}
        style={pivot(12, 11)}
        animate={active && !reduced ? { scale: [0.9, 1.08, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.55, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 79. Container — ContainerIcon */
/* 79. Container — ContainerLu */
export function ContainerIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z" />
      <path d="M10 21.9V14L2.1 9.1" />
      <path d="M10 14l11.9-6.9" />
      <motion.path
        d="M14 19.8v-8.1"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M18 17.5V9.4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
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
    </IconSvg>
  );
}

/* 80. Contrast — ContrastIcon */
/* 80. Contrast — ContrastLu */
export function ContrastIcon({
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
        d="M12 18a6 6 0 0 0 0-12z"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 180 } : { rotate: 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 81. Cookie — CookieIcon */
/* 81. Cookie — CookieLu */
export function CookieIcon({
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
        style={pivot(10, 14)}
        animate={active && !reduced ? { rotate: [0, -4, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.42, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M11.496 2c.324-.016.558.292.529.615a4 4 0 0 0 4.235 4.368a.713.713 0 0 1 .758.757a4 4 0 0 0 4.366 4.237c.323-.03.63.204.614.527a10 10 0 0 1-2.915 6.566A1 1 0 1 1 4.93 4.918A10 10 0 0 1 11.496 2" />
        <path d="M11 17h.01" />
        <path d="M12 12h.01" />
        <path d="M16 16h.01" />
        <path d="M7 14h.01" />
        <path d="M9 8h.01" />
      </motion.g>
      <motion.path
        d="M16 3h.01"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.4, 0], y: [0, -1.6, 0] } : { x: 0, y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M21 4h.01"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.8, 0], y: [0, -1.2, 0] } : { x: 0, y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.06 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M21 8h.01"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.6, 0], y: [0, -0.5, 0] } : { x: 0, y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.12 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 82. CookingPot — CookingPotIcon */
/* 82. CookingPot — CookingPotLu */
export function CookingPotIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 12h20" />
      <path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />
      <motion.g
        initial={false}
        style={pivot(4, 8)}
        animate={
          active && !reduced
            ? { rotate: [0, -8, 2, 0], y: [0, -1, 0] }
            : { rotate: 0, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.45, 0.78, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      >
        <path d="M4 8l16-4" />
        <path d="M8.86 6.78l-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8" />
      </motion.g>
    </IconSvg>
  );
}

/* 83. CopyMinus — CopyMinusIcon */
/* 83. CopyMinus — CopyMinusLu */
export function CopyMinusIcon({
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
        d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"
        initial={false}
        animate={active && !reduced ? { x: -0.9, y: -0.9 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: 0.9, y: 0.9 } : { x: 0, y: 0 }}
        transition={easeOut}
      >
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <motion.path
          d="M12 15h6"
          initial={false}
          style={pivot(15, 15)}
          animate={
            active && !reduced
              ? { pathLength: [0.2, 1], scaleX: [0.7, 1.08, 1] }
              : { pathLength: 1, scaleX: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec, times: [0, 0.55, 1], ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 84. CopyPlus — CopyPlusIcon */
/* 84. CopyPlus — CopyPlusLu */
export function CopyPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"
        initial={false}
        animate={active && !reduced ? { x: -0.9, y: -0.9 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: 0.9, y: 0.9 } : { x: 0, y: 0 }}
        transition={easeOut}
      >
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <motion.g
          initial={false}
          style={pivot(15, 15)}
          animate={active && !reduced ? { rotate: 90 } : { rotate: 0 }}
          transition={easeOut}
        >
          <path d="M15 12v6" />
          <path d="M12 15h6" />
        </motion.g>
      </motion.g>
    </IconSvg>
  );
}

/* 85. CopySlash — CopySlashIcon */
/* 85. CopySlash — CopySlashLu */
export function CopySlashIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"
        initial={false}
        animate={active && !reduced ? { x: -0.9, y: -0.9 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: 0.9, y: 0.9 } : { x: 0, y: 0 }}
        transition={easeOut}
      >
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <motion.path
          d="M12 18l6-6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
          transition={quick}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 86. CopyX — CopyXIcon */
/* 86. CopyX — CopyXLu */
export function CopyXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2"
        initial={false}
        animate={active && !reduced ? { x: -0.9, y: -0.9 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: 0.9, y: 0.9 } : { x: 0, y: 0 }}
        transition={easeOut}
      >
        <rect width="14" height="14" x="8" y="8" rx="2" />
        <motion.path
          d="M12.5 12.5l5 5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={quick}
        />
        <motion.path
          d="M12.5 17.5l5-5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.72,
                  delay: active ? baseSec * 0.09 : 0,
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 87. Copyleft — CopyleftIcon */
/* 87. Copyleft — CopyleftLu */
export function CopyleftIcon({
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
        d="M9.17 14.83a4 4 0 1 0 0-5.66"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: -24 } : { rotate: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 88. CornerDownLeft — CornerDownLeftIcon */
/* 88. CornerDownLeft — CornerDownLeftLu */
export function CornerDownLeftIcon({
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
        d="M20 4v7a4 4 0 0 1-4 4H4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M9 10l-5 5l5 5"
        initial={false}
        animate={active && !reduced ? { x: [0, -2.4, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 89. CornerLeftDown — CornerLeftDownIcon */
/* 89. CornerLeftDown — CornerLeftDownLu */
export function CornerLeftDownIcon({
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
        d="M20 4h-7a4 4 0 0 0-4 4v12"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M14 15l-5 5l-5-5"
        initial={false}
        animate={active && !reduced ? { y: [0, 2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 90. CornerRightDown — CornerRightDownIcon */
/* 90. CornerRightDown — CornerRightDownLu */
export function CornerRightDownIcon({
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
        d="M4 4h7a4 4 0 0 1 4 4v12"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M10 15l5 5l5-5"
        initial={false}
        animate={active && !reduced ? { y: [0, 2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 91. CornerRightUp — CornerRightUpIcon */
/* 91. CornerRightUp — CornerRightUpLu */
export function CornerRightUpIcon({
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
        d="M4 20h7a4 4 0 0 0 4-4V4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M10 9l5-5l5 5"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 92. CornerUpRight — CornerUpRightIcon */
/* 92. CornerUpRight — CornerUpRightLu */
export function CornerUpRightIcon({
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
        d="M4 20v-7a4 4 0 0 1 4-4h12"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M15 14l5-5l-5-5"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.4, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 93. CpuAi — CpuAiIcon */
/* 93. CpuAi — CpuAiLu */
export function CpuAiIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="16" height="16" x="4" y="4" rx="2" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.4, 1] } : { opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M7 2v2" />
        <path d="M12 2v2" />
        <path d="M17 2v2" />
        <path d="M7 20v2" />
        <path d="M12 20v2" />
        <path d="M17 20v2" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.4, 1] } : { opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.12 : 0,
                times: [0, 0.45, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      >
        <path d="M2 7h2" />
        <path d="M2 12h2" />
        <path d="M2 17h2" />
        <path d="M20 7h2" />
        <path d="M20 12h2" />
        <path d="M20 17h2" />
      </motion.g>
      <motion.path
        d="M8 15v-4a2 2 0 0 1 4 0v4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M8 13h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.08 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M16 9v6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.16 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 94. CreativeCommons — CreativeCommonsIcon */
/* 94. CreativeCommons — CreativeCommonsLu */
export function CreativeCommonsIcon({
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
        d="M10 9.3a2.8 2.8 0 0 0-3.5 1a3.1 3.1 0 0 0 0 3.4a2.7 2.7 0 0 0 3.5 1"
        initial={false}
        style={pivot(8.25, 12)}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], scale: [0.92, 1.06, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.55, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M17 9.3a2.8 2.8 0 0 0-3.5 1a3.1 3.1 0 0 0 0 3.4a2.7 2.7 0 0 0 3.5 1"
        initial={false}
        style={pivot(15.25, 12)}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], scale: [0.92, 1.06, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.1 : 0,
                times: [0, 0.55, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 95. CreditCardCheck — CreditCardCheckIcon */
/* 95. CreditCardCheck — CreditCardCheckLu */
export function CreditCardCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12.5 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4" />
      <path d="M2 10h20" />
      <path d="M6 14h2" />
      <motion.path
        d="M16 17l2 2l4-4"
        initial={false}
        style={pivot(19, 17)}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], scale: [1, 1.08, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.55, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 96. CreditCardMinus — CreditCardMinusIcon */
/* 96. CreditCardMinus — CreditCardMinusLu */
export function CreditCardMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 13V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8.536" />
      <path d="M22 10H2" />
      <path d="M6 14h2" />
      <motion.path
        d="M16 17h6"
        initial={false}
        style={pivot(19, 17)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], scaleX: [0.7, 1.1, 1] }
            : { pathLength: 1, scaleX: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.55, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 97. CreditCardReader — CreditCardReaderIcon */
/* 97. CreditCardReader — CreditCardReaderLu */
export function CreditCardReaderIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2.678 8.5A2 2 0 0 1 2 7V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2a2 2 0 0 1-.676 1.499" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M16.963 7.734A1 1 0 0 0 15.999 7H8.003a1 1 0 0 0-.964.734L4.073 18.467A2 2 0 0 0 6 21h12a2 2 0 0 0 1.927-2.532z" />
        <path d="M9 21l2-14" />
        <path d="M15 16v1" />
      </motion.g>
    </IconSvg>
  );
}

/* 98. CreditCardX — CreditCardXIcon */
/* 98. CreditCardX — CreditCardXLu */
export function CreditCardXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12.5 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3.5" />
      <path d="M2 10h20" />
      <path d="M6 14h2" />
      <motion.path
        d="M16.5 14.5l5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M21.5 14.5l-5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.09 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 99. Croissant — CroissantIcon */
/* 99. Croissant — CroissantLu */
export function CroissantIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M8.709 2.554a10 10 0 0 0-6.155 6.155a1.5 1.5 0 0 0 .676 1.626l9.807 5.42a2 2 0 0 0 2.718-2.718l-5.42-9.807a1.5 1.5 0 0 0-1.626-.676" />
      <motion.g
        initial={false}
        style={pivot(12.5, 7.5)}
        animate={active && !reduced ? { rotate: [0, 6, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M18 10.2V4.774a1.5 1.5 0 0 0-.97-1.352a11 11 0 0 0-6.486.132" />
        <path d="M18 5a4 3 0 0 1 4 3a2 2 0 0 1-2 2a10 10 0 0 0-5.139 1.42" />
      </motion.g>
      <motion.g
        initial={false}
        style={pivot(7.5, 12.5)}
        animate={active && !reduced ? { rotate: [0, -6, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M10.2 18H4.774a1.5 1.5 0 0 1-1.352-.97a11 11 0 0 1 .132-6.487" />
        <path d="M5 18a3 4 0 0 0 3 4a2 2 0 0 0 2-2a10 10 0 0 1 1.42-5.14" />
      </motion.g>
    </IconSvg>
  );
}

/* 100. Cross — CrossIcon */
/* 100. Cross — CrossLu */
export function CrossIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

export const ANIMATED_BATCH_3E_ITEMS: AnimatedBatch3EItem[] = [
  { id: "circle-person-arms-spread", label: "Circle Person Arms Spread", componentName: "CirclePersonArmsSpreadIcon", motionSpec: "Arms spread & draw inside ring", category: "Batch 3E", Icon: CirclePersonArmsSpreadIcon },
  { id: "circle-play", label: "Circle Play", componentName: "CirclePlayIcon", motionSpec: "Play triangle nudges forward", category: "Batch 3E", Icon: CirclePlayIcon },
  { id: "circle-plus", label: "Circle Plus", componentName: "CirclePlusIcon", motionSpec: "Plus turns 90° inside circle", category: "Batch 3E", Icon: CirclePlusIcon },
  { id: "circle-pound-sterling", label: "Circle Pound Sterling", componentName: "CirclePoundSterlingIcon", motionSpec: "Stamps £ strokes inside coin", category: "Batch 3E", Icon: CirclePoundSterlingIcon },
  { id: "circle-power", label: "Circle Power", componentName: "CirclePowerIcon", motionSpec: "Power pin presses, arc energizes", category: "Batch 3E", Icon: CirclePowerIcon },
  { id: "circle-slash", label: "Circle Slash", componentName: "CircleSlashIcon", motionSpec: "Slash draws across circle", category: "Batch 3E", Icon: CircleSlashIcon },
  { id: "circle-slash-2", label: "Circle Slash 2", componentName: "CircleSlash2Icon", motionSpec: "Diagonal slash draws across ring", category: "Batch 3E", Icon: CircleSlash2Icon },
  { id: "circle-small", label: "Circle Small", componentName: "CircleSmallIcon", motionSpec: "Ring traces smoothly around center", category: "Batch 3E", Icon: CircleSmallIcon },
  { id: "circle-speed-lines", label: "Circle Speed Lines", componentName: "CircleSpeedLinesIcon", motionSpec: "Orb surges right, speed lines streak", category: "Batch 3E", Icon: CircleSpeedLinesIcon },
  { id: "circle-star", label: "Circle Star", componentName: "CircleStarIcon", motionSpec: "Star rotates one 72° symmetry detent", category: "Batch 3E", Icon: CircleStarIcon },
  { id: "circle-stop", label: "Circle Stop", componentName: "CircleStopIcon", motionSpec: "Stop square depresses inside ring", category: "Batch 3E", Icon: CircleStopIcon },
  { id: "circle-user", label: "Circle User", componentName: "CircleUserIcon", motionSpec: "Head lifts, shoulders trace inside frame", category: "Batch 3E", Icon: CircleUserIcon },
  { id: "circle-user-round", label: "Circle User Round", componentName: "CircleUserRoundIcon", motionSpec: "Head lifts, shoulder arc traces", category: "Batch 3E", Icon: CircleUserRoundIcon },
  { id: "circle-x", label: "Circle X", componentName: "CircleXIcon", motionSpec: "Cross strokes draw sequentially", category: "Batch 3E", Icon: CircleXIcon },
  { id: "circuit-board", label: "Circuit Board", componentName: "CircuitBoardIcon", motionSpec: "Traces route, nodes pulse in turn", category: "Batch 3E", Icon: CircuitBoardIcon },
  { id: "citrus", label: "Citrus", componentName: "CitrusIcon", motionSpec: "Pith & segments radiate from hub", category: "Batch 3E", Icon: CitrusIcon },
  { id: "clapperboard", label: "Clapperboard", componentName: "ClapperboardIcon", motionSpec: "Clapper hinges at (3, 11) and snaps shut", category: "Batch 3E", Icon: ClapperboardIcon },
  { id: "clef-alto", label: "Clef Alto", componentName: "ClefAltoIcon", motionSpec: "Clef curve traces from spine", category: "Batch 3E", Icon: ClefAltoIcon },
  { id: "clef-bass", label: "Clef Bass", componentName: "ClefBassIcon", motionSpec: "Hook draws smoothly, dots beat in turn", category: "Batch 3E", Icon: ClefBassIcon },
  { id: "clef-treble", label: "Clef Treble", componentName: "ClefTrebleIcon", motionSpec: "Calligraphic treble stroke draws through", category: "Batch 3E", Icon: ClefTrebleIcon },
  { id: "clipboard-clock", label: "Clipboard Clock", componentName: "ClipboardClockIcon", motionSpec: "Clock hands sweep around (17, 17)", category: "Batch 3E", Icon: ClipboardClockIcon },
  { id: "clipboard-list", label: "Clipboard List", componentName: "ClipboardListIcon", motionSpec: "List rows draw sequentially on board", category: "Batch 3E", Icon: ClipboardListIcon },
  { id: "clipboard-minus", label: "Clipboard Minus", componentName: "ClipboardMinusIcon", motionSpec: "Minus bar draws cleanly on board", category: "Batch 3E", Icon: ClipboardMinusIcon },
  { id: "clipboard-paste", label: "Clipboard Paste", componentName: "ClipboardPasteIcon", motionSpec: "Paste arrow glides right from board", category: "Batch 3E", Icon: ClipboardPasteIcon },
  { id: "clipboard-pen", label: "Clipboard Pen", componentName: "ClipboardPenIcon", motionSpec: "Pen writes from nib pivot (12, 22)", category: "Batch 3E", Icon: ClipboardPenIcon },
  { id: "clipboard-pen-line", label: "Clipboard Pen Line", componentName: "ClipboardPenLineIcon", motionSpec: "Pen scribes line on board", category: "Batch 3E", Icon: ClipboardPenLineIcon },
  { id: "clipboard-plus", label: "Clipboard Plus", componentName: "ClipboardPlusIcon", motionSpec: "Plus rotates 90° detent", category: "Batch 3E", Icon: ClipboardPlusIcon },
  { id: "clipboard-type", label: "Clipboard Type", componentName: "ClipboardTypeIcon", motionSpec: "T strokes draw sequentially", category: "Batch 3E", Icon: ClipboardTypeIcon },
  { id: "clock-1", label: "Clock 1", componentName: "Clock1Icon", motionSpec: "Hands tick around center axle", category: "Batch 3E", Icon: Clock1Icon },
  { id: "clock-10", label: "Clock 10", componentName: "Clock10Icon", motionSpec: "Hands tick around center axle", category: "Batch 3E", Icon: Clock10Icon },
  { id: "clock-11", label: "Clock 11", componentName: "Clock11Icon", motionSpec: "Hands tick around center axle", category: "Batch 3E", Icon: Clock11Icon },
  { id: "clock-12", label: "Clock 12", componentName: "Clock12Icon", motionSpec: "Hands tick 30° around dial", category: "Batch 3E", Icon: Clock12Icon },
  { id: "clock-2", label: "Clock 2", componentName: "Clock2Icon", motionSpec: "Hands tick around center axle", category: "Batch 3E", Icon: Clock2Icon },
  { id: "clock-3", label: "Clock 3", componentName: "Clock3Icon", motionSpec: "Hands tick around center axle", category: "Batch 3E", Icon: Clock3Icon },
  { id: "clock-4", label: "Clock 4", componentName: "Clock4Icon", motionSpec: "Hands tick around center axle", category: "Batch 3E", Icon: Clock4Icon },
  { id: "clock-6", label: "Clock 6", componentName: "Clock6Icon", motionSpec: "Hands tick around center axle", category: "Batch 3E", Icon: Clock6Icon },
  { id: "clock-7", label: "Clock 7", componentName: "Clock7Icon", motionSpec: "Hands tick around center axle", category: "Batch 3E", Icon: Clock7Icon },
  { id: "clock-8", label: "Clock 8", componentName: "Clock8Icon", motionSpec: "Hands tick around center axle", category: "Batch 3E", Icon: Clock8Icon },
  { id: "clock-9", label: "Clock 9", componentName: "Clock9Icon", motionSpec: "Hands tick around center axle", category: "Batch 3E", Icon: Clock9Icon },
  { id: "clock-arrow-down", label: "Clock Arrow Down", componentName: "ClockArrowDownIcon", motionSpec: "Hands tick, arrow glides down", category: "Batch 3E", Icon: ClockArrowDownIcon },
  { id: "clock-arrow-left", label: "Clock Arrow Left", componentName: "ClockArrowLeftIcon", motionSpec: "Hands tick, arrow glides left", category: "Batch 3E", Icon: ClockArrowLeftIcon },
  { id: "clock-arrow-right", label: "Clock Arrow Right", componentName: "ClockArrowRightIcon", motionSpec: "Hands tick, arrow glides right", category: "Batch 3E", Icon: ClockArrowRightIcon },
  { id: "clock-check", label: "Clock Check", componentName: "ClockCheckIcon", motionSpec: "Hands tick, check draws in", category: "Batch 3E", Icon: ClockCheckIcon },
  { id: "clock-exclamation-point", label: "Clock Exclamation Point", componentName: "ClockExclamationPointIcon", motionSpec: "Hands tick, alert stem drops", category: "Batch 3E", Icon: ClockExclamationPointIcon },
  { id: "clock-fading", label: "Clock Fading", componentName: "ClockFadingIcon", motionSpec: "Hands tick, trail arcs pulse", category: "Batch 3E", Icon: ClockFadingIcon },
  { id: "clock-plus", label: "Clock Plus", componentName: "ClockPlusIcon", motionSpec: "Hands tick, plus rotates 90°", category: "Batch 3E", Icon: ClockPlusIcon },
  { id: "clock-x", label: "Clock X", componentName: "ClockXIcon", motionSpec: "Hands tick, X strokes draw", category: "Batch 3E", Icon: ClockXIcon },
  { id: "closed-caption", label: "Closed Caption", componentName: "ClosedCaptionIcon", motionSpec: "CC glyphs draw sequentially", category: "Batch 3E", Icon: ClosedCaptionIcon },
  { id: "cloud-check", label: "Cloud Check", componentName: "CloudCheckIcon", motionSpec: "Check draws under stationary cloud", category: "Batch 3E", Icon: CloudCheckIcon },
  { id: "cloud-cog", label: "Cloud Cog", componentName: "CloudCogIcon", motionSpec: "Cog rotates 45° around (12, 17)", category: "Batch 3E", Icon: CloudCogIcon },
  { id: "cloud-download", label: "Cloud Download", componentName: "CloudDownloadIcon", motionSpec: "Arrow glides down from cloud", category: "Batch 3E", Icon: CloudDownloadIcon },
  { id: "cloud-drizzle", label: "Cloud Drizzle", componentName: "CloudDrizzleIcon", motionSpec: "Staggered drizzle drops fall", category: "Batch 3E", Icon: CloudDrizzleIcon },
  { id: "cloud-exclamation-point", label: "Cloud Exclamation Point", componentName: "CloudExclamationPointIcon", motionSpec: "Exclamation pulses inside cloud", category: "Batch 3E", Icon: CloudExclamationPointIcon },
  { id: "cloud-fog", label: "Cloud Fog", componentName: "CloudFogIcon", motionSpec: "Fog layers drift past cloud", category: "Batch 3E", Icon: CloudFogIcon },
  { id: "cloud-hail", label: "Cloud Hail", componentName: "CloudHailIcon", motionSpec: "Staggered hailstones drop down", category: "Batch 3E", Icon: CloudHailIcon },
  { id: "cloud-moon", label: "Cloud Moon", componentName: "CloudMoonIcon", motionSpec: "Moon tilts softly behind cloud", category: "Batch 3E", Icon: CloudMoonIcon },
  { id: "cloud-moon-rain", label: "Cloud Moon Rain", componentName: "CloudMoonRainIcon", motionSpec: "Moon tilts as raindrops fall", category: "Batch 3E", Icon: CloudMoonRainIcon },
  { id: "cloud-off", label: "Cloud Off", componentName: "CloudOffIcon", motionSpec: "Slash draws across dimmed cloud", category: "Batch 3E", Icon: CloudOffIcon },
  { id: "cloud-rain-wind", label: "Cloud Rain Wind", componentName: "CloudRainWindIcon", motionSpec: "Wind-slanted streaks fall diagonally", category: "Batch 3E", Icon: CloudRainWindIcon },
  { id: "cloud-snow", label: "Cloud Snow", componentName: "CloudSnowIcon", motionSpec: "Snowflakes sway and drift down", category: "Batch 3E", Icon: CloudSnowIcon },
  { id: "cloud-sun", label: "Cloud Sun", componentName: "CloudSunIcon", motionSpec: "Sun rays radiate above cloud", category: "Batch 3E", Icon: CloudSunIcon },
  { id: "cloud-sun-rain", label: "Cloud Sun Rain", componentName: "CloudSunRainIcon", motionSpec: "Sun rays radiate as rain falls", category: "Batch 3E", Icon: CloudSunRainIcon },
  { id: "cloud-upload", label: "Cloud Upload", componentName: "CloudUploadIcon", motionSpec: "Arrow glides up into cloud", category: "Batch 3E", Icon: CloudUploadIcon },
  { id: "cloudy", label: "Cloudy", componentName: "CloudyIcon", motionSpec: "Upper cloud drifts in parallax", category: "Batch 3E", Icon: CloudyIcon },
  { id: "clover", label: "Clover", componentName: "CloverIcon", motionSpec: "Sways from stem root, vein draws", category: "Batch 3E", Icon: CloverIcon },
  { id: "club", label: "Club", componentName: "ClubIcon", motionSpec: "Crown tilts on planted stem", category: "Batch 3E", Icon: ClubIcon },
  { id: "coffee", label: "Coffee", componentName: "CoffeeIcon", motionSpec: "Cup still, steam wisps rise", category: "Batch 3E", Icon: CoffeeIcon },
  { id: "cog", label: "Cog", componentName: "CogIcon", motionSpec: "Wheel turns 60° on stationary axle", category: "Batch 3E", Icon: CogIcon },
  { id: "columns-2-plus-left", label: "Columns 2 Plus Left", componentName: "Columns2PlusLeftIcon", motionSpec: "Plus badge draws at left edge", category: "Batch 3E", Icon: Columns2PlusLeftIcon },
  { id: "columns-3", label: "Columns 3", componentName: "Columns3Icon", motionSpec: "Column dividers draw inside frame", category: "Batch 3E", Icon: Columns3Icon },
  { id: "columns-3-cog", label: "Columns 3 Cog", componentName: "Columns3CogIcon", motionSpec: "Corner cog turns 45° at (18,18)", category: "Batch 3E", Icon: Columns3CogIcon },
  { id: "columns-4", label: "Columns 4", componentName: "Columns4Icon", motionSpec: "Three dividers draw left-to-right", category: "Batch 3E", Icon: Columns4Icon },
  { id: "combine", label: "Combine", componentName: "CombineIcon", motionSpec: "Sheets tuck left, arrow nudges", category: "Batch 3E", Icon: CombineIcon },
  { id: "component", label: "Component", componentName: "ComponentIcon", motionSpec: "Four modules separate radially", category: "Batch 3E", Icon: ComponentIcon },
  { id: "computer", label: "Computer", componentName: "ComputerIcon", motionSpec: "LED winks, drive & cursor wake", category: "Batch 3E", Icon: ComputerIcon },
  { id: "concierge-bell", label: "Concierge Bell", componentName: "ConciergeBellIcon", motionSpec: "Plunger presses down into dome", category: "Batch 3E", Icon: ConciergeBellIcon },
  { id: "construction", label: "Construction", componentName: "ConstructionIcon", motionSpec: "Hazard stripes sweep across frame", category: "Batch 3E", Icon: ConstructionIcon },
  { id: "contact-round", label: "Contact Round", componentName: "ContactRoundIcon", motionSpec: "Portrait draws inside card frame", category: "Batch 3E", Icon: ContactRoundIcon },
  { id: "container", label: "Container", componentName: "ContainerIcon", motionSpec: "Corrugated ribs draw on shell", category: "Batch 3E", Icon: ContainerIcon },
  { id: "contrast", label: "Contrast", componentName: "ContrastIcon", motionSpec: "Inner hemisphere flips 180°", category: "Batch 3E", Icon: ContrastIcon },
  { id: "cookie", label: "Cookie", componentName: "CookieIcon", motionSpec: "Bitten crumbs scatter outward", category: "Batch 3E", Icon: CookieIcon },
  { id: "cooking-pot", label: "Cooking Pot", componentName: "CookingPotIcon", motionSpec: "Lid lifts from left rim", category: "Batch 3E", Icon: CookingPotIcon },
  { id: "copy-minus", label: "Copy Minus", componentName: "CopyMinusIcon", motionSpec: "Sheets separate, minus draws", category: "Batch 3E", Icon: CopyMinusIcon },
  { id: "copy-plus", label: "Copy Plus", componentName: "CopyPlusIcon", motionSpec: "Sheets separate, plus turns 90°", category: "Batch 3E", Icon: CopyPlusIcon },
  { id: "copy-slash", label: "Copy Slash", componentName: "CopySlashIcon", motionSpec: "Sheets separate, slash draws", category: "Batch 3E", Icon: CopySlashIcon },
  { id: "copy-x", label: "Copy X", componentName: "CopyXIcon", motionSpec: "Sheets separate, X strokes draw", category: "Batch 3E", Icon: CopyXIcon },
  { id: "copyleft", label: "Copyleft", componentName: "CopyleftIcon", motionSpec: "Inner glyph turns -24° detent", category: "Batch 3E", Icon: CopyleftIcon },
  { id: "corner-down-left", label: "Corner Down Left", componentName: "CornerDownLeftIcon", motionSpec: "Stem traces, head glides left", category: "Batch 3E", Icon: CornerDownLeftIcon },
  { id: "corner-left-down", label: "Corner Left Down", componentName: "CornerLeftDownIcon", motionSpec: "Stem traces, head dips down", category: "Batch 3E", Icon: CornerLeftDownIcon },
  { id: "corner-right-down", label: "Corner Right Down", componentName: "CornerRightDownIcon", motionSpec: "Stem traces, head dips down", category: "Batch 3E", Icon: CornerRightDownIcon },
  { id: "corner-right-up", label: "Corner Right Up", componentName: "CornerRightUpIcon", motionSpec: "Stem traces, head lifts up", category: "Batch 3E", Icon: CornerRightUpIcon },
  { id: "corner-up-right", label: "Corner Up Right", componentName: "CornerUpRightIcon", motionSpec: "Stem traces, head glides right", category: "Batch 3E", Icon: CornerUpRightIcon },
  { id: "cpu-ai", label: "Cpu Ai", componentName: "CpuAiIcon", motionSpec: "AI strokes draw, pins pulse", category: "Batch 3E", Icon: CpuAiIcon },
  { id: "creative-commons", label: "Creative Commons", componentName: "CreativeCommonsIcon", motionSpec: "Both C glyphs draw sequentially", category: "Batch 3E", Icon: CreativeCommonsIcon },
  { id: "credit-card-check", label: "Credit Card Check", componentName: "CreditCardCheckIcon", motionSpec: "Card anchored, corner check draws", category: "Batch 3E", Icon: CreditCardCheckIcon },
  { id: "credit-card-minus", label: "Credit Card Minus", componentName: "CreditCardMinusIcon", motionSpec: "Card anchored, corner minus draws", category: "Batch 3E", Icon: CreditCardMinusIcon },
  { id: "credit-card-reader", label: "Credit Card Reader", componentName: "CreditCardReaderIcon", motionSpec: "Card slides into reader slot", category: "Batch 3E", Icon: CreditCardReaderIcon },
  { id: "credit-card-x", label: "Credit Card X", componentName: "CreditCardXIcon", motionSpec: "Card anchored, corner X draws", category: "Batch 3E", Icon: CreditCardXIcon },
  { id: "croissant", label: "Croissant", componentName: "CroissantIcon", motionSpec: "Flanking horns curl from center", category: "Batch 3E", Icon: CroissantIcon },
  { id: "cross", label: "Cross", componentName: "CrossIcon", motionSpec: "Cross perimeter traces smoothly", category: "Batch 3E", Icon: CrossIcon },
];
