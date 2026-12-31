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

/* 1. BadgeJapaneseYen — BadgeJapaneseYenLu */
export function BadgeJapaneseYenIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76" /><path d="m9 8l3 3v7m0-7l3-3m-6 4h6m-6 4h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 2. BadgeMinus — BadgeMinusLu */
export function BadgeMinusIcon({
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
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76M8 12h8" />
      </motion.g>
    </IconSvg>
  );
}

/* 3. BadgePlus — BadgePlusLu */
export function BadgePlusIcon({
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
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76M12 8v8m-4-4h8" />
      </motion.g>
    </IconSvg>
  );
}

/* 4. BadgePoundSterling — BadgePoundSterlingLu */
export function BadgePoundSterlingIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76M8 12h4" /><path d="M10 16V9.5a2.5 2.5 0 0 1 5 0M8 16h7" />
      </motion.g>
    </IconSvg>
  );
}

/* 5. BadgeQuestionMark — BadgeQuestionMarkLu */
export function BadgeQuestionMarkIcon({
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
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76" /><path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5m0 4h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 6. BadgeRussianRuble — BadgeRussianRubleLu */
export function BadgeRussianRubleIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76M9 16h5" /><path d="M9 12h5a2 2 0 1 0 0-4h-3v9" />
      </motion.g>
    </IconSvg>
  );
}

/* 7. BadgeSwissFranc — BadgeSwissFrancLu */
export function BadgeSwissFrancIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76" /><path d="M11 17V8h4m-4 4h3m-5 4h4" />
      </motion.g>
    </IconSvg>
  );
}

/* 8. BadgeTurkishLira — BadgeTurkishLiraLu */
export function BadgeTurkishLiraIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M11 7v10a5 5 0 0 0 5-5m-1-4l-6 3" /><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76" />
      </motion.g>
    </IconSvg>
  );
}

/* 9. BaggageClaim — BaggageClaimLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M22 18H6a2 2 0 0 1-2-2V7a2 2 0 0 0-2-2" /><path d="M17 14V4a2 2 0 0 0-2-2h-1a2 2 0 0 0-2 2v10" /><rect width="13" height="8" x="8" y="6" rx="1" /><circle cx="18" cy="20" r="2" /><circle cx="9" cy="20" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 10. Balcony — BalconyLu */
export function BalconyIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 8v14m4-7v7m2-7V8A6 6 0 0 0 6 8h12" /><path d="M20 15v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5m-1 0h18M6 8v7m2 0v7" />
      </motion.g>
    </IconSvg>
  );
}

/* 11. BallWave — BallWaveLu */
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scaleY: [1, 1.12, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M2 20c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M7.757 13.243a2 6 45 1 0 8.486-8.486a2 6 45 1 0-8.486 8.486" /><circle cx="12" cy="9" r="6" />
      </motion.g>
    </IconSvg>
  );
}

/* 12. Balloon — BalloonLu */
export function BalloonIcon({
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
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 16v1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v1M12 6a2 2 0 0 1 2 2" /><path d="M18 8c0 4-3.5 8-6 8s-6-4-6-8a6 6 0 0 1 12 0" />
      </motion.g>
    </IconSvg>
  );
}

/* 13. Banana — BananaLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M4 13c3.5-2 8-2 10 2a5.5 5.5 0 0 1 8 5" /><path d="M5.15 17.89c5.52-1.52 8.65-6.89 7-12C11.55 4 11.5 2 13 2c3.22 0 5 5.5 5 8c0 6.5-4.2 12-10.49 12C5.11 22 2 22 2 20c0-1.5 1.14-1.55 3.15-2.11" />
      </motion.g>
    </IconSvg>
  );
}

/* 14. Bandage — BandageLu */
export function BandageIcon({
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
        animate={active && !reduced ? { rotate: [0, -8, 3, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M10 10.01h.01m-.01 4h.01m3.99-4h.01m-.01 4h.01M18 6v12M6 6v12" /><rect width="20" height="12" x="2" y="6" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 15. BangladeshiTaka — BangladeshiTakaLu */
export function BangladeshiTakaIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M6 5a2 2 0 0 1 4 0v12a4 4 0 0 0 8 0a2 2 0 0 0-4 0M6 9h12" />
      </motion.g>
    </IconSvg>
  );
}

/* 16. BanknoteArrowDown — BanknoteArrowDownLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5m-6 6l3 3l3-3m-4-7h.01m.99 4v6M6 12h.01" /><circle cx="12" cy="12" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 17. BanknoteArrowUp — BanknoteArrowUpLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5m-4-1h.01M19 22v-6m3 3l-3-3l-3 3M6 12h.01" /><circle cx="12" cy="12" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 18. BanknoteCheck — BanknoteCheckLu */
export function BanknoteCheckIcon({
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
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M11.748 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4.875M16 19l2 2l4-4m-4-5h.01M6 12h.01" /><circle cx="12" cy="12" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 19. BanknoteX — BanknoteXLu */
export function BanknoteXIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.6, 0], scale: [1, 1.04, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M13 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5m-5 4l5 5m-4-10h.01M22 17l-5 5M6 12h.01" /><circle cx="12" cy="12" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 20. Barcode — BarcodeLu */
export function BarcodeIcon({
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
        animate={active && !reduced ? { scaleY: [1, 1.12, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M3 5v14M8 5v14m4-14v14m5-14v14m4-14v14" />
      </motion.g>
    </IconSvg>
  );
}

/* 21. Barrel — BarrelLu */
export function BarrelIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10.5 2a34.5 34.5 0 0 0 0 20m3-20a34.5 34.5 0 0 1 0 20m-8.83-5h14.67M4.67 7h14.67" /><path d="M6.23 3.06a19 19 0 0 0 0 17.88A2 2 0 0 0 8 22h8a2 2 0 0 0 1.77-1.06a19 19 0 0 0 0-17.88A2 2 0 0 0 16 2H8a2 2 0 0 0-1.77 1.06" />
      </motion.g>
    </IconSvg>
  );
}

/* 22. Baseball — BaseballLu */
export function BaseballIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 30 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="12" r="10" /><path d="M2 12A10 10 0 0 0 12 2m10 10a10 10 0 0 0-10 10m-.5-13.5l-2-2m5 11l-2-2m5-1l-2-2m-7-1l-2-2" />
      </motion.g>
    </IconSvg>
  );
}

/* 23. Basketball — BasketballLu */
export function BasketballIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 30 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M19 4.9L5 19.1M2 12A10 10 0 0 0 12 2m10 10a10 10 0 0 0-10 10M5 4.9l14 14.2" /><circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 24. Bath — BathLu */
export function BathIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10 4L8 6m9 13v2M2 12h20M7 19v2M9 5L7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
      </motion.g>
    </IconSvg>
  );
}

/* 25. Battery — BatteryLu */
export function BatteryIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M22 14v-4" /><rect width="16" height="12" x="2" y="6" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 26. BatteryCharging — BatteryChargingLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="m11 7l-3 5h4l-3 5m5.856-11H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935M22 14v-4M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936" />
      </motion.g>
    </IconSvg>
  );
}

