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

export interface AnimatedBatch2AItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Extended A";
  Icon: (props: AnimatedIconProps) => ReactElement;
}

/* 1. AArrowDown — AArrowDownLu */
export function AArrowDownIcon({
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
        d="M2 16l4.039-9.69a.5.5 0 0 1 .923 0L11 16m-7.696-3h6.392"
        initial={false}
        style={pivot(6.5, 16)}
        animate={active && !reduced ? { scale: 0.9 } : { scale: 1 }}
        transition={easeOut}
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 2.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M18 16V7" />
        <path d="m14 12l4 4l4-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 2. AlarmClockMinus — AlarmClockMinusLu */
export function AlarmClockMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, easeInOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(12, 13)}
        animate={active && !reduced ? { rotate: -10 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="13" r="8" />
        <path d="M5 3L2 6" />
        <path d="m22 6l-3-3" />
      </motion.g>
      <path d="M6.38 18.7L4 21" />
      <path d="m17.64 18.67L20 21" />
      <motion.path
        d="M9 13h6"
        initial={false}
        style={pivot(12, 13)}
        animate={
          active && !reduced
            ? { scaleX: 1.18, opacity: 1 }
            : { scaleX: 1, opacity: 1 }
        }
        transition={active ? quick : easeOut}
      />
    </IconSvg>
  );
}

/* 3. AlignHorizontalDistributeCenter — AlignHorizontalDistributeCenterLu */
export function AlignHorizontalDistributeCenterIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M17 22v-5m0-10V2M7 22v-3M7 5V2" />
      <motion.rect
        width="6"
        height="14"
        x="4"
        y="5"
        rx="2"
        initial={false}
        animate={active && !reduced ? { x: -1.4 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="6"
        height="10"
        x="14"
        y="7"
        rx="2"
        initial={false}
        animate={active && !reduced ? { x: 1.4 } : { x: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 4. AlignStartHorizontal — AlignStartHorizontalLu */
export function AlignStartHorizontalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 2H2" />
      <motion.rect
        width="6"
        height="16"
        x="4"
        y="6"
        rx="2"
        initial={false}
        animate={active && !reduced ? { y: -2.2 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="6"
        height="9"
        x="14"
        y="6"
        rx="2"
        initial={false}
        animate={active && !reduced ? { y: -2.2 } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.1, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 5. AlignVerticalSpaceAround — AlignVerticalSpaceAroundLu */
export function AlignVerticalSpaceAroundIcon({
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
        d="M22 4H2"
        initial={false}
        animate={active && !reduced ? { y: -1.6 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M22 20H2"
        initial={false}
        animate={active && !reduced ? { y: 1.6 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="10"
        height="6"
        x="7"
        y="9"
        rx="2"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: 1.08 } : { scale: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 6. Anvil — AnvilLu */
export function AnvilIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M5 20a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1" />
      <motion.g
        initial={false}
        style={pivot(12, 17)}
        animate={
          active && !reduced
            ? { y: [0, 1.8, 0], scaleY: [1, 0.94, 1] }
            : { y: 0, scaleY: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.42, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M7 10H6a4 4 0 0 1-4-4a1 1 0 0 1 1-1h4m0 0a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1a7 7 0 0 1-7 7H8a1 1 0 0 1-1-1z" />
        <path d="M9 12v5m6-5v5" />
      </motion.g>
    </IconSvg>
  );
}

/* 7. AppWindowX — AppWindowXLu */
export function AppWindowXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12.5 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4.5M14 4v4M18 4v4M2 8h20" />
      <motion.path
        d="m16.5 14.5l5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="m21.5 14.5l-5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 8. ArrowBigDownDash — ArrowBigDownDashLu */
export function ArrowBigDownDashIcon({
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
        d="M9 4h6"
        initial={false}
        style={pivot(12, 4)}
        animate={active && !reduced ? { scaleX: 1.2 } : { scaleX: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M14 8a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1h3.293a.707.707 0 0 1 .5 1.207l-6.939 6.939a1.207 1.207 0 0 1-1.708 0l-6.94-6.94a.707.707 0 0 1 .5-1.206H8a1 1 0 0 0 1-1V9a1 1 0 0 1 1-1z"
        initial={false}
        animate={active && !reduced ? { y: [0, 2.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 9. ArrowDown10 — ArrowDown10Lu */
export function ArrowDown10Icon({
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
        d="m3 16l4 4l4-4m-4 4V4"
        initial={false}
        animate={active && !reduced ? { y: [0, 2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M17 10V4h-2m0 6h4"
        initial={false}
        animate={active && !reduced ? { y: -1.6 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="4"
        height="6"
        x="15"
        y="14"
        ry="2"
        initial={false}
        animate={active && !reduced ? { y: 1.6 } : { y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 10. ArrowLeftFromLine — ArrowLeftFromLineLu */
export function ArrowLeftFromLineIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const clipId = useId();
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <defs>
        <clipPath id={clipId}>
          <rect x="-2" y="0" width="22" height="24" />
        </clipPath>
      </defs>
      <path d="M21 19V5" />
      <g clipPath={`url(#${clipId})`}>
        <motion.path
          d="m9 6l-6 6l6 6m-6-6h14"
          initial={false}
          animate={active && !reduced ? { x: [0, -2.6, 0] } : { x: 0 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
          }
        />
      </g>
    </IconSvg>
  );
}

/* 11. ArrowUpFromDot — ArrowUpFromDotLu */
export function ArrowUpFromDotIcon({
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
        d="m5 9l7-7l7 7m-7 7V2"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.circle
        cx="12"
        cy="21"
        r="1"
        initial={false}
        style={pivot(12, 21)}
        animate={active && !reduced ? { scale: 1.12 } : { scale: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 12. ArrowsFromAxisHorizontal — ArrowsFromAxisHorizontalLu */
export function ArrowsFromAxisHorizontalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 12H2" />
      <motion.path
        d="M12 2v6m3-3l-3-3l-3 3"
        initial={false}
        animate={active && !reduced ? { y: -2 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M12 16v6m3-3l-3 3l-3-3"
        initial={false}
        animate={active && !reduced ? { y: 2 } : { y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 13. Asterism — AsterismLu */
export function AsterismIcon({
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
        d="M12 2v8M8.5 4l7 4m-7 0l7-4"
        initial={false}
        style={pivot(12, 6)}
        animate={active && !reduced ? { rotate: 60 } : { rotate: 0 }}
        transition={
          reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M6 13v8M2.5 15l7 4m-7 0l7-4"
        initial={false}
        style={pivot(6, 17)}
        animate={active && !reduced ? { rotate: 60 } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.08, ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M18 13v8m-3.5-6l7 4m-7 0l7-4"
        initial={false}
        style={pivot(18, 17)}
        animate={active && !reduced ? { rotate: 60 } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.16, ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 14. Axe — AxeLu */
export function AxeIcon({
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
        style={pivot(4.5, 19.5)}
        animate={
          active && !reduced ? { rotate: [0, -18, 12, 0] } : { rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.35, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="m14 12l-8.381 8.38a1 1 0 0 1-3.001-3L11 9" />
        <path d="M15 15.5a.5.5 0 0 0 .5.5A6.5 6.5 0 0 0 22 9.5a.5.5 0 0 0-.5-.5h-1.672a2 2 0 0 1-1.414-.586l-5.062-5.062a1.205 1.205 0 0 0-1.704 0L9.352 5.648a1.205 1.205 0 0 0 0 1.704l5.062 5.062A2 2 0 0 1 15 13.828z" />
      </motion.g>
    </IconSvg>
  );
}

/* 15. BadgeCheck — BadgeCheckLu */
export function BadgeCheckIcon({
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
        d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: 1.07 } : { scale: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="m8 12l2.5 2.5L16 9"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 16. BadgePercent — BadgePercentLu */
export function BadgePercentIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 45 } : { rotate: 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M15 9l-6 6m0-6h.01M15 15h.01"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: 1.1 } : { scale: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 17. BadgeX — BadgeXLu */
export function BadgeXIcon({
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
        d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: 1.06 } : { scale: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M15 9l-6 6m0-6l6 6"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 90 } : { rotate: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 18. Banknote — BanknoteLu */
export function BanknoteIcon({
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { y: -1.6, rotate: -6 } : { y: 0, rotate: 0 }}
        transition={easeOut}
      >
        <rect width="20" height="12" x="2" y="6" rx="2" />
        <path d="M6 12h.01M18 12h.01" />
      </motion.g>
      <motion.circle
        cx="12"
        cy="12"
        r="2"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { y: -1.6, scale: 1.12 } : { y: 0, scale: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 19. Baseline — BaselineLu */
export function BaselineIcon({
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
        d="M6 16l6-12l6 12M8 12h8"
        initial={false}
        style={pivot(12, 16)}
        animate={active && !reduced ? { y: -1.8 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M4 20h16"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 20. BatteryMedium — BatteryMediumLu */
export function BatteryMediumIcon({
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
        animate={active && !reduced ? { scaleY: [0.35, 1.08, 1] } : { scaleY: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.7, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M10 14v-4"
        initial={false}
        style={pivot(10, 14)}
        animate={active && !reduced ? { scaleY: [0.35, 1.08, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.7, delay: baseSec * 0.14, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 21. BedSingle — BedSingleLu */
export function BedSingleIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M5 10V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4" />
      <motion.path
        d="M3 20v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8M3 18h18"
        initial={false}
        style={pivot(12, 20)}
        animate={
          active && !reduced
            ? { y: [0, 1.6, -0.6, 0] }
            : { y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.4, 0.75, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 22. BellDot — BellDotLu */
export function BellDotIcon({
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
        style={pivot(12, 3)}
        animate={
          active && !reduced ? { rotate: [0, 14, -10, 4, 0] } : { rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.15, times: [0, 0.28, 0.58, 0.82, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M11.68 2.009A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673c-.824-.85-1.678-1.731-2.21-3.348" />
        <path d="M10.268 21a2 2 0 0 0 3.464 0" />
      </motion.g>
      <motion.circle
        cx="18"
        cy="5"
        r="3"
        initial={false}
        style={pivot(18, 5)}
        animate={active && !reduced ? { scale: 1.14 } : { scale: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 23. BicepsFlexed — BicepsFlexedLu */
export function BicepsFlexedIcon({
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
        style={pivot(8, 18)}
        animate={
          active && !reduced ? { rotate: -8, scale: 1.06 } : { rotate: 0, scale: 1 }
        }
        transition={easeOut}
      >
        <path d="M12.409 13.017A5 5 0 0 1 22 15c0 3.866-4 7-9 7c-4.077 0-8.153-.82-10.371-2.462c-.426-.316-.631-.832-.62-1.362C2.118 12.723 2.627 2 10 2a3 3 0 0 1 3 3a2 2 0 0 1-2 2c-1.105 0-1.64-.444-2-1" />
        <path d="M15 14a5 5 0 0 0-7.584 2" />
        <path d="M9.964 6.825C8.019 7.977 9.5 13 8 15" />
      </motion.g>
    </IconSvg>
  );
}

/* 24. Blend — BlendLu */
export function BlendIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.circle
        cx="15"
        cy="9"
        r="7"
        initial={false}
        animate={active && !reduced ? { x: -1.8, y: 1.8 } : { x: 0, y: 0 }}
        transition={easeInOut}
      />
      <motion.circle
        cx="9"
        cy="15"
        r="7"
        initial={false}
        animate={active && !reduced ? { x: 1.8, y: -1.8 } : { x: 0, y: 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 25. Bolt — BoltLu */
export function BoltIcon({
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
        animate={active && !reduced ? { rotate: 60 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16" />
        <circle cx="12" cy="12" r="4" />
      </motion.g>
    </IconSvg>
  );
}

/* 26. BookCheck — BookCheckLu */
export function BookCheckIcon({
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
        d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"
        initial={false}
        style={pivot(4, 19.5)}
        animate={active && !reduced ? { rotate: -4 } : { rotate: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="m9 9.5l2 2l4-4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 27. BookImage — BookImageLu */
export function BookImageIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <motion.circle
        cx="10"
        cy="8"
        r="2"
        initial={false}
        style={pivot(10, 8)}
        animate={active && !reduced ? { y: -1.4, scale: 1.1 } : { y: 0, scale: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="m20 13.7l-2.1-2.1a2 2 0 0 0-2.8 0L9.7 17"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 28. BookText — BookTextLu */
export function BookTextIcon({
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
        d="M8 7h6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M8 11h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: baseSec * 0.12, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 29. BookmarkOff — BookmarkOffLu */
export function BookmarkOffIcon({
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
        animate={active && !reduced ? { y: 1.4 } : { y: 0 }}
        transition={easeOut}
      >
        <path d="M19 19v1a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5" />
        <path d="M8.656 3H17a2 2 0 0 1 2 2v8.344" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 30. BotOff — BotOffLu */
export function BotOffIcon({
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
        style={pivot(12, 14)}
        animate={active && !reduced ? { rotate: [0, -6, 6, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.3, 0.7, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M13.67 8H18a2 2 0 0 1 2 2v4.33M2 14h2m16 0h2m-14-6H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 1.414-.586M9 13v2m.67-11H12v2.33" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 31. BoxDashed — BoxDashedLu */
export function BoxDashedIcon({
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
        d="M3.3 7L6 8.552m14.7-1.552L18 8.552M9.268 3.27l1.732-1a2 2 0 0 1 2 0l1.732 1m-5.264 7.27l2.533 1.462l2.533-1.463"
        initial={false}
        animate={active && !reduced ? { y: -1.6 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M12 12v3M12 22v-3M18.268 18.732l1.732 -1a2 2 0 0 0 1 -1.733V14M20.7 7L18 8.552M21 10V8a2 2 0 0 0 -1 -1.73l-1.732 -1M3 10V8a2 2 0 0 1 1 -1.73l1.732 -1M5.732 18.732l-1.732 -1A2 2 0 0 1 3 16v-2M9.268 20.732l1.732 1a2 2 0 0 0 2 -.002l1.732 -.998"
        initial={false}
        animate={active && !reduced ? { y: 1 } : { y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 32. BrainCog — BrainCogLu */
export function BrainCogIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M18 18a4 4 0 0 0 2-7.464M4.033 17.483A4 4 0 0 0 11.46 20c.184-.31.896-.31 1.076 0a4 4 0 0 0 7.43-2.517M6 18a4 4 0 0 1-2-7.464M6.002 5.125a4 4 0 0 0-2.525 5.77m14.521-5.77a4 4 0 0 1 2.526 5.77M6.293 6.294a3 3 0 0 1-.287-1.098l-.004-.07a3 3 0 0 1 5.968-.543c.05.02.057.01.059 0a3 3 0 0 1 5.968.542l-.004.071a3 3 0 0 1-.287 1.098" />
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 45 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="m10.852 14.772l-.383.923m.383-6.467l-.383-.923m2.679 6.467l.382.924m0-7.391l-.382.923m1.624 1.624l.923-.383m-.923 2.679l.923.383m-5.588-2.679l-.923-.383m.923 2.679l-.923.383" />
        <circle cx="12" cy="12" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 33. BriefcaseMedical — BriefcaseMedicalLu */
export function BriefcaseMedicalIcon({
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
        d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"
        initial={false}
        animate={active && !reduced ? { y: -2 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: 1.2 } : { y: 0 }}
        transition={easeOut}
      >
        <rect width="20" height="14" x="2" y="6" rx="2" />
        <path d="M18 6v14M6 6v14" />
        <motion.path
          d="M12 11v4m2-2h-4"
          initial={false}
          style={pivot(12, 13)}
          animate={active && !reduced ? { scale: 1.12 } : { scale: 1 }}
          transition={easeOut}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 34. Bubbles — BubblesLu */
export function BubblesIcon({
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
        animate={active && !reduced ? { y: -1.8 } : { y: 0 }}
        transition={
          reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }
        }
      >
        <circle cx="7.5" cy="16.5" r="5.5" />
        <path d="M7.001 15.085A1.5 1.5 0 0 1 9 16.5" />
      </motion.g>
      <motion.circle
        cx="18.5"
        cy="8.5"
        r="3.5"
        initial={false}
        animate={active && !reduced ? { y: -2.4, x: 0.8 } : { y: 0, x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.08, ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.circle
        cx="7.5"
        cy="4.5"
        r="2.5"
        initial={false}
        animate={active && !reduced ? { y: -2.6 } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.16, ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 35. Bus — BusLu */
export function BusIcon({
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
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M8 6v6m7-6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3M9 18h5" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="16" cy="18" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 36. CalendarArrowDown — CalendarArrowDownLu */
export function CalendarArrowDownIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M16 2v3M8 2v3M21 12.343V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.37M3 9h18" />
      <motion.path
        d="m15 18l3 3v-6m0 6l3-3"
        initial={false}
        animate={active && !reduced ? { y: [0, 2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 37. CalendarChevronsRight — CalendarChevronsRightLu */
export function CalendarChevronsRightIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M16 2v3M8 2v3M21 11.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4M3 9h18" />
      <motion.path
        d="m13 21l3-3l-3-3"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="m19 21l3-3l-3-3"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: baseSec * 0.1,
                times: [0, 0.45, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 38. CalendarPlus — CalendarPlusLu */
export function CalendarPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M16 2v3M8 2v3M21 11.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.3M3 9h18" />
      <motion.path
        d="M16 18h6M19 15v6"
        initial={false}
        style={pivot(19, 18)}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], scale: [1, 1.1, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 39. Calendars — CalendarsLu */
export function CalendarsIcon({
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
        d="M15.726 21.01A2 2 0 0 1 14 22H4a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2m-2 5h2"
        initial={false}
        animate={active && !reduced ? { x: -1.4, y: 1.4 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: 1.4, y: -1.4 } : { x: 0, y: 0 }}
        transition={easeOut}
      >
        <path d="M12 2v2m6-2v2M8 8h14" />
        <rect width="14" height="14" x="8" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 40. CandyOff — CandyOffLu */
export function CandyOffIcon({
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
        animate={active && !reduced ? { rotate: [0, -10, 6, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.35, 0.7, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M10 10v7.9m1.802-11.755a5 5 0 0 1 6.053 6.053M14 6.1v2.243m1.5 7.228l-.964.964a5 5 0 0 1-7.071 0a5 5 0 0 1 0-7.07l.964-.965" />
        <path d="M16 7V3a1 1 0 0 1 1.707-.707a2.5 2.5 0 0 0 2.152.717a1 1 0 0 1 1.131 1.131a2.5 2.5 0 0 0 .717 2.152A1 1 0 0 1 21 8h-4M8 17v4a1 1 0 0 1-1.707.707a2.5 2.5 0 0 0-2.152-.717a1 1 0 0 1-1.131-1.131a2.5 2.5 0 0 0-.717-2.152A1 1 0 0 1 3 16h4" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 41. CarFront — CarFrontLu */
export function CarFrontIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M5 18v2m14-2v2" />
      <motion.g
        initial={false}
        style={pivot(12, 18)}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="m21 8l-2 2l-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10L3 8m4 6h.01M17 14h.01" />
        <rect width="18" height="8" x="3" y="10" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 42. CaretsFromAxisVertical — CaretsFromAxisVerticalLu */
export function CaretsFromAxisVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 2v20" />
      <motion.path
        d="M17.712 16.703A1 1 0 0 1 15.999 16V8a1 1 0 0 1 1.713-.703l3.99 3.991a1 1 0 0 1 .001 1.424z"
        initial={false}
        animate={active && !reduced ? { x: 2 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M6.288 16.703A1 1 0 0 0 8.001 16V8a1 1 0 0 0-1.713-.703l-3.99 3.991a1 1 0 0 0-.001 1.424z"
        initial={false}
        animate={active && !reduced ? { x: -2 } : { x: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 43. CaseLower — CaseLowerLu */
export function CaseLowerIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: -1.6 } : { y: 0 }}
        transition={easeOut}
      >
        <circle cx="6.5" cy="12.5" r="3.5" />
        <path d="M10 9v7" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: -1.6 } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.1, ease: EASE_OUT_CURVE }
        }
      >
        <path d="M14 6v10" />
        <circle cx="17.5" cy="12.5" r="3.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 44. CctvOff — CctvOffLu */
export function CctvOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 19h3.76a2 2 0 0 0 1.8-1.1l1.441-2.902M2 21v-4" />
      <motion.g
        initial={false}
        style={pivot(9, 12)}
        animate={active && !reduced ? { rotate: -10 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="m12.309 6.652l4.797 2.401a1 1 0 0 1 .447 1.341l-.501 1.001l.605.605h2.725a1 1 0 0 1 .894 1.447l-.724 1.448m-5.386.271l-.719 1.439a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.9 2.9 0 0 1 .873-1.037M7 9h.01" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 45. ChartBellCurve — ChartBellCurveLu */
export function ChartBellCurveIcon({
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
        d="M7 16c3.5 0 2.5-10 6-10s2.5 10 6 10"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 46. ChartNetwork — ChartNetworkLu */
export function ChartNetworkIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <motion.path
        d="m13.11 7.664l1.78 2.672m-.728 2.452l-3.324 1.424M20 4l-6.06 1.515"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      />
      <motion.circle
        cx="9"
        cy="15"
        r="2"
        initial={false}
        style={pivot(9, 15)}
        animate={active && !reduced ? { scale: 1.12 } : { scale: 1 }}
        transition={easeOut}
      />
      <motion.circle
        cx="16"
        cy="12"
        r="2"
        initial={false}
        style={pivot(16, 12)}
        animate={active && !reduced ? { scale: 1.12 } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: baseSec * 0.1, ease: EASE_OUT_CURVE }
        }
      />
      <motion.circle
        cx="12"
        cy="6"
        r="2"
        initial={false}
        style={pivot(12, 6)}
        animate={active && !reduced ? { scale: 1.12 } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: baseSec * 0.2, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 47. ChartRadar — ChartRadarLu */
export function ChartRadarIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 2v10m-10-3l10 3l6 9m-12 0l6-9l10-3" />
      <motion.path
        d="M16 18l3.085-8.125L12 4.103L3.473 9.442l3.196 10.554z"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: 1.09 } : { scale: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 48. ChessKing — ChessKingLu */
export function ChessKingIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
      <motion.g
        initial={false}
        style={pivot(12, 18)}
        animate={active && !reduced ? { y: -2, rotate: -6 } : { y: 0, rotate: 0 }}
        transition={easeOut}
      >
        <path d="M6.7 18l-1-1C4.35 15.682 3 14.09 3 12a5 5 0 0 1 4.95-5c1.584 0 2.7.455 4.05 1.818C13.35 7.455 14.466 7 16.05 7A5 5 0 0 1 21 12c0 2.082-1.359 3.673-2.7 5l-1 1M10 4h4m-2-2v6.818" />
      </motion.g>
    </IconSvg>
  );
}

/* 49. ChevronsDownUpOffset — ChevronsDownUpOffsetLu */
export function ChevronsDownUpOffsetIcon({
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
        d="M3 7l5 5l5-5"
        initial={false}
        animate={active && !reduced ? { y: 2 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="m11 17l5-5l5 5"
        initial={false}
        animate={active && !reduced ? { y: -2 } : { y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 50. ChevronsRightLeftOffset — ChevronsRightLeftOffsetLu */
export function ChevronsRightLeftOffsetIcon({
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
        d="m17 13l-5-5l5-5"
        initial={false}
        animate={active && !reduced ? { x: -2 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M7 21l5-5l-5-5"
        initial={false}
        animate={active && !reduced ? { x: 2 } : { x: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

export const ANIMATED_BATCH_2A_ITEMS: AnimatedBatch2AItem[] = [
  { id: "a-arrow-down", label: "A Arrow Down", componentName: "AArrowDownIcon", motionSpec: "Letter scales down while arrow dips 2.6px", category: "Extended A", Icon: AArrowDownIcon },
  { id: "alarm-clock-minus", label: "Alarm Clock Minus", componentName: "AlarmClockMinusIcon", motionSpec: "Clock tilts -10° as minus latches", category: "Extended A", Icon: AlarmClockMinusIcon },
  { id: "align-horizontal-distribute-center", label: "Align Horizontal Distribute", componentName: "AlignHorizontalDistributeCenterIcon", motionSpec: "Bars separate ±1.4px along rails", category: "Extended A", Icon: AlignHorizontalDistributeCenterIcon },
  { id: "align-start-horizontal", label: "Align Start Horizontal", componentName: "AlignStartHorizontalIcon", motionSpec: "Bars snap -2.2px to top rail staggered", category: "Extended A", Icon: AlignStartHorizontalIcon },
  { id: "align-vertical-space-around", label: "Align Vertical Space", componentName: "AlignVerticalSpaceAroundIcon", motionSpec: "Rails part ±1.6px as block pulses", category: "Extended A", Icon: AlignVerticalSpaceAroundIcon },
  { id: "anvil", label: "Anvil", componentName: "AnvilIcon", motionSpec: "Anvil strikes down 1.8px onto base", category: "Extended A", Icon: AnvilIcon },
  { id: "app-window-x", label: "App Window X", componentName: "AppWindowXIcon", motionSpec: "Close cross turns 90° detent", category: "Extended A", Icon: AppWindowXIcon },
  { id: "arrow-big-down-dash", label: "Arrow Big Down Dash", componentName: "ArrowBigDownDashIcon", motionSpec: "Big arrow drives down 2.8px past dash", category: "Extended A", Icon: ArrowBigDownDashIcon },
  { id: "arrow-down-1-0", label: "Arrow Down 1-0", componentName: "ArrowDown10Icon", motionSpec: "Arrow dips while 1 and 0 spread ±1.6px", category: "Extended A", Icon: ArrowDown10Icon },
  { id: "arrow-left-from-line", label: "Arrow Left From Line", componentName: "ArrowLeftFromLineIcon", motionSpec: "Arrow launches -2.6px left through clip", category: "Extended A", Icon: ArrowLeftFromLineIcon },
  { id: "arrow-up-from-dot", label: "Arrow Up From Dot", componentName: "ArrowUpFromDotIcon", motionSpec: "Arrow launches -2.6px from pulsing dot", category: "Extended A", Icon: ArrowUpFromDotIcon },
  { id: "arrows-from-axis-horizontal", label: "Arrows From Axis H", componentName: "ArrowsFromAxisHorizontalIcon", motionSpec: "Opposed arrows push ±2px from axis", category: "Extended A", Icon: ArrowsFromAxisHorizontalIcon },
  { id: "asterism", label: "Asterism", componentName: "AsterismIcon", motionSpec: "Three stars turn 60° staggered", category: "Extended A", Icon: AsterismIcon },
  { id: "axe", label: "Axe", componentName: "AxeIcon", motionSpec: "Chops from handle pivot -18° to +12°", category: "Extended A", Icon: AxeIcon },
  { id: "badge-check", label: "Badge Check", componentName: "BadgeCheckIcon", motionSpec: "Badge pulses 1.07 as check draws", category: "Extended A", Icon: BadgeCheckIcon },
  { id: "badge-percent", label: "Badge Percent", componentName: "BadgePercentIcon", motionSpec: "Seal rotates 45° detent over percent", category: "Extended A", Icon: BadgePercentIcon },
  { id: "badge-x", label: "Badge X", componentName: "BadgeXIcon", motionSpec: "Cross turns 90° inside pulsing badge", category: "Extended A", Icon: BadgeXIcon },
  { id: "banknote", label: "Banknote", componentName: "BanknoteIcon", motionSpec: "Bill lifts -1.6px tilting -6°", category: "Extended A", Icon: BanknoteIcon },
  { id: "baseline", label: "Baseline", componentName: "BaselineIcon", motionSpec: "Letter lifts -1.8px as baseline draws", category: "Extended A", Icon: BaselineIcon },
  { id: "battery-medium", label: "Battery Medium", componentName: "BatteryMediumIcon", motionSpec: "Charge bars rise staggered from base", category: "Extended A", Icon: BatteryMediumIcon },
  { id: "bed-single", label: "Bed Single", componentName: "BedSingleIcon", motionSpec: "Mattress settles +1.6px into frame", category: "Extended A", Icon: BedSingleIcon },
  { id: "bell-dot", label: "Bell Dot", componentName: "BellDotIcon", motionSpec: "Bell sways from crown as dot pulses", category: "Extended A", Icon: BellDotIcon },
  { id: "biceps-flexed", label: "Biceps Flexed", componentName: "BicepsFlexedIcon", motionSpec: "Arm flexes -8° with 1.06 lift", category: "Extended A", Icon: BicepsFlexedIcon },
  { id: "blend", label: "Blend", componentName: "BlendIcon", motionSpec: "Circles converge ±1.8px diagonally", category: "Extended A", Icon: BlendIcon },
  { id: "bolt", label: "Bolt", componentName: "BoltIcon", motionSpec: "Hex nut turns one 60° detent", category: "Extended A", Icon: BoltIcon },
  { id: "book-check", label: "Book Check", componentName: "BookCheckIcon", motionSpec: "Book tilts -4° as check draws", category: "Extended A", Icon: BookCheckIcon },
  { id: "book-image", label: "Book Image", componentName: "BookImageIcon", motionSpec: "Sun lifts as mountain line draws", category: "Extended A", Icon: BookImageIcon },
  { id: "book-text", label: "Book Text", componentName: "BookTextIcon", motionSpec: "Text rules draw sequentially", category: "Extended A", Icon: BookTextIcon },
  { id: "bookmark-off", label: "Bookmark Off", componentName: "BookmarkOffIcon", motionSpec: "Ribbon dips 1.4px as slash draws", category: "Extended A", Icon: BookmarkOffIcon },
  { id: "bot-off", label: "Bot Off", componentName: "BotOffIcon", motionSpec: "Head shakes ±6° as slash draws", category: "Extended A", Icon: BotOffIcon },
  { id: "box-dashed", label: "Box Dashed", componentName: "BoxDashedIcon", motionSpec: "Lid lifts -1.6px above dashed base", category: "Extended A", Icon: BoxDashedIcon },
  { id: "brain-cog", label: "Brain Cog", componentName: "BrainCogIcon", motionSpec: "Inner cog rotates 45° detent", category: "Extended A", Icon: BrainCogIcon },
  { id: "briefcase-medical", label: "Briefcase Medical", componentName: "BriefcaseMedicalIcon", motionSpec: "Handle lifts -2px as cross pulses", category: "Extended A", Icon: BriefcaseMedicalIcon },
  { id: "bubbles", label: "Bubbles", componentName: "BubblesIcon", motionSpec: "Bubbles drift upward staggered", category: "Extended A", Icon: BubblesIcon },
  { id: "bus", label: "Bus", componentName: "BusIcon", motionSpec: "Bus glides forward +2.2px and settles", category: "Extended A", Icon: BusIcon },
  { id: "calendar-arrow-down", label: "Calendar Arrow Down", componentName: "CalendarArrowDownIcon", motionSpec: "Badge arrow dips +2.4px", category: "Extended A", Icon: CalendarArrowDownIcon },
  { id: "calendar-chevrons-right", label: "Calendar Chevrons Right", componentName: "CalendarChevronsRightIcon", motionSpec: "Chevrons advance +2.2px staggered", category: "Extended A", Icon: CalendarChevronsRightIcon },
  { id: "calendar-plus", label: "Calendar Plus", componentName: "CalendarPlusIcon", motionSpec: "Plus turns 90° detent", category: "Extended A", Icon: CalendarPlusIcon },
  { id: "calendars", label: "Calendars", componentName: "CalendarsIcon", motionSpec: "Front and back cards fan ±1.4px", category: "Extended A", Icon: CalendarsIcon },
  { id: "candy-off", label: "Candy Off", componentName: "CandyOffIcon", motionSpec: "Candy twists as slash draws", category: "Extended A", Icon: CandyOffIcon },
  { id: "car-front", label: "Car Front", componentName: "CarFrontIcon", motionSpec: "Chassis lifts -1.6px on tires", category: "Extended A", Icon: CarFrontIcon },
  { id: "carets-from-axis-vertical", label: "Carets From Axis V", componentName: "CaretsFromAxisVerticalIcon", motionSpec: "Carets push ±2px outward from axis", category: "Extended A", Icon: CaretsFromAxisVerticalIcon },
  { id: "case-lower", label: "Case Lower", componentName: "CaseLowerIcon", motionSpec: "Glyphs hop -1.6px staggered", category: "Extended A", Icon: CaseLowerIcon },
  { id: "cctv-off", label: "CCTV Off", componentName: "CctvOffIcon", motionSpec: "Camera pans -10° as slash draws", category: "Extended A", Icon: CctvOffIcon },
  { id: "chart-bell-curve", label: "Chart Bell Curve", componentName: "ChartBellCurveIcon", motionSpec: "Bell curve draws left-to-right", category: "Extended A", Icon: ChartBellCurveIcon },
  { id: "chart-network", label: "Chart Network", componentName: "ChartNetworkIcon", motionSpec: "Edges draw as nodes pop staggered", category: "Extended A", Icon: ChartNetworkIcon },
  { id: "chart-radar", label: "Chart Radar", componentName: "ChartRadarIcon", motionSpec: "Data polygon expands 1.09 on spokes", category: "Extended A", Icon: ChartRadarIcon },
  { id: "chess-king", label: "Chess King", componentName: "ChessKingIcon", motionSpec: "Crown lifts -2px tilting -6°", category: "Extended A", Icon: ChessKingIcon },
  { id: "chevrons-down-up-offset", label: "Chevrons Down Up", componentName: "ChevronsDownUpOffsetIcon", motionSpec: "Chevrons converge ±2px vertically", category: "Extended A", Icon: ChevronsDownUpOffsetIcon },
  { id: "chevrons-right-left-offset", label: "Chevrons Right Left", componentName: "ChevronsRightLeftOffsetIcon", motionSpec: "Chevrons converge ±2px horizontally", category: "Extended A", Icon: ChevronsRightLeftOffsetIcon },
];
