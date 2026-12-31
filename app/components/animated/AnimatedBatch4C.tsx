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

void EASE_OUT_CURVE;
void EASE_IN_OUT_CURVE;
void INSTANT;

export interface AnimatedBatch4CItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 4C";
  Icon: ComponentType<AnimatedIconProps>;
}

/* 1. RedoDot — RedoDotLu */
export function RedoDotIcon({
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
        <circle cx="12" cy="17" r="1" />
        <path d="M21 7v6h-6" />
        <path d="M3 17a9 9 0 0 1 9-9a9 9 0 0 1 6 2.3l3 2.7" />
      </motion.g>
    </IconSvg>
  );
}

/* 2. Redo — RedoLu */
export function RedoIcon({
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
        <path d="M21 7v6h-6" />
        <path d="M3 17a9 9 0 0 1 9-9a9 9 0 0 1 6 2.3l3 2.7" />
      </motion.g>
    </IconSvg>
  );
}

/* 3. RefreshCcw — RefreshCcwLu */
export function RefreshCcwIcon({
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
        animate={{ rotate: active && !reduced ? -120 : 0 }}
        transition={easeInOut}
      >
        <path d="M21 12a9 9 0 0 0-9-9a9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5m-5 4a9 9 0 0 0 9 9a9.75 9.75 0 0 0 6.74-2.74L21 16" />
        <path d="M16 16h5v5" />
      </motion.g>
    </IconSvg>
  );
}

/* 4. RefreshCwOff — RefreshCwOffLu */
export function RefreshCwOffIcon({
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
        <path d="m21 8l-2.26-2.26A9.75 9.75 0 0 0 12 3c-1 0-1.97.16-2.87.47M8 16H3v5m0-9c0-2.49 1-4.74 2.64-6.36" />
        <path d="m3 16l2.26 2.26A9.75 9.75 0 0 0 12 21c2.49 0 4.74-1 6.36-2.64M21 12c0 1-.16 1.97-.47 2.87M21 3v5h-5m6 14L2 2" />
      </motion.g>
    </IconSvg>
  );
}