/* 27. BatteryExclamationPoint — BatteryExclamationPointLu */
export function BatteryExclamationPointIcon({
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
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10 16h.01M10 8v4m4-6h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2m8-4v-4M6 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2" />
      </motion.g>
    </IconSvg>
  );
}

/* 28. BatteryFull — BatteryFullLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10 10v4m4-4v4m8 0v-4M6 10v4" /><rect width="16" height="12" x="2" y="6" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 29. BatteryLow — BatteryLowLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M22 14v-4M6 14v-4" /><rect width="16" height="12" x="2" y="6" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 30. BatteryPlus — BatteryPlusLu */
export function BatteryPlusIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10 9v6m2.543-9H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-3.605M22 14v-4M7 12h6m-5.394 6H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3.606" />
      </motion.g>
    </IconSvg>
  );
}

/* 31. BeachBall — BeachBallLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 30 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="12" r="10" /><path d="M19.07 4.93A10 4 135 0 0 4.93 19.07A10 4 135 0 0 19.07 4.93" />
      </motion.g>
    </IconSvg>
  );
}

/* 32. Beaker — BeakerLu */
export function BeakerIcon({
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
        animate={active && !reduced ? { rotate: [0, -8, 3, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M4.5 3h15M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3M6 14h12" />
      </motion.g>
    </IconSvg>
  );
}

/* 33. Bean — BeanLu */
export function BeanIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10.165 6.598C9.954 7.478 9.64 8.36 9 9s-1.521.954-2.402 1.165A6 6 0 0 0 8 22c7.732 0 14-6.268 14-14a6 6 0 0 0-11.835-1.402" /><path d="M5.341 10.62a4 4 0 1 0 5.279-5.28" />
      </motion.g>
    </IconSvg>
  );
}

/* 34. BeanOff — BeanOffLu */
export function BeanOffIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.6, 0], scale: [1, 1.04, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M9 9c-.64.64-1.521.954-2.402 1.165A6 6 0 0 0 8 22a13.96 13.96 0 0 0 9.9-4.1M10.75 5.093A6 6 0 0 1 22 8c0 2.411-.61 4.68-1.683 6.66" /><path d="M5.341 10.62a4 4 0 0 0 6.487 1.208M10.62 5.341a4 4 0 0 1 2.039 2.04M2 2l20 20" />
      </motion.g>
    </IconSvg>
  );
}

/* 35. Bed — BedLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9" />
      </motion.g>
    </IconSvg>
  );
}

/* 36. BedDouble — BedDoubleLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4m-8-6v6M2 18h20" />
      </motion.g>
    </IconSvg>
  );
}

/* 37. Beef — BeefLu */
export function BeefIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M16.4 13.7A6.5 6.5 0 1 0 6.28 6.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3" /><path d="m18.5 6l1.754 3.5a6.48 6.48 0 0 1-1.854 8.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5" /><circle cx="12.5" cy="8.5" r="2.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 38. BeefOff — BeefOffLu */
export function BeefOffIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.6, 0], scale: [1, 1.04, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M11.771 6.109a2.5 2.5 0 0 1 3.12 3.12" /><path d="M17.852 12.185a6.5 6.5 0 0 0-9.035-9.04m9.196 14.868C15.029 20.349 10.831 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5" /><path d="m18.5 6l2.19 4.5a6.48 6.48 0 0 1-.139 4.393M2 2l20 20M6.355 6.37a7 7 0 0 0-.075.23c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c3.356 0 6.993-1.267 9.85-3.151" />
      </motion.g>
    </IconSvg>
  );
}

