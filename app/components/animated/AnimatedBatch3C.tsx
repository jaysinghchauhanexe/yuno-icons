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

export interface AnimatedBatch3CItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 3C";
  Icon: ComponentType<AnimatedIconProps>;
}

/* 1. BowArrow — BowArrowLu */
export function BowArrowIcon({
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
        <path d="M17 3h4v4m-2.425 4.082a13 13 0 0 1 1.048 9.027a1.17 1.17 0 0 1-1.914.597L14 17m-7-7L3.29 6.29a1.17 1.17 0 0 1 .6-1.91a13 13 0 0 1 9.03 1.05M7 14a1.7 1.7 0 0 0-1.207.5l-2.646 2.646A.5.5 0 0 0 3.5 18H5a1 1 0 0 1 1 1v1.5a.5.5 0 0 0 .854.354L9.5 18.207A1.7 1.7 0 0 0 10 17v-2a1 1 0 0 0-1-1zm2.707.293L21 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 2. BowlChopsticks — BowlChopsticksLu */
export function BowlChopsticksIcon({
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
        <path d="m14 12l4-9m4 2l-4 7M4 12a1 1 0 0 0-.99 1.133A9 9 0 0 0 12 21a9 9 0 0 0 8.99-7.867A1 1 0 0 0 20 12zm1-.05a3.5 3.5 0 1 1 5 0M7 21h10" />
      </motion.g>
    </IconSvg>
  );
}

/* 3. Bowling — BowlingLu */
export function BowlingIcon({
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
        <path d="M10 14h.01m1.08-7.93a8 8 0 1 0 .32 15.81M15 5c0 1.5 1 2 1 4s-2 4-2 7c0 3.057 1.11 4.945 1.633 5.666a.85.85 0 0 0 .696.334h3.257a.85.85 0 0 0 .68-.315C20.812 20.98 22 19.084 22 16c0-3-2-5-2-7s1-2.5 1-4a3 3 0 0 0-6 0m1 4h4M6 13h.01M9 10h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 4. Box — BoxLu */
export function BoxIcon({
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
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7l8.7 5l8.7-5M12 22V12" />
      </motion.g>
    </IconSvg>
  );
}

/* 5. Boxes — BoxesLu */
export function BoxesIcon({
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
        <path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3zM7 16.5l-4.74-2.85M7 16.5l5-3m-5 3v5.17m5-8.17V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5zm5 3l-5-3m5 3l4.74-2.85M17 16.5v5.17" />
        <path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3l5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0zM12 8L7.26 5.15M12 8l4.74-2.85M12 13.5V8" />
      </motion.g>
    </IconSvg>
  );
}

/* 6. BoxesLinked — BoxesLinkedLu */
export function BoxesLinkedIcon({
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
        <path d="M14 6h2a2 2 0 0 1 2 2v5m-3.79 2.202L18 17.4V22" />
        <path d="M14.796 14.611A1.6 1.6 0 0 0 14 15.995v3.013a1.6 1.6 0 0 0 .797 1.384l2.4 1.392a1.6 1.6 0 0 0 1.606 0l2.4-1.392A1.6 1.6 0 0 0 22 19.008v-3.013a1.6 1.6 0 0 0-.796-1.384l-2.4-1.394a1.6 1.6 0 0 0-1.514-.051zM18 17.4l3.79-2.198m-19.58-11L6 6.4V16a2 2 0 0 0 2 2h2" />
        <path d="M2.796 3.611A1.6 1.6 0 0 0 2 4.995v3.013a1.6 1.6 0 0 0 .797 1.384l2.4 1.392a1.6 1.6 0 0 0 1.606 0l2.4-1.392A1.6 1.6 0 0 0 10 8.008V4.995a1.6 1.6 0 0 0-.796-1.384l-2.4-1.394a1.6 1.6 0 0 0-1.514-.052zM6 6.4l3.79-2.198" />
      </motion.g>
    </IconSvg>
  );
}

/* 7. BoxingGlove — BoxingGloveLu */
export function BoxingGloveIcon({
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
        <path d="M12 17h3M5 7a2 2 0 0 0-2 2v2.5a5.5 5.5 0 0 0 4.1 5.32c.501.132.9.554.9 1.072V20a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-2a1 1 0 0 1 .293-.707C20.293 16.293 21 14 21 12V7a5 5 0 0 0-5-5h-4a5 5 0 0 0-5 5zm2 0v4" />
      </motion.g>
    </IconSvg>
  );
}

/* 8. BracesSigma — BracesSigmaLu */
export function BracesSigmaIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M15 9a1 1 0 0 0-.999-1H9.499a.5.5 0 0 0-.416.777l1.774 2.67a1 1 0 0 1 0 1.107l-1.774 2.67a.5.5 0 0 0 .416.776h4.602a.9.9 0 0 0 .9-.9M17 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1M7 3H6a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2a2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 9. Brain — BrainLu */
export function BrainIcon({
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
        <path d="M12 18V5m3 8a4.17 4.17 0 0 1-3-4a4.17 4.17 0 0 1-3 4m8.707-6.706A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294" />
        <path d="M17.996 5.125a4 4 0 0 1 2.526 5.77" />
        <path d="M18 18a4 4 0 0 0 2-7.465" />
        <path d="M19.967 17.482a4 4 0 1 1-7.967.517a4 4 0 1 1-7.967-.517" />
        <path d="M6 18a4 4 0 0 1-2-7.465" />
        <path d="M6.004 5.125a4 4 0 0 0-2.526 5.77" />
      </motion.g>
    </IconSvg>
  );
}

/* 10. BrainCircuit — BrainCircuitLu */
export function BrainCircuitIcon({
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
        <path d="M12 13h4m-4 5h6a2 2 0 0 1 2 2v1M12 8h8m-8 1a4.17 4.17 0 0 1-3 4m7-5V5a2 2 0 0 1 2-2M6 18a4 4 0 0 1-2-7.465" />
        <path d="M6.004 5.125a4 4 0 0 0-2.526 5.77" />
        <path d="M6.294 6.294A3 3 0 1 1 12 5v13a4 4 0 1 1-7.967-.518" />
        <circle cx="16" cy="13" r=".5" fill="currentColor" />
        <circle cx="18" cy="3" r=".5" fill="currentColor" />
        <circle cx="20" cy="21" r=".5" fill="currentColor" />
        <circle cx="20" cy="8" r=".5" fill="currentColor" />
      </motion.g>
    </IconSvg>
  );
}

/* 11. BrainOff — BrainOffLu */
export function BrainOffIcon({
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
        <path d="M12 18v-6m0-7v1.344m5.707-.051A3 3 0 1 0 12 5a3 3 0 0 0-4.124-2.781" />
        <path d="M17.997 5.125a4 4 0 0 1 2.526 5.77m-.879 8.749A4 4 0 0 1 12 18a4 4 0 1 1-7.967-.517M2 2l20 20" />
        <path d="M20 10.536a4 4 0 0 1 1.533 5.34M3.477 10.895a4 4 0 0 1 1.876-5.542" />
        <path d="M6 18a4 4 0 0 1-2-7.464M9 13a4.17 4.17 0 0 0 2.166-1.5a4 4 0 0 0 .138-.196" />
      </motion.g>
    </IconSvg>
  );
}

/* 12. BrickWall — BrickWallLu */
export function BrickWallIcon({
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
        <path d="M12 9v6m4 0v6m0-18v6M3 15h18M3 9h18M8 15v6M8 3v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 13. BrickWallFire — BrickWallFireLu */
export function BrickWallFireIcon({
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
        <path d="M16 3v2.107M17 9c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 22 17a5 5 0 0 1-10 0c0-.3 0-.6.1-.9a2 2 0 1 0 3.3-2C13 11.5 16 9 17 9" />
        <path d="M21 8.274V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.938M3 15h5.253M3 9h8.228M8 15v6M8 3v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 14. BrickWallShield — BrickWallShieldLu */
export function BrickWallShieldIcon({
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
        <path d="M12 9v1.258M16 3v5.46m5 .658V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5.75" />
        <path d="M22 17.5c0 2.499-1.75 3.749-3.83 4.474a.5.5 0 0 1-.335-.005c-2.085-.72-3.835-1.97-3.835-4.47V14a.5.5 0 0 1 .5-.499c1 0 2.25-.6 3.12-1.36a.6.6 0 0 1 .76-.001c.875.765 2.12 1.36 3.12 1.36a.5.5 0 0 1 .5.5zM3 15h7M3 9h12.142M8 15v6M8 3v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 15. Bridge — BridgeLu */
export function BridgeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M10 9.728V16m4-6.272V16m4 4V4m4 7l-4-4A7.5 7.5 0 0 1 6 7l-4 4m20 5H2m4 4V4" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 16. BriefcaseBusiness — BriefcaseBusinessLu */
export function BriefcaseBusinessIcon({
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
        <path d="M12 12h.01M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2m14 7a18.15 18.15 0 0 1-20 0" />
        <rect width="20" height="14" x="2" y="6" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 17. BriefcaseConveyorBelt — BriefcaseConveyorBeltLu */
export function BriefcaseConveyorBeltIcon({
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
        <path d="M10 20v2m4-2v2m4-2v2m3-2H3m3 0v2m2-6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v12" />
        <rect width="16" height="10" x="4" y="6" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 18. BriefcasePlus — BriefcasePlusLu */
export function BriefcasePlusIcon({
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
        <path d="M13.354 20H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3.354" />
        <path d="M16 11.354V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16m8-3h6m-3-3v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 19. BringToFront — BringToFrontLu */
export function BringToFrontIcon({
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
        <rect width="8" height="8" x="8" y="8" rx="2" />
        <path d="M4 10a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2m4 16a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2" />
      </motion.g>
    </IconSvg>
  );
}

/* 20. Broccoli — BroccoliLu */
export function BroccoliIcon({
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
        <path d="M10 13a3 3 0 0 1-2.121-5.121" />
        <path d="M15.606 14.204c-3.5 1.5-5.899 4.503-8.899 7.503A1 1 0 0 1 6 22c-2 0-4-2-4-4a1 1 0 0 1 .293-.707c1.911-1.911 3.823-3.578 5.347-5.441" />
        <path d="M16.573 14.737A4 4 0 0 1 14 11" />
        <path d="M7.14 10.907a4 4 0 1 1 2.756-7.43A4 4 0 0 1 16.7 4.48a2 2 0 0 1 2.82 2.82a4 4 0 0 1 1.002 6.805a4 4 0 1 1-7.51 1.59" />
      </motion.g>
    </IconSvg>
  );
}

/* 21. Broom — BroomLu */
export function BroomIcon({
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
        <path d="M13.5 10.5L22 2m-7.266 11.841a2 2 0 0 0-.314-2.42L12.58 9.58a2 2 0 0 0-2.421-.314l-7.657 4.461A1 1 0 0 0 2.3 15.3l6.403 6.403a1 1 0 0 0 1.571-.204zM5 18l2-2m.699-5.3l5.602 5.601" />
      </motion.g>
    </IconSvg>
  );
}

/* 22. BroomSparkles — BroomSparklesLu */
export function BroomSparklesIcon({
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
        <path d="M11 2v2m1-1h-2m3.5 7.5L22 2m-7.266 11.841a2 2 0 0 0-.314-2.42L12.58 9.58a2 2 0 0 0-2.421-.314l-7.657 4.461A1 1 0 0 0 2.3 15.3l6.403 6.403a1 1 0 0 0 1.571-.204zM20 15v4m2-2h-4M4 4v4m1 10l2-2M6 6H2m5.699 4.7l5.602 5.601" />
      </motion.g>
    </IconSvg>
  );
}

/* 23. Brush — BrushLu */
export function BrushIcon({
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
        <path d="m11 10l3 3m-7.5 8A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z" />
        <path d="M9.969 17.031L21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031" />
      </motion.g>
    </IconSvg>
  );
}

/* 24. BrushCleaning — BrushCleaningLu */
export function BrushCleaningIcon({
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
        <path d="m16 22l-1-4m4-4a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2h-3a1 1 0 0 1-1-1V4a2 2 0 0 0-4 0v5a1 1 0 0 1-1 1H6a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1" />
        <path d="M19 14H5l-1.973 6.767A1 1 0 0 0 4 22h16a1 1 0 0 0 .973-1.233zM8 22l1-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 25. BugOff — BugOffLu */
export function BugOffIcon({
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
        <path d="M12 20v-8m.656-5H14a4 4 0 0 1 4 4v1.344M14.12 3.88L16 2m1.123 15.123A6 6 0 0 1 6 14v-3a4 4 0 0 1 1.72-3.287M2 2l20 20" />
        <path d="M21 5a4 4 0 0 1-3.55 3.97M22 13h-3.344M3 21a4 4 0 0 1 3.81-4M3 5a4 4 0 0 0 3.55 3.97M6 13H2M8 2l1.88 1.88m-.168.18A3 3 0 0 1 15 6v1.13" />
      </motion.g>
    </IconSvg>
  );
}

/* 26. BugPlay — BugPlayLu */
export function BugPlayIcon({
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
        <path d="M14.12 3.88L16 2m2 9.204V11a4 4 0 0 0-4-4h-4a4 4 0 0 0-4 4v3a6 6 0 0 0 6 6v-9" />
        <path d="M21 5a4 4 0 0 1-3.55 3.97m3.583 8.47a.65.65 0 0 1 0 1.12l-4.065 2.352a.65.65 0 0 1-.968-.56v-4.704a.65.65 0 0 1 .967-.56zM3 21a4 4 0 0 1 3.81-4M3 5a4 4 0 0 0 3.55 3.97M6 13H2M8 2l1.88 1.88M9 7.13V6a3 3 0 0 1 6 0v1.13" />
      </motion.g>
    </IconSvg>
  );
}

/* 27. BugStop — BugStopLu */
export function BugStopIcon({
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
        <path d="M14.12 3.88L16 2m2 9a4 4 0 0 0-4-4h-4a4 4 0 0 0-4 4v3a6 6 0 0 0 6 6v-9" />
        <path d="M21 5a4 4 0 0 1-3.55 3.97M3 21a4 4 0 0 1 3.81-4M3 5a4 4 0 0 0 3.55 3.97M6 13H2M8 2l1.88 1.88M9 7.13V6a3 3 0 0 1 6 0v1.13" />
        <rect width="6" height="6" x="16" y="15" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 28. BugX — BugXLu */
export function BugXIcon({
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
        <path d="M12 11v9a6 6 0 0 1-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v1.537M14.12 3.88L16 2m0 19l5-5m0 5l-5-5" />
        <path d="M21 5a4 4 0 0 1-3.55 3.97M3 21a4 4 0 0 1 3.81-4M3 5a4 4 0 0 0 3.55 3.97M6 13H2M8 2l1.88 1.88M9 7.13V6a3 3 0 0 1 6 0v1.13" />
      </motion.g>
    </IconSvg>
  );
}

/* 29. Building — BuildingLu */
export function BuildingIcon({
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
        <path d="M12 10h.01M12 14h.01M12 6h.01M16 10h.01M16 14h.01M16 6h.01M8 10h.01M8 14h.01M8 6h.01M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
        <rect width="16" height="20" x="4" y="2" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 30. BuildingComplex — BuildingComplexLu */
export function BuildingComplexIcon({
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
        <path d="M10 12h4m-4-4h4m0 13v-3a2 2 0 0 0-4 0v3" />
        <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" />
        <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
      </motion.g>
    </IconSvg>
  );
}

/* 31. BuildingComplexPlus — BuildingComplexPlusLu */
export function BuildingComplexPlusIcon({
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
        <path d="M10 12h4m-4 9v-3a2 2 0 0 1 3.05-1.702M10 8h4m2 11h6M18 7h2a2 2 0 0 1 2 2v4.355M19 16v6" />
        <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8.535" />
        <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v7.126" />
      </motion.g>
    </IconSvg>
  );
}

/* 32. BusFront — BusFrontLu */
export function BusFrontIcon({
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
        <path d="M4 6L2 7m8-1h4m8 1l-2-1" />
        <rect width="16" height="16" x="4" y="3" rx="2" />
        <path d="M4 11h16M8 15h.01M16 15h.01M6 19v2m12 0v-2" />
      </motion.g>
    </IconSvg>
  );
}

/* 33. Cable — CableLu */
export function CableIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1zm0 2v-2" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
      <motion.path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10m16 11v-2M3 5V3" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
      <motion.path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2zm3-5V3" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 34. CableCar — CableCarLu */
export function CableCarIcon({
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
        <path d="M10 3h.01M14 2h.01M2 9l20-5m-10 8V6.5" />
        <rect width="16" height="10" x="4" y="12" rx="3" />
        <path d="M9 12v5m6-5v5M4 17h16" />
      </motion.g>
    </IconSvg>
  );
}

/* 35. Cake — CakeLu */
export function CakeIcon({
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
        <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" />
        <path d="M4 16s.5-1 2-1s2.5 2 4 2s2.5-2 4-2s2.5 2 4 2s2-1 2-1M2 21h20M7 8v3m5-3v3m5-3v3M7 4h.01M12 4h.01M17 4h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 36. CakeSlice — CakeSliceLu */
export function CakeSliceIcon({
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
        <path d="M16 13H3m13 4H3m4.2-9.1l-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6" />
        <circle cx="9" cy="7" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 37. Calculator — CalculatorLu */
export function CalculatorIcon({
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
        <rect width="16" height="20" x="4" y="2" rx="2" />
        <path d="M8 6h8m0 8v4m0-8h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 38. Calendar1 — Calendar1Lu */
export function Calendar1Icon({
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
        <path d="M11 13h1v4m4-15v3M3 9h18M8 2v3" />
        <rect width="18" height="18" x="3" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 39. CalendarArrowLeft — CalendarArrowLeftLu */
export function CalendarArrowLeftIcon({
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
        animate={{ x: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M16 2v3m5 4H3m0 3.34V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7.35M3 18h6" />
        <path d="m6 21l-3-3l3-3M8 2v3" />
      </motion.g>
    </IconSvg>
  );
}

/* 40. CalendarArrowRight — CalendarArrowRightLu */
export function CalendarArrowRightIcon({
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
        animate={{ x: active && !reduced ? 1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M16 2v3m2 16l3-3h-6" />
        <path d="M21 12.34V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.35M21 18l-3-3M3 9h18M8 2v3" />
      </motion.g>
    </IconSvg>
  );
}

/* 41. CalendarArrowUp — CalendarArrowUpLu */
export function CalendarArrowUpIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="m15 18l3-3l3 3M16 2v3m2 16v-6" />
        <path d="M21 12.343V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7M3 9h18M8 2v3" />
      </motion.g>
    </IconSvg>
  );
}

/* 42. CalendarCheck — CalendarCheckLu */
export function CalendarCheckIcon({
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
        <path d="M8 2v3m8-3v3" />
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M3 9h18M9 15l2 2l4-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 43. CalendarCheck2 — CalendarCheck2Lu */
export function CalendarCheck2Icon({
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
        <path d="M19 3H5m16 10V5m0 0a2 2 0 0 0-2-2M3 19a2 2 0 0 0 2 2M3 5v14M5 3a2 2 0 0 0-2 2m13 14l2 2l4-4M16 2v3M3 9h18M5 21h7.5M8 2v3" />
      </motion.g>
    </IconSvg>
  );
}

/* 44. CalendarChevronsLeft — CalendarChevronsLeftLu */
export function CalendarChevronsLeftIcon({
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
        animate={{ x: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="m11 21l-3-3l3-3m5-13v3m5 4H3" />
        <path d="M3 11.5V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M5 21l-3-3l3-3M8 2v3" />
      </motion.g>
    </IconSvg>
  );
}

/* 45. CalendarClock — CalendarClockLu */
export function CalendarClockIcon({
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
        <path d="M16 2v3m1 10.5v1.7l1 .625m3-8.889V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.935M3 9h9.873M8 2v3" />
        <circle cx="17" cy="17" r="5" />
      </motion.g>
    </IconSvg>
  );
}

/* 46. CalendarCog — CalendarCogLu */
export function CalendarCogIcon({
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
        <path d="m15.228 16.852l-.923-.383m.923 2.679l-.923.383M16 2v3m.47 9.305l.382.923m0 5.544l-.383.924m2.679-6.468l.383-.923m-.001 7.391l-.382-.924m1.625-3.92l.924-.383m-.924 2.679l.924.383M21 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5.5M3 9h18M8 2v3" />
        <circle cx="18" cy="18" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 47. CalendarFold — CalendarFoldLu */
export function CalendarFoldIcon({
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
        <path d="M16 2v3m5 10V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10v-5a1 1 0 0 1 1-1za2.4 2.4 0 0 1-.706 1.706l-3.588 3.588A2.4 2.4 0 0 1 15 21M3 9h18M8 2v3" />
      </motion.g>
    </IconSvg>
  );
}

/* 48. CalendarHeart — CalendarHeartLu */
export function CalendarHeartIcon({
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
        <path d="M12.127 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.125" />
        <path d="M14.62 17.8A2.25 2.25 0 1 1 18 14.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0zM16 2v3M3 9h18M8 2v3" />
      </motion.g>
    </IconSvg>
  );
}

/* 49. CalendarMinus — CalendarMinusLu */
export function CalendarMinusIcon({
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
        <path d="M16 18h6M16 2v3m5 9V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.3M3 9h18M8 2v3" />
      </motion.g>
    </IconSvg>
  );
}

/* 50. CalendarMinus2 — CalendarMinus2Lu */
export function CalendarMinus2Icon({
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
        <path d="M8 2v3m8-3v3" />
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M3 9h18m-11 6h4" />
      </motion.g>
    </IconSvg>
  );
}

/* 51. CalendarOff — CalendarOffLu */
export function CalendarOffIcon({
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
        <path d="M16 2v3M2 2l20 20M21 9h-5.5M3 9h6M3.586 3.586A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.414-.586M8.656 3H19a2 2 0 0 1 2 2v10.344" />
      </motion.g>
    </IconSvg>
  );
}

/* 52. CalendarPlus2 — CalendarPlus2Lu */
export function CalendarPlus2Icon({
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
        <path d="M8 2v3m8-3v3" />
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M3 9h18m-11 6h4m-2-2v4" />
      </motion.g>
    </IconSvg>
  );
}

/* 53. CalendarRange — CalendarRangeLu */
export function CalendarRangeIcon({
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
        <path d="M16 2v3M3 9h18M8 2v3m9 8h-6m2 4H7m0-4h.01M17 17h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 54. CalendarRss — CalendarRssLu */
export function CalendarRssIcon({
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
        <path d="M13 13a8 8 0 0 1 8 8m-8-4a4 4 0 0 1 4 4m-4 0h.01M16 2v3" />
        <path d="M21 12.05V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4M3 9h18M8 2v3" />
      </motion.g>
    </IconSvg>
  );
}

/* 55. CalendarSearch — CalendarSearchLu */
export function CalendarSearchIcon({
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
        <path d="M16 2v3m5 5.69V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.25M22 21l-1.875-1.875M3 9h18M8 2v3" />
        <circle cx="18" cy="17" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 56. CalendarSync — CalendarSyncLu */
export function CalendarSyncIcon({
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
        <path d="M11 10v4h4" />
        <path d="m11 14l1.535-1.605a5 5 0 0 1 8 1.5M16 2v3m5 13l-1.535 1.605a5 5 0 0 1-8-1.5" />
        <path d="M21 22v-4h-4m4-9.483V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.517M3 9h4m1-7v3" />
      </motion.g>
    </IconSvg>
  );
}

/* 57. CalendarX — CalendarXLu */
export function CalendarXIcon({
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
        <path d="M8 2v3m8-3v3" />
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M3 9h18m-7 4l-4 4m0-4l4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 58. CalendarX2 — CalendarX2Lu */
export function CalendarX2Icon({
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
        <path d="M16 2v3m1 11l5 5m-5 0l5-5m-1-4V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8M3 9h18M8 2v3" />
      </motion.g>
    </IconSvg>
  );
}

/* 59. Camcorder — CamcorderLu */
export function CamcorderIcon({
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
        <path d="M12 14.472V18a2 2 0 0 1-2 2H5.914a2 2 0 0 1-2-2v-3.606M12 16h8a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-6.341" />
        <circle cx="8" cy="10" r="2" />
        <circle cx="8" cy="10" r="6" />
      </motion.g>
    </IconSvg>
  );
}

/* 60. CamcorderOff — CamcorderOffLu */
export function CamcorderOffIcon({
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
        <path d="M10 10a2 2 0 1 1-2-2m2.002-3.656A6 6 0 0 1 13.659 8H20a2 2 0 0 1 2 2v4a2 2 0 0 1-.767 1.575M12 14.472V18a2 2 0 0 1-2 2H5.914a2 2 0 0 1-2-2v-3.606M12 16h4" />
        <path d="M13.123 13.123a6 6 0 1 1-8.246-8.246M2 2l20 20" />
      </motion.g>
    </IconSvg>
  );
}

/* 61. CameraOff — CameraOffLu */
export function CameraOffIcon({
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
        <path d="M14.564 14.558a3 3 0 1 1-4.122-4.121M2 2l20 20" />
        <path d="M20 20H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 .819-.175m2.879-2.801A2 2 0 0 1 10.004 4h3.993a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v7.344" />
      </motion.g>
    </IconSvg>
  );
}

/* 62. Can — CanLu */
export function CanIcon({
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
        <path d="M21 10.5a9 2.5 0 0 1-18 0v8a9 2.5 0 0 0 18 0z" />
        <path d="M21 10.5A9 2.5 25.32 0 0 4.59 3.47A9 2.5 25.32 0 0 21 10.5" />
        <path d="M3 10.5a9 2.5 0 0 1 6.527-2.405M9 16.858a31 31 0 0 0 6 0" />
      </motion.g>
    </IconSvg>
  );
}

/* 63. CanSoda — CanSodaLu */
export function CanSodaIcon({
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
        <path d="m17 22l1.664-2.496a2 2 0 0 0 .336-1.11V5.606a2 2 0 0 0-.336-1.11L17 2m1 20H6M18 2H6M5 17h14M5 7h14M7 22l-1.664-2.496A2 2 0 0 1 5 18.394V5.606a2 2 0 0 1 .336-1.11L7 2" />
      </motion.g>
    </IconSvg>
  );
}

/* 64. Candy — CandyLu */
export function CandyIcon({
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
        <path d="M10 7v10.9m4-11.8V17m2-10V3a1 1 0 0 1 1.707-.707a2.5 2.5 0 0 0 2.152.717a1 1 0 0 1 1.131 1.131a2.5 2.5 0 0 0 .717 2.152A1 1 0 0 1 21 8h-4" />
        <path d="M16.536 7.465a5 5 0 0 0-7.072 0l-2 2a5 5 0 0 0 0 7.07a5 5 0 0 0 7.072 0l2-2a5 5 0 0 0 0-7.07" />
        <path d="M8 17v4a1 1 0 0 1-1.707.707a2.5 2.5 0 0 0-2.152-.717a1 1 0 0 1-1.131-1.131a2.5 2.5 0 0 0-.717-2.152A1 1 0 0 1 3 16h4" />
      </motion.g>
    </IconSvg>
  );
}

/* 65. CandyCane — CandyCaneLu */
export function CandyCaneIcon({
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
        <path d="m10.8 5l2.111 4.223M17.75 7L15 2.1M4.874 14.647l2.12 4.24M5.7 21a2 2 0 0 1-3.5-2l8.6-14a6 6 0 0 1 10.4 6a2 2 0 1 1-3.464-2a2 2 0 1 0-3.464-2zM7.906 9.712l2.005 4.411" />
      </motion.g>
    </IconSvg>
  );
}

/* 66. Cannabis — CannabisLu */
export function CannabisIcon({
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
        <path d="M12 22v-4m-5-6c-1.5 0-4.5 1.5-5 3c3.5 1.5 6 1 6 1c-1.5 1.5-2 3.5-2 5c2.5 0 4.5-1.5 6-3c1.5 1.5 3.5 3 6 3c0-1.5-.5-3.5-2-5c0 0 2.5.5 6-1c-.5-1.5-3.5-3-5-3c1.5-1 4-4 4-6c-2.5 0-5.5 1.5-7 3c0-2.5-.5-5-2-7c-1.5 2-2 4.5-2 7c-1.5-1.5-4.5-3-7-3c0 2 2.5 5 4 6" />
      </motion.g>
    </IconSvg>
  );
}

/* 67. CannabisOff — CannabisOffLu */
export function CannabisOffIcon({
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
        <path d="M12 22v-4c1.5 1.5 3.5 3 6 3c0-1.5-.5-3.5-2-5m-2.012-7.673C13.902 6.054 13.365 3.82 12 2a9.3 9.3 0 0 0-1.445 2.9m6.82 6.825C18.882 10.53 21 7.841 21 6c-2.324 0-5.08 1.296-6.662 2.684M2 2l20 20m-.976-6.622A15 15 0 0 0 22 15c-.426-1.279-2.67-2.557-4.25-2.907M6.995 6.992C5.714 6.4 4.29 6 3 6c0 2 2.5 5 4 6c-1.5 0-4.5 1.5-5 3c3.5 1.5 6 1 6 1c-1.5 1.5-2 3.5-2 5c2.5 0 4.5-1.5 6-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 68. Cap — CapLu */
export function CapIcon({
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
        <path d="M11.04 4.017a12 12 0 0 0-2.631 11.101" />
        <path d="M5 16c3.298 0 6-3 10-3a8 8 0 0 1 6.81 3.799a1.33 1.33 0 0 1 .19.701a.5.5 0 0 1-.5.5c-.732.001-2.04-1.004-3.5-1c-3.005.008-5.197 2.982-8 3c-2.761 0-5-1.79-5-4c-1.5 0-2.543-.664-2.713-1.3A8.5 8.5 0 1 1 19 12.5a8.6 8.6 0 0 1-.131 1.496" />
      </motion.g>
    </IconSvg>
  );
}

/* 69. Captions — CaptionsLu */
export function CaptionsIcon({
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
        <rect width="18" height="14" x="3" y="5" rx="2" ry="2" />
        <path d="M7 15h4m4 0h2M7 11h2m4 0h4" />
      </motion.g>
    </IconSvg>
  );
}

/* 70. CaptionsOff — CaptionsOffLu */
export function CaptionsOffIcon({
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
        <path d="M10.5 5H19a2 2 0 0 1 2 2v8.5M17 11h-.5m2.5 8H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2M2 2l20 20M7 11h4m-4 4h2.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 71. Car — CarLu */
export function CarIcon({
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
        <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
        <circle cx="7" cy="17" r="2" />
        <path d="M9 17h6" />
        <circle cx="17" cy="17" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 72. CarBattery — CarBatteryLu */
export function CarBatteryIcon({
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
        <path d="M14 13h4m-2 2v-4m2-6v2M6 13h4M6 5v2" />
        <rect width="20" height="12" x="2" y="7" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 73. CarTaxiFront — CarTaxiFrontLu */
export function CarTaxiFrontIcon({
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
        <path d="M10 2h4m7 6l-2 2l-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10L3 8m4 6h.01M17 14h.01" />
        <rect width="18" height="8" x="3" y="10" rx="2" />
        <path d="M5 18v2m14-2v2" />
      </motion.g>
    </IconSvg>
  );
}

/* 74. Caravan — CaravanLu */
export function CaravanIcon({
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
        <path d="M18 19V9a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v8a2 2 0 0 0 2 2h2" />
        <path d="M2 9h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2m20 4v1a1 1 0 0 1-1 1H10v-9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v9" />
        <circle cx="8" cy="19" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 75. CardSim — CardSimLu */
export function CardSimIcon({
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
        <path d="M12 14v4m2.172-16a2 2 0 0 1 1.414.586l3.828 3.828A2 2 0 0 1 20 7.828V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM8 14h8" />
        <rect width="8" height="8" x="8" y="10" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 76. CaretsFromAxisDashedHorizontal — CaretsFromAxisDashedHorizontalLu */
export function CaretsFromAxisDashedHorizontalIcon({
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
        <path d="M10 12H8m8 0h-2m8 0h-2M4 12H2m5.298 5.712A1 1 0 0 1 8 16h8a1 1 0 0 1 .703 1.712l-3.991 3.99a1 1 0 0 1-1.424.001zm0-11.424A1 1 0 0 0 8 8h8a1 1 0 0 0 .703-1.712l-3.991-3.99a1 1 0 0 0-1.424-.001z" />
      </motion.g>
    </IconSvg>
  );
}

/* 77. CaretsFromAxisDashedVertical — CaretsFromAxisDashedVerticalLu */
export function CaretsFromAxisDashedVerticalIcon({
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
        <path d="M12 14v2m0 4v2m0-20v2m0 4v2m5.712 6.703A1 1 0 0 1 15.999 16V8a1 1 0 0 1 1.713-.703l3.99 3.991a1 1 0 0 1 .001 1.424zm-11.424 0A1 1 0 0 0 8.001 16V8a1 1 0 0 0-1.713-.703l-3.99 3.991a1 1 0 0 0-.001 1.424z" />
      </motion.g>
    </IconSvg>
  );
}

/* 78. CaretsFromAxisHorizontal — CaretsFromAxisHorizontalLu */
export function CaretsFromAxisHorizontalIcon({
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
        <path d="M16.703 6.288A1 1 0 0 1 16 8H8a1 1 0 0 1-.703-1.712l3.991-3.99a1 1 0 0 1 1.425-.001zM22 12H2m5.298 5.712A1 1 0 0 1 8 16h8a1 1 0 0 1 .703 1.712l-3.991 3.99a1 1 0 0 1-1.424.001z" />
      </motion.g>
    </IconSvg>
  );
}

/* 79. CaretsToAxisDashedHorizontal — CaretsToAxisDashedHorizontalLu */
export function CaretsToAxisDashedHorizontalIcon({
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
        <path d="M10 12H8m8 0h-2m8 0h-2M4 12H2m5.298 8.288A1 1 0 0 0 8 22h8a1 1 0 0 0 .703-1.712l-3.991-3.99a1 1 0 0 0-1.424-.001zm0-16.576A1 1 0 0 1 8 2h8a1 1 0 0 1 .703 1.712l-3.991 3.99a1 1 0 0 1-1.424.001z" />
      </motion.g>
    </IconSvg>
  );
}

/* 80. CaretsToAxisDashedVertical — CaretsToAxisDashedVerticalLu */
export function CaretsToAxisDashedVerticalIcon({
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
        <path d="M12 14v2m0 4v2m0-20v2m0 4v2m8.288 6.703A1 1 0 0 0 22 16V8a1 1 0 0 0-1.712-.703l-3.99 3.991a1 1 0 0 0-.001 1.424zm-16.576 0A1 1 0 0 1 2 16V8a1 1 0 0 1 1.712-.703l3.99 3.991a1 1 0 0 1 .001 1.424z" />
      </motion.g>
    </IconSvg>
  );
}

/* 81. CaretsToAxisHorizontal — CaretsToAxisHorizontalLu */
export function CaretsToAxisHorizontalIcon({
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
        <path d="M22 12H2m5.298 8.288A1 1 0 0 0 8 22h8a1 1 0 0 0 .703-1.712l-3.991-3.99a1 1 0 0 0-1.424-.001zm0-16.576A1 1 0 0 1 8 2h8a1 1 0 0 1 .703 1.712l-3.991 3.99a1 1 0 0 1-1.424.001z" />
      </motion.g>
    </IconSvg>
  );
}

/* 82. CaretsToAxisVertical — CaretsToAxisVerticalLu */
export function CaretsToAxisVerticalIcon({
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
        <path d="M12 2v20m8.288-5.297A1 1 0 0 0 22 16V8a1 1 0 0 0-1.712-.703l-3.99 3.991a1 1 0 0 0-.001 1.424zm-16.576 0A1 1 0 0 1 2 16V8a1 1 0 0 1 1.712-.703l3.99 3.991a1 1 0 0 1 .001 1.424z" />
      </motion.g>
    </IconSvg>
  );
}

/* 83. Carrot — CarrotLu */
export function CarrotIcon({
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
        <path d="M15 16a1 1 0 0 0-7-7q-4 4-5.987 12.385a.5.5 0 0 0 .602.602Q11 20 15 16l-3-3" />
        <path d="M15 9q4 4 7 0q-3-4-7 0q4-4 0-7q-4 3 0 7m-7 6l-2.58-2.58" />
      </motion.g>
    </IconSvg>
  );
}

/* 84. Carton — CartonLu */
export function CartonIcon({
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
        <path d="M13 22V10a2 2 0 0 1 .539-1.367L16 6H8L5.539 8.633A2 2 0 0 0 5 10v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V10a2 2 0 0 0-.539-1.367L16 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3m-3 4h8" />
      </motion.g>
    </IconSvg>
  );
}

/* 85. CartonOff — CartonOffLu */
export function CartonOffIcon({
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
        <path d="M10 10H5v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-1m-6 3v-9m.902-4.755L16 6h-4.343" />
        <path d="M19 13.343V10a2 2 0 0 0-.539-1.367L16 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-.857.486M2 2l20 20M7.034 7.034L5.539 8.633A2 2 0 0 0 5 10" />
      </motion.g>
    </IconSvg>
  );
}

/* 86. CaseSensitive — CaseSensitiveLu */
export function CaseSensitiveIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="m2 16l4.039-9.69a.5.5 0 0 1 .923 0L11 16m11-7v7M3.304 13h6.392" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
      <circle cx="18.5" cy="12.5" r="3.5" />
    </IconSvg>
  );
}

/* 87. CaseUpper — CaseUpperLu */
export function CaseUpperIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M15 11h4.5a1 1 0 0 1 0 5h-4a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h3a1 1 0 0 1 0 5M2 16l4.039-9.69a.5.5 0 0 1 .923 0L11 16m-7.696-3h6.392" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 88. CassetteTape — CassetteTapeLu */
export function CassetteTapeIcon({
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
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <circle cx="8" cy="10" r="2" />
        <path d="M8 12h8" />
        <circle cx="16" cy="10" r="2" />
        <path d="m6 20l.7-2.9A1.4 1.4 0 0 1 8.1 16h7.8a1.4 1.4 0 0 1 1.4 1l.7 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 89. Cast — CastLu */
export function CastIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6M2 12a9 9 0 0 1 8 8m-8-4a5 5 0 0 1 4 4m-4 0h.01" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 90. Castle — CastleLu */
export function CastleIcon({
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
        <path d="M10 5V3m4 2V3m1 18v-3a3 3 0 0 0-6 0v3m9-18v8m0-6H6m16 6H2" />
        <path d="M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9m4-6v8" />
      </motion.g>
    </IconSvg>
  );
}

/* 91. Cat — CatLu */
export function CatIcon({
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
        <path d="M12 5c.67 0 1.35.09 2 .26c1.78-2 5.03-2.84 6.42-2.26c1.4.58-.42 7-.42 7c.57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44c0 0-1.89-6.42-.5-7s4.72.23 6.5 2.23A9 9 0 0 1 12 5m-4 9v.5m8-.5v.5" />
        <path d="M11.25 16.25h1.5L12 17z" />
      </motion.g>
    </IconSvg>
  );
}

/* 92. Cctv — CctvLu */
export function CctvIcon({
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
        <path d="M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97m1.696-5.627a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3zM2 19h3.76a2 2 0 0 0 1.8-1.1L9 15m-7 6v-4m5-8h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 93. Certificate — CertificateLu */
export function CertificateIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M12 10H6m14.69 5.479l1.29 4.88a.5.5 0 0 1-.698.591l-1.843-.849a1 1 0 0 0-.879.001l-1.846.85a.5.5 0 0 1-.692-.593l1.29-4.88M22 6.675V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8m-6-6h4" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
      <circle cx="19" cy="13" r="3" />
    </IconSvg>
  );
}

/* 94. ChartArea — ChartAreaLu */
export function ChartAreaIcon({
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
      <motion.path d="M7 11.207a.5.5 0 0 1 .146-.353l2-2a.5.5 0 0 1 .708 0l3.292 3.292a.5.5 0 0 0 .708 0l4.292-4.292a.5.5 0 0 1 .854.353V16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 95. ChartBar — ChartBarLu */
export function ChartBarIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M3 3v16a2 2 0 0 0 2 2h16M7 16h8m-8-5h12M7 6h3" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 96. ChartBarBig — ChartBarBigLu */
export function ChartBarBigIcon({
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
      <rect width="9" height="4" x="7" y="13" rx="1" />
      <rect width="12" height="4" x="7" y="5" rx="1" />
    </IconSvg>
  );
}

/* 97. ChartBarDecreasing — ChartBarDecreasingLu */
export function ChartBarDecreasingIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M3 3v16a2 2 0 0 0 2 2h16M7 11h8m-8 5h3M7 6h12" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 98. ChartBarIncreasing — ChartBarIncreasingLu */
export function ChartBarIncreasingIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M3 3v16a2 2 0 0 0 2 2h16M7 11h8m-8 5h12M7 6h3" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 99. ChartBarStacked — ChartBarStackedLu */
export function ChartBarStackedIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M11 13v4m4-12v4M3 3v16a2 2 0 0 0 2 2h16" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
      <rect width="9" height="4" x="7" y="13" rx="1" />
      <rect width="12" height="4" x="7" y="5" rx="1" />
    </IconSvg>
  );
}

/* 100. ChartCandlestick — ChartCandlestickLu */
export function ChartCandlestickIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M9 5v4" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
      <rect width="4" height="6" x="7" y="9" rx="1" />
      <motion.path d="M9 15v2m8-14v2" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
      <rect width="4" height="8" x="15" y="5" rx="1" />
      <motion.path d="M17 13v3M3 3v16a2 2 0 0 0 2 2h16" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

export const ANIMATED_BATCH_3C_ITEMS: AnimatedBatch3CItem[] = [
  {
    id: "bow-arrow",
    label: "Bow Arrow",
    componentName: "BowArrowIcon",
    motionSpec: "Unified tilt -12° around center pivot",
    category: "Batch 3C",
    Icon: BowArrowIcon,
  },
  {
    id: "bowl-chopsticks",
    label: "Bowl Chopsticks",
    componentName: "BowlChopsticksIcon",
    motionSpec: "Unified tilt -12° around center pivot",
    category: "Batch 3C",
    Icon: BowlChopsticksIcon,
  },
  {
    id: "bowling",
    label: "Bowling",
    componentName: "BowlingIcon",
    motionSpec: "Unified tilt -12° around center pivot",
    category: "Batch 3C",
    Icon: BowlingIcon,
  },
  {
    id: "box",
    label: "Box",
    componentName: "BoxIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 3C",
    Icon: BoxIcon,
  },
  {
    id: "boxes",
    label: "Boxes",
    componentName: "BoxesIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 3C",
    Icon: BoxesIcon,
  },
  {
    id: "boxes-linked",
    label: "Boxes Linked",
    componentName: "BoxesLinkedIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: BoxesLinkedIcon,
  },
  {
    id: "boxing-glove",
    label: "Boxing Glove",
    componentName: "BoxingGloveIcon",
    motionSpec: "Unified tilt -12° around center pivot",
    category: "Batch 3C",
    Icon: BoxingGloveIcon,
  },
  {
    id: "braces-sigma",
    label: "Braces Sigma",
    componentName: "BracesSigmaIcon",
    motionSpec: "Strokes draw cleanly in place with pathLength",
    category: "Batch 3C",
    Icon: BracesSigmaIcon,
  },
  {
    id: "brain",
    label: "Brain",
    componentName: "BrainIcon",
    motionSpec: "Restrained cohesive pulse 1.07× around center",
    category: "Batch 3C",
    Icon: BrainIcon,
  },
  {
    id: "brain-circuit",
    label: "Brain Circuit",
    componentName: "BrainCircuitIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: BrainCircuitIcon,
  },
  {
    id: "brain-off",
    label: "Brain Off",
    componentName: "BrainOffIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3C",
    Icon: BrainOffIcon,
  },
  {
    id: "brick-wall",
    label: "Brick Wall",
    componentName: "BrickWallIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: BrickWallIcon,
  },
  {
    id: "brick-wall-fire",
    label: "Brick Wall Fire",
    componentName: "BrickWallFireIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: BrickWallFireIcon,
  },
  {
    id: "brick-wall-shield",
    label: "Brick Wall Shield",
    componentName: "BrickWallShieldIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: BrickWallShieldIcon,
  },
  {
    id: "bridge",
    label: "Bridge",
    componentName: "BridgeIcon",
    motionSpec: "Strokes draw cleanly in place with pathLength",
    category: "Batch 3C",
    Icon: BridgeIcon,
  },
  {
    id: "briefcase-business",
    label: "Briefcase Business",
    componentName: "BriefcaseBusinessIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: BriefcaseBusinessIcon,
  },
  {
    id: "briefcase-conveyor-belt",
    label: "Briefcase Conveyor Belt",
    componentName: "BriefcaseConveyorBeltIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: BriefcaseConveyorBeltIcon,
  },
  {
    id: "briefcase-plus",
    label: "Briefcase Plus",
    componentName: "BriefcasePlusIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3C",
    Icon: BriefcasePlusIcon,
  },
  {
    id: "bring-to-front",
    label: "Bring To Front",
    componentName: "BringToFrontIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 3C",
    Icon: BringToFrontIcon,
  },
  {
    id: "broccoli",
    label: "Broccoli",
    componentName: "BroccoliIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 3C",
    Icon: BroccoliIcon,
  },
  {
    id: "broom",
    label: "Broom",
    componentName: "BroomIcon",
    motionSpec: "Unified tilt -12° around center pivot",
    category: "Batch 3C",
    Icon: BroomIcon,
  },
  {
    id: "broom-sparkles",
    label: "Broom Sparkles",
    componentName: "BroomSparklesIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: BroomSparklesIcon,
  },
  {
    id: "brush",
    label: "Brush",
    componentName: "BrushIcon",
    motionSpec: "Unified tilt -12° around center pivot",
    category: "Batch 3C",
    Icon: BrushIcon,
  },
  {
    id: "brush-cleaning",
    label: "Brush Cleaning",
    componentName: "BrushCleaningIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 3C",
    Icon: BrushCleaningIcon,
  },
  {
    id: "bug-off",
    label: "Bug Off",
    componentName: "BugOffIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3C",
    Icon: BugOffIcon,
  },
  {
    id: "bug-play",
    label: "Bug Play",
    componentName: "BugPlayIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: BugPlayIcon,
  },
  {
    id: "bug-stop",
    label: "Bug Stop",
    componentName: "BugStopIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3C",
    Icon: BugStopIcon,
  },
  {
    id: "bug-x",
    label: "Bug X",
    componentName: "BugXIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3C",
    Icon: BugXIcon,
  },
  {
    id: "building",
    label: "Building",
    componentName: "BuildingIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: BuildingIcon,
  },
  {
    id: "building-complex",
    label: "Building Complex",
    componentName: "BuildingComplexIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: BuildingComplexIcon,
  },
  {
    id: "building-complex-plus",
    label: "Building Complex Plus",
    componentName: "BuildingComplexPlusIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3C",
    Icon: BuildingComplexPlusIcon,
  },
  {
    id: "bus-front",
    label: "Bus Front",
    componentName: "BusFrontIcon",
    motionSpec: "Smooth horizontal glide +2.0px",
    category: "Batch 3C",
    Icon: BusFrontIcon,
  },
  {
    id: "cable",
    label: "Cable",
    componentName: "CableIcon",
    motionSpec: "Strokes draw cleanly in place with pathLength",
    category: "Batch 3C",
    Icon: CableIcon,
  },
  {
    id: "cable-car",
    label: "Cable Car",
    componentName: "CableCarIcon",
    motionSpec: "Smooth horizontal glide +2.0px",
    category: "Batch 3C",
    Icon: CableCarIcon,
  },
  {
    id: "cake",
    label: "Cake",
    componentName: "CakeIcon",
    motionSpec: "Restrained cohesive pulse 1.07× around center",
    category: "Batch 3C",
    Icon: CakeIcon,
  },
  {
    id: "cake-slice",
    label: "Cake Slice",
    componentName: "CakeSliceIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 3C",
    Icon: CakeSliceIcon,
  },
  {
    id: "calculator",
    label: "Calculator",
    componentName: "CalculatorIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 3C",
    Icon: CalculatorIcon,
  },
  {
    id: "calendar1",
    label: "Calendar 1",
    componentName: "Calendar1Icon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: Calendar1Icon,
  },
  {
    id: "calendar-arrow-left",
    label: "Calendar Arrow Left",
    componentName: "CalendarArrowLeftIcon",
    motionSpec: "Glides left -1.8px along arrow vector",
    category: "Batch 3C",
    Icon: CalendarArrowLeftIcon,
  },
  {
    id: "calendar-arrow-right",
    label: "Calendar Arrow Right",
    componentName: "CalendarArrowRightIcon",
    motionSpec: "Glides right +1.8px along arrow vector",
    category: "Batch 3C",
    Icon: CalendarArrowRightIcon,
  },
  {
    id: "calendar-arrow-up",
    label: "Calendar Arrow Up",
    componentName: "CalendarArrowUpIcon",
    motionSpec: "Glides up -1.8px along arrow vector",
    category: "Batch 3C",
    Icon: CalendarArrowUpIcon,
  },
  {
    id: "calendar-check",
    label: "Calendar Check",
    componentName: "CalendarCheckIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3C",
    Icon: CalendarCheckIcon,
  },
  {
    id: "calendar-check2",
    label: "Calendar Check 2",
    componentName: "CalendarCheck2Icon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: CalendarCheck2Icon,
  },
  {
    id: "calendar-chevrons-left",
    label: "Calendar Chevrons Left",
    componentName: "CalendarChevronsLeftIcon",
    motionSpec: "Glides left -1.8px along arrow vector",
    category: "Batch 3C",
    Icon: CalendarChevronsLeftIcon,
  },
  {
    id: "calendar-clock",
    label: "Calendar Clock",
    componentName: "CalendarClockIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: CalendarClockIcon,
  },
  {
    id: "calendar-cog",
    label: "Calendar Cog",
    componentName: "CalendarCogIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: CalendarCogIcon,
  },
  {
    id: "calendar-fold",
    label: "Calendar Fold",
    componentName: "CalendarFoldIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: CalendarFoldIcon,
  },
  {
    id: "calendar-heart",
    label: "Calendar Heart",
    componentName: "CalendarHeartIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3C",
    Icon: CalendarHeartIcon,
  },
  {
    id: "calendar-minus",
    label: "Calendar Minus",
    componentName: "CalendarMinusIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3C",
    Icon: CalendarMinusIcon,
  },
  {
    id: "calendar-minus2",
    label: "Calendar Minus 2",
    componentName: "CalendarMinus2Icon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: CalendarMinus2Icon,
  },
  {
    id: "calendar-off",
    label: "Calendar Off",
    componentName: "CalendarOffIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3C",
    Icon: CalendarOffIcon,
  },
  {
    id: "calendar-plus2",
    label: "Calendar Plus 2",
    componentName: "CalendarPlus2Icon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: CalendarPlus2Icon,
  },
  {
    id: "calendar-range",
    label: "Calendar Range",
    componentName: "CalendarRangeIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: CalendarRangeIcon,
  },
  {
    id: "calendar-rss",
    label: "Calendar Rss",
    componentName: "CalendarRssIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: CalendarRssIcon,
  },
  {
    id: "calendar-search",
    label: "Calendar Search",
    componentName: "CalendarSearchIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: CalendarSearchIcon,
  },
  {
    id: "calendar-sync",
    label: "Calendar Sync",
    componentName: "CalendarSyncIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: CalendarSyncIcon,
  },
  {
    id: "calendar-x",
    label: "Calendar X",
    componentName: "CalendarXIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3C",
    Icon: CalendarXIcon,
  },
  {
    id: "calendar-x2",
    label: "Calendar X 2",
    componentName: "CalendarX2Icon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3C",
    Icon: CalendarX2Icon,
  },
  {
    id: "camcorder",
    label: "Camcorder",
    componentName: "CamcorderIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: CamcorderIcon,
  },
  {
    id: "camcorder-off",
    label: "Camcorder Off",
    componentName: "CamcorderOffIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3C",
    Icon: CamcorderOffIcon,
  },
  {
    id: "camera-off",
    label: "Camera Off",
    componentName: "CameraOffIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3C",
    Icon: CameraOffIcon,
  },
  {
    id: "can",
    label: "Can",
    componentName: "CanIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 3C",
    Icon: CanIcon,
  },
  {
    id: "can-soda",
    label: "Can Soda",
    componentName: "CanSodaIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 3C",
    Icon: CanSodaIcon,
  },
  {
    id: "candy",
    label: "Candy",
    componentName: "CandyIcon",
    motionSpec: "Restrained cohesive pulse 1.07× around center",
    category: "Batch 3C",
    Icon: CandyIcon,
  },
  {
    id: "candy-cane",
    label: "Candy Cane",
    componentName: "CandyCaneIcon",
    motionSpec: "Unified tilt -12° around center pivot",
    category: "Batch 3C",
    Icon: CandyCaneIcon,
  },
  {
    id: "cannabis",
    label: "Cannabis",
    componentName: "CannabisIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: CannabisIcon,
  },
  {
    id: "cannabis-off",
    label: "Cannabis Off",
    componentName: "CannabisOffIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3C",
    Icon: CannabisOffIcon,
  },
  {
    id: "cap",
    label: "Cap",
    componentName: "CapIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 3C",
    Icon: CapIcon,
  },
  {
    id: "captions",
    label: "Captions",
    componentName: "CaptionsIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: CaptionsIcon,
  },
  {
    id: "captions-off",
    label: "Captions Off",
    componentName: "CaptionsOffIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3C",
    Icon: CaptionsOffIcon,
  },
  {
    id: "car",
    label: "Car",
    componentName: "CarIcon",
    motionSpec: "Smooth horizontal glide +2.0px",
    category: "Batch 3C",
    Icon: CarIcon,
  },
  {
    id: "car-battery",
    label: "Car Battery",
    componentName: "CarBatteryIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: CarBatteryIcon,
  },
  {
    id: "car-taxi-front",
    label: "Car Taxi Front",
    componentName: "CarTaxiFrontIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 3C",
    Icon: CarTaxiFrontIcon,
  },
  {
    id: "caravan",
    label: "Caravan",
    componentName: "CaravanIcon",
    motionSpec: "Smooth horizontal glide +2.0px",
    category: "Batch 3C",
    Icon: CaravanIcon,
  },
  {
    id: "card-sim",
    label: "Card Sim",
    componentName: "CardSimIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: CardSimIcon,
  },
  {
    id: "carets-from-axis-dashed-horizontal",
    label: "Carets From Axis Dashed Horizontal",
    componentName: "CaretsFromAxisDashedHorizontalIcon",
    motionSpec: "Glides horizontally +2.0px along axis",
    category: "Batch 3C",
    Icon: CaretsFromAxisDashedHorizontalIcon,
  },
  {
    id: "carets-from-axis-dashed-vertical",
    label: "Carets From Axis Dashed Vertical",
    componentName: "CaretsFromAxisDashedVerticalIcon",
    motionSpec: "Glides vertically -2.0px along axis",
    category: "Batch 3C",
    Icon: CaretsFromAxisDashedVerticalIcon,
  },
  {
    id: "carets-from-axis-horizontal",
    label: "Carets From Axis Horizontal",
    componentName: "CaretsFromAxisHorizontalIcon",
    motionSpec: "Glides horizontally +2.0px along axis",
    category: "Batch 3C",
    Icon: CaretsFromAxisHorizontalIcon,
  },
  {
    id: "carets-to-axis-dashed-horizontal",
    label: "Carets To Axis Dashed Horizontal",
    componentName: "CaretsToAxisDashedHorizontalIcon",
    motionSpec: "Glides horizontally +2.0px along axis",
    category: "Batch 3C",
    Icon: CaretsToAxisDashedHorizontalIcon,
  },
  {
    id: "carets-to-axis-dashed-vertical",
    label: "Carets To Axis Dashed Vertical",
    componentName: "CaretsToAxisDashedVerticalIcon",
    motionSpec: "Glides vertically -2.0px along axis",
    category: "Batch 3C",
    Icon: CaretsToAxisDashedVerticalIcon,
  },
  {
    id: "carets-to-axis-horizontal",
    label: "Carets To Axis Horizontal",
    componentName: "CaretsToAxisHorizontalIcon",
    motionSpec: "Glides horizontally +2.0px along axis",
    category: "Batch 3C",
    Icon: CaretsToAxisHorizontalIcon,
  },
  {
    id: "carets-to-axis-vertical",
    label: "Carets To Axis Vertical",
    componentName: "CaretsToAxisVerticalIcon",
    motionSpec: "Glides vertically -2.0px along axis",
    category: "Batch 3C",
    Icon: CaretsToAxisVerticalIcon,
  },
  {
    id: "carrot",
    label: "Carrot",
    componentName: "CarrotIcon",
    motionSpec: "Unified tilt -12° around center pivot",
    category: "Batch 3C",
    Icon: CarrotIcon,
  },
  {
    id: "carton",
    label: "Carton",
    componentName: "CartonIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 3C",
    Icon: CartonIcon,
  },
  {
    id: "carton-off",
    label: "Carton Off",
    componentName: "CartonOffIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 3C",
    Icon: CartonOffIcon,
  },
  {
    id: "case-sensitive",
    label: "Case Sensitive",
    componentName: "CaseSensitiveIcon",
    motionSpec: "Strokes draw cleanly in place with pathLength",
    category: "Batch 3C",
    Icon: CaseSensitiveIcon,
  },
  {
    id: "case-upper",
    label: "Case Upper",
    componentName: "CaseUpperIcon",
    motionSpec: "Strokes draw cleanly in place with pathLength",
    category: "Batch 3C",
    Icon: CaseUpperIcon,
  },
  {
    id: "cassette-tape",
    label: "Cassette Tape",
    componentName: "CassetteTapeIcon",
    motionSpec: "Restrained cohesive pulse 1.07× around center",
    category: "Batch 3C",
    Icon: CassetteTapeIcon,
  },
  {
    id: "cast",
    label: "Cast",
    componentName: "CastIcon",
    motionSpec: "Strokes draw cleanly in place with pathLength",
    category: "Batch 3C",
    Icon: CastIcon,
  },
  {
    id: "castle",
    label: "Castle",
    componentName: "CastleIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 3C",
    Icon: CastleIcon,
  },
  {
    id: "cat",
    label: "Cat",
    componentName: "CatIcon",
    motionSpec: "Restrained cohesive pulse 1.07× around center",
    category: "Batch 3C",
    Icon: CatIcon,
  },
  {
    id: "cctv",
    label: "Cctv",
    componentName: "CctvIcon",
    motionSpec: "Unified tilt -12° around center pivot",
    category: "Batch 3C",
    Icon: CctvIcon,
  },
  {
    id: "certificate",
    label: "Certificate",
    componentName: "CertificateIcon",
    motionSpec: "Strokes draw cleanly in place with pathLength",
    category: "Batch 3C",
    Icon: CertificateIcon,
  },
  {
    id: "chart-area",
    label: "Chart Area",
    componentName: "ChartAreaIcon",
    motionSpec: "Chart strokes draw cleanly in place with pathLength",
    category: "Batch 3C",
    Icon: ChartAreaIcon,
  },
  {
    id: "chart-bar",
    label: "Chart Bar",
    componentName: "ChartBarIcon",
    motionSpec: "Chart strokes draw cleanly in place with pathLength",
    category: "Batch 3C",
    Icon: ChartBarIcon,
  },
  {
    id: "chart-bar-big",
    label: "Chart Bar Big",
    componentName: "ChartBarBigIcon",
    motionSpec: "Chart strokes draw cleanly in place with pathLength",
    category: "Batch 3C",
    Icon: ChartBarBigIcon,
  },
  {
    id: "chart-bar-decreasing",
    label: "Chart Bar Decreasing",
    componentName: "ChartBarDecreasingIcon",
    motionSpec: "Chart strokes draw cleanly in place with pathLength",
    category: "Batch 3C",
    Icon: ChartBarDecreasingIcon,
  },
  {
    id: "chart-bar-increasing",
    label: "Chart Bar Increasing",
    componentName: "ChartBarIncreasingIcon",
    motionSpec: "Chart strokes draw cleanly in place with pathLength",
    category: "Batch 3C",
    Icon: ChartBarIncreasingIcon,
  },
  {
    id: "chart-bar-stacked",
    label: "Chart Bar Stacked",
    componentName: "ChartBarStackedIcon",
    motionSpec: "Chart strokes draw cleanly in place with pathLength",
    category: "Batch 3C",
    Icon: ChartBarStackedIcon,
  },
  {
    id: "chart-candlestick",
    label: "Chart Candlestick",
    componentName: "ChartCandlestickIcon",
    motionSpec: "Chart strokes draw cleanly in place with pathLength",
    category: "Batch 3C",
    Icon: ChartCandlestickIcon,
  },
];
