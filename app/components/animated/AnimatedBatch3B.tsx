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

export interface AnimatedBatch3BItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 3B";
  Icon: (props: AnimatedIconProps) => ReactElement;
}

/* 1. BadgeJapaneseYen — BadgeJapaneseYenIcon */
export function BadgeJapaneseYenIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76" />
      <motion.path
        d="M9 8l3 3v7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M12 11l3-3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.06 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M9 12h6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M9 16h6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.18 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 2. BadgeMinus — BadgeMinusIcon */
export function BadgeMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76" />
      <motion.path
        d="M8 12h8"
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], scaleX: [0.9, 1.14, 1] }
            : { pathLength: 1, scaleX: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 3. BadgePlus — BadgePlusIcon */
export function BadgePlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76" />
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 90 : 0 }}
        transition={easeInOut}
      >
        <path d="M12 8v8" />
        <path d="M8 12h8" />
      </motion.g>
    </IconSvg>
  );
}

/* 4. BadgePoundSterling — BadgePoundSterlingIcon */
export function BadgePoundSterlingIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76" />
      <motion.path
        d="M10 16V9.5a2.5 2.5 0 0 1 5 0"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M8 12h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M8 16h7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 5. BadgeQuestionMark — BadgeQuestionMarkIcon */
export function BadgeQuestionMarkIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76" />
      <motion.path
        d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"
        initial={false}
        style={pivot(12, 13)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], rotate: [0, -8, 0], y: [0, -1, 0] }
            : { pathLength: 1, rotate: 0, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 17h.01"
        initial={false}
        style={pivot(12, 17)}
        animate={active && !reduced ? { scale: [1, 1.4, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 6. BadgeRussianRuble — BadgeRussianRubleIcon */
export function BadgeRussianRubleIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76" />
      <motion.path
        d="M9 12h5a2 2 0 1 0 0-4h-3v9"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M9 16h5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 7. BadgeSwissFranc — BadgeSwissFrancIcon */
export function BadgeSwissFrancIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76" />
      <motion.path
        d="M11 17V8h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M11 12h3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M9 16h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 8. BadgeTurkishLira — BadgeTurkishLiraIcon */
export function BadgeTurkishLiraIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76" />
      <motion.path
        d="M11 7v10a5 5 0 0 0 5-5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M15 8l-6 3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 9. BaggageClaim — BaggageClaimIcon */
export function BaggageClaimIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 18H6a2 2 0 0 1-2-2V7a2 2 0 0 0-2-2" />
      <circle cx="18" cy="20" r="2" />
      <circle cx="9" cy="20" r="2" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 2.5, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M17 14V4a2 2 0 0 0-2-2h-1a2 2 0 0 0-2 2v10" />
        <rect width="13" height="8" x="8" y="6" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 10. Balcony — BalconyIcon */
export function BalconyIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M20 15v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5" />
      <path d="M3 15h18" />
      <path d="M12 8v14" />
      <path d="M6 8v7" />
      <motion.path
        d="M18 15V8A6 6 0 0 0 6 8h12"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.22, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M8 15v7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 15v7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 11. BallWave — BallWaveIcon */
export function BallWaveIcon({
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
        style={pivot(12, 9)}
        animate={
          active && !reduced
            ? { y: [0, -2, 0], rotate: [0, 22, 0] }
            : { y: 0, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <circle cx="12" cy="9" r="6" />
        <path d="M7.757 13.243a2 6 45 1 0 8.486-8.486a2 6 45 1 0-8.486 8.486" />
      </motion.g>
      <motion.path
        d="M2 20c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.8, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 12. Balloon — BalloonIcon */
export function BalloonIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(17, 22)}
        animate={active && !reduced ? { rotate: [0, 8, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 16v1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v1" />
        <path d="M18 8c0 4-3.5 8-6 8s-6-4-6-8a6 6 0 0 1 12 0" />
        <motion.path
          d="M12 6a2 2 0 0 1 2 2"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={quick}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 13. Banana — BananaIcon */
export function BananaIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M5.15 17.89c5.52-1.52 8.65-6.89 7-12C11.55 4 11.5 2 13 2c3.22 0 5 5.5 5 8c0 6.5-4.2 12-10.49 12C5.11 22 2 22 2 20c0-1.5 1.14-1.55 3.15-2.11" />
      <motion.path
        d="M4 13c3.5-2 8-2 10 2a5.5 5.5 0 0 1 8 5"
        initial={false}
        style={pivot(4, 13)}
        animate={
          active && !reduced
            ? { rotate: [0, 8, 0], pathLength: [0.35, 1] }
            : { rotate: 0, pathLength: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 14. Bandage — BandageIcon */
export function BandageIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="20" height="12" x="2" y="6" rx="2" />
      <motion.path
        d="M6 6v12"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M18 6v12"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M10 10.01h.01"
        initial={false}
        style={pivot(10, 10)}
        animate={active && !reduced ? { scale: [1, 1.5, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.06 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M14 10.01h.01"
        initial={false}
        style={pivot(14, 10)}
        animate={active && !reduced ? { scale: [1, 1.5, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M10 14.01h.01"
        initial={false}
        style={pivot(10, 14)}
        animate={active && !reduced ? { scale: [1, 1.5, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M14 14.01h.01"
        initial={false}
        style={pivot(14, 14)}
        animate={active && !reduced ? { scale: [1, 1.5, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.18 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 15. BangladeshiTaka — BangladeshiTakaIcon */
export function BangladeshiTakaIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M6 5a2 2 0 0 1 4 0v12a4 4 0 0 0 8 0a2 2 0 0 0-4 0"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M6 9h12"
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

/* 16. BanknoteArrowDown — BanknoteArrowDownIcon */
export function BanknoteArrowDownIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5" />
      <path d="M6 12h.01" />
      <path d="M18 12h.01" />
      <circle cx="12" cy="12" r="2" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 2.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M19 16v6" />
        <path d="M16 19l3 3l3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 17. BanknoteArrowUp — BanknoteArrowUpIcon */
export function BanknoteArrowUpIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5" />
      <path d="M6 12h.01" />
      <path d="M18 12h.01" />
      <circle cx="12" cy="12" r="2" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M19 22v-6" />
        <path d="M22 19l-3-3l-3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 18. BanknoteCheck — BanknoteCheckIcon */
export function BanknoteCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M11.748 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4.875" />
      <path d="M6 12h.01" />
      <path d="M18 12h.01" />
      <circle cx="12" cy="12" r="2" />
      <motion.path
        d="M16 19l2 2l4-4"
        initial={false}
        style={pivot(19, 19)}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], scale: [1, 1.08, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={quick}
      />
    </IconSvg>
  );
}

/* 19. BanknoteX — BanknoteXIcon */
export function BanknoteXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M13 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5" />
      <path d="M6 12h.01" />
      <path d="M18 12h.01" />
      <circle cx="12" cy="12" r="2" />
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

/* 20. Barcode — BarcodeIcon */
export function BarcodeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const bars = [
    { x: 3, d: "M3 5v14" },
    { x: 8, d: "M8 5v14" },
    { x: 12, d: "M12 5v14" },
    { x: 17, d: "M17 5v14" },
    { x: 21, d: "M21 5v14" },
  ];
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      {bars.map((bar, i) => (
        <motion.path
          key={bar.x}
          d={bar.d}
          initial={false}
          style={pivot(bar.x, 12)}
          animate={active && !reduced ? { scaleY: [1, 1.22, 1] } : { scaleY: 1 }}
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.72,
                  delay: active ? baseSec * 0.06 * i : 0,
                  times: [0, 0.48, 1],
                  ease: EASE_IN_OUT_CURVE,
                }
          }
        />
      ))}
    </IconSvg>
  );
}

/* 21. Barrel — BarrelIcon */
export function BarrelIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M6.23 3.06a19 19 0 0 0 0 17.88A2 2 0 0 0 8 22h8a2 2 0 0 0 1.77-1.06a19 19 0 0 0 0-17.88A2 2 0 0 0 16 2H8a2 2 0 0 0-1.77 1.06" />
      <path d="M4.67 7h14.67" />
      <path d="M4.67 17h14.67" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 1.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M10.5 2a34.5 34.5 0 0 0 0 20" />
        <path d="M13.5 2a34.5 34.5 0 0 1 0 20" />
      </motion.g>
    </IconSvg>
  );
}

/* 22. Baseball — BaseballIcon */
export function BaseballIcon({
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
        animate={{ rotate: active && !reduced ? 35 : 0 }}
        transition={easeInOut}
      >
        <path d="M2 12A10 10 0 0 0 12 2" />
        <path d="M22 12a10 10 0 0 0-10 10" />
        <path d="M11.5 8.5l-2-2" />
        <path d="M14.5 17.5l-2-2" />
        <path d="M17.5 14.5l-2-2" />
        <path d="M8.5 11.5l-2-2" />
      </motion.g>
    </IconSvg>
  );
}

/* 23. Basketball — BasketballIcon */
export function BasketballIcon({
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
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      >
        <path d="M19 4.9L5 19.1" />
        <path d="M2 12A10 10 0 0 0 12 2" />
        <path d="M22 12a10 10 0 0 0-10 10" />
        <path d="M5 4.9l14 14.2" />
      </motion.g>
    </IconSvg>
  );
}

/* 24. Bath — BathIcon */
export function BathIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M9 5L7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
      <path d="M7 19v2" />
      <path d="M17 19v2" />
      <motion.path
        d="M10 4L8 6"
        initial={false}
        style={pivot(9, 5)}
        animate={active && !reduced ? { rotate: [0, -16, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M2 12h20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 25. Battery — BatteryIcon */
export function BatteryIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.rect
        width="16"
        height="12"
        x="2"
        y="6"
        rx="2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M22 14v-4"
        initial={false}
        style={pivot(22, 12)}
        animate={
          active && !reduced
            ? { x: [0, -1, 0], scaleY: [1, 1.25, 1] }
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

/* 26. BatteryCharging — BatteryChargingIcon */
export function BatteryChargingIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935" />
      <path d="M22 14v-4" />
      <path d="M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936" />
      <motion.path
        d="M11 7l-3 5h4l-3 5"
        initial={false}
        style={pivot(10, 12)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], scale: [1, 1.1, 1] }
            : { pathLength: 1, scale: 1 }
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

/* 27. BatteryExclamationPoint — BatteryExclamationPointIcon */
export function BatteryExclamationPointIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M14 6h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2" />
      <path d="M22 14v-4" />
      <path d="M6 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2" />
      <motion.path
        d="M10 8v4"
        initial={false}
        style={pivot(10, 10)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], y: [0, -1, 0] }
            : { pathLength: 1, y: 0 }
        }
        transition={quick}
      />
      <motion.path
        d="M10 16h.01"
        initial={false}
        style={pivot(10, 16)}
        animate={active && !reduced ? { scale: [1, 1.4, 1] } : { scale: 1 }}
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

/* 28. BatteryFull — BatteryFullIcon */
export function BatteryFullIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="16" height="12" x="2" y="6" rx="2" />
      <path d="M22 14v-4" />
      <motion.path
        d="M6 10v4"
        initial={false}
        style={pivot(6, 14)}
        animate={
          active && !reduced
            ? { scaleY: [0.25, 1], opacity: [0.35, 1] }
            : { scaleY: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M10 10v4"
        initial={false}
        style={pivot(10, 14)}
        animate={
          active && !reduced
            ? { scaleY: [0.25, 1], opacity: [0.35, 1] }
            : { scaleY: 1, opacity: 1 }
        }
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
      <motion.path
        d="M14 10v4"
        initial={false}
        style={pivot(14, 14)}
        animate={
          active && !reduced
            ? { scaleY: [0.25, 1], opacity: [0.35, 1] }
            : { scaleY: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.24 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 29. BatteryLow — BatteryLowIcon */
export function BatteryLowIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="16" height="12" x="2" y="6" rx="2" />
      <path d="M22 14v-4" />
      <motion.path
        d="M6 14v-4"
        initial={false}
        style={pivot(6, 14)}
        animate={
          active && !reduced
            ? { scaleY: [1, 0.7, 1], opacity: [1, 0.35, 1] }
            : { scaleY: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 30. BatteryPlus — BatteryPlusIcon */
export function BatteryPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12.543 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-3.605" />
      <path d="M22 14v-4" />
      <path d="M7.606 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3.606" />
      <motion.g
        initial={false}
        style={pivot(10, 12)}
        animate={active && !reduced ? { scale: [1, 1.14, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      >
        <motion.path
          d="M7 12h6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={quick}
        />
        <motion.path
          d="M10 9v6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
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

/* 31. BeachBall — BeachBallIcon */
export function BeachBallIcon({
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
        d="M19.07 4.93A10 4 135 0 0 4.93 19.07A10 4 135 0 0 19.07 4.93"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 45 } : { rotate: 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 32. Beaker — BeakerIcon */
export function BeakerIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(12, 21)}
        animate={active && !reduced ? { rotate: -8 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M4.5 3h15" />
        <path d="M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3" />
        <motion.path
          d="M6 14h12"
          initial={false}
          style={pivot(12, 14)}
          animate={active && !reduced ? { rotate: 8 } : { rotate: 0 }}
          transition={easeInOut}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 33. Bean — BeanIcon */
export function BeanIcon({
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
        d="M10.165 6.598C9.954 7.478 9.64 8.36 9 9s-1.521.954-2.402 1.165A6 6 0 0 0 8 22c7.732 0 14-6.268 14-14a6 6 0 0 0-11.835-1.402"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M5.341 10.62a4 4 0 1 0 5.279-5.28"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.78,
                delay: active ? baseSec * 0.14 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 34. BeanOff — BeanOffIcon */
export function BeanOffIcon({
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
        animate={{ opacity: active && !reduced ? 0.68 : 1 }}
        transition={easeOut}
      >
        <path d="M9 9c-.64.64-1.521.954-2.402 1.165A6 6 0 0 0 8 22a13.96 13.96 0 0 0 9.9-4.1M10.75 5.093A6 6 0 0 1 22 8c0 2.411-.61 4.68-1.683 6.66" />
        <path d="M5.341 10.62a4 4 0 0 0 6.487 1.208" />
        <path d="M10.62 5.341a4 4 0 0 1 2.039 2.04" />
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

/* 35. Bed — BedIcon */
export function BedIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 4v16" />
      <motion.g
        initial={false}
        style={pivot(12, 20)}
        animate={active && !reduced ? { scaleY: [1, 0.88, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M2 8h18a2 2 0 0 1 2 2v10" />
        <path d="M2 17h20" />
        <path d="M6 8v9" />
      </motion.g>
    </IconSvg>
  );
}

/* 36. BedDouble — BedDoubleIcon */
export function BedDoubleIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" />
      <path d="M2 18h20" />
      <motion.g
        initial={false}
        style={pivot(12, 10)}
        animate={active && !reduced ? { scaleY: [1, 0.84, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
        <path d="M12 4v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 37. Beef — BeefIcon */
export function BeefIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="m18.5 6l1.754 3.5a6.48 6.48 0 0 1-1.854 8.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5" />
      <motion.path
        d="M16.4 13.7A6.5 6.5 0 1 0 6.28 6.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.circle
        cx="12.5"
        cy="8.5"
        r="2.5"
        initial={false}
        style={pivot(12.5, 8.5)}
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

/* 38. BeefOff — BeefOffIcon */
export function BeefOffIcon({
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
        animate={{ opacity: active && !reduced ? 0.68 : 1 }}
        transition={easeOut}
      >
        <path d="M11.771 6.109a2.5 2.5 0 0 1 3.12 3.12" />
        <path d="M17.852 12.185a6.5 6.5 0 0 0-9.035-9.04m9.196 14.868C15.029 20.349 10.831 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5" />
        <path d="M18.5 6l2.19 4.5a6.48 6.48 0 0 1-.139 4.393" />
        <path d="M6.355 6.37a7 7 0 0 0-.075.23c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c3.356 0 6.993-1.267 9.85-3.151" />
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

/* 39. Beer — BeerIcon */
export function BeerIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8" />
      <path d="M17 11h1a3 3 0 0 1 0 6h-1" />
      <motion.path
        d="M9 12v6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M13 12v6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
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
        d="M14 7.5c-1 0-1.44.5-3 .5s-2-.5-3-.5s-1.72.5-2.5.5a2.5 2.5 0 0 1 0-5c.78 0 1.57.5 2.5.5S9.44 2 11 2s2 1.5 3 1.5s1.72-.5 2.5-.5a2.5 2.5 0 0 1 0 5c-.78 0-1.5-.5-2.5-.5"
        initial={false}
        style={pivot(11, 8)}
        animate={
          active && !reduced
            ? { y: [0, -1.5, 0], scaleY: [1, 1.08, 1] }
            : { y: 0, scaleY: 1 }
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

/* 40. BeerOff — BeerOffIcon */
export function BeerOffIcon({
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
        animate={{ opacity: active && !reduced ? 0.68 : 1 }}
        transition={easeOut}
      >
        <path d="M13 13v5m4-6.53V8m0 3h1a3 3 0 0 1 2.745 4.211" />
        <path d="M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-3" />
        <path d="M7.536 7.535C6.766 7.649 6.154 8 5.5 8a2.5 2.5 0 0 1-1.768-4.268m4.995-.528C9.306 2.767 9.885 2 11 2c1.56 0 2 1.5 3 1.5s1.72-.5 2.5-.5a1 1 0 1 1 0 5c-.78 0-1.5-.5-2.5-.5a3.2 3.2 0 0 0-.842.12M9 14.6V18" />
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

/* 41. BelarusianRuble — BelarusianRubleIcon */
export function BelarusianRubleIcon({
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
        d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M3 16h10"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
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

/* 42. BellCheck — BellCheckIcon */
export function BellCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M16.86 4.482A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326m0 0A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673c-.531-.548-1.075-1.109-1.537-1.873" />
      <motion.path
        d="M10.268 21a2 2 0 0 0 3.464 0"
        initial={false}
        style={pivot(12, 17)}
        animate={active && !reduced ? { rotate: [0, -10, 6, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.35, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M15 8l2 2l4-4"
        initial={false}
        style={pivot(18, 8)}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], scale: [1, 1.08, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={quick}
      />
    </IconSvg>
  );
}

/* 43. BellElectric — BellElectricIcon */
export function BellElectricIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="9" cy="9" r="7" />
      <path d="M9 9h.01" />
      <rect width="10" height="6" x="4" y="16" rx="2" />
      <motion.g
        initial={false}
        style={pivot(14, 19)}
        animate={
          active && !reduced
            ? { rotate: [0, -12, 3, -8, 0] }
            : { rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.28, 0.54, 0.78, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M18.518 17.347A7 7 0 0 1 14 19" />
        <circle cx="20" cy="16" r="2" />
      </motion.g>
      <motion.path
        d="M18.8 4A11 11 0 0 1 20 9"
        initial={false}
        style={pivot(19.4, 6.5)}
        animate={
          active && !reduced
            ? { x: [0, 1.4, 0], y: [0, -0.8, 0], opacity: [1, 0.5, 1] }
            : { x: 0, y: 0, opacity: 1 }
        }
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

/* 44. BellMinus — BellMinusIcon */
export function BellMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M16.243 3.757A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673A9.4 9.4 0 0 1 18.667 12" />
      <motion.path
        d="M10.268 21a2 2 0 0 0 3.464 0"
        initial={false}
        animate={
          active && !reduced
            ? { y: -0.9, opacity: 0.72 }
            : { y: 0, opacity: 1 }
        }
        transition={easeOut}
      />
      <motion.path
        d="M15 8h6"
        initial={false}
        style={pivot(18, 8)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], scaleX: [0.85, 1.1, 1] }
            : { pathLength: 1, scaleX: 1 }
        }
        transition={quick}
      />
    </IconSvg>
  );
}

/* 45. BellPlus — BellPlusIcon */
export function BellPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M20.002 14.464a9 9 0 0 0 .738.863A1 1 0 0 1 20 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 8.75-5.332" />
      <motion.path
        d="M10.268 21a2 2 0 0 0 3.464 0"
        initial={false}
        style={pivot(12, 17)}
        animate={active && !reduced ? { rotate: [0, -8, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.g
        initial={false}
        style={pivot(18, 8)}
        animate={active && !reduced ? { scale: [1, 1.14, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      >
        <motion.path
          d="M15 8h6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={quick}
        />
        <motion.path
          d="M18 5v6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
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

/* 46. BetweenHorizontalEnd — BetweenHorizontalEndIcon */
export function BetweenHorizontalEndIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.rect
        width="13"
        height="7"
        x="3"
        y="3"
        rx="1"
        initial={false}
        animate={active && !reduced ? { y: -1.4 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="13"
        height="7"
        x="3"
        y="14"
        rx="1"
        initial={false}
        animate={active && !reduced ? { y: 1.4 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="m22 15l-3-3l3-3"
        initial={false}
        animate={active && !reduced ? { x: -2.4 } : { x: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 47. BetweenHorizontalStart — BetweenHorizontalStartIcon */
export function BetweenHorizontalStartIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.rect
        width="13"
        height="7"
        x="8"
        y="3"
        rx="1"
        initial={false}
        animate={active && !reduced ? { y: -1.4 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="13"
        height="7"
        x="8"
        y="14"
        rx="1"
        initial={false}
        animate={active && !reduced ? { y: 1.4 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="m2 9l3 3l-3 3"
        initial={false}
        animate={active && !reduced ? { x: 2.4 } : { x: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 48. BetweenVerticalEnd — BetweenVerticalEndIcon */
export function BetweenVerticalEndIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.rect
        width="7"
        height="13"
        x="3"
        y="3"
        rx="1"
        initial={false}
        animate={active && !reduced ? { x: -1.4 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="7"
        height="13"
        x="14"
        y="3"
        rx="1"
        initial={false}
        animate={active && !reduced ? { x: 1.4 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="m9 22l3-3l3 3"
        initial={false}
        animate={active && !reduced ? { y: -2.4 } : { y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 49. BetweenVerticalStart — BetweenVerticalStartIcon */
export function BetweenVerticalStartIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.rect
        width="7"
        height="13"
        x="3"
        y="8"
        rx="1"
        initial={false}
        animate={active && !reduced ? { x: -1.4 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="7"
        height="13"
        x="14"
        y="8"
        rx="1"
        initial={false}
        animate={active && !reduced ? { x: 1.4 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="m15 2l-3 3l-3-3"
        initial={false}
        animate={active && !reduced ? { y: 2.4 } : { y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 50. BigWave — BigWaveIcon */
export function BigWaveIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 20c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1" />
      <motion.path
        d="M2 7.383C4.583 5.313 6.397 3 10 3c1.984 0 3.63 1.083 3.946 2.504c.06.27-.17.496-.446.496a1 1 0 1 0 0 9c3 0 3-2 6-2c1.3 0 1.9.5 2.5 1"
        initial={false}
        style={pivot(8, 15)}
        animate={
          active && !reduced
            ? { x: [0, 1.8, 0], y: [0, -1.2, 0], rotate: [0, 3, 0] }
            : { x: 0, y: 0, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M2 14c.6.5 1.2 1 2.5 1c.633 0 1.106-.128 1.5-.32"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.4, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.85,
                delay: active ? baseSec * 0.1 : 0,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 51. Binary — BinaryIcon */
export function BinaryIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.rect
        width="4"
        height="6"
        x="6"
        y="4"
        rx="2"
        initial={false}
        style={pivot(8, 7)}
        animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M14 4h2v6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.06 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M14 10h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M6 14h2v6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M6 20h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.18 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.rect
        width="4"
        height="6"
        x="14"
        y="14"
        rx="2"
        initial={false}
        style={pivot(16, 17)}
        animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.12 : 0, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 52. Binoculars — BinocularsIcon */
export function BinocularsIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10 10h4" />
      <path d="M22 16H2" />
      <path d="M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z" />
      <path d="M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z" />
      <motion.path
        d="M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3"
        initial={false}
        animate={active && !reduced ? { y: -1.8 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3"
        initial={false}
        animate={active && !reduced ? { y: -1.8 } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.06 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 53. Biohazard — BiohazardIcon */
export function BiohazardIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="11.9" r="2" />
      <motion.path
        d="M6.7 3.4c-.9 2.5 0 5.2 2.2 6.7C6.5 9 3.7 9.6 2 11.6m6.9-1.5l1.4.8m7-7.5c.9 2.5 0 5.2-2.2 6.7c2.4-1.2 5.2-.6 6.9 1.5m-6.9-1.5l-1.4.8m3 9.9c-2.6-.4-4.6-2.6-4.7-5.3c-.2 2.6-2.1 4.8-4.7 5.2m4.7-6.8v1.6m1.5-10.1q-1.5-.3-3 0m6.5 11c.7-.7 1.2-1.6 1.5-2.5m-13 0c.3.9.8 1.8 1.5 2.5"
        initial={false}
        style={pivot(12, 11.9)}
        animate={{ rotate: active && !reduced ? 120 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 54. Bird — BirdIcon */
export function BirdIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10 18v3" />
      <path d="M14 17.75V21" />
      <path d="M16 7h.01" />
      <path d="M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20" />
      <motion.path
        d="M7 18a6 6 0 0 0 3.84-10.61"
        initial={false}
        style={pivot(10.84, 7.39)}
        animate={active && !reduced ? { rotate: [0, -14, 4, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.4, 0.76, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="m20 7l2 .5l-2 .5"
        initial={false}
        style={pivot(20, 7.5)}
        animate={active && !reduced ? { rotate: [0, -12, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 55. Birdhouse — BirdhouseIcon */
export function BirdhouseIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 18v4" />
      <motion.g
        initial={false}
        style={pivot(12, 18)}
        animate={active && !reduced ? { rotate: [0, -6, 4.5, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.36, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="m17 18l1.956-11.468M3 8l7.82-5.615a2 2 0 0 1 2.36 0L21 8M4 18h16M7 18L5.044 6.532" />
        <circle cx="12" cy="10" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 56. Bitcoin — BitcoinIcon */
export function BitcoinIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M11.767 19.089L5.86 18.047m5.908 1.042l-.347 1.97" />
      <path d="M12.984 12.195l-3.94-.694" />
      <path d="M14.199 5.301L8.29 4.26m5.908 1.042l.348-1.97M7.48 20.364l3.126-17.727" />
      <motion.path
        d="M12.984 12.195c4.924.869 6.14-6.025 1.215-6.893"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M11.767 19.089c4.924.868 6.14-6.025 1.216-6.894"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 57. Blender — BlenderIcon */
export function BlenderIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M8 14a2 2 0 0 0-1.963 1.615l-1.018 5.193A1 1 0 0 0 6 22h12a1 1 0 0 0 .981-1.192l-1.018-5.193A2 2 0 0 0 16 14zm9-12l-1 12m-7.994 0L7 2" />
      <path d="M19 2H5a2 2 0 0 0-2 2v5a2 2 0 0 0 .688 1.5" />
      <motion.path
        d="M7.565 8.787A5 5 0 0 0 12 8a5 5 0 0 1 4.56-.75"
        initial={false}
        style={pivot(12, 8)}
        animate={
          active && !reduced
            ? { y: [0, -1.2, 0.7, 0], scaleY: [1, 1.3, 0.85, 1] }
            : { y: 0, scaleY: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.36, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 18h.01"
        initial={false}
        style={pivot(12, 18)}
        animate={active && !reduced ? { scale: [1, 1.4, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 58. Blinds — BlindsIcon */
export function BlindsIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 3h18" />
      <motion.path
        d="M4 3v14"
        initial={false}
        style={pivot(4, 3)}
        animate={active && !reduced ? { scaleY: 1.11 } : { scaleY: 1 }}
        transition={easeOut}
      />
      <motion.circle
        cx="4"
        cy="19"
        r="2"
        initial={false}
        animate={active && !reduced ? { y: 1.6 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M20 7H8"
        initial={false}
        animate={active && !reduced ? { y: -0.9 } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M20 11H8"
        initial={false}
        animate={active && !reduced ? { y: -1.5 } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M8 15h12"
        initial={false}
        animate={active && !reduced ? { y: -2.1 } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.04 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M10 19h10"
        initial={false}
        animate={active && !reduced ? { y: -2.6 } : { y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 59. Blocks — BlocksIcon */
export function BlocksIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2" />
      <motion.rect
        width="8"
        height="8"
        x="14"
        y="2"
        rx="1"
        initial={false}
        animate={active && !reduced ? { x: -2.4, y: 2.4 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 60. Bluetooth — BluetoothIcon */
export function BluetoothIcon({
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
        d="m7 7l10 10l-5 5V2l5 5L7 17"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], opacity: [0.68, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 61. BluetoothConnected — BluetoothConnectedIcon */
export function BluetoothConnectedIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="m7 7l10 10l-5 5V2l5 5L7 17" />
      <motion.path
        d="M18 12h3"
        initial={false}
        animate={active && !reduced ? { x: -1.5 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M3 12h3"
        initial={false}
        animate={active && !reduced ? { x: 1.5 } : { x: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 62. BluetoothOff — BluetoothOffIcon */
export function BluetoothOffIcon({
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
        animate={{ opacity: active && !reduced ? 0.72 : 1 }}
        transition={easeOut}
      >
        <path d="m17 17l-5 5V12l-5 5" />
        <path d="M14.5 9.5L17 7l-5-5v4.5" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 63. BluetoothSearching — BluetoothSearchingIcon */
export function BluetoothSearchingIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="m7 7l10 10l-5 5V2l5 5L7 17" />
      <motion.path
        d="M18 12h.01"
        initial={false}
        style={pivot(18, 12)}
        animate={
          active && !reduced
            ? { scale: [1, 1.35, 1], opacity: [1, 0.55, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M20.83 14.83a4 4 0 0 0 0-5.66"
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, 1.6, 0], opacity: [1, 0.45, 1] }
            : { x: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.14 : 0, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 64. Bomb — BombIcon */
export function BombIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.circle
        cx="11"
        cy="13"
        r="9"
        initial={false}
        style={pivot(11, 13)}
        animate={active && !reduced ? { scale: [1, 1.05, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.12 : 0, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      />
      <path d="M14.35 4.65L16.3 2.7a2.41 2.41 0 0 1 3.4 0l1.6 1.6a2.4 2.4 0 0 1 0 3.4l-1.95 1.95" />
      <motion.path
        d="M22 2l-1.5 1.5"
        initial={false}
        style={pivot(21.25, 2.75)}
        animate={
          active && !reduced
            ? { x: [0, 1.4, -0.3, 0], y: [0, -1.4, 0.3, 0], scale: [1, 1.35, 0.9, 1] }
            : { x: 0, y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, times: [0, 0.35, 0.7, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 65. Bone — BoneIcon */
export function BoneIcon({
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
        d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5a.5.5 0 0 1-.5-.5a2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 66. BoneFracture — BoneFractureIcon */
export function BoneFractureIcon({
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
        d="M14 4.5a1 1 0 0 1 5 0a.5.5 0 0 0 .5.5a1 1 0 0 1 0 5c-.81 0-1.8-.7-2.5 0l-1.958 1.957a.15.15 0 0 1-.252-.072l-.493-2.07a.15.15 0 0 0-.111-.112l-2.072-.494a.15.15 0 0 1-.072-.252L14 7c.7-.7 0-1.69 0-2.5"
        initial={false}
        style={pivot(15.77, 8.23)}
        animate={active && !reduced ? { x: 1.4, y: -1.4, rotate: -4 } : { x: 0, y: 0, rotate: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M9.698 14.19a.15.15 0 0 0 .112.112l2.074.489a.15.15 0 0 1 .072.252L10 17c-.7.7 0 1.69 0 2.5a1 1 0 0 1-5 0a.495.495 0 0 0-.5-.5a1 1 0 0 1 0-5c.81 0 1.8.7 2.5 0l1.956-1.957a.15.15 0 0 1 .252.072z"
        initial={false}
        style={pivot(8.23, 15.77)}
        animate={active && !reduced ? { x: -1.4, y: 1.4, rotate: 4 } : { x: 0, y: 0, rotate: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M16 20l-1-2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M20 16l-2-1"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M4 8l2 1"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M8 4l1 2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 67. Book — BookIcon */
export function BookIcon({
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
        d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 68. BookA — BookAIcon */
export function BookAIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <motion.path
        d="m8 13l4-7l4 7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M9.1 11h5.7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 69. BookAudio — BookAudioIcon */
export function BookAudioIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <motion.path
        d="M8 8v3"
        initial={false}
        style={pivot(8, 9.5)}
        animate={active && !reduced ? { scaleY: [1, 1.45, 0.75, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.36, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 6v7"
        initial={false}
        style={pivot(12, 9.5)}
        animate={active && !reduced ? { scaleY: [1, 0.65, 1.25, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.1 : 0, times: [0, 0.36, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 8v3"
        initial={false}
        style={pivot(16, 9.5)}
        animate={active && !reduced ? { scaleY: [1, 1.45, 0.75, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.2 : 0, times: [0, 0.36, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 70. BookBookmark — BookBookmarkIcon */
export function BookBookmarkIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <motion.path
        d="M10 2v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834A.25.25 0 0 0 16 9.751V2"
        initial={false}
        style={pivot(13, 2)}
        animate={active && !reduced ? { scaleY: [1, 1.24, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 71. BookCopy — BookCopyIcon */
export function BookCopyIcon({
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
        animate={active && !reduced ? { x: -1.3, y: 1.3 } : { x: 0, y: 0 }}
        transition={easeOut}
      >
        <path d="M5 7a2 2 0 0 0-2 2v11" />
        <path d="M5.803 18H5a2 2 0 0 0 0 4h9.5a.5.5 0 0 0 .5-.5V21" />
      </motion.g>
      <motion.path
        d="M9 15V4a2 2 0 0 1 2-2h9.5a.5.5 0 0 1 .5.5v14a.5.5 0 0 1-.5.5H11a2 2 0 0 1 0-4h10"
        initial={false}
        animate={active && !reduced ? { x: 1.3, y: -1.3 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 72. BookDashed — BookDashedIcon */
export function BookDashedIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H8" />
      <path d="M17.5 2H19a1 1 0 0 1 1 1v1.5" />
      <path d="M20 14v3h-2.5" />
      <path d="M17.5 22H19a1 1 0 0 0 1-1" />
      <path d="M8 22H6.5a1 1 0 0 1 0-5H8" />
      <motion.path
        d="M12 2h1.5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1], opacity: [0.45, 1] } : { pathLength: 1, opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M20 8.5V10"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1], opacity: [0.45, 1] } : { pathLength: 1, opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.06 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 17h1.5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1], opacity: [0.45, 1] } : { pathLength: 1, opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 22h1.5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1], opacity: [0.45, 1] } : { pathLength: 1, opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.18 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M4 19.5V14"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1], opacity: [0.45, 1] } : { pathLength: 1, opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.24 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M4 10V8.5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1], opacity: [0.45, 1] } : { pathLength: 1, opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.3 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 73. BookDown — BookDownIcon */
export function BookDownIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 13V7" />
        <path d="m9 10l3 3l3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 74. BookExclamationPoint — BookExclamationPointIcon */
export function BookExclamationPointIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <motion.path
        d="M12 6v3"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], y: [0, -1, 0] }
            : { pathLength: 1, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 13h.01"
        initial={false}
        style={pivot(12, 13)}
        animate={active && !reduced ? { scale: [1, 1.45, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 75. BookHeadphones — BookHeadphonesIcon */
export function BookHeadphonesIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <motion.path
        d="M8 12v-2a4 4 0 0 1 8 0v2"
        initial={false}
        style={pivot(12, 10)}
        animate={active && !reduced ? { scaleX: [1, 1.08, 1] } : { scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.circle
        cx="15"
        cy="12"
        r="1"
        initial={false}
        style={pivot(15, 12)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.08 : 0, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.circle
        cx="9"
        cy="12"
        r="1"
        initial={false}
        style={pivot(9, 12)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.08 : 0, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 76. BookHeart — BookHeartIcon */
export function BookHeartIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <motion.path
        d="M8.62 9.8A2.25 2.25 0 1 1 12 6.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z"
        initial={false}
        style={pivot(12, 9.75)}
        animate={
          active && !reduced
            ? { scale: [1, 1.16, 1.03, 1.12, 1] }
            : { scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec, times: [0, 0.25, 0.48, 0.72, 1], ease: EASE_OUT_CURVE }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 77. BookKey — BookKeyIcon */
export function BookKeyIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M13 2H6.5A2.5 2.5 0 0 0 4 4.5v15" />
      <path d="M20 15.2V21a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <motion.g
        initial={false}
        style={pivot(17, 10)}
        animate={active && !reduced ? { rotate: [0, -18, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
              : easeOut
        }
      >
        <path d="M17 2v6" />
        <path d="M17 4h2" />
        <circle cx="17" cy="10" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 78. BookLock — BookLockIcon */
export function BookLockIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M20 15v6a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H10" />
      <motion.path
        d="M18 6V4a2 2 0 1 0-4 0v2"
        initial={false}
        animate={active && !reduced ? { y: -1.8 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="8"
        height="5"
        x="12"
        y="6"
        rx="1"
        initial={false}
        style={pivot(16, 11)}
        animate={active && !reduced ? { scaleY: [1, 0.94, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec * 0.72, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 79. BookMinus — BookMinusIcon */
export function BookMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <motion.path
        d="M9 10h6"
        initial={false}
        style={pivot(12, 10)}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], scaleX: [0.85, 1.14, 1] }
            : { pathLength: 1, scaleX: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec, times: [0, 0.5, 1], ease: EASE_OUT_CURVE }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 80. BookOpenCheck — BookOpenCheckIcon */
export function BookOpenCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 5v16" />
      <path d="M22 6V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2a5 5 0 0 1 4-2h4.001A2 2 0 0 0 22 17v-1.344" />
      <motion.path
        d="M16 12l2 2l4-4"
        initial={false}
        style={pivot(19, 12)}
        animate={
          active && !reduced
            ? { pathLength: [0, 1], scale: [0.94, 1.05, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec, times: [0, 0.6, 1], ease: EASE_OUT_CURVE }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 81. BookOpenText — BookOpenTextIcon */
export function BookOpenTextIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 5v16" />
      <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2a5 5 0 0 1 4-2z" />
      <motion.path
        d="M6 9h2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M6 13h2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 9h2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 13h2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.24 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 82. BookPlus — BookPlusIcon */
export function BookPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <motion.g
        initial={false}
        style={pivot(12, 10)}
        animate={
          active && !reduced
            ? { rotate: 90, scale: [1, 1.1, 1] }
            : { rotate: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
              : easeOut
        }
      >
        <path d="M12 7v6" />
        <path d="M9 10h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 83. BookSearch — BookSearchIcon */
export function BookSearchIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M11 22H5.5a1 1 0 0 1 0-5h4.501" />
      <path d="M3 19.5v-15A2.5 2.5 0 0 1 5.5 2H18a1 1 0 0 1 1 1v8" />
      <motion.g
        initial={false}
        style={pivot(17, 18)}
        animate={
          active && !reduced
            ? { x: [0, -1.6, 0.8, 0], y: [0, -1.6, -0.5, 0], rotate: [0, -10, 6, 0] }
            : { x: 0, y: 0, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec, times: [0, 0.42, 0.74, 1], ease: EASE_IN_OUT_CURVE }
              : easeOut
        }
      >
        <circle cx="17" cy="18" r="3" />
        <path d="M21 22l-1.879-1.878" />
      </motion.g>
    </IconSvg>
  );
}

/* 84. BookType — BookTypeIcon */
export function BookTypeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <motion.path
        d="M16 8V6H8v2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M12 6v7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M10 13h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.2 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 85. BookUp — BookUpIcon */
export function BookUpIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
              : easeOut
        }
      >
        <path d="M12 13V7" />
        <path d="M9 10l3-3l3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 86. BookUp2 — BookUp2Icon */
export function BookUp2Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M18 2h1a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
              : easeOut
        }
      >
        <path d="M12 13V7" />
        <path d="M9 10l3-3l3 3" />
      </motion.g>
      <motion.path
        d="M9 5l3-3l3 3"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec, delay: baseSec * 0.1, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 87. BookUser — BookUserIcon */
export function BookUserIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <motion.path
        d="M15 13a3 3 0 1 0-6 0"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.circle
        cx="12"
        cy="8"
        r="2"
        initial={false}
        style={pivot(12, 8)}
        animate={
          active && !reduced
            ? { y: [0, -1.2, 0], scale: [1, 1.08, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 88. BookX — BookXIcon */
export function BookXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <motion.path
        d="M14.5 7.5l-5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M9.5 7.5l5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 89. BookmarkCheck — BookmarkCheckIcon */
export function BookmarkCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
      <motion.path
        d="M9 10l2 2l4-4"
        initial={false}
        style={pivot(12, 10)}
        animate={
          active && !reduced
            ? { pathLength: [0, 1], scale: [0.94, 1.05, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec, times: [0, 0.6, 1], ease: EASE_OUT_CURVE }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 90. BookmarkMinus — BookmarkMinusIcon */
export function BookmarkMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
      <motion.path
        d="M15 10H9"
        initial={false}
        style={pivot(12, 10)}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], scaleX: [0.85, 1.14, 1] }
            : { pathLength: 1, scaleX: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec, times: [0, 0.5, 1], ease: EASE_OUT_CURVE }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 91. BookmarkPlus — BookmarkPlusIcon */
export function BookmarkPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
      <motion.g
        initial={false}
        style={pivot(12, 10)}
        animate={
          active && !reduced
            ? { rotate: 90, scale: [1, 1.1, 1] }
            : { rotate: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
              : easeOut
        }
      >
        <path d="M12 7v6" />
        <path d="M15 10H9" />
      </motion.g>
    </IconSvg>
  );
}

/* 92. BookmarkX — BookmarkXIcon */
export function BookmarkXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
      <motion.path
        d="M14.5 7.5l-5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M9.5 7.5l5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 93. BoomBox — BoomBoxIcon */
export function BoomBoxIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 9V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
      <motion.path
        d="M8 8v1"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec * 0.7, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
              : easeOut
        }
      />
      <motion.path
        d="M12 8v1"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec * 0.7, delay: baseSec * 0.08, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
              : easeOut
        }
      />
      <motion.path
        d="M16 8v1"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec * 0.7, delay: baseSec * 0.16, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
              : easeOut
        }
      />
      <rect width="20" height="12" x="2" y="9" rx="2" />
      <motion.circle
        cx="8"
        cy="15"
        r="2"
        initial={false}
        style={pivot(8, 15)}
        animate={
          active && !reduced
            ? { scale: [1, 1.24, 0.96, 1.16, 1] }
            : { scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec, times: [0, 0.25, 0.5, 0.75, 1], ease: EASE_OUT_CURVE }
              : easeOut
        }
      />
      <motion.circle
        cx="16"
        cy="15"
        r="2"
        initial={false}
        style={pivot(16, 15)}
        animate={
          active && !reduced
            ? { scale: [1, 1.24, 0.96, 1.16, 1] }
            : { scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec, times: [0, 0.25, 0.5, 0.75, 1], ease: EASE_OUT_CURVE }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 94. Bot — BotIcon */
export function BotIcon({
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
        d="M12 8V4H8"
        initial={false}
        style={pivot(12, 8)}
        animate={active && !reduced ? { rotate: [0, -10, 6, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
              : easeOut
        }
      />
      <rect width="16" height="12" x="4" y="8" rx="2" />
      <path d="M2 14h2" />
      <path d="M20 14h2" />
      <motion.path
        d="M9 13v2"
        initial={false}
        style={pivot(9, 14)}
        animate={active && !reduced ? { scaleY: [1, 0.15, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec * 0.72, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
              : easeOut
        }
      />
      <motion.path
        d="M15 13v2"
        initial={false}
        style={pivot(15, 14)}
        animate={active && !reduced ? { scaleY: [1, 0.15, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec * 0.72, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 95. BotCheck — BotCheckIcon */
export function BotCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 8V4H8" />
      <path d="M2 14h2" />
      <path d="M20 13.5V10a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h6" />
      <motion.path
        d="M9 13v2"
        initial={false}
        style={pivot(9, 14)}
        animate={active && !reduced ? { scaleY: [1, 0.2, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec * 0.72, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
              : easeOut
        }
      />
      <motion.path
        d="M15 13v2"
        initial={false}
        style={pivot(15, 14)}
        animate={active && !reduced ? { scaleY: [1, 0.2, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec * 0.72, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
              : easeOut
        }
      />
      <motion.path
        d="M16 19l2 2l4-4"
        initial={false}
        style={pivot(19, 19)}
        animate={
          active && !reduced
            ? { pathLength: [0, 1], scale: [0.94, 1.06, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec, times: [0, 0.6, 1], ease: EASE_OUT_CURVE }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 96. BotMessageSquare — BotMessageSquareIcon */
export function BotMessageSquareIcon({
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
        d="M12 6V2H8"
        initial={false}
        style={pivot(12, 6)}
        animate={active && !reduced ? { rotate: [0, -10, 6, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
              : easeOut
        }
      />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="M20 16a2 2 0 0 1-2 2H8.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 4 20.286V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z" />
      <motion.path
        d="M9 11v2"
        initial={false}
        style={pivot(9, 12)}
        animate={active && !reduced ? { scaleY: [1, 0.15, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec * 0.72, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
              : easeOut
        }
      />
      <motion.path
        d="M15 11v2"
        initial={false}
        style={pivot(15, 12)}
        animate={active && !reduced ? { scaleY: [1, 0.15, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec * 0.72, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 97. BotMinus — BotMinusIcon */
export function BotMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 8V4H8" />
      <path d="M2 14h2" />
      <path d="M20 15v-5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h6" />
      <path d="M9 13v2" />
      <path d="M15 13v2" />
      <motion.path
        d="M22 19h-6"
        initial={false}
        style={pivot(19, 19)}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], scaleX: [0.85, 1.14, 1], x: [0, 0.5, 0] }
            : { pathLength: 1, scaleX: 1, x: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec, times: [0, 0.5, 1], ease: EASE_OUT_CURVE }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 98. BotPlus — BotPlusIcon */
export function BotPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 8V4H8" />
      <path d="M2 14h2" />
      <path d="M20 12v-2a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h6" />
      <path d="M9 13v2" />
      <path d="M15 13v2" />
      <motion.g
        initial={false}
        style={pivot(19, 19)}
        animate={
          active && !reduced
            ? { rotate: 90, scale: [1, 1.1, 1] }
            : { rotate: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
              : easeOut
        }
      >
        <path d="M19 16v6" />
        <path d="M22 19h-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 99. BotX — BotXIcon */
export function BotXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 8V4H8" />
      <path d="M2 14h2" />
      <path d="M20 13.5V10a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8" />
      <path d="M9 13v2" />
      <path d="M15 13v1.5" />
      <motion.path
        d="M18 17l4 4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M22 17l-4 4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 100. BottleWine — BottleWineIcon */
export function BottleWineIcon({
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
        style={pivot(12, 22)}
        animate={active && !reduced ? { rotate: [0, -10, 3, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec, times: [0, 0.42, 0.74, 1], ease: EASE_IN_OUT_CURVE }
              : easeOut
        }
      >
        <path d="M10 3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a6 6 0 0 0 1.2 3.6l.6.8A6 6 0 0 1 17 13v8a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-8a6 6 0 0 1 1.2-3.6l.6-.8A6 6 0 0 0 10 5z" />
        <path d="M17 13h-4a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h4" />
      </motion.g>
    </IconSvg>
  );
}

export const ANIMATED_BATCH_3B_ITEMS: AnimatedBatch3BItem[] = [
  { id: "badge-japanese-yen", label: "Badge Japanese Yen", componentName: "BadgeJapaneseYenIcon", motionSpec: "Seal anchored, yen glyph draws", category: "Batch 3B", Icon: BadgeJapaneseYenIcon },
  { id: "badge-minus", label: "Badge Minus", componentName: "BadgeMinusIcon", motionSpec: "Seal anchored, minus bar strikes", category: "Batch 3B", Icon: BadgeMinusIcon },
  { id: "badge-plus", label: "Badge Plus", componentName: "BadgePlusIcon", motionSpec: "Seal anchored, plus rotates 90°", category: "Batch 3B", Icon: BadgePlusIcon },
  { id: "badge-pound-sterling", label: "Badge Pound Sterling", componentName: "BadgePoundSterlingIcon", motionSpec: "Seal anchored, pound glyph draws", category: "Batch 3B", Icon: BadgePoundSterlingIcon },
  { id: "badge-question-mark", label: "Badge Question Mark", componentName: "BadgeQuestionMarkIcon", motionSpec: "Seal anchored, question hook draws", category: "Batch 3B", Icon: BadgeQuestionMarkIcon },
  { id: "badge-russian-ruble", label: "Badge Russian Ruble", componentName: "BadgeRussianRubleIcon", motionSpec: "Seal anchored, ruble glyph draws", category: "Batch 3B", Icon: BadgeRussianRubleIcon },
  { id: "badge-swiss-franc", label: "Badge Swiss Franc", componentName: "BadgeSwissFrancIcon", motionSpec: "Seal anchored, franc glyph draws", category: "Batch 3B", Icon: BadgeSwissFrancIcon },
  { id: "badge-turkish-lira", label: "Badge Turkish Lira", componentName: "BadgeTurkishLiraIcon", motionSpec: "Seal anchored, lira glyph draws", category: "Batch 3B", Icon: BadgeTurkishLiraIcon },
  { id: "baggage-claim", label: "Baggage Claim", componentName: "BaggageClaimIcon", motionSpec: "Belt anchored, luggage glides right", category: "Batch 3B", Icon: BaggageClaimIcon },
  { id: "balcony", label: "Balcony", componentName: "BalconyIcon", motionSpec: "Terrace anchored, arch & balusters draw", category: "Batch 3B", Icon: BalconyIcon },
  { id: "ball-wave", label: "Ball Wave", componentName: "BallWaveIcon", motionSpec: "Ball bobs & rolls over wave", category: "Batch 3B", Icon: BallWaveIcon },
  { id: "balloon", label: "Balloon", componentName: "BalloonIcon", motionSpec: "Balloon sways from string knot", category: "Batch 3B", Icon: BalloonIcon },
  { id: "banana", label: "Banana", componentName: "BananaIcon", motionSpec: "Body anchored, peel flap curls", category: "Batch 3B", Icon: BananaIcon },
  { id: "bandage", label: "Bandage", componentName: "BandageIcon", motionSpec: "Pad seams draw, pores pulse", category: "Batch 3B", Icon: BandageIcon },
  { id: "bangladeshi-taka", label: "Bangladeshi Taka", componentName: "BangladeshiTakaIcon", motionSpec: "Stem draws, crossbar follows", category: "Batch 3B", Icon: BangladeshiTakaIcon },
  { id: "banknote-arrow-down", label: "Banknote Arrow Down", componentName: "BanknoteArrowDownIcon", motionSpec: "Note anchored, arrow glides down", category: "Batch 3B", Icon: BanknoteArrowDownIcon },
  { id: "banknote-arrow-up", label: "Banknote Arrow Up", componentName: "BanknoteArrowUpIcon", motionSpec: "Note anchored, arrow glides up", category: "Batch 3B", Icon: BanknoteArrowUpIcon },
  { id: "banknote-check", label: "Banknote Check", componentName: "BanknoteCheckIcon", motionSpec: "Note anchored, check draws in", category: "Batch 3B", Icon: BanknoteCheckIcon },
  { id: "banknote-x", label: "Banknote X", componentName: "BanknoteXIcon", motionSpec: "Note anchored, X strokes draw", category: "Batch 3B", Icon: BanknoteXIcon },
  { id: "barcode", label: "Barcode", componentName: "BarcodeIcon", motionSpec: "5 bars pulse left-to-right", category: "Batch 3B", Icon: BarcodeIcon },
  { id: "barrel", label: "Barrel", componentName: "BarrelIcon", motionSpec: "Hoops anchored, staves turn inside", category: "Batch 3B", Icon: BarrelIcon },
  { id: "baseball", label: "Baseball", componentName: "BaseballIcon", motionSpec: "Sphere anchored, seams spin 35°", category: "Batch 3B", Icon: BaseballIcon },
  { id: "basketball", label: "Basketball", componentName: "BasketballIcon", motionSpec: "Sphere anchored, seams spin 45°", category: "Batch 3B", Icon: BasketballIcon },
  { id: "bath", label: "Bath", componentName: "BathIcon", motionSpec: "Tub grounded, faucet tilts & rim draws", category: "Batch 3B", Icon: BathIcon },
  { id: "battery", label: "Battery", componentName: "BatteryIcon", motionSpec: "Casing traces, terminal pulses", category: "Batch 3B", Icon: BatteryIcon },
  { id: "battery-charging", label: "Battery Charging", componentName: "BatteryChargingIcon", motionSpec: "Bolt surges while shell stays grounded", category: "Batch 3B", Icon: BatteryChargingIcon },
  { id: "battery-exclamation-point", label: "Battery Exclamation Point", componentName: "BatteryExclamationPointIcon", motionSpec: "Exclamation draws inside grounded battery", category: "Batch 3B", Icon: BatteryExclamationPointIcon },
  { id: "battery-full", label: "Battery Full", componentName: "BatteryFullIcon", motionSpec: "Three charge bars fill left-to-right", category: "Batch 3B", Icon: BatteryFullIcon },
  { id: "battery-low", label: "Battery Low", componentName: "BatteryLowIcon", motionSpec: "Single charge bar pulses low alert", category: "Batch 3B", Icon: BatteryLowIcon },
  { id: "battery-plus", label: "Battery Plus", componentName: "BatteryPlusIcon", motionSpec: "Plus sign draws inside grounded battery", category: "Batch 3B", Icon: BatteryPlusIcon },
  { id: "beach-ball", label: "Beach Ball", componentName: "BeachBallIcon", motionSpec: "Inner stripe rolls 45° inside sphere", category: "Batch 3B", Icon: BeachBallIcon },
  { id: "beaker", label: "Beaker", componentName: "BeakerIcon", motionSpec: "Beaker tilts while liquid levels horizontally", category: "Batch 3B", Icon: BeakerIcon },
  { id: "bean", label: "Bean", componentName: "BeanIcon", motionSpec: "Bean shell and inner crease draw cleanly", category: "Batch 3B", Icon: BeanIcon },
  { id: "bean-off", label: "Bean Off", componentName: "BeanOffIcon", motionSpec: "Slash draws across dimmed bean silhouette", category: "Batch 3B", Icon: BeanOffIcon },
  { id: "bed", label: "Bed", componentName: "BedIcon", motionSpec: "Mattress settles on floor while headboard stays fixed", category: "Batch 3B", Icon: BedIcon },
  { id: "bed-double", label: "Bed Double", componentName: "BedDoubleIcon", motionSpec: "Pillows plump along mattress seam", category: "Batch 3B", Icon: BedDoubleIcon },
  { id: "beef", label: "Beef", componentName: "BeefIcon", motionSpec: "Top cut traces as marrow circle pulses", category: "Batch 3B", Icon: BeefIcon },
  { id: "beef-off", label: "Beef Off", componentName: "BeefOffIcon", motionSpec: "Slash draws across dimmed steak silhouette", category: "Batch 3B", Icon: BeefOffIcon },
  { id: "beer", label: "Beer", componentName: "BeerIcon", motionSpec: "Foam puffs upward while fizz lines trace", category: "Batch 3B", Icon: BeerIcon },
  { id: "beer-off", label: "Beer Off", componentName: "BeerOffIcon", motionSpec: "Slash draws across dimmed beer mug", category: "Batch 3B", Icon: BeerOffIcon },
  { id: "belarusian-ruble", label: "Belarusian Ruble", componentName: "BelarusianRubleIcon", motionSpec: "Glyph traces then currency bar strikes", category: "Batch 3B", Icon: BelarusianRubleIcon },
  { id: "bell-check", label: "Bell Check", componentName: "BellCheckIcon", motionSpec: "Checkmark draws while bell clapper settles", category: "Batch 3B", Icon: BellCheckIcon },
  { id: "bell-electric", label: "Bell Electric", componentName: "BellElectricIcon", motionSpec: "Striker hammer taps dome as ring radiates", category: "Batch 3B", Icon: BellElectricIcon },
  { id: "bell-minus", label: "Bell Minus", componentName: "BellMinusIcon", motionSpec: "Minus badge draws in place as clapper quiets", category: "Batch 3B", Icon: BellMinusIcon },
  { id: "bell-plus", label: "Bell Plus", componentName: "BellPlusIcon", motionSpec: "Plus badge draws around (18, 8) with bell fixed", category: "Batch 3B", Icon: BellPlusIcon },
  { id: "between-horizontal-end", label: "Between Horizontal End", componentName: "BetweenHorizontalEndIcon", motionSpec: "Blocks part while chevron glides left into gap", category: "Batch 3B", Icon: BetweenHorizontalEndIcon },
  { id: "between-horizontal-start", label: "Between Horizontal Start", componentName: "BetweenHorizontalStartIcon", motionSpec: "Blocks part while chevron glides right into gap", category: "Batch 3B", Icon: BetweenHorizontalStartIcon },
  { id: "between-vertical-end", label: "Between Vertical End", componentName: "BetweenVerticalEndIcon", motionSpec: "Columns part while chevron glides up into gap", category: "Batch 3B", Icon: BetweenVerticalEndIcon },
  { id: "between-vertical-start", label: "Between Vertical Start", componentName: "BetweenVerticalStartIcon", motionSpec: "Columns part while chevron glides down into gap", category: "Batch 3B", Icon: BetweenVerticalStartIcon },
  { id: "big-wave", label: "Big Wave", componentName: "BigWaveIcon", motionSpec: "Big crest surges forward over grounded swell", category: "Batch 3B", Icon: BigWaveIcon },
  { id: "binary", label: "Binary", componentName: "BinaryIcon", motionSpec: "Staggered bit pulse & trace", category: "Batch 3B", Icon: BinaryIcon },
  { id: "binoculars", label: "Binoculars", componentName: "BinocularsIcon", motionSpec: "Eyepieces extend to focus", category: "Batch 3B", Icon: BinocularsIcon },
  { id: "biohazard", label: "Biohazard", componentName: "BiohazardIcon", motionSpec: "120° trefoil axle detent", category: "Batch 3B", Icon: BiohazardIcon },
  { id: "bird", label: "Bird", componentName: "BirdIcon", motionSpec: "Wing flutter & beak chirp", category: "Batch 3B", Icon: BirdIcon },
  { id: "birdhouse", label: "Birdhouse", componentName: "BirdhouseIcon", motionSpec: "Cabin sways on fixed post", category: "Batch 3B", Icon: BirdhouseIcon },
  { id: "bitcoin", label: "Bitcoin", componentName: "BitcoinIcon", motionSpec: "Sequential B-loop draw", category: "Batch 3B", Icon: BitcoinIcon },
  { id: "blender", label: "Blender", componentName: "BlenderIcon", motionSpec: "Liquid churn & power pulse", category: "Batch 3B", Icon: BlenderIcon },
  { id: "blinds", label: "Blinds", componentName: "BlindsIcon", motionSpec: "Cord tug & slats retract", category: "Batch 3B", Icon: BlindsIcon },
  { id: "blocks", label: "Blocks", componentName: "BlocksIcon", motionSpec: "Loose block docks in notch", category: "Batch 3B", Icon: BlocksIcon },
  { id: "bluetooth", label: "Bluetooth", componentName: "BluetoothIcon", motionSpec: "Rune stroke draw-on", category: "Batch 3B", Icon: BluetoothIcon },
  { id: "bluetooth-connected", label: "Bluetooth Connected", componentName: "BluetoothConnectedIcon", motionSpec: "Pairing dashes latch inward", category: "Batch 3B", Icon: BluetoothConnectedIcon },
  { id: "bluetooth-off", label: "Bluetooth Off", componentName: "BluetoothOffIcon", motionSpec: "Slash draws & rune dims", category: "Batch 3B", Icon: BluetoothOffIcon },
  { id: "bluetooth-searching", label: "Bluetooth Searching", componentName: "BluetoothSearchingIcon", motionSpec: "Staggered radar wave pulse", category: "Batch 3B", Icon: BluetoothSearchingIcon },
  { id: "bomb", label: "Bomb", componentName: "BombIcon", motionSpec: "Fuse spark crackles at tip", category: "Batch 3B", Icon: BombIcon },
  { id: "bone", label: "Bone", componentName: "BoneIcon", motionSpec: "Contour draw-on trace", category: "Batch 3B", Icon: BoneIcon },
  { id: "bone-fracture", label: "Bone Fracture", componentName: "BoneFractureIcon", motionSpec: "Bone halves part & ticks trace", category: "Batch 3B", Icon: BoneFractureIcon },
  { id: "book", label: "Book", componentName: "BookIcon", motionSpec: "Volume cover draw-on", category: "Batch 3B", Icon: BookIcon },
  { id: "book-a", label: "Book A", componentName: "BookAIcon", motionSpec: "Calligraphic A stroke draw", category: "Batch 3B", Icon: BookAIcon },
  { id: "book-audio", label: "Book Audio", componentName: "BookAudioIcon", motionSpec: "Staggered cover equalizer", category: "Batch 3B", Icon: BookAudioIcon },
  { id: "book-bookmark", label: "Book Bookmark", componentName: "BookBookmarkIcon", motionSpec: "Ribbon drops from top edge", category: "Batch 3B", Icon: BookBookmarkIcon },
  { id: "book-copy", label: "Book Copy", componentName: "BookCopyIcon", motionSpec: "Stacked volumes fan apart", category: "Batch 3B", Icon: BookCopyIcon },
  { id: "book-dashed", label: "Book Dashed", componentName: "BookDashedIcon", motionSpec: "Dashed perimeter trace ripple", category: "Batch 3B", Icon: BookDashedIcon },
  { id: "book-down", label: "Book Down", componentName: "BookDownIcon", motionSpec: "Inner arrow glides down", category: "Batch 3B", Icon: BookDownIcon },
  { id: "book-exclamation-point", label: "Book Exclamation Point", componentName: "BookExclamationPointIcon", motionSpec: "Alert stem & dot accent", category: "Batch 3B", Icon: BookExclamationPointIcon },
  { id: "book-headphones", label: "Book Headphones", componentName: "BookHeadphonesIcon", motionSpec: "Headband flex & earcup pulse", category: "Batch 3B", Icon: BookHeadphonesIcon },
  { id: "book-heart", label: "Book Heart", componentName: "BookHeartIcon", motionSpec: "Lub-dub heart pulse", category: "Batch 3B", Icon: BookHeartIcon },
  { id: "book-key", label: "Book Key", componentName: "BookKeyIcon", motionSpec: "Key turn at bow (17, 10)", category: "Batch 3B", Icon: BookKeyIcon },
  { id: "book-lock", label: "Book Lock", componentName: "BookLockIcon", motionSpec: "Shackle lift & lock latch", category: "Batch 3B", Icon: BookLockIcon },
  { id: "book-minus", label: "Book Minus", componentName: "BookMinusIcon", motionSpec: "Cover minus bar settle", category: "Batch 3B", Icon: BookMinusIcon },
  { id: "book-open-check", label: "Book Open Check", componentName: "BookOpenCheckIcon", motionSpec: "Checkmark pathLength draw-on", category: "Batch 3B", Icon: BookOpenCheckIcon },
  { id: "book-open-text", label: "Book Open Text", componentName: "BookOpenTextIcon", motionSpec: "Reading lines staggered draw", category: "Batch 3B", Icon: BookOpenTextIcon },
  { id: "book-plus", label: "Book Plus", componentName: "BookPlusIcon", motionSpec: "Cover plus 90° detent", category: "Batch 3B", Icon: BookPlusIcon },
  { id: "book-search", label: "Book Search", componentName: "BookSearchIcon", motionSpec: "Magnifier inspection sweep", category: "Batch 3B", Icon: BookSearchIcon },
  { id: "book-type", label: "Book Type", componentName: "BookTypeIcon", motionSpec: "Typeset T sequential draw", category: "Batch 3B", Icon: BookTypeIcon },
  { id: "book-up", label: "Book Up", componentName: "BookUpIcon", motionSpec: "Cover arrow upward glide", category: "Batch 3B", Icon: BookUpIcon },
  { id: "book-up-2", label: "Book Up 2", componentName: "BookUp2Icon", motionSpec: "Staggered double arrow rise", category: "Batch 3B", Icon: BookUp2Icon },
  { id: "book-user", label: "Book User", componentName: "BookUserIcon", motionSpec: "Cover avatar nod & trace", category: "Batch 3B", Icon: BookUserIcon },
  { id: "book-x", label: "Book X", componentName: "BookXIcon", motionSpec: "Sequential X stroke draw", category: "Batch 3B", Icon: BookXIcon },
  { id: "bookmark-check", label: "Bookmark Check", componentName: "BookmarkCheckIcon", motionSpec: "Checkmark pathLength draw", category: "Batch 3B", Icon: BookmarkCheckIcon },
  { id: "bookmark-minus", label: "Bookmark Minus", componentName: "BookmarkMinusIcon", motionSpec: "Minus bar draw & settle", category: "Batch 3B", Icon: BookmarkMinusIcon },
  { id: "bookmark-plus", label: "Bookmark Plus", componentName: "BookmarkPlusIcon", motionSpec: "Plus 90° detent at (12, 10)", category: "Batch 3B", Icon: BookmarkPlusIcon },
  { id: "bookmark-x", label: "Bookmark X", componentName: "BookmarkXIcon", motionSpec: "Sequential X stroke draw", category: "Batch 3B", Icon: BookmarkXIcon },
  { id: "boom-box", label: "Boom Box", componentName: "BoomBoxIcon", motionSpec: "Dual woofer bass pulse", category: "Batch 3B", Icon: BoomBoxIcon },
  { id: "bot", label: "Bot", componentName: "BotIcon", motionSpec: "Eye blink & antenna tilt", category: "Batch 3B", Icon: BotIcon },
  { id: "bot-check", label: "Bot Check", componentName: "BotCheckIcon", motionSpec: "Badge check draw & blink", category: "Batch 3B", Icon: BotCheckIcon },
  { id: "bot-message-square", label: "Bot Message Square", componentName: "BotMessageSquareIcon", motionSpec: "Eye blink & antenna tilt", category: "Batch 3B", Icon: BotMessageSquareIcon },
  { id: "bot-minus", label: "Bot Minus", componentName: "BotMinusIcon", motionSpec: "Minus badge settle at (19, 19)", category: "Batch 3B", Icon: BotMinusIcon },
  { id: "bot-plus", label: "Bot Plus", componentName: "BotPlusIcon", motionSpec: "Plus badge 90° detent (19, 19)", category: "Batch 3B", Icon: BotPlusIcon },
  { id: "bot-x", label: "Bot X", componentName: "BotXIcon", motionSpec: "Sequential X badge draw", category: "Batch 3B", Icon: BotXIcon },
  { id: "bottle-wine", label: "Bottle Wine", componentName: "BottleWineIcon", motionSpec: "Base-anchored pour tilt", category: "Batch 3B", Icon: BottleWineIcon },
];