/* 39. Beer — BeerLu */
export function BeerIcon({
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
        animate={active && !reduced ? { rotate: [0, -8, 3, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M17 11h1a3 3 0 0 1 0 6h-1m-8-5v6m4-6v6m1-10.5c-1 0-1.44.5-3 .5s-2-.5-3-.5s-1.72.5-2.5.5a2.5 2.5 0 0 1 0-5c.78 0 1.57.5 2.5.5S9.44 2 11 2s2 1.5 3 1.5s1.72-.5 2.5-.5a2.5 2.5 0 0 1 0 5c-.78 0-1.5-.5-2.5-.5" /><path d="M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8" />
      </motion.g>
    </IconSvg>
  );
}

/* 40. BeerOff — BeerOffLu */
export function BeerOffIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.6, 0], scale: [1, 1.04, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M13 13v5m4-6.53V8m0 3h1a3 3 0 0 1 2.745 4.211M2 2l20 20M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-3" /><path d="M7.536 7.535C6.766 7.649 6.154 8 5.5 8a2.5 2.5 0 0 1-1.768-4.268m4.995-.528C9.306 2.767 9.885 2 11 2c1.56 0 2 1.5 3 1.5s1.72-.5 2.5-.5a1 1 0 1 1 0 5c-.78 0-1.5-.5-2.5-.5a3.2 3.2 0 0 0-.842.12M9 14.6V18" />
      </motion.g>
    </IconSvg>
  );
}

/* 41. BelarusianRuble — BelarusianRubleLu */
export function BelarusianRubleIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M3 16h10m-7-4h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7" />
      </motion.g>
    </IconSvg>
  );
}

/* 42. BellCheck — BellCheckLu */
export function BellCheckIcon({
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
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10.268 21a2 2 0 0 0 3.464 0M15 8l2 2l4-4m-4.14-1.518A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326m0 0A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673c-.531-.548-1.075-1.109-1.537-1.873" />
      </motion.g>
    </IconSvg>
  );
}

/* 43. BellElectric — BellElectricLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, -8, 3, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M18.518 17.347A7 7 0 0 1 14 19m4.8-15A11 11 0 0 1 20 9M9 9h.01" /><circle cx="20" cy="16" r="2" /><circle cx="9" cy="9" r="7" /><rect width="10" height="6" x="4" y="16" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 44. BellMinus — BellMinusLu */
export function BellMinusIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.6, 0], scale: [1, 1.04, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10.268 21a2 2 0 0 0 3.464 0M15 8h6m-4.757-4.243A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673A9.4 9.4 0 0 1 18.667 12" />
      </motion.g>
    </IconSvg>
  );
}

/* 45. BellPlus — BellPlusLu */
export function BellPlusIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10.268 21a2 2 0 0 0 3.464 0M15 8h6m-3-3v6m2.002 3.464a9 9 0 0 0 .738.863A1 1 0 0 1 20 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 8.75-5.332" />
      </motion.g>
    </IconSvg>
  );
}

/* 46. BetweenHorizontalEnd — BetweenHorizontalEndLu */
export function BetweenHorizontalEndIcon({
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
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="13" height="7" x="3" y="3" rx="1" /><path d="m22 15l-3-3l3-3" /><rect width="13" height="7" x="3" y="14" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 47. BetweenHorizontalStart — BetweenHorizontalStartLu */
export function BetweenHorizontalStartIcon({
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
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="13" height="7" x="8" y="3" rx="1" /><path d="m2 9l3 3l-3 3" /><rect width="13" height="7" x="8" y="14" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 48. BetweenVerticalEnd — BetweenVerticalEndLu */
export function BetweenVerticalEndIcon({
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
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="7" height="13" x="3" y="3" rx="1" /><path d="m9 22l3-3l3 3" /><rect width="7" height="13" x="14" y="3" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 49. BetweenVerticalStart — BetweenVerticalStartLu */
export function BetweenVerticalStartIcon({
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
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="7" height="13" x="3" y="8" rx="1" /><path d="m15 2l-3 3l-3-3" /><rect width="7" height="13" x="14" y="8" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 50. BigWave — BigWaveLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scaleY: [1, 1.12, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M2 14c.6.5 1.2 1 2.5 1c.633 0 1.106-.128 1.5-.32M2 20c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M2 7.383C4.583 5.313 6.397 3 10 3c1.984 0 3.63 1.083 3.946 2.504c.06.27-.17.496-.446.496a1 1 0 1 0 0 9c3 0 3-2 6-2c1.3 0 1.9.5 2.5 1" />
      </motion.g>
    </IconSvg>
  );
}

/* 51. Binary — BinaryLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scaleY: [1, 1.12, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <rect width="4" height="6" x="14" y="14" rx="2" /><rect width="4" height="6" x="6" y="4" rx="2" /><path d="M6 20h4m4-10h4M6 14h2v6m6-16h2v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 52. Binoculars — BinocularsLu */
export function BinocularsIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10 10h4m5-3V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3m5 14a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2zm2-5H2m2 5a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2zM9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3" />
      </motion.g>
    </IconSvg>
  );
}

/* 53. Biohazard — BiohazardLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 45 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="11.9" r="2" /><path d="M6.7 3.4c-.9 2.5 0 5.2 2.2 6.7C6.5 9 3.7 9.6 2 11.6m6.9-1.5l1.4.8m7-7.5c.9 2.5 0 5.2-2.2 6.7c2.4-1.2 5.2-.6 6.9 1.5m-6.9-1.5l-1.4.8m3 9.9c-2.6-.4-4.6-2.6-4.7-5.3c-.2 2.6-2.1 4.8-4.7 5.2m4.7-6.8v1.6m1.5-10.1q-1.5-.3-3 0m6.5 11c.7-.7 1.2-1.6 1.5-2.5m-13 0c.3.9.8 1.8 1.5 2.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 54. Bird — BirdLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M16 7h.01M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20" /><path d="m20 7l2 .5l-2 .5M10 18v3m4-3.25V21m-7-3a6 6 0 0 0 3.84-10.61" />
      </motion.g>
    </IconSvg>
  );
}

/* 55. Birdhouse — BirdhouseLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 18v4m5-4l1.956-11.468M3 8l7.82-5.615a2 2 0 0 1 2.36 0L21 8M4 18h16M7 18L5.044 6.532" /><circle cx="12" cy="10" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 56. Bitcoin — BitcoinLu */
export function BitcoinIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M11.767 19.089c4.924.868 6.14-6.025 1.216-6.894m-1.216 6.894L5.86 18.047m5.908 1.042l-.347 1.97m1.563-8.864c4.924.869 6.14-6.025 1.215-6.893m-1.215 6.893l-3.94-.694m5.155-6.2L8.29 4.26m5.908 1.042l.348-1.97M7.48 20.364l3.126-17.727" />
      </motion.g>
    </IconSvg>
  );
}

/* 57. Blender — BlenderLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, -8, 3, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M8 14a2 2 0 0 0-1.963 1.615l-1.018 5.193A1 1 0 0 0 6 22h12a1 1 0 0 0 .981-1.192l-1.018-5.193A2 2 0 0 0 16 14zm9-12l-1 12m-7.994 0L7 2m.565 6.787A5 5 0 0 0 12 8a5 5 0 0 1 4.56-.75M19 2H5a2 2 0 0 0-2 2v5a2 2 0 0 0 .688 1.5M12 18h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 58. Blinds — BlindsLu */
export function BlindsIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M3 3h18m-1 4H8m12 4H8m2 8h10M8 15h12M4 3v14" /><circle cx="4" cy="19" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 59. Blocks — BlocksLu */
export function BlocksIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2" /><rect width="8" height="8" x="14" y="2" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 60. Bluetooth — BluetoothLu */
export function BluetoothIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m7 7l10 10l-5 5V2l5 5L7 17" />
      </motion.g>
    </IconSvg>
  );
}

/* 61. BluetoothConnected — BluetoothConnectedLu */
export function BluetoothConnectedIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m7 7l10 10l-5 5V2l5 5L7 17m11-5h3M3 12h3" />
      </motion.g>
    </IconSvg>
  );
}