/* 5. Refrigerator — RefrigeratorLu */
export function RefrigeratorIcon({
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
        <path d="M5 6a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zm0 4h14m-4-3v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 6. Regex — RegexLu */
export function RegexIcon({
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
        <path d="M17 3v10m-4.33-7.5l8.66 5m-8.66 0l8.66-5M9 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2z" />
      </motion.g>
    </IconSvg>
  );
}

/* 7. RemoveFormatting — RemoveFormattingLu */
export function RemoveFormattingIcon({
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
        <path d="M4 7V4h16v3M5 20h6m2-16L8 20m7-5l5 5m0-5l-5 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 8. Repeat1 — Repeat1Lu */
export function Repeat1Icon({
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
        <path d="m17 2l4 4l-4 4" />
        <path d="M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4l4-4" />
        <path d="M21 13v1a4 4 0 0 1-4 4H3m8-8h1v4" />
      </motion.g>
    </IconSvg>
  );
}

/* 9. Repeat2 — Repeat2Lu */
export function Repeat2Icon({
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
        <path d="m2 9l3-3l3 3" />
        <path d="M13 18H7a2 2 0 0 1-2-2V6m17 9l-3 3l-3-3" />
        <path d="M11 6h6a2 2 0 0 1 2 2v10" />
      </motion.g>
    </IconSvg>
  );
}

/* 10. RepeatOff — RepeatOffLu */
export function RepeatOffIcon({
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
        <path d="M11.656 6H21l-4-4m.898 15.898A4 4 0 0 1 17 18H3l4-4M2 2l20 20m-1-9v1a4 4 0 0 1-.171 1.159M21 6l-4 4M3 11v-1a4 4 0 0 1 3.102-3.898M7 22l-4-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 11. ReplaceAll — ReplaceAllLu */
export function ReplaceAllIcon({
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
        <path d="M14 14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1m0-17a1 1 0 0 1 1-1m0 7a1 1 0 0 1-1-1m5 5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1m2-17a1 1 0 0 0-1-1m1 6a1 1 0 0 1-1 1M3 7l3 3l3-3" />
        <path d="M6 10V5a2 2 0 0 1 2-2h2" />
        <rect width="7" height="7" x="3" y="14" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 12. ReplyAll — ReplyAllLu */
export function ReplyAllIcon({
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
        <path d="m12 17l-5-5l5-5" />
        <path d="M22 18v-2a4 4 0 0 0-4-4H7m0 5l-5-5l5-5" />
      </motion.g>
    </IconSvg>
  );
}

/* 13. Ribbon — RibbonLu */
export function RibbonIcon({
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
        <path d="M12 11.22C11 9.997 10 9 10 8a2 2 0 0 1 4 0c0 1-.998 2.002-2.01 3.22M12 18l2.57-3.5" />
        <path d="M6.243 9.016a7 7 0 0 1 11.507-.009m-8.4 5.523L12 11.22" />
        <path d="M9.35 14.53C7.728 12.246 6 10.221 6 7a6 5 0 0 1 12 0c-.005 3.22-1.778 5.235-3.43 7.5l3.557 4.527a1 1 0 0 1-.203 1.43l-1.894 1.36a1 1 0 0 1-1.384-.215L12 18l-2.679 3.593a1 1 0 0 1-1.39.213l-1.865-1.353a1 1 0 0 1-.203-1.422z" />
      </motion.g>
    </IconSvg>
  );
}

/* 14. Road — RoadLu */
export function RoadIcon({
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
        <path d="M12 17v4m0-16V3m0 6v3m-9.923 6.449A2 2 0 0 0 4 21h16a2 2 0 0 0 1.924-2.55l-4-14A2 2 0 0 0 16 3H8a2 2 0 0 0-1.924 1.45z" />
      </motion.g>
    </IconSvg>
  );
}

/* 15. RobotArm — RobotArmLu */
export function RobotArmIcon({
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
        <path d="M12 21L7.5 8.322M14 7l1.75-3.767a.5.5 0 0 1 .662-.172L20 5.005m0 3.993l-3.588 1.944a.5.5 0 0 1-.662-.172L14 7H8M3.486 21h10M5 21V8.732" />
        <circle cx="6" cy="7" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 16. RobotVacuum — RobotVacuumLu */
export function RobotVacuumIcon({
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
        <path d="M11 17h2m-1-5h.01M17 12a5 5 0 0 0-10 0M19 2v2.8M2 5h2.8M22 5h-2.8M5 2v2.8" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 17. Rocket — RocketLu */
export function RocketIcon({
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
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" />
        <path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" />
      </motion.g>
    </IconSvg>
  );
}

/* 18. RollerCoaster — RollerCoasterLu */
export function RollerCoasterIcon({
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
        <path d="M6 19V5m4 14V6.8M14 19v-7.8M18 5v4m0 10v-6m4 6V9M2 19V9a4 4 0 0 1 4-4c2 0 4 1.33 6 4s4 4 6 4a4 4 0 1 0-3-6.65" />
      </motion.g>
    </IconSvg>
  );
}

/* 19. Rose — RoseLu */
export function RoseIcon({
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
        <path d="M17 10h-1a4 4 0 1 1 4-4v.534" />
        <path d="M17 6h1a4 4 0 0 1 1.42 7.74l-2.29.87a6 6 0 0 1-5.339-10.68l2.069-1.31M4.5 17c2.8-.5 4.4 0 5.5.8s1.8 2.2 2.3 3.7c-2 .4-3.5.4-4.8-.3c-1.2-.6-2.3-1.9-3-4.2" />
        <path d="M9.77 12C4 15 2 22 2 22" />
        <circle cx="17" cy="8" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 20. Rotate3d — Rotate3dLu */
export function Rotate3dIcon({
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
        <path d="m15.194 13.707l3.814 1.86l-1.86 3.814m-.676-11.853A5 10 0 1 0 13 21.798" />
        <path d="M21.798 11A10 5 0 1 0 19 15.57" />
      </motion.g>
    </IconSvg>
  );
}

/* 21. RotateCcwClock — RotateCcwClockLu */
export function RotateCcwClockIcon({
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
        <path d="M3 12a9 9 0 1 0 9-9a9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5m4-1v5l4 2" />
      </motion.g>
    </IconSvg>
  );
}

/* 22. RotateCcwKey — RotateCcwKeyLu */
export function RotateCcwKeyIcon({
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
        <path d="M12 7v6m0-4h2M3 12a9 9 0 1 0 9-9a9.74 9.74 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
        <circle cx="12" cy="15" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 23. RotateCcwSquare — RotateCcwSquareLu */
export function RotateCcwSquareIcon({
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
        <path d="M20 9V7a2 2 0 0 0-2-2h-6" />
        <path d="m15 2l-3 3l3 3m5 5v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2" />
      </motion.g>
    </IconSvg>
  );
}

/* 24. RotateCwClock — RotateCwClockLu */
export function RotateCwClockIcon({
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
        <path d="M12 7v5l4 2m0-6h5V3" />
        <path d="m21 8l-2.3-2.3A9.7 9.7 0 0 0 12 3a9 9 0 1 0 9 9" />
      </motion.g>
    </IconSvg>
  );
}

/* 25. RotateCwSquare — RotateCwSquareLu */
export function RotateCwSquareIcon({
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
        <path d="M12 5H6a2 2 0 0 0-2 2v3" />
        <path d="m9 8l3-3l-3-3M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
      </motion.g>
    </IconSvg>
  );
}

/* 26. RouteArrowRight — RouteArrowRightLu */
export function RouteArrowRightIcon({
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
        <path d="m18 22l3-3l-3-3" />
        <path d="M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H21" />
        <circle cx="6" cy="5" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 27. RouteOff — RouteOffLu */
export function RouteOffIcon({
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
        <circle cx="6" cy="19" r="3" />
        <path d="M9 19h8.5c.4 0 .9-.1 1.3-.2M5.2 5.2A3.5 3.53 0 0 0 6.5 12H12M2 2l20 20m-1-6.7a3.5 3.5 0 0 0-3.3-3.3M15 5h-4.3" />
        <circle cx="18" cy="5" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 28. Router — RouterLu */
export function RouterIcon({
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
        <rect width="20" height="8" x="2" y="14" rx="2" />
        <path d="M6.01 18H6m4.01 0H10m5-8v4m2.84-6.83a4 4 0 0 0-5.66 0m8.48-2.83a8 8 0 0 0-11.31 0" />
      </motion.g>
    </IconSvg>
  );
}

/* 29. Rows2PlusBottom — Rows2PlusBottomLu */
export function Rows2PlusBottomIcon({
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
        <path d="M12 22v-6m6.464 5H19a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h.535M21 12H3m6 7h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 30. Rows2PlusTop — Rows2PlusTopLu */
export function Rows2PlusTopIcon({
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
        <path d="M12 2v6m6.464-5H19a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h.535M21 12H3m6-7h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 31. Rows4 — Rows4Lu */
export function Rows4Icon({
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
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M21 7.5H3M21 12H3m18 4.5H3" />
      </motion.g>
    </IconSvg>
  );
}

/* 32. RugbyBall — RugbyBallLu */
export function RugbyBallIcon({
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
        <path d="M15.34 2.138A15 15 0 0 0 2.138 15.34c-.357 2.94.004 4.919.805 5.717c.798.8 2.778 1.162 5.718.805A15 15 0 0 0 21.862 8.661c.357-2.94-.004-4.92-.805-5.718c-.798-.8-2.778-1.162-5.717-.805M10 10l4 4m-1-7l4 4m0-4L7 17m0-4l4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 33. RulerDimensionLine — RulerDimensionLineLu */
export function RulerDimensionLineIcon({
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
        <path d="M10 15v-3m4 3v-3m4 3v-3M2 8V4m20 2H2m20 2V4M6 15v-3" />
        <rect width="20" height="8" x="2" y="12" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 34. Ruler — RulerLu */
export function RulerIcon({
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
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? -12 : 0 }}
        transition={easeOut}
      >
        <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Zm-6.8-2.8l2-2m-5-1l2-2m-5-1l2-2m7 11l2-2" />
      </motion.g>
    </IconSvg>
  );
}

/* 35. RussianRuble — RussianRubleLu */
export function RussianRubleIcon({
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
        <path d="M4 16h6m-3 4V5a1 1 0 0 1 1-1h6a4 4 0 0 1 0 8H4" />
      </motion.g>
    </IconSvg>
  );
}

/* 36. Sailboat — SailboatLu */
export function SailboatIcon({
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
        <path d="M10 2v15m-3 5a4 4 0 0 1-4-4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1a4 4 0 0 1-4 4zM9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z" />
      </motion.g>
    </IconSvg>
  );
}

/* 37. Salad — SaladLu */
export function SaladIcon({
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
        <path d="M19.496 12a2.5 2.5 0 0 0 .399-2.214A2 2 0 0 0 20.32 6.5A2 2 0 0 0 19 3a2 2 0 0 0-1.5.68a2 2 0 0 0-3.287.424a2.5 2.5 0 0 0-3.189 2.06A3 3 0 0 0 12 12l4-4M4 12a1 1 0 0 0-.99 1.133A9 9 0 0 0 12 21a9 9 0 0 0 8.99-7.867A1 1 0 0 0 20 12zm3 9h10" />
        <path d="M9.85 6.907A3.5 3.5 0 0 0 5.05 12" />
      </motion.g>
    </IconSvg>
  );
}

/* 38. SatelliteDish — SatelliteDishLu */
export function SatelliteDishIcon({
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
        <path d="M18 12a6 6 0 0 0-6-6m-9.176 4.459a8 8 0 0 0 10.717 10.717c.558-.276.623-1.012.183-1.452l-9.448-9.448c-.44-.44-1.176-.375-1.452.183M22 12A10 10 0 0 0 12 2M9 15l4-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 39. Satellite — SatelliteLu */
export function SatelliteIcon({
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
        <path d="m13.5 6.5l-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5m7-3L19 5m-1.5 5.5l3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5M9 21a6 6 0 0 0-6-6" />
        <path d="M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z" />
      </motion.g>
    </IconSvg>
  );
}

/* 40. SaudiRiyal — SaudiRiyalLu */
export function SaudiRiyalIcon({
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
        <path d="M10 2.977v13.19a2 2 0 0 1-1.23 1.846L4 19.999M14 4v9.523a1 1 0 0 0 1.371.928L19 13m0 5l-5 2m5-12L4 14" />
      </motion.g>
    </IconSvg>
  );
}

/* 41. SaveAll — SaveAllLu */
export function SaveAllIcon({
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
        <path d="M10 2v3a1 1 0 0 0 1 1h5m2 12v-6a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6" />
        <path d="M18 22H4a2 2 0 0 1-2-2V6" />
        <path d="M8 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9.172a2 2 0 0 1 1.414.586l2.828 2.828A2 2 0 0 1 22 6.828V16a2 2 0 0 1-2.01 2z" />
      </motion.g>
    </IconSvg>
  );
}

/* 42. SaveCheck — SaveCheckLu */
export function SaveCheckIcon({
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
        <path d="M12.5 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10.2a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4v4.35M16 19l2 2l4-4" />
        <path d="M17 15.13V14a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7M7 3v4a1 1 0 0 0 1 1h7" />
      </motion.g>
    </IconSvg>
  );
}

/* 43. SaveOff — SaveOffLu */
export function SaveOffIcon({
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
        <path d="M13 13H8a1 1 0 0 0-1 1v7m7-13h1m2 13v-4M2 2l20 20" />
        <path d="M20.41 20.41A2 2 0 0 1 19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 .59-1.41M9 3h6.2a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V15" />
      </motion.g>
    </IconSvg>
  );
}

/* 44. SavePen — SavePenLu */
export function SavePenIcon({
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
        <path d="M13.33 13H8a1 1 0 0 0-1 1v7m7.363-3.366a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 1 0-3.004-3.004zM7 3v4a1 1 0 0 0 1 1h7" />
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10.2a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4v.3" />
      </motion.g>
    </IconSvg>
  );
}

/* 45. Scale3d — Scale3dLu */
export function Scale3dIcon({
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
        <path d="M5 7v11a1 1 0 0 0 1 1h11m-11.707-.293L11 13" />
        <circle cx="19" cy="19" r="2" />
        <circle cx="5" cy="5" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 46. Scale — ScaleLu */
export function ScaleIcon({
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
        <path d="M12 3v18m7-13l3 8a5 5 0 0 1-6 0zV7" />
        <path d="M3 7h1a17 17 0 0 0 8-2a17 17 0 0 0 8 2h1M5 8l3 8a5 5 0 0 1-6 0zV7m2 14h10" />
      </motion.g>
    </IconSvg>
  );
}

/* 47. Scaling — ScalingLu */
export function ScalingIcon({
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
        <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M14 15H9v-5m7-7h5v5m0-5L9 15" />
      </motion.g>
    </IconSvg>
  );
}

/* 48. ScanBarcode — ScanBarcodeLu */
export function ScanBarcodeIcon({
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
        <path d="M3 7V5a2 2 0 0 1 2-2h2m10 0h2a2 2 0 0 1 2 2v2m0 10v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M8 7v10m4-10v10m5-10v10" />
      </motion.g>
    </IconSvg>
  );
}

/* 49. ScanBox — ScanBoxLu */
export function ScanBoxIcon({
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
        <path d="M12 12v5.5M17 3h2a2 2 0 0 1 2 2v2m0 10v2a2 2 0 0 1-2 2h-2M3 7V5a2 2 0 0 1 2-2h2m0 18H5a2 2 0 0 1-2-2v-2m4.264-7.748L12 12l4.737-2.748" />
        <path d="M7.995 8.514A2 2 0 0 0 7 10.244v3.516a2 2 0 0 0 .996 1.73l3 1.74a2 2 0 0 0 2.008 0l3-1.74A2 2 0 0 0 17 13.76v-3.517a2 2 0 0 0-.995-1.73l-3-1.742a2 2 0 0 0-1.892-.064z" />
      </motion.g>
    </IconSvg>
  );
}

/* 50. ScanEye — ScanEyeLu */
export function ScanEyeIcon({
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
        <path d="M3 7V5a2 2 0 0 1 2-2h2m10 0h2a2 2 0 0 1 2 2v2m0 10v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
        <circle cx="12" cy="12" r="1" />
        <path d="M18.944 12.33a1 1 0 0 0 0-.66a7.5 7.5 0 0 0-13.888 0a1 1 0 0 0 0 .66a7.5 7.5 0 0 0 13.888 0" />
      </motion.g>
    </IconSvg>
  );
}

/* 51. ScanFace — ScanFaceLu */
export function ScanFaceIcon({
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
        <path d="M3 7V5a2 2 0 0 1 2-2h2m10 0h2a2 2 0 0 1 2 2v2m0 10v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2m5-3s1.5 2 4 2s4-2 4-2M9 9h.01M15 9h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 52. ScanLine — ScanLineLu */
export function ScanLineIcon({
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
        <path d="M3 7V5a2 2 0 0 1 2-2h2m10 0h2a2 2 0 0 1 2 2v2m0 10v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2m4-5h10" />
      </motion.g>
    </IconSvg>
  );
}

/* 53. ScanQrCode — ScanQrCodeLu */
export function ScanQrCodeIcon({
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
        <path d="M17 12v4a1 1 0 0 1-1 1h-4m5-14h2a2 2 0 0 1 2 2v2m-4 1V7m4 10v2a2 2 0 0 1-2 2h-2M3 7V5a2 2 0 0 1 2-2h2m0 14h.01M7 21H5a2 2 0 0 1-2-2v-2" />
        <rect width="5" height="5" x="7" y="7" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 54. ScanSearch — ScanSearchLu */
export function ScanSearchIcon({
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
        <path d="M3 7V5a2 2 0 0 1 2-2h2m10 0h2a2 2 0 0 1 2 2v2m0 10v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
        <circle cx="12" cy="12" r="3" />
        <path d="m16 16l-1.9-1.9" />
      </motion.g>
    </IconSvg>
  );
}

/* 55. ScanSquare — ScanSquareLu */
export function ScanSquareIcon({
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
        <path d="M3 7V5a2 2 0 0 1 2-2h2m10 0h2a2 2 0 0 1 2 2v2m0 10v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
        <rect width="8" height="8" x="8" y="8" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 56. ScanText — ScanTextLu */
export function ScanTextIcon({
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
        <path d="M3 7V5a2 2 0 0 1 2-2h2m10 0h2a2 2 0 0 1 2 2v2m0 10v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2m4-9h8m-8 4h10M7 16h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 57. School — SchoolLu */
export function SchoolIcon({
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
        <path d="M14 21v-3a2 2 0 0 0-4 0v3m8-16.067V21M4 6l7.106-3.79a2 2 0 0 1 1.788 0L20 6" />
        <path d="m6 11l-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11M6 4.933V21" />
        <circle cx="12" cy="9" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 58. ScissorsLineDashed — ScissorsLineDashedLu */
export function ScissorsLineDashedIcon({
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
        <path d="M5.42 9.42L8 12" />
        <circle cx="4" cy="8" r="2" />
        <path d="m14 6l-8.58 8.58" />
        <circle cx="4" cy="16" r="2" />
        <path d="M10.8 14.8L14 18m2-6h-2m8 0h-2" />
      </motion.g>
    </IconSvg>
  );
}

/* 59. ScratchBlocks — ScratchBlocksLu */
export function ScratchBlocksIcon({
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
        <path d="M19 5a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-5.586a1 1 0 0 0-.707.293l-1.414 1.414a1 1 0 0 1-.707.293H8.414a1 1 0 0 1-.707-.293l-1.414-1.414A1 1 0 0 0 5.586 20H5a2 2 0 0 1-2-2V5.286c0-.394.11-.785.36-1.09a6 6 0 0 1 9.168-.133C12.996 4.6 13.637 5 14.35 5z" />
        <path d="M21 12h-7.586a1 1 0 0 0-.707.293l-1.414 1.414a1 1 0 0 1-.707.293H8.414a1 1 0 0 1-.707-.293l-1.414-1.414A1 1 0 0 0 5.586 12H3" />
      </motion.g>
    </IconSvg>
  );
}

/* 60. ScreenShare — ScreenShareLu */
export function ScreenShareIcon({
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
        <path d="M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3M8 21h8m-4-4v4m5-13l5-5m-5 0h5v5" />
      </motion.g>
    </IconSvg>
  );
}

/* 61. ScreenShareOff — ScreenShareOffLu */
export function ScreenShareOffIcon({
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
        <path d="M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3M8 21h8m-4-4v4M22 3l-5 5m0-5l5 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 62. Screw — ScrewLu */
export function ScrewIcon({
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
        <path d="M10 9v10m4-6v2m2.5-4.5L5.706 21.294A2.4 2.4 0 0 1 4.002 22H2.5a.5.5 0 0 1-.5-.5v-1.502a2.4 2.4 0 0 1 .706-1.704L13.5 7.5m7.319 4.075a6 6 0 0 0 .969-5.162a.6.6 0 0 0-.981-.219l-.455.454a1.2 1.2 0 0 1-1.704 0l-1.296-1.296a1.2 1.2 0 0 1 0-1.704l.454-.453a.595.595 0 0 0-.219-.98a6 6 0 0 0-5.162.967a2 2 0 0 0-.222 3.019l5.596 5.597a2 2 0 0 0 3.02-.222M6 13v8" />
      </motion.g>
    </IconSvg>
  );
}

/* 63. Screwdriver — ScrewdriverLu */
export function ScrewdriverIcon({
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
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? -12 : 0 }}
        transition={easeOut}
      >
        <path d="M17 7h2.75a1 1 0 0 0 .874-.515l1.25-2.253a1 1 0 0 0-.168-1.194l-.75-.747a1 1 0 0 0-1.041-.233l-2.4 1.318A1 1 0 0 0 17 4.25zl-5 5" />
        <path d="M9.648 11.351a1.2 1.2 0 0 1 1.703 0l1.295 1.297a1.2 1.2 0 0 1 0 1.704l-.312.312c-.264.264-.605.43-.94.595a2.5 2.5 0 0 0-1.135 1.136c-.166.335-.332.677-.597.94L5.623 21.38a2.1 2.1 0 0 1-3.462-2.312a2.1 2.1 0 0 1 .46-.688l4.04-4.042c.264-.265.607-.432.943-.597a2.5 2.5 0 0 0 1.136-1.137c.166-.337.333-.68.598-.945z" />
      </motion.g>
    </IconSvg>
  );
}

/* 64. Scroll — ScrollLu */
export function ScrollIcon({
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
        <path d="M19 17V5a2 2 0 0 0-2-2H4" />
        <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
      </motion.g>
    </IconSvg>
  );
}

/* 65. SearchCheck — SearchCheckLu */
export function SearchCheckIcon({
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
        <path d="m8 11l2 2l4-4" />
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21l-4.3-4.3" />
      </motion.g>
    </IconSvg>
  );
}

/* 66. SearchCode — SearchCodeLu */
export function SearchCodeIcon({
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
        <path d="m13 13.5l2-2.5l-2-2.5M21 21l-4.3-4.3M9 8.5L7 11l2 2.5" />
        <circle cx="11" cy="11" r="8" />
      </motion.g>
    </IconSvg>
  );
}

/* 67. SearchExclamationPoint — SearchExclamationPointLu */
export function SearchExclamationPointIcon({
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
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21l-4.3-4.3M11 7v4m0 4h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 68. SearchPlus — SearchPlusLu */
export function SearchPlusIcon({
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
        <path d="M15 6h6m-3-3v6m.766 3.926a8 8 0 1 1-6.519-9.828M21 21l-4.34-4.34" />
      </motion.g>
    </IconSvg>
  );
}

/* 69. SearchSlash — SearchSlashLu */
export function SearchSlashIcon({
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
        <path d="m13.5 8.5l-5 5" />
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21l-4.3-4.3" />
      </motion.g>
    </IconSvg>
  );
}

/* 70. SearchSparkles — SearchSparklesLu */
export function SearchSparklesIcon({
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
        <path d="M14 3h2m-1-1v2m3.419 10A8 8 0 1 1 10 3.062M19 6v4m2 11l-4.34-4.34M21 8h-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 71. SearchX — SearchXLu */
export function SearchXIcon({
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
        <path d="m13.5 8.5l-5 5m0-5l5 5" />
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21l-4.3-4.3" />
      </motion.g>
    </IconSvg>
  );
}

/* 72. SendHorizontal — SendHorizontalLu */
export function SendHorizontalIcon({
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
        <path d="M22 12H6M3.1 5.43a1 1 0 0 1 1.28-1.35l17 7a1 1 0 0 1 0 1.84l-17 7a1 1 0 0 1-1.28-1.35l2.5-5.28a3 3 0 0 0 0-2.58z" />
      </motion.g>
    </IconSvg>
  );
}

/* 73. SendToBack — SendToBackLu */
export function SendToBackIcon({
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
        <rect width="8" height="8" x="14" y="14" rx="2" />
        <rect width="8" height="8" x="2" y="2" rx="2" />
        <path d="M7 14v1a2 2 0 0 0 2 2h1m4-10h1a2 2 0 0 1 2 2v1" />
      </motion.g>
    </IconSvg>
  );
}

/* 74. SeparatorHorizontal — SeparatorHorizontalLu */
export function SeparatorHorizontalIcon({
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
        <path d="m16 16l-4 4l-4-4m-5-4h18M8 8l4-4l4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 75. SeparatorVertical — SeparatorVerticalLu */
export function SeparatorVerticalIcon({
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
        <path d="M12 3v18m4-5l4-4l-4-4M8 8l-4 4l4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 76. ServerCog — ServerCogLu */
export function ServerCogIcon({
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
        <path d="m10.852 14.772l-.383.923m2.679-.923a3 3 0 1 0-2.296-5.544l-.383-.923m2.679.923l.383-.923" />
        <path d="m13.53 15.696l-.382-.924a3 3 0 1 1-2.296-5.544m3.92 1.624l.923-.383m-.923 2.679l.923.383" />
        <path d="M4.5 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-.5m-15 4H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-.5M6 18h.01M6 6h.01m3.218 4.852l-.923-.383m.923 2.679l-.923.383" />
      </motion.g>
    </IconSvg>
  );
}

/* 77. ServerCrash — ServerCrashLu */
export function ServerCrashIcon({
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
        <path d="M6 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M6 14H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-2M6 6h.01M6 18h.01" />
        <path d="m13 6l-4 6h6l-4 6" />
      </motion.g>
    </IconSvg>
  );
}

/* 78. ServerNas — ServerNasLu */
export function ServerNasIcon({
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
        <path d="M10 16V8m4 8V8m4 8V8M6 12h.01M6 16h.01" />
        <rect width="20" height="16" x="2" y="4" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 79. ServerPlus — ServerPlusLu */
export function ServerPlusIcon({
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
        <path d="M12.5 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2m-6 6h6m-3-3v6m3 3v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h8.5M6 18h.01M6 6h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 80. Settings2 — Settings2Lu */
export function Settings2Icon({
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
        <path d="M14 17H5M19 7h-9" />
        <circle cx="17" cy="17" r="3" />
        <circle cx="7" cy="7" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 81. Shapes — ShapesLu */
export function ShapesIcon({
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
        <path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z" />
        <rect width="7" height="7" x="3" y="14" rx="1" />
        <circle cx="17.5" cy="17.5" r="3.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 82. Share2 — Share2Lu */
export function Share2Icon({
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
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <path d="m8.59 13.51l6.83 3.98m-.01-10.98l-6.82 3.98" />
      </motion.g>
    </IconSvg>
  );
}

/* 83. Sheet — SheetLu */
export function SheetIcon({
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
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
        <path d="M3 9h18M3 15h18M9 9v12m6-12v12" />
      </motion.g>
    </IconSvg>
  );
}

/* 84. Shell — ShellLu */
export function ShellIcon({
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
        <path d="M14 11a2 2 0 1 1-4 0a4 4 0 0 1 8 0a6 6 0 0 1-12 0a8 8 0 0 1 16 0a10 10 0 1 1-20 0a11.93 11.93 0 0 1 2.42-7.22a2 2 0 1 1 3.16 2.44" />
      </motion.g>
    </IconSvg>
  );
}

/* 85. ShelvingUnit — ShelvingUnitLu */
export function ShelvingUnitIcon({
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
        <path d="M12 12V9a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3m8 8v-3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3m8 2V2M4 12h16M4 20h16M4 2v20M4 4h16" />
      </motion.g>
    </IconSvg>
  );
}

/* 86. ShieldBan — ShieldBanLu */
export function ShieldBanIcon({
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
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zM4.243 5.21l14.39 12.472" />
      </motion.g>
    </IconSvg>
  );
}

/* 87. ShieldCogCorner — ShieldCogCornerLu */
export function ShieldCogCornerIcon({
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
        <path d="M11 22c-3.806-1.45-7-3.966-7-9V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v4m-5.077 6.547L14 16.164m.923 2.679l-.923.383m2.547-4.303L16.164 14m.383 6.467l-.383.924m2.679-6.468l.383-.923m-.001 7.391l-.382-.924m1.624-3.92l.923-.383m-.923 2.679l.923.383" />
        <circle cx="17.695" cy="17.695" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 88. ShieldCog — ShieldCogLu */
export function ShieldCogIcon({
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
        <path d="m10.929 14.467l-.383.924m.383-6.468L10.546 8m2.679.923L13.608 8m-.001 7.391l-.382-.924m1.624-3.92l.923-.383m-.923 2.679l.923.383M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zM9.305 10.547l-.923-.383m.923 2.679l-.923.383" />
        <circle cx="12.077" cy="11.695" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 89. ShieldEllipsis — ShieldEllipsisLu */
export function ShieldEllipsisIcon({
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
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zM8 12h.01M12 12h.01M16 12h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 90. ShieldHalf — ShieldHalfLu */
export function ShieldHalfIcon({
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
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zm-8 9V2" />
      </motion.g>
    </IconSvg>
  );
}

/* 91. ShieldHouse — ShieldHouseLu */
export function ShieldHouseIcon({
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
        <path d="M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1zm3 0v-3" />
        <path d="M20 10.418V6a1 1 0 0 0-1-1c-2 0-4.49-1.19-6.24-2.72a1.17 1.17 0 0 0-1.52 0C9.5 3.8 7 5 5 5a1 1 0 0 0-1 1v7c0 4.602 2.67 7.1 6.037 8.603" />
      </motion.g>
    </IconSvg>
  );
}

/* 92. ShieldKeyhole — ShieldKeyholeLu */
export function ShieldKeyholeIcon({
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
        <path d="M12 13v3m8-3c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <circle cx="12" cy="11" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 93. ShieldMinus — ShieldMinusLu */
export function ShieldMinusIcon({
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
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zM9 12h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 94. ShieldOff — ShieldOffLu */
export function ShieldOffIcon({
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
        <path d="m2 2l20 20M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71M9.309 3.652A12.3 12.3 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a10 10 0 0 1-.08 1.264" />
      </motion.g>
    </IconSvg>
  );
}

/* 95. ShieldPlus — ShieldPlusLu */
export function ShieldPlusIcon({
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
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zM9 12h6m-3-3v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 96. ShieldQuestionMark — ShieldQuestionMarkLu */
export function ShieldQuestionMarkIcon({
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
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5m0 4h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 97. ShieldUser — ShieldUserLu */
export function ShieldUserIcon({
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
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path d="M6.376 18.91a6 6 0 0 1 11.249.003" />
        <circle cx="12" cy="11" r="4" />
      </motion.g>
    </IconSvg>
  );
}

/* 98. ShieldX — ShieldXLu */
export function ShieldXIcon({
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
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zm-5.5-3.5l-5 5m0-5l5 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 99. ShipCargo — ShipCargoLu */
export function ShipCargoIcon({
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
        <path d="M12 15v-3m0-10v2m4.5 8V9a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h1a1 1 0 0 1 1 1v3" />
        <path d="M19.38 19c1.076-1.815 1.636-4.89 1.628-6.008a1 1 0 0 0-1-.992H3.984a1 1 0 0 0-1 .984c-.03 1.86.97 5.621 2.826 7.776" />
        <path d="M2 20c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1" />
      </motion.g>
    </IconSvg>
  );
}

/* 100. ShipWheel — ShipWheelLu */
export function ShipWheelIcon({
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
        <circle cx="12" cy="12" r="8" />
        <path d="M12 2v7.5M19 5l-5.23 5.23M22 12h-7.5m4.5 7l-5.23-5.23M12 14.5V22m-1.77-8.23L5 19m4.5-7H2m8.23-1.77L5 5" />
        <circle cx="12" cy="12" r="2.5" />
      </motion.g>
    </IconSvg>
  );
}

export const ANIMATED_BATCH_4C_ITEMS: AnimatedBatch4CItem[] = [
  {
    id: "redo-dot",
    label: "Redo Dot",
    componentName: "RedoDotIcon",
    motionSpec: "Glides right +2.0px along direction",
    category: "Batch 4C",
    Icon: RedoDotIcon,
  },
  {
    id: "redo",
    label: "Redo",
    componentName: "RedoIcon",
    motionSpec: "Glides right +2.0px along direction",
    category: "Batch 4C",
    Icon: RedoIcon,
  },
  {
    id: "refresh-ccw",
    label: "Refresh Ccw",
    componentName: "RefreshCcwIcon",
    motionSpec: "Counter-clockwise 120° detent around center",
    category: "Batch 4C",
    Icon: RefreshCcwIcon,
  },
  {
    id: "refresh-cw-off",
    label: "Refresh Cw Off",
    componentName: "RefreshCwOffIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4C",
    Icon: RefreshCwOffIcon,
  },
  {
    id: "refrigerator",
    label: "Refrigerator",
    componentName: "RefrigeratorIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: RefrigeratorIcon,
  },
  {
    id: "regex",
    label: "Regex",
    componentName: "RegexIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: RegexIcon,
  },
  {
    id: "remove-formatting",
    label: "Remove Formatting",
    componentName: "RemoveFormattingIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: RemoveFormattingIcon,
  },
  {
    id: "repeat1",
    label: "Repeat 1",
    componentName: "Repeat1Icon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: Repeat1Icon,
  },
  {
    id: "repeat2",
    label: "Repeat 2",
    componentName: "Repeat2Icon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: Repeat2Icon,
  },
  {
    id: "repeat-off",
    label: "Repeat Off",
    componentName: "RepeatOffIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4C",
    Icon: RepeatOffIcon,
  },
  {
    id: "replace-all",
    label: "Replace All",
    componentName: "ReplaceAllIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: ReplaceAllIcon,
  },
  {
    id: "reply-all",
    label: "Reply All",
    componentName: "ReplyAllIcon",
    motionSpec: "Glides left -2.0px along reply vector",
    category: "Batch 4C",
    Icon: ReplyAllIcon,
  },
  {
    id: "ribbon",
    label: "Ribbon",
    componentName: "RibbonIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: RibbonIcon,
  },
  {
    id: "road",
    label: "Road",
    componentName: "RoadIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: RoadIcon,
  },
  {
    id: "robot-arm",
    label: "Robot Arm",
    componentName: "RobotArmIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: RobotArmIcon,
  },
  {
    id: "robot-vacuum",
    label: "Robot Vacuum",
    componentName: "RobotVacuumIcon",
    motionSpec: "Smooth horizontal glide +2.0px",
    category: "Batch 4C",
    Icon: RobotVacuumIcon,
  },
  {
    id: "rocket",
    label: "Rocket",
    componentName: "RocketIcon",
    motionSpec: "Launches diagonally (+1.8px, -1.8px)",
    category: "Batch 4C",
    Icon: RocketIcon,
  },
  {
    id: "roller-coaster",
    label: "Roller Coaster",
    componentName: "RollerCoasterIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: RollerCoasterIcon,
  },
  {
    id: "rose",
    label: "Rose",
    componentName: "RoseIcon",
    motionSpec: "Restrained cohesive pulse 1.07× around center",
    category: "Batch 4C",
    Icon: RoseIcon,
  },
  {
    id: "rotate3d",
    label: "Rotate 3d",
    componentName: "Rotate3dIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: Rotate3dIcon,
  },
  {
    id: "rotate-ccw-clock",
    label: "Rotate Ccw Clock",
    componentName: "RotateCcwClockIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: RotateCcwClockIcon,
  },
  {
    id: "rotate-ccw-key",
    label: "Rotate Ccw Key",
    componentName: "RotateCcwKeyIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: RotateCcwKeyIcon,
  },
  {
    id: "rotate-ccw-square",
    label: "Rotate Ccw Square",
    componentName: "RotateCcwSquareIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: RotateCcwSquareIcon,
  },
  {
    id: "rotate-cw-clock",
    label: "Rotate Cw Clock",
    componentName: "RotateCwClockIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: RotateCwClockIcon,
  },
  {
    id: "rotate-cw-square",
    label: "Rotate Cw Square",
    componentName: "RotateCwSquareIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: RotateCwSquareIcon,
  },
  {
    id: "route-arrow-right",
    label: "Route Arrow Right",
    componentName: "RouteArrowRightIcon",
    motionSpec: "Glides right +2.0px along direction",
    category: "Batch 4C",
    Icon: RouteArrowRightIcon,
  },
  {
    id: "route-off",
    label: "Route Off",
    componentName: "RouteOffIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4C",
    Icon: RouteOffIcon,
  },
  {
    id: "router",
    label: "Router",
    componentName: "RouterIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: RouterIcon,
  },
  {
    id: "rows2-plus-bottom",
    label: "Rows 2 Plus Bottom",
    componentName: "Rows2PlusBottomIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: Rows2PlusBottomIcon,
  },
  {
    id: "rows2-plus-top",
    label: "Rows 2 Plus Top",
    componentName: "Rows2PlusTopIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: Rows2PlusTopIcon,
  },
  {
    id: "rows4",
    label: "Rows 4",
    componentName: "Rows4Icon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: Rows4Icon,
  },
  {
    id: "rugby-ball",
    label: "Rugby Ball",
    componentName: "RugbyBallIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: RugbyBallIcon,
  },
  {
    id: "ruler-dimension-line",
    label: "Ruler Dimension Line",
    componentName: "RulerDimensionLineIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: RulerDimensionLineIcon,
  },
  {
    id: "ruler",
    label: "Ruler",
    componentName: "RulerIcon",
    motionSpec: "Unified tilt -12° around center pivot",
    category: "Batch 4C",
    Icon: RulerIcon,
  },
  {
    id: "russian-ruble",
    label: "Russian Ruble",
    componentName: "RussianRubleIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: RussianRubleIcon,
  },
  {
    id: "sailboat",
    label: "Sailboat",
    componentName: "SailboatIcon",
    motionSpec: "Smooth horizontal glide +2.0px",
    category: "Batch 4C",
    Icon: SailboatIcon,
  },
  {
    id: "salad",
    label: "Salad",
    componentName: "SaladIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: SaladIcon,
  },
  {
    id: "satellite-dish",
    label: "Satellite Dish",
    componentName: "SatelliteDishIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: SatelliteDishIcon,
  },
  {
    id: "satellite",
    label: "Satellite",
    componentName: "SatelliteIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: SatelliteIcon,
  },
  {
    id: "saudi-riyal",
    label: "Saudi Riyal",
    componentName: "SaudiRiyalIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: SaudiRiyalIcon,
  },
  {
    id: "save-all",
    label: "Save All",
    componentName: "SaveAllIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: SaveAllIcon,
  },
  {
    id: "save-check",
    label: "Save Check",
    componentName: "SaveCheckIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4C",
    Icon: SaveCheckIcon,
  },
  {
    id: "save-off",
    label: "Save Off",
    componentName: "SaveOffIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4C",
    Icon: SaveOffIcon,
  },
  {
    id: "save-pen",
    label: "Save Pen",
    componentName: "SavePenIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: SavePenIcon,
  },
  {
    id: "scale3d",
    label: "Scale 3d",
    componentName: "Scale3dIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: Scale3dIcon,
  },
  {
    id: "scale",
    label: "Scale",
    componentName: "ScaleIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: ScaleIcon,
  },
  {
    id: "scaling",
    label: "Scaling",
    componentName: "ScalingIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: ScalingIcon,
  },
  {
    id: "scan-barcode",
    label: "Scan Barcode",
    componentName: "ScanBarcodeIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: ScanBarcodeIcon,
  },
  {
    id: "scan-box",
    label: "Scan Box",
    componentName: "ScanBoxIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: ScanBoxIcon,
  },
  {
    id: "scan-eye",
    label: "Scan Eye",
    componentName: "ScanEyeIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: ScanEyeIcon,
  },
  {
    id: "scan-face",
    label: "Scan Face",
    componentName: "ScanFaceIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: ScanFaceIcon,
  },
  {
    id: "scan-line",
    label: "Scan Line",
    componentName: "ScanLineIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: ScanLineIcon,
  },
  {
    id: "scan-qr-code",
    label: "Scan Qr Code",
    componentName: "ScanQrCodeIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: ScanQrCodeIcon,
  },
  {
    id: "scan-search",
    label: "Scan Search",
    componentName: "ScanSearchIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: ScanSearchIcon,
  },
  {
    id: "scan-square",
    label: "Scan Square",
    componentName: "ScanSquareIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: ScanSquareIcon,
  },
  {
    id: "scan-text",
    label: "Scan Text",
    componentName: "ScanTextIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: ScanTextIcon,
  },
  {
    id: "school",
    label: "School",
    componentName: "SchoolIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: SchoolIcon,
  },
  {
    id: "scissors-line-dashed",
    label: "Scissors Line Dashed",
    componentName: "ScissorsLineDashedIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: ScissorsLineDashedIcon,
  },
  {
    id: "scratch-blocks",
    label: "Scratch Blocks",
    componentName: "ScratchBlocksIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: ScratchBlocksIcon,
  },
  {
    id: "screen-share",
    label: "Screen Share",
    componentName: "ScreenShareIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: ScreenShareIcon,
  },
  {
    id: "screen-share-off",
    label: "Screen Share Off",
    componentName: "ScreenShareOffIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4C",
    Icon: ScreenShareOffIcon,
  },
  {
    id: "screw",
    label: "Screw",
    componentName: "ScrewIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: ScrewIcon,
  },
  {
    id: "screwdriver",
    label: "Screwdriver",
    componentName: "ScrewdriverIcon",
    motionSpec: "Unified tilt -12° around center pivot",
    category: "Batch 4C",
    Icon: ScrewdriverIcon,
  },
  {
    id: "scroll",
    label: "Scroll",
    componentName: "ScrollIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: ScrollIcon,
  },
  {
    id: "search-check",
    label: "Search Check",
    componentName: "SearchCheckIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4C",
    Icon: SearchCheckIcon,
  },
  {
    id: "search-code",
    label: "Search Code",
    componentName: "SearchCodeIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: SearchCodeIcon,
  },
  {
    id: "search-exclamation-point",
    label: "Search Exclamation Point",
    componentName: "SearchExclamationPointIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4C",
    Icon: SearchExclamationPointIcon,
  },
  {
    id: "search-plus",
    label: "Search Plus",
    componentName: "SearchPlusIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4C",
    Icon: SearchPlusIcon,
  },
  {
    id: "search-slash",
    label: "Search Slash",
    componentName: "SearchSlashIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: SearchSlashIcon,
  },
  {
    id: "search-sparkles",
    label: "Search Sparkles",
    componentName: "SearchSparklesIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: SearchSparklesIcon,
  },
  {
    id: "search-x",
    label: "Search X",
    componentName: "SearchXIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4C",
    Icon: SearchXIcon,
  },
  {
    id: "send-horizontal",
    label: "Send Horizontal",
    componentName: "SendHorizontalIcon",
    motionSpec: "Glides right +2.0px along direction",
    category: "Batch 4C",
    Icon: SendHorizontalIcon,
  },
  {
    id: "send-to-back",
    label: "Send To Back",
    componentName: "SendToBackIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: SendToBackIcon,
  },
  {
    id: "separator-horizontal",
    label: "Separator Horizontal",
    componentName: "SeparatorHorizontalIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: SeparatorHorizontalIcon,
  },
  {
    id: "separator-vertical",
    label: "Separator Vertical",
    componentName: "SeparatorVerticalIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: SeparatorVerticalIcon,
  },
  {
    id: "server-cog",
    label: "Server Cog",
    componentName: "ServerCogIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: ServerCogIcon,
  },
  {
    id: "server-crash",
    label: "Server Crash",
    componentName: "ServerCrashIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4C",
    Icon: ServerCrashIcon,
  },
  {
    id: "server-nas",
    label: "Server Nas",
    componentName: "ServerNasIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: ServerNasIcon,
  },
  {
    id: "server-plus",
    label: "Server Plus",
    componentName: "ServerPlusIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4C",
    Icon: ServerPlusIcon,
  },
  {
    id: "settings2",
    label: "Settings 2",
    componentName: "Settings2Icon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: Settings2Icon,
  },
  {
    id: "shapes",
    label: "Shapes",
    componentName: "ShapesIcon",
    motionSpec: "Restrained cohesive pulse 1.07× around center",
    category: "Batch 4C",
    Icon: ShapesIcon,
  },
  {
    id: "share2",
    label: "Share 2",
    componentName: "Share2Icon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: Share2Icon,
  },
  {
    id: "sheet",
    label: "Sheet",
    componentName: "SheetIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: SheetIcon,
  },
  {
    id: "shell",
    label: "Shell",
    componentName: "ShellIcon",
    motionSpec: "Restrained cohesive pulse 1.07× around center",
    category: "Batch 4C",
    Icon: ShellIcon,
  },
  {
    id: "shelving-unit",
    label: "Shelving Unit",
    componentName: "ShelvingUnitIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4C",
    Icon: ShelvingUnitIcon,
  },
  {
    id: "shield-ban",
    label: "Shield Ban",
    componentName: "ShieldBanIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4C",
    Icon: ShieldBanIcon,
  },
  {
    id: "shield-cog-corner",
    label: "Shield Cog Corner",
    componentName: "ShieldCogCornerIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: ShieldCogCornerIcon,
  },
  {
    id: "shield-cog",
    label: "Shield Cog",
    componentName: "ShieldCogIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: ShieldCogIcon,
  },
  {
    id: "shield-ellipsis",
    label: "Shield Ellipsis",
    componentName: "ShieldEllipsisIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4C",
    Icon: ShieldEllipsisIcon,
  },
  {
    id: "shield-half",
    label: "Shield Half",
    componentName: "ShieldHalfIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4C",
    Icon: ShieldHalfIcon,
  },
  {
    id: "shield-house",
    label: "Shield House",
    componentName: "ShieldHouseIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: ShieldHouseIcon,
  },
  {
    id: "shield-keyhole",
    label: "Shield Keyhole",
    componentName: "ShieldKeyholeIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: ShieldKeyholeIcon,
  },
  {
    id: "shield-minus",
    label: "Shield Minus",
    componentName: "ShieldMinusIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4C",
    Icon: ShieldMinusIcon,
  },
  {
    id: "shield-off",
    label: "Shield Off",
    componentName: "ShieldOffIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4C",
    Icon: ShieldOffIcon,
  },
  {
    id: "shield-plus",
    label: "Shield Plus",
    componentName: "ShieldPlusIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4C",
    Icon: ShieldPlusIcon,
  },
  {
    id: "shield-question-mark",
    label: "Shield Question Mark",
    componentName: "ShieldQuestionMarkIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4C",
    Icon: ShieldQuestionMarkIcon,
  },
  {
    id: "shield-user",
    label: "Shield User",
    componentName: "ShieldUserIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4C",
    Icon: ShieldUserIcon,
  },
  {
    id: "shield-x",
    label: "Shield X",
    componentName: "ShieldXIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4C",
    Icon: ShieldXIcon,
  },
  {
    id: "ship-cargo",
    label: "Ship Cargo",
    componentName: "ShipCargoIcon",
    motionSpec: "Smooth horizontal glide +2.0px",
    category: "Batch 4C",
    Icon: ShipCargoIcon,
  },
  {
    id: "ship-wheel",
    label: "Ship Wheel",
    componentName: "ShipWheelIcon",
    motionSpec: "Wheel turns 45° detent around center",
    category: "Batch 4C",
    Icon: ShipWheelIcon,
  },
];