/* 62. BluetoothOff — BluetoothOffLu */
export function BluetoothOffIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.6, 0], scale: [1, 1.04, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m17 17l-5 5V12l-5 5M2 2l20 20M14.5 9.5L17 7l-5-5v4.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 63. BluetoothSearching — BluetoothSearchingLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m7 7l10 10l-5 5V2l5 5L7 17m13.83-2.17a4 4 0 0 0 0-5.66M18 12h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 64. Bomb — BombLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <circle cx="11" cy="13" r="9" /><path d="M14.35 4.65L16.3 2.7a2.41 2.41 0 0 1 3.4 0l1.6 1.6a2.4 2.4 0 0 1 0 3.4l-1.95 1.95M22 2l-1.5 1.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 65. Bone — BoneLu */
export function BoneIcon({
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
        animate={active && !reduced ? { rotate: [0, -8, 3, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5a.5.5 0 0 1-.5-.5a2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z" />
      </motion.g>
    </IconSvg>
  );
}

/* 66. BoneFracture — BoneFractureLu */
export function BoneFractureIcon({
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
        animate={active && !reduced ? { rotate: [0, -8, 3, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M14 4.5a1 1 0 0 1 5 0a.5.5 0 0 0 .5.5a1 1 0 0 1 0 5c-.81 0-1.8-.7-2.5 0l-1.958 1.957a.15.15 0 0 1-.252-.072l-.493-2.07a.15.15 0 0 0-.111-.112l-2.072-.494a.15.15 0 0 1-.072-.252L14 7c.7-.7 0-1.69 0-2.5M16 20l-1-2m5-2l-2-1M4 8l2 1m2-5l1 2m.698 8.19a.15.15 0 0 0 .112.112l2.074.489a.15.15 0 0 1 .072.252L10 17c-.7.7 0 1.69 0 2.5a1 1 0 0 1-5 0a.495.495 0 0 0-.5-.5a1 1 0 0 1 0-5c.81 0 1.8.7 2.5 0l1.956-1.957a.15.15 0 0 1 .252.072z" />
      </motion.g>
    </IconSvg>
  );
}

/* 67. Book — BookLu */
export function BookIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      </motion.g>
    </IconSvg>
  );
}

/* 68. BookA — BookALu */
export function BookAIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" /><path d="m8 13l4-7l4 7m-6.9-2h5.7" />
      </motion.g>
    </IconSvg>
  );
}

/* 69. BookAudio — BookAudioLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 6v7m4-5v3M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20M8 8v3" />
      </motion.g>
    </IconSvg>
  );
}

/* 70. BookBookmark — BookBookmarkLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10 2v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834A.25.25 0 0 0 16 9.751V2" /><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      </motion.g>
    </IconSvg>
  );
}

/* 71. BookCopy — BookCopyLu */
export function BookCopyIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M5 7a2 2 0 0 0-2 2v11" /><path d="M5.803 18H5a2 2 0 0 0 0 4h9.5a.5.5 0 0 0 .5-.5V21m-6-6V4a2 2 0 0 1 2-2h9.5a.5.5 0 0 1 .5.5v14a.5.5 0 0 1-.5.5H11a2 2 0 0 1 0-4h10" />
      </motion.g>
    </IconSvg>
  );
}

/* 72. BookDashed — BookDashedLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 17h1.5M12 22h1.5M12 2h1.5m4 20H19a1 1 0 0 0 1-1M17.5 2H19a1 1 0 0 1 1 1v1.5m0 9.5v3h-2.5M20 8.5V10M4 10V8.5m0 11V14m0-9.5A2.5 2.5 0 0 1 6.5 2H8m0 20H6.5a1 1 0 0 1 0-5H8" />
      </motion.g>
    </IconSvg>
  );
}

/* 73. BookDown — BookDownLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 13V7M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" /><path d="m9 10l3 3l3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 74. BookExclamationPoint — BookExclamationPointLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 13h.01M12 6v3M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      </motion.g>
    </IconSvg>
  );
}

/* 75. BookHeadphones — BookHeadphonesLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" /><path d="M8 12v-2a4 4 0 0 1 8 0v2" /><circle cx="15" cy="12" r="1" /><circle cx="9" cy="12" r="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 76. BookHeart — BookHeartLu */
export function BookHeartIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" /><path d="M8.62 9.8A2.25 2.25 0 1 1 12 6.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
      </motion.g>
    </IconSvg>
  );
}

/* 77. BookKey — BookKeyLu */
export function BookKeyIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M13 2H6.5A2.5 2.5 0 0 0 4 4.5v15M17 2v6m0-4h2" /><path d="M20 15.2V21a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" /><circle cx="17" cy="10" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 78. BookLock — BookLockLu */
export function BookLockIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M18 6V4a2 2 0 1 0-4 0v2m6 9v6a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" /><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H10" /><rect width="8" height="5" x="12" y="6" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 79. BookMinus — BookMinusLu */
export function BookMinusIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.6, 0], scale: [1, 1.04, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20M9 10h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 80. BookOpenCheck — BookOpenCheckLu */
export function BookOpenCheckIcon({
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
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 5v16m4-9l2 2l4-4" /><path d="M22 6V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2a5 5 0 0 1 4-2h4.001A2 2 0 0 0 22 17v-1.344" />
      </motion.g>
    </IconSvg>
  );
}

/* 81. BookOpenText — BookOpenTextLu */
export function BookOpenTextIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 5v16m4-8h2m-2-4h2m2.001 10A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2a5 5 0 0 1 4-2zM6 13h2M6 9h2" />
      </motion.g>
    </IconSvg>
  );
}

/* 82. BookPlus — BookPlusLu */
export function BookPlusIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 7v6m-8 6.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20M9 10h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 83. BookSearch — BookSearchLu */
export function BookSearchIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M11 22H5.5a1 1 0 0 1 0-5h4.501M21 22l-1.879-1.878" /><path d="M3 19.5v-15A2.5 2.5 0 0 1 5.5 2H18a1 1 0 0 1 1 1v8" /><circle cx="17" cy="18" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 84. BookType — BookTypeLu */
export function BookTypeIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10 13h4m-2-7v7m4-5V6H8v2" /><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      </motion.g>
    </IconSvg>
  );
}

/* 85. BookUp — BookUpLu */
export function BookUpIcon({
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
        <path d="M12 13V7M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" /><path d="m9 10l3-3l3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 86. BookUp2 — BookUp2Lu */
export function BookUp2Icon({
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
        <path d="M12 13V7m6-5h1a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" /><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2M9 10l3-3l3 3M9 5l3-3l3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 87. BookUser — BookUserLu */
export function BookUserIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M15 13a3 3 0 1 0-6 0" /><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" /><circle cx="12" cy="8" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 88. BookX — BookXLu */
export function BookXIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.6, 0], scale: [1, 1.04, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m14.5 7.5l-5 5m-5.5 7v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20M9.5 7.5l5 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 89. BookmarkCheck — BookmarkCheckLu */
export function BookmarkCheckIcon({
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
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" /><path d="m9 10l2 2l4-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 90. BookmarkMinus — BookmarkMinusLu */
export function BookmarkMinusIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.6, 0], scale: [1, 1.04, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M15 10H9m8-7a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
      </motion.g>
    </IconSvg>
  );
}

/* 91. BookmarkPlus — BookmarkPlusLu */
export function BookmarkPlusIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 7v6m3-3H9m8-7a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
      </motion.g>
    </IconSvg>
  );
}

/* 92. BookmarkX — BookmarkXLu */
export function BookmarkXIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.6, 0], scale: [1, 1.04, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m14.5 7.5l-5 5M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2zM9.5 7.5l5 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 93. BoomBox — BoomBoxLu */
export function BoomBoxIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M4 9V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4M8 8v1m4-1v1m4-1v1" /><rect width="20" height="12" x="2" y="9" rx="2" /><circle cx="8" cy="15" r="2" /><circle cx="16" cy="15" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 94. Bot — BotLu */
export function BotIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 8V4H8" /><rect width="16" height="12" x="4" y="8" rx="2" /><path d="M2 14h2m16 0h2m-7-1v2m-6-2v2" />
      </motion.g>
    </IconSvg>
  );
}

/* 95. BotCheck — BotCheckLu */
export function BotCheckIcon({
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
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 8V4H8m7 9v2m1 4l2 2l4-4M2 14h2m16-.5V10a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h6m-3-7v2" />
      </motion.g>
    </IconSvg>
  );
}

/* 96. BotMessageSquare — BotMessageSquareLu */
export function BotMessageSquareIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 6V2H8m7 9v2M2 12h2m16 0h2m-2 4a2 2 0 0 1-2 2H8.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 4 20.286V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2zM9 11v2" />
      </motion.g>
    </IconSvg>
  );
}

/* 97. BotMinus — BotMinusLu */
export function BotMinusIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.6, 0], scale: [1, 1.04, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 8V4H8m7 9v2M2 14h2m16 1v-5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h6m10-1h-6m-7-6v2" />
      </motion.g>
    </IconSvg>
  );
}

/* 98. BotPlus — BotPlusLu */
export function BotPlusIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 8V4H8m7 9v2m4 1v6M2 14h2m16-2v-2a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h6m10-1h-6m-7-6v2" />
      </motion.g>
    </IconSvg>
  );
}

/* 99. BotX — BotXLu */
export function BotXIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.6, 0], scale: [1, 1.04, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 8V4H8m7 9v1.5m3 2.5l4 4M2 14h2m16-.5V10a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8m8-3l-4 4m-9-8v2" />
      </motion.g>
    </IconSvg>
  );
}

/* 100. BottleWine — BottleWineLu */
export function BottleWineIcon({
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
        animate={active && !reduced ? { rotate: [0, -8, 3, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M10 3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a6 6 0 0 0 1.2 3.6l.6.8A6 6 0 0 1 17 13v8a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-8a6 6 0 0 1 1.2-3.6l.6-.8A6 6 0 0 0 10 5z" /><path d="M17 13h-4a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h4" />
      </motion.g>
    </IconSvg>
  );
}

export const ANIMATED_BATCH_3B_ITEMS: AnimatedBatch3BItem[] = [
  { id: "badge-japanese-yen", label: "Badge Japanese Yen", componentName: "BadgeJapaneseYenIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BadgeJapaneseYenIcon },
  { id: "badge-minus", label: "Badge Minus", componentName: "BadgeMinusIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 3B", Icon: BadgeMinusIcon },
  { id: "badge-plus", label: "Badge Plus", componentName: "BadgePlusIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 3B", Icon: BadgePlusIcon },
  { id: "badge-pound-sterling", label: "Badge Pound Sterling", componentName: "BadgePoundSterlingIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BadgePoundSterlingIcon },
  { id: "badge-question-mark", label: "Badge Question Mark", componentName: "BadgeQuestionMarkIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 3B", Icon: BadgeQuestionMarkIcon },
  { id: "badge-russian-ruble", label: "Badge Russian Ruble", componentName: "BadgeRussianRubleIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BadgeRussianRubleIcon },
  { id: "badge-swiss-franc", label: "Badge Swiss Franc", componentName: "BadgeSwissFrancIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BadgeSwissFrancIcon },
  { id: "badge-turkish-lira", label: "Badge Turkish Lira", componentName: "BadgeTurkishLiraIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BadgeTurkishLiraIcon },
  { id: "baggage-claim", label: "Baggage Claim", componentName: "BaggageClaimIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BaggageClaimIcon },
  { id: "balcony", label: "Balcony", componentName: "BalconyIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BalconyIcon },
  { id: "ball-wave", label: "Ball Wave", componentName: "BallWaveIcon", motionSpec: "Waveform/bars pulse vertically around (12, 12)", category: "Batch 3B", Icon: BallWaveIcon },
  { id: "balloon", label: "Balloon", componentName: "BalloonIcon", motionSpec: "Gentle upward lift -2.0px", category: "Batch 3B", Icon: BalloonIcon },
  { id: "banana", label: "Banana", componentName: "BananaIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BananaIcon },
  { id: "bandage", label: "Bandage", componentName: "BandageIcon", motionSpec: "Gentle physical sway -8° around (12, 12)", category: "Batch 3B", Icon: BandageIcon },
  { id: "bangladeshi-taka", label: "Bangladeshi Taka", componentName: "BangladeshiTakaIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BangladeshiTakaIcon },
  { id: "banknote-arrow-down", label: "Banknote Arrow Down", componentName: "BanknoteArrowDownIcon", motionSpec: "Cohesive downward glide +2.2px", category: "Batch 3B", Icon: BanknoteArrowDownIcon },
  { id: "banknote-arrow-up", label: "Banknote Arrow Up", componentName: "BanknoteArrowUpIcon", motionSpec: "Cohesive upward glide -2.2px", category: "Batch 3B", Icon: BanknoteArrowUpIcon },
  { id: "banknote-check", label: "Banknote Check", componentName: "BanknoteCheckIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 3B", Icon: BanknoteCheckIcon },
  { id: "banknote-x", label: "Banknote X", componentName: "BanknoteXIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 3B", Icon: BanknoteXIcon },
  { id: "barcode", label: "Barcode", componentName: "BarcodeIcon", motionSpec: "Waveform/bars pulse vertically around (12, 12)", category: "Batch 3B", Icon: BarcodeIcon },
  { id: "barrel", label: "Barrel", componentName: "BarrelIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BarrelIcon },
  { id: "baseball", label: "Baseball", componentName: "BaseballIcon", motionSpec: "Ball rotates 30° detent around (12, 12)", category: "Batch 3B", Icon: BaseballIcon },
  { id: "basketball", label: "Basketball", componentName: "BasketballIcon", motionSpec: "Ball rotates 30° detent around (12, 12)", category: "Batch 3B", Icon: BasketballIcon },
  { id: "bath", label: "Bath", componentName: "BathIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BathIcon },
  { id: "battery", label: "Battery", componentName: "BatteryIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BatteryIcon },
  { id: "battery-charging", label: "Battery Charging", componentName: "BatteryChargingIcon", motionSpec: "Gentle upward lift -2.0px", category: "Batch 3B", Icon: BatteryChargingIcon },
  { id: "battery-exclamation-point", label: "Battery Exclamation Point", componentName: "BatteryExclamationPointIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 3B", Icon: BatteryExclamationPointIcon },
  { id: "battery-full", label: "Battery Full", componentName: "BatteryFullIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BatteryFullIcon },
  { id: "battery-low", label: "Battery Low", componentName: "BatteryLowIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BatteryLowIcon },
  { id: "battery-plus", label: "Battery Plus", componentName: "BatteryPlusIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 3B", Icon: BatteryPlusIcon },
  { id: "beach-ball", label: "Beach Ball", componentName: "BeachBallIcon", motionSpec: "Ball rotates 30° detent around (12, 12)", category: "Batch 3B", Icon: BeachBallIcon },
  { id: "beaker", label: "Beaker", componentName: "BeakerIcon", motionSpec: "Gentle physical sway -8° around (12, 12)", category: "Batch 3B", Icon: BeakerIcon },
  { id: "bean", label: "Bean", componentName: "BeanIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BeanIcon },
  { id: "bean-off", label: "Bean Off", componentName: "BeanOffIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 3B", Icon: BeanOffIcon },
  { id: "bed", label: "Bed", componentName: "BedIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BedIcon },
  { id: "bed-double", label: "Bed Double", componentName: "BedDoubleIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BedDoubleIcon },
  { id: "beef", label: "Beef", componentName: "BeefIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BeefIcon },
  { id: "beef-off", label: "Beef Off", componentName: "BeefOffIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 3B", Icon: BeefOffIcon },
  { id: "beer", label: "Beer", componentName: "BeerIcon", motionSpec: "Gentle physical sway -8° around (12, 12)", category: "Batch 3B", Icon: BeerIcon },
  { id: "beer-off", label: "Beer Off", componentName: "BeerOffIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 3B", Icon: BeerOffIcon },
  { id: "belarusian-ruble", label: "Belarusian Ruble", componentName: "BelarusianRubleIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BelarusianRubleIcon },
  { id: "bell-check", label: "Bell Check", componentName: "BellCheckIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 3B", Icon: BellCheckIcon },
  { id: "bell-electric", label: "Bell Electric", componentName: "BellElectricIcon", motionSpec: "Gentle physical sway -8° around (12, 12)", category: "Batch 3B", Icon: BellElectricIcon },
  { id: "bell-minus", label: "Bell Minus", componentName: "BellMinusIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 3B", Icon: BellMinusIcon },
  { id: "bell-plus", label: "Bell Plus", componentName: "BellPlusIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 3B", Icon: BellPlusIcon },
  { id: "between-horizontal-end", label: "Between Horizontal End", componentName: "BetweenHorizontalEndIcon", motionSpec: "Opposing arrows pulse 1.07 around center", category: "Batch 3B", Icon: BetweenHorizontalEndIcon },
  { id: "between-horizontal-start", label: "Between Horizontal Start", componentName: "BetweenHorizontalStartIcon", motionSpec: "Opposing arrows pulse 1.07 around center", category: "Batch 3B", Icon: BetweenHorizontalStartIcon },
  { id: "between-vertical-end", label: "Between Vertical End", componentName: "BetweenVerticalEndIcon", motionSpec: "Opposing arrows pulse 1.07 around center", category: "Batch 3B", Icon: BetweenVerticalEndIcon },
  { id: "between-vertical-start", label: "Between Vertical Start", componentName: "BetweenVerticalStartIcon", motionSpec: "Opposing arrows pulse 1.07 around center", category: "Batch 3B", Icon: BetweenVerticalStartIcon },
  { id: "big-wave", label: "Big Wave", componentName: "BigWaveIcon", motionSpec: "Waveform/bars pulse vertically around (12, 12)", category: "Batch 3B", Icon: BigWaveIcon },
  { id: "binary", label: "Binary", componentName: "BinaryIcon", motionSpec: "Waveform/bars pulse vertically around (12, 12)", category: "Batch 3B", Icon: BinaryIcon },
  { id: "binoculars", label: "Binoculars", componentName: "BinocularsIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BinocularsIcon },
  { id: "biohazard", label: "Biohazard", componentName: "BiohazardIcon", motionSpec: "Symmetric 45° detent around (12, 12)", category: "Batch 3B", Icon: BiohazardIcon },
  { id: "bird", label: "Bird", componentName: "BirdIcon", motionSpec: "Gentle upward lift -2.0px", category: "Batch 3B", Icon: BirdIcon },
  { id: "birdhouse", label: "Birdhouse", componentName: "BirdhouseIcon", motionSpec: "Gentle upward lift -2.0px", category: "Batch 3B", Icon: BirdhouseIcon },
  { id: "bitcoin", label: "Bitcoin", componentName: "BitcoinIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BitcoinIcon },
  { id: "blender", label: "Blender", componentName: "BlenderIcon", motionSpec: "Gentle physical sway -8° around (12, 12)", category: "Batch 3B", Icon: BlenderIcon },
  { id: "blinds", label: "Blinds", componentName: "BlindsIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BlindsIcon },
  { id: "blocks", label: "Blocks", componentName: "BlocksIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BlocksIcon },
  { id: "bluetooth", label: "Bluetooth", componentName: "BluetoothIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BluetoothIcon },
  { id: "bluetooth-connected", label: "Bluetooth Connected", componentName: "BluetoothConnectedIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BluetoothConnectedIcon },
  { id: "bluetooth-off", label: "Bluetooth Off", componentName: "BluetoothOffIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 3B", Icon: BluetoothOffIcon },
  { id: "bluetooth-searching", label: "Bluetooth Searching", componentName: "BluetoothSearchingIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BluetoothSearchingIcon },
  { id: "bomb", label: "Bomb", componentName: "BombIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BombIcon },
  { id: "bone", label: "Bone", componentName: "BoneIcon", motionSpec: "Gentle physical sway -8° around (12, 12)", category: "Batch 3B", Icon: BoneIcon },
  { id: "bone-fracture", label: "Bone Fracture", componentName: "BoneFractureIcon", motionSpec: "Gentle physical sway -8° around (12, 12)", category: "Batch 3B", Icon: BoneFractureIcon },
  { id: "book", label: "Book", componentName: "BookIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BookIcon },
  { id: "book-a", label: "Book A", componentName: "BookAIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BookAIcon },
  { id: "book-audio", label: "Book Audio", componentName: "BookAudioIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 3B", Icon: BookAudioIcon },
  { id: "book-bookmark", label: "Book Bookmark", componentName: "BookBookmarkIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 3B", Icon: BookBookmarkIcon },
  { id: "book-copy", label: "Book Copy", componentName: "BookCopyIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 3B", Icon: BookCopyIcon },
  { id: "book-dashed", label: "Book Dashed", componentName: "BookDashedIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 3B", Icon: BookDashedIcon },
  { id: "book-down", label: "Book Down", componentName: "BookDownIcon", motionSpec: "Cohesive downward glide +2.2px", category: "Batch 3B", Icon: BookDownIcon },
  { id: "book-exclamation-point", label: "Book Exclamation Point", componentName: "BookExclamationPointIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 3B", Icon: BookExclamationPointIcon },
  { id: "book-headphones", label: "Book Headphones", componentName: "BookHeadphonesIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 3B", Icon: BookHeadphonesIcon },
  { id: "book-heart", label: "Book Heart", componentName: "BookHeartIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 3B", Icon: BookHeartIcon },
  { id: "book-key", label: "Book Key", componentName: "BookKeyIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 3B", Icon: BookKeyIcon },
  { id: "book-lock", label: "Book Lock", componentName: "BookLockIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 3B", Icon: BookLockIcon },
  { id: "book-minus", label: "Book Minus", componentName: "BookMinusIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 3B", Icon: BookMinusIcon },
  { id: "book-open-check", label: "Book Open Check", componentName: "BookOpenCheckIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 3B", Icon: BookOpenCheckIcon },
  { id: "book-open-text", label: "Book Open Text", componentName: "BookOpenTextIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 3B", Icon: BookOpenTextIcon },
  { id: "book-plus", label: "Book Plus", componentName: "BookPlusIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 3B", Icon: BookPlusIcon },
  { id: "book-search", label: "Book Search", componentName: "BookSearchIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 3B", Icon: BookSearchIcon },
  { id: "book-type", label: "Book Type", componentName: "BookTypeIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 3B", Icon: BookTypeIcon },
  { id: "book-up", label: "Book Up", componentName: "BookUpIcon", motionSpec: "Cohesive upward glide -2.2px", category: "Batch 3B", Icon: BookUpIcon },
  { id: "book-up-2", label: "Book Up 2", componentName: "BookUp2Icon", motionSpec: "Cohesive upward glide -2.2px", category: "Batch 3B", Icon: BookUp2Icon },
  { id: "book-user", label: "Book User", componentName: "BookUserIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 3B", Icon: BookUserIcon },
  { id: "book-x", label: "Book X", componentName: "BookXIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 3B", Icon: BookXIcon },
  { id: "bookmark-check", label: "Bookmark Check", componentName: "BookmarkCheckIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 3B", Icon: BookmarkCheckIcon },
  { id: "bookmark-minus", label: "Bookmark Minus", componentName: "BookmarkMinusIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 3B", Icon: BookmarkMinusIcon },
  { id: "bookmark-plus", label: "Bookmark Plus", componentName: "BookmarkPlusIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 3B", Icon: BookmarkPlusIcon },
  { id: "bookmark-x", label: "Bookmark X", componentName: "BookmarkXIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 3B", Icon: BookmarkXIcon },
  { id: "boom-box", label: "Boom Box", componentName: "BoomBoxIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BoomBoxIcon },
  { id: "bot", label: "Bot", componentName: "BotIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BotIcon },
  { id: "bot-check", label: "Bot Check", componentName: "BotCheckIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 3B", Icon: BotCheckIcon },
  { id: "bot-message-square", label: "Bot Message Square", componentName: "BotMessageSquareIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3B", Icon: BotMessageSquareIcon },
  { id: "bot-minus", label: "Bot Minus", componentName: "BotMinusIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 3B", Icon: BotMinusIcon },
  { id: "bot-plus", label: "Bot Plus", componentName: "BotPlusIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 3B", Icon: BotPlusIcon },
  { id: "bot-x", label: "Bot X", componentName: "BotXIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 3B", Icon: BotXIcon },
  { id: "bottle-wine", label: "Bottle Wine", componentName: "BottleWineIcon", motionSpec: "Gentle physical sway -8° around (12, 12)", category: "Batch 3B", Icon: BottleWineIcon },
];
