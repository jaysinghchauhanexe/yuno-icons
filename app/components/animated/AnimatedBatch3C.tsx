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

export interface AnimatedBatch3CItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 3C";
  Icon: (props: AnimatedIconProps) => ReactElement;
}

/* 1. BowArrow — BowArrowIcon */
export function BowArrowIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M18.575 11.082a13 13 0 0 1 1.048 9.027a1.17 1.17 0 0 1 -1.914 .597L14 17" />
      <path d="M7 10L3.29 6.29a1.17 1.17 0 0 1 .6 -1.91a13 13 0 0 1 9.03 1.05" />
      <motion.g
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, -1.3, 2.4, 0], y: [0, 1.3, -2.4, 0] }
            : { x: 0, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.28, 0.68, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M17 3h4v4" />
        <path d="M7 14a1.7 1.7 0 0 0 -1.207 .5l-2.646 2.646A.5 .5 0 0 0 3.5 18H5a1 1 0 0 1 1 1v1.5a.5 .5 0 0 0 .854 .354L9.5 18.207A1.7 1.7 0 0 0 10 17v-2a1 1 0 0 0 -1 -1z" />
        <path d="M9.707 14.293L21 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 2. BowlChopsticks — BowlChopsticksIcon */
export function BowlChopsticksIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 12a1 1 0 0 0 -.99 1.133A9 9 0 0 0 12 21a9 9 0 0 0 8.99 -7.867A1 1 0 0 0 20 12z" />
      <path d="M5 11.95a3.5 3.5 0 1 1 5 0" />
      <path d="M7 21h10" />
      <motion.path
        d="M14 12l4 -9"
        initial={false}
        style={pivot(18, 3)}
        animate={
          active && !reduced
            ? { rotate: [0, 8, 0], y: [0, -1.4, 0] }
            : { rotate: 0, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M22 5l-4 7"
        initial={false}
        style={pivot(22, 5)}
        animate={
          active && !reduced
            ? { rotate: [0, -8, 0], y: [0, -1.4, 0] }
            : { rotate: 0, y: 0 }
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

/* 3. Bowling — BowlingIcon */
export function BowlingIcon({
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
        animate={active && !reduced ? { x: [0, 1.4, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.42, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M11.09 6.07a8 8 0 1 0 .32 15.81" />
        <motion.g
          initial={false}
          style={pivot(10, 14)}
          animate={active && !reduced ? { rotate: [0, 22, 0] } : { rotate: 0 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec, times: [0, 0.42, 1], ease: EASE_IN_OUT_CURVE }
          }
        >
          <path d="M10 14h.01" />
          <path d="M6 13h.01" />
          <path d="M9 10h.01" />
        </motion.g>
      </motion.g>
      <motion.g
        initial={false}
        style={pivot(18, 22)}
        animate={
          active && !reduced
            ? { rotate: [0, 0, 14, -3, 0] }
            : { rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.34, 0.62, 0.84, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M15 5c0 1.5 1 2 1 4s-2 4 -2 7c0 3.057 1.11 4.945 1.633 5.666a.85 .85 0 0 0 .696 .334h3.257a.85 .85 0 0 0 .68 -.315C20.812 20.98 22 19.084 22 16c0 -3 -2 -5 -2 -7s1 -2.5 1 -4a3 3 0 0 0 -6 0" />
        <path d="M16 9h4" />
      </motion.g>
    </IconSvg>
  );
}

/* 4. Box — BoxIcon */
export function BoxIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <motion.path
        d="M3.3 7l8.7 5l8.7 -5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M12 22V12"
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

/* 5. Boxes — BoxesIcon */
export function BoxesIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3zM7 16.5l-4.74-2.85M7 16.5l5-3m-5 3v5.17m5-8.17V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5zm5 3l-5-3m5 3l4.74-2.85M17 16.5v5.17" />
      <motion.path
        d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3l5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0zM12 8L7.26 5.15M12 8l4.74-2.85M12 13.5V8"
        initial={false}
        animate={active && !reduced ? { y: -1.8 } : { y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 6. BoxesLinked — BoxesLinkedIcon */
export function BoxesLinkedIcon({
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
        style={pivot(6, 6.47)}
        animate={active && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M2.796 3.611A1.6 1.6 0 0 0 2 4.995v3.013a1.6 1.6 0 0 0 .797 1.384l2.4 1.392a1.6 1.6 0 0 0 1.606 0l2.4 -1.392A1.6 1.6 0 0 0 10 8.008V4.995a1.6 1.6 0 0 0 -.796 -1.384l-2.4 -1.394a1.6 1.6 0 0 0 -1.514 -.052z" />
        <path d="M6 6.4l3.79 -2.198" />
        <path d="M2.21 4.202L6 6.4V16a2 2 0 0 0 2 2h2" />
      </motion.g>
      <motion.path
        d="M14 6h2a2 2 0 0 1 2 2v5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.6, delay: active ? baseSec * 0.1 : 0, ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.g
        initial={false}
        style={pivot(18, 17.47)}
        animate={active && !reduced ? { scale: [1, 1.09, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.65,
                delay: active ? baseSec * 0.24 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      >
        <path d="M14.21 15.202L18 17.4V22" />
        <path d="M14.796 14.611A1.6 1.6 0 0 0 14 15.995v3.013a1.6 1.6 0 0 0 .797 1.384l2.4 1.392a1.6 1.6 0 0 0 1.606 0l2.4 -1.392A1.6 1.6 0 0 0 22 19.008v-3.013a1.6 1.6 0 0 0 -.796 -1.384l-2.4 -1.394a1.6 1.6 0 0 0 -1.514 -.051z" />
        <path d="M18 17.4l3.79 -2.198" />
      </motion.g>
    </IconSvg>
  );
}

/* 7. BoxingGlove — BoxingGloveIcon */
export function BoxingGloveIcon({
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
        style={pivot(13.5, 22)}
        animate={
          active && !reduced
            ? { x: [0, -2.1, 0], y: [0, -1.1, 0], rotate: [0, -10, 0] }
            : { x: 0, y: 0, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.42, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 17h3M5 7a2 2 0 0 0-2 2v2.5a5.5 5.5 0 0 0 4.1 5.32c.501.132.9.554.9 1.072V20a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-2a1 1 0 0 1 .293-.707C20.293 16.293 21 14 21 12V7a5 5 0 0 0-5-5h-4a5 5 0 0 0-5 5zm2 0v4" />
      </motion.g>
    </IconSvg>
  );
}

/* 8. BracesSigma — BracesSigmaIcon */
export function BracesSigmaIcon({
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
        d="M7 3H6a2 2 0 0 0 -2 2v5a2 2 0 0 1 -2 2a2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1"
        initial={false}
        animate={active && !reduced ? { x: -1.1 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M17 21h1a2 2 0 0 0 2 -2v-5a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2V5a2 2 0 0 0 -2 -2h-1"
        initial={false}
        animate={active && !reduced ? { x: 1.1 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M15 9a1 1 0 0 0 -.999 -1H9.499a.5 .5 0 0 0 -.416 .777l1.774 2.67a1 1 0 0 1 0 1.107l-1.774 2.67a.5 .5 0 0 0 .416 .776h4.602a.9 .9 0 0 0 .9 -.9"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 9. Brain — BrainIcon */
export function BrainIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0 -5.707 1.294" />
      <path d="M17.996 5.125a4 4 0 0 1 2.526 5.77" />
      <path d="M18 18a4 4 0 0 0 2-7.465" />
      <path d="M19.967 17.482a4 4 0 1 1-7.967.517a4 4 0 1 1-7.967-.517" />
      <path d="M6 18a4 4 0 0 1-2-7.465" />
      <path d="M6.004 5.125a4 4 0 0 0-2.526 5.77" />
      <motion.path
        d="M12 18V5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M15 13a4.17 4.17 0 0 1 -3 -4a4.17 4.17 0 0 1 -3 4"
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

/* 10. BrainCircuit — BrainCircuitIcon */
export function BrainCircuitIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 18a4 4 0 0 1 -2 -7.465" />
      <path d="M6.004 5.125a4 4 0 0 0-2.526 5.77" />
      <path d="M6.294 6.294A3 3 0 1 1 12 5v13a4 4 0 1 1-7.967-.518" />
      <path d="M12 9a4.17 4.17 0 0 1 -3 4" />
      <motion.path
        d="M12 8h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.65, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 8V5a2 2 0 0 1 2 -2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 13h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 18h6a2 2 0 0 1 2 2v1"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.2 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.circle
        cx="20"
        cy="8"
        r=".5"
        fill="currentColor"
        initial={false}
        style={pivot(20, 8)}
        animate={active && !reduced ? { scale: [1, 1.5, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.6,
                delay: active ? baseSec * 0.18 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.circle
        cx="18"
        cy="3"
        r=".5"
        fill="currentColor"
        initial={false}
        style={pivot(18, 3)}
        animate={active && !reduced ? { scale: [1, 1.5, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.6,
                delay: active ? baseSec * 0.24 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.circle
        cx="16"
        cy="13"
        r=".5"
        fill="currentColor"
        initial={false}
        style={pivot(16, 13)}
        animate={active && !reduced ? { scale: [1, 1.5, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.6,
                delay: active ? baseSec * 0.3 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.circle
        cx="20"
        cy="21"
        r=".5"
        fill="currentColor"
        initial={false}
        style={pivot(20, 21)}
        animate={active && !reduced ? { scale: [1, 1.5, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.6,
                delay: active ? baseSec * 0.36 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 11. BrainOff — BrainOffIcon */
export function BrainOffIcon({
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
        animate={{ opacity: active && !reduced ? 0.72 : 1 }}
        transition={easeOut}
      >
        <path d="M12 18v-6m0-7v1.344m5.707-.051A3 3 0 1 0 12 5a3 3 0 0 0-4.124-2.781" />
        <path d="M17.997 5.125a4 4 0 0 1 2.526 5.77" />
        <path d="M19.644 19.644A4 4 0 0 1 12 18a4 4 0 1 1 -7.967 -.517" />
        <path d="M20 10.536a4 4 0 0 1 1.533 5.34M3.477 10.895a4 4 0 0 1 1.876-5.542" />
        <path d="M6 18a4 4 0 0 1-2-7.464M9 13a4.17 4.17 0 0 0 2.166-1.5a4 4 0 0 0 .138-.196" />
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

/* 12. BrickWall — BrickWallIcon */
export function BrickWallIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M3 15h18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.65, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M8 15v6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.55, delay: active ? baseSec * 0.06 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 15v6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.55, delay: active ? baseSec * 0.06 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M3 9h18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 9v6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.55, delay: active ? baseSec * 0.18 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M8 3v6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.55, delay: active ? baseSec * 0.24 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 3v6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.55, delay: active ? baseSec * 0.24 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 13. BrickWallFire — BrickWallFireIcon */
export function BrickWallFireIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M16 3v2.107" />
      <path d="M21 8.274V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.938M3 15h5.253M3 9h8.228M8 15v6M8 3v6" />
      <motion.path
        d="M17 9c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 22 17a5 5 0 0 1 -10 0c0 -.3 0 -.6 .1 -.9a2 2 0 1 0 3.3 -2C13 11.5 16 9 17 9"
        initial={false}
        style={pivot(17, 21)}
        animate={
          active && !reduced
            ? { scaleY: [1, 1.12, 0.96, 1.06, 1], scaleX: [1, 0.95, 1.03, 1], rotate: [0, -3, 2.5, 0] }
            : { scaleY: 1, scaleX: 1, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.28, 0.56, 0.8, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 14. BrickWallShield — BrickWallShieldIcon */
export function BrickWallShieldIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 9v1.258M16 3v5.46m5 .658V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5.75" />
      <path d="M3 15h7" />
      <path d="M3 9h12.142" />
      <path d="M8 15v6" />
      <path d="M8 3v6" />
      <motion.path
        d="M22 17.5c0 2.499 -1.75 3.749 -3.83 4.474a.5 .5 0 0 1 -.335 -.005c-2.085 -.72 -3.835 -1.97 -3.835 -4.47V14a.5 .5 0 0 1 .5 -.499c1 0 2.25 -.6 3.12 -1.36a.6 .6 0 0 1 .76 -.001c.875 .765 2.12 1.36 3.12 1.36a.5 .5 0 0 1 .5 .5z"
        initial={false}
        style={pivot(18, 17)}
        animate={
          active && !reduced
            ? { scale: [1, 1.13, 1], y: [0, -0.7, 0] }
            : { scale: 1, y: 0 }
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

/* 15. Bridge — BridgeIcon */
export function BridgeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M18 20V4" />
      <path d="M22 16H2" />
      <path d="M6 20V4" />
      <motion.path
        d="M22 11l-4 -4A7.5 7.5 0 0 1 6 7l-4 4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M10 9.728V16"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M14 9.728V16"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.2 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 16. BriefcaseBusiness — BriefcaseBusinessIcon */
export function BriefcaseBusinessIcon({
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
        d="M16 6V4a2 2 0 0 0 -2 -2h-4a2 2 0 0 0 -2 2v2"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 1.1, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="20" height="14" x="2" y="6" rx="2" />
        <path d="M22 13a18.15 18.15 0 0 1 -20 0" />
        <path d="M12 12h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 17. BriefcaseConveyorBelt — BriefcaseConveyorBeltIcon */
export function BriefcaseConveyorBeltIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10 20v2" />
      <path d="M14 20v2" />
      <path d="M18 20v2" />
      <path d="M21 20H3" />
      <path d="M6 20v2" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 2.4, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M8 16V4a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v12" />
        <rect width="16" height="10" x="4" y="6" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 18. BriefcasePlus — BriefcasePlusIcon */
export function BriefcasePlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M13.354 20H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3.354" />
      <path d="M16 11.354V4a2 2 0 0 0 -2 -2h-4a2 2 0 0 0 -2 2v16" />
      <motion.g
        initial={false}
        style={pivot(19, 17)}
        animate={active && !reduced ? { rotate: 90 } : { rotate: 0 }}
        transition={easeOut}
      >
        <path d="M16 17h6" />
        <path d="M19 14v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 19. BringToFront — BringToFrontIcon */
export function BringToFrontIcon({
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
        d="M4 10a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2m4 16a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2"
        initial={false}
        animate={{ opacity: active && !reduced ? 0.65 : 1 }}
        transition={easeOut}
      />
      <motion.rect
        width="8"
        height="8"
        x="8"
        y="8"
        rx="2"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: 1.14 } : { scale: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 20. Broccoli — BroccoliIcon */
export function BroccoliIcon({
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
        style={pivot(5, 20)}
        animate={active && !reduced ? { rotate: [0, -6, 3, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M15.606 14.204c-3.5 1.5-5.899 4.503-8.899 7.503A1 1 0 0 1 6 22c-2 0-4-2-4-4a1 1 0 0 1 .293-.707c1.911-1.911 3.823-3.578 5.347-5.441" />
        <path d="M7.14 10.907a4 4 0 1 1 2.756-7.43A4 4 0 0 1 16.7 4.48a2 2 0 0 1 2.82 2.82a4 4 0 0 1 1.002 6.805a4 4 0 1 1-7.51 1.59" />
        <motion.path
          d="M10 13a3 3 0 0 1-2.121-5.121"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={quick}
        />
        <motion.path
          d="M16.573 14.737A4 4 0 0 1 14 11"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 21. Broom — BroomIcon */
export function BroomIcon({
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
        style={pivot(20, 4)}
        animate={active && !reduced ? { rotate: [0, 10, -8, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.35, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M13.5 10.5L22 2m-7.266 11.841a2 2 0 0 0-.314-2.42L12.58 9.58a2 2 0 0 0-2.421-.314l-7.657 4.461A1 1 0 0 0 2.3 15.3l6.403 6.403a1 1 0 0 0 1.571-.204zM5 18l2-2m.699-5.3l5.602 5.601" />
      </motion.g>
    </IconSvg>
  );
}

/* 22. BroomSparkles — BroomSparklesIcon */
export function BroomSparklesIcon({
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
        style={pivot(20, 4)}
        animate={active && !reduced ? { rotate: [0, 8, -6, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.35, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M13.5 10.5L22 2" />
        <path d="M14.734 13.841a2 2 0 0 0 -.314 -2.42L12.58 9.58a2 2 0 0 0 -2.421 -.314l-7.657 4.461A1 1 0 0 0 2.3 15.3l6.403 6.403a1 1 0 0 0 1.571 -.204z" />
        <path d="M5 18l2 -2" />
        <path d="M7.699 10.7l5.602 5.601" />
      </motion.g>
      <motion.g
        initial={false}
        style={pivot(11, 3)}
        animate={
          active && !reduced
            ? { scale: [1, 1.35, 1], opacity: [1, 0.55, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.7, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M11 2v2" />
        <path d="M12 3h-2" />
      </motion.g>
      <motion.g
        initial={false}
        style={pivot(4, 6)}
        animate={
          active && !reduced
            ? { scale: [1, 1.35, 1], opacity: [1, 0.55, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.7,
                delay: active ? baseSec * 0.12 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      >
        <path d="M4 4v4" />
        <path d="M6 6H2" />
      </motion.g>
      <motion.g
        initial={false}
        style={pivot(20, 17)}
        animate={
          active && !reduced
            ? { scale: [1, 1.35, 1], opacity: [1, 0.55, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.7,
                delay: active ? baseSec * 0.24 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      >
        <path d="M20 15v4" />
        <path d="M22 17h-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 23. Brush — BrushIcon */
export function BrushIcon({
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
        style={pivot(19, 5)}
        animate={active && !reduced ? { rotate: [0, -10, 8, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.35, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="m11 10l3 3m-7.5 8A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z" />
        <path d="M9.969 17.031L21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031" />
      </motion.g>
    </IconSvg>
  );
}

/* 24. BrushCleaning — BrushCleaningIcon */
export function BrushCleaningIcon({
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
        style={pivot(12, 4)}
        animate={
          active && !reduced
            ? { x: [0, -1.8, 1.8, 0], rotate: [0, 6, -6, 0] }
            : { x: 0, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.34, 0.7, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="m16 22l-1-4m4-4a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2h-3a1 1 0 0 1-1-1V4a2 2 0 0 0-4 0v5a1 1 0 0 1-1 1H6a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1" />
        <path d="M19 14H5l-1.973 6.767A1 1 0 0 0 4 22h16a1 1 0 0 0 .973-1.233zM8 22l1-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 25. BugOff — BugOffIcon */
export function BugOffIcon({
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
        animate={{ opacity: active && !reduced ? 0.72 : 1 }}
        transition={easeOut}
      >
        <path d="M12 20v-8" />
        <path d="M12.656 7H14a4 4 0 0 1 4 4v1.344" />
        <path d="M14.12 3.88L16 2" />
        <path d="M17.123 17.123A6 6 0 0 1 6 14v-3a4 4 0 0 1 1.72 -3.287" />
        <path d="M21 5a4 4 0 0 1-3.55 3.97M22 13h-3.344M3 21a4 4 0 0 1 3.81-4M3 5a4 4 0 0 0 3.55 3.97M6 13H2M8 2l1.88 1.88m-.168.18A3 3 0 0 1 15 6v1.13" />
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

/* 26. BugPlay — BugPlayIcon */
export function BugPlayIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M18 11.204V11a4 4 0 0 0-4-4h-4a4 4 0 0 0-4 4v3a6 6 0 0 0 6 6v-9" />
      <path d="M21 5a4 4 0 0 1-3.55 3.97M3 21a4 4 0 0 1 3.81-4M3 5a4 4 0 0 0 3.55 3.97M6 13H2M9 7.13V6a3 3 0 0 1 6 0v1.13" />
      <motion.path
        d="M8 2l1.88 1.88"
        initial={false}
        style={pivot(9.88, 3.88)}
        animate={active && !reduced ? { rotate: -10 } : { rotate: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M14.12 3.88L16 2"
        initial={false}
        style={pivot(14.12, 3.88)}
        animate={active && !reduced ? { rotate: 10 } : { rotate: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M21.033 17.44a.65.65 0 0 1 0 1.12l-4.065 2.352a.65.65 0 0 1-.968-.56v-4.704a.65.65 0 0 1 .967-.56z"
        initial={false}
        style={pivot(18.52, 18)}
        animate={active && !reduced ? { x: [0, 1.8, 0], scale: [1, 1.08, 1] } : { x: 0, scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 27. BugStop — BugStopIcon */
export function BugStopIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M14.12 3.88L16 2m2 9a4 4 0 0 0-4-4h-4a4 4 0 0 0-4 4v3a6 6 0 0 0 6 6v-9" />
      <path d="M21 5a4 4 0 0 1-3.55 3.97M3 21a4 4 0 0 1 3.81-4M3 5a4 4 0 0 0 3.55 3.97M6 13H2M8 2l1.88 1.88M9 7.13V6a3 3 0 0 1 6 0v1.13" />
      <motion.rect
        width="6"
        height="6"
        x="16"
        y="15"
        rx="1"
        initial={false}
        style={pivot(19, 18)}
        animate={active && !reduced ? { scale: [1, 0.84, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.42, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 28. BugX — BugXIcon */
export function BugXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 11v9a6 6 0 0 1-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v1.537M14.12 3.88L16 2" />
      <path d="M21 5a4 4 0 0 1-3.55 3.97M3 21a4 4 0 0 1 3.81-4M3 5a4 4 0 0 0 3.55 3.97M6 13H2M8 2l1.88 1.88M9 7.13V6a3 3 0 0 1 6 0v1.13" />
      <motion.path
        d="M16 21l5-5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M21 21l-5-5"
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

/* 29. Building — BuildingIcon */
export function BuildingIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="16" height="20" x="4" y="2" rx="2" />
      <motion.path
        d="M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M8 14h.01M12 14h.01M16 14h.01" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M8 10h.01M12 10h.01M16 10h.01" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.2 : 0, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M8 6h.01M12 6h.01M16 6h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 30. BuildingComplex — BuildingComplexIcon */
export function BuildingComplexIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" />
      <motion.path
        d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M14 21v-3a2 2 0 0 0-4 0v3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.06 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M10 12h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M10 8h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.18 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 31. BuildingComplexPlus — BuildingComplexPlusIcon */
export function BuildingComplexPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10 12h4m-4 9v-3a2 2 0 0 1 3.05-1.702M10 8h4m4-1h2a2 2 0 0 1 2 2v4.355" />
      <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8.535" />
      <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v7.126" />
      <motion.g
        initial={false}
        style={pivot(19, 19)}
        animate={active && !reduced ? { scale: [1, 1.1, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <motion.path
          d="M16 19h6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={quick}
        />
        <motion.path
          d="M19 16v6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 32. BusFront — BusFrontIcon */
export function BusFrontIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 19v2m12 0v-2" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M4 6L2 7m8-1h4m8 1l-2-1" />
        <rect width="16" height="16" x="4" y="3" rx="2" />
        <path d="M4 11h16" />
        <motion.path
          d="M8 15h.01M16 15h.01"
          initial={false}
          animate={active && !reduced ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 33. Cable — CableIcon */
export function CableIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z" />
      <path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z" />
      <motion.path
        d="M3 5V3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M7 5V3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
      <motion.path
        d="M17 21v-2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M21 21v-2"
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

/* 34. CableCar — CableCarIcon */
export function CableCarIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10 3h.01M14 2h.01M2 9l20-5" />
      <motion.g
        initial={false}
        style={pivot(12, 6.5)}
        animate={
          active && !reduced
            ? { x: [0, 2.4, 0], y: [0, -0.6, 0], rotate: [0, -5, 2, 0] }
            : { x: 0, y: 0, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.15, times: [0, 0.45, 0.78, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 12V6.5" />
        <rect width="16" height="10" x="4" y="12" rx="3" />
        <path d="M9 12v5m6-5v5M4 17h16" />
      </motion.g>
    </IconSvg>
  );
}

/* 35. Cake — CakeIcon */
export function CakeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8M2 21h20M7 8v3m5-3v3m5-3v3" />
      <motion.path
        d="M4 16s.5-1 2-1s2.5 2 4 2s2.5-2 4-2s2.5 2 4 2s2-1 2-1"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M7 4h.01"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.3, 0], opacity: [1, 0.45, 1] } : { y: 0, opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 4h.01"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.3, 0], opacity: [1, 0.45, 1] } : { y: 0, opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M17 4h.01"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.3, 0], opacity: [1, 0.45, 1] } : { y: 0, opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.2 : 0, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 36. CakeSlice — CakeSliceIcon */
export function CakeSliceIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M7.2 7.9l-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6" />
      <motion.path
        d="M16 13H3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M16 17H3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.circle
        cx="9"
        cy="7"
        r="2"
        initial={false}
        style={pivot(9, 7)}
        animate={active && !reduced ? { y: [0, -2.2, 0], scale: [1, 1.08, 1] } : { y: 0, scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.42, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 37. Calculator — CalculatorIcon */
export function CalculatorIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="16" height="20" x="4" y="2" rx="2" />
      <motion.path
        d="M8 6h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 14v4"
        initial={false}
        style={pivot(16, 16)}
        animate={active && !reduced ? { scaleY: [1, 0.76, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.3, 1] } : { opacity: 1 }}
        transition={quick}
      >
        <path d="M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 38. Calendar1 — Calendar1Icon */
export function Calendar1Icon({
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
      <path d="M3 9h18" />
      <motion.path
        d="M8 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, delay: active ? baseSec * 0.09 : 0, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M11 13h1v4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 39. CalendarArrowLeft — CalendarArrowLeftIcon */
export function CalendarArrowLeftIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 9H3m0 3.34V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7.35" />
      <motion.path
        d="M8 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: active ? baseSec * 0.08 : 0, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, -2.4, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M3 18h6" />
        <path d="M6 21l-3-3l3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 40. CalendarArrowRight — CalendarArrowRightIcon */
export function CalendarArrowRightIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 12.34V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.35M3 9h18" />
      <motion.path
        d="M8 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: active ? baseSec * 0.08 : 0, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 2.4, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M18 21l3-3h-6" />
        <path d="M21 18l-3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 41. CalendarArrowUp — CalendarArrowUpIcon */
export function CalendarArrowUpIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 12.343V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7M3 9h18" />
      <motion.path
        d="M8 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: active ? baseSec * 0.08 : 0, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M15 18l3-3l3 3" />
        <path d="M18 21v-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 42. CalendarCheck — CalendarCheckIcon */
export function CalendarCheckIcon({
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
      <path d="M3 9h18" />
      <motion.path
        d="M8 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: active ? baseSec * 0.08 : 0, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M9 15l2 2l4-4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 43. CalendarCheck2 — CalendarCheck2Icon */
export function CalendarCheck2Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M19 3H5m16 10V5m0 0a2 2 0 0 0-2-2M3 19a2 2 0 0 0 2 2M3 5v14M5 3a2 2 0 0 0-2 2M3 9h18M5 21h7.5" />
      <motion.path
        d="M8 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: active ? baseSec * 0.08 : 0, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 19l2 2l4-4"
        initial={false}
        style={pivot(19, 19)}
        animate={active && !reduced ? { pathLength: [0.2, 1], scale: [1, 1.08, 1] } : { pathLength: 1, scale: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 44. CalendarChevronsLeft — CalendarChevronsLeftIcon */
export function CalendarChevronsLeftIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 9H3m0 2.5V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
      <motion.path
        d="M8 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: active ? baseSec * 0.08 : 0, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M5 21l-3-3l3-3"
        initial={false}
        animate={active && !reduced ? { x: [0, -2.4, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M11 21l-3-3l3-3"
        initial={false}
        animate={active && !reduced ? { x: [0, -2.4, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.08 : 0, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 45. CalendarClock — CalendarClockIcon */
export function CalendarClockIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 8.936V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.935M3 9h9.873" />
      <motion.path
        d="M8 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: active ? baseSec * 0.08 : 0, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <circle cx="17" cy="17" r="5" />
      <motion.path
        d="M17 15.5v1.7l1 .625"
        initial={false}
        style={pivot(17, 17)}
        animate={active && !reduced ? { rotate: 45 } : { rotate: 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 46. CalendarCog — CalendarCogIcon */
export function CalendarCogIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5.5M3 9h18" />
      <motion.path
        d="M8 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: active ? baseSec * 0.08 : 0, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.g
        initial={false}
        style={pivot(18, 18)}
        animate={active && !reduced ? { rotate: 45 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <circle cx="18" cy="18" r="3" />
        <path d="M15.228 16.852l-.923-.383M15.228 19.148l-.923.383M16.47 14.305l.382.923M16.852 20.772l-.383.924M19.148 15.228l.383-.923M19.53 21.696l-.382-.924M20.773 16.852l.924-.383M20.773 19.148l.924.383" />
      </motion.g>
    </IconSvg>
  );
}

/* 47. CalendarFold — CalendarFoldIcon */
export function CalendarFoldIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 15V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10M3 9h18" />
      <motion.path
        d="M8 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.5, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.5, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: active ? baseSec * 0.08 : 0, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M15 21v-5a1 1 0 0 1 1-1h5a2.4 2.4 0 0 1-.706 1.706l-3.588 3.588A2.4 2.4 0 0 1 15 21"
        initial={false}
        style={pivot(18, 18)}
        animate={active && !reduced ? { pathLength: [0.3, 1], scale: [1, 1.1, 1] } : { pathLength: 1, scale: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 48. CalendarHeart — CalendarHeartIcon */
export function CalendarHeartIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12.127 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.125M3 9h18" />
      <motion.path
        d="M8 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: active ? baseSec * 0.08 : 0, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M14.62 17.8A2.25 2.25 0 1 1 18 14.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z"
        initial={false}
        style={pivot(18, 17.75)}
        animate={active && !reduced ? { scale: [1, 1.14, 1.03, 1.1, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.1, times: [0, 0.25, 0.48, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 49. CalendarMinus — CalendarMinusIcon */
export function CalendarMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 14V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.3M3 9h18" />
      <motion.path
        d="M8 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: active ? baseSec * 0.08 : 0, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 18h6"
        initial={false}
        style={pivot(19, 18)}
        animate={active && !reduced ? { pathLength: [0.25, 1], scaleX: [1, 1.16, 1] } : { pathLength: 1, scaleX: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 50. CalendarMinus2 — CalendarMinus2Icon */
export function CalendarMinus2Icon({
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
      <path d="M3 9h18" />
      <motion.path
        d="M8 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: active ? baseSec * 0.08 : 0, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M10 15h4"
        initial={false}
        style={pivot(12, 15)}
        animate={active && !reduced ? { pathLength: [0.25, 1], scaleX: [1, 1.25, 1] } : { pathLength: 1, scaleX: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 51. CalendarOff — CalendarOffIcon */
export function CalendarOffIcon({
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
        animate={{ opacity: active && !reduced ? 0.72 : 1 }}
        transition={easeOut}
      >
        <path d="M16 2v3" />
        <path d="M21 9h-5.5" />
        <path d="M3 9h6" />
        <path d="M3.586 3.586A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.414-.586" />
        <path d="M8.656 3H19a2 2 0 0 1 2 2v10.344" />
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

/* 52. CalendarPlus2 — CalendarPlus2Icon */
export function CalendarPlus2Icon({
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
      <path d="M3 9h18" />
      <motion.path
        d="M8 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M16 2v3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, delay: active ? baseSec * 0.08 : 0, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M10 15h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M12 13v4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 53. CalendarRange — CalendarRangeIcon */
export function CalendarRangeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M16 2v3" />
      <path d="M3 9h18" />
      <path d="M8 2v3" />
      <motion.path
        d="M7 13h.01"
        initial={false}
        style={pivot(7, 13)}
        animate={active && !reduced ? { scale: [1, 1.4, 1] } : { scale: 1 }}
        transition={quick}
      />
      <motion.path
        d="M17 13h-6"
        initial={false}
        style={pivot(11, 13)}
        animate={active && !reduced ? { scaleX: [0.25, 1] } : { scaleX: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M13 17H7"
        initial={false}
        style={pivot(7, 17)}
        animate={active && !reduced ? { scaleX: [0.25, 1] } : { scaleX: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M17 17h.01"
        initial={false}
        style={pivot(17, 17)}
        animate={active && !reduced ? { scale: [1, 1.4, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * 0.22 : 0, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 54. CalendarRss — CalendarRssIcon */
export function CalendarRssIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M16 2v3" />
      <path d="M21 12.05V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4M3 9h18M8 2v3" />
      <motion.path
        d="M13 21h.01"
        initial={false}
        style={pivot(13, 21)}
        animate={active && !reduced ? { scale: [1, 1.4, 1] } : { scale: 1 }}
        transition={quick}
      />
      <motion.path
        d="M13 17a4 4 0 0 1 4 4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1], opacity: [0.35, 1] } : { pathLength: 1, opacity: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M13 13a8 8 0 0 1 8 8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1], opacity: [0.35, 1] } : { pathLength: 1, opacity: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * 0.18 : 0, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 55. CalendarSearch — CalendarSearchIcon */
export function CalendarSearchIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M16 2v3" />
      <path d="M21 10.69V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.25" />
      <path d="M3 9h18" />
      <path d="M8 2v3" />
      <motion.g
        initial={false}
        style={pivot(18, 17)}
        animate={
          active && !reduced
            ? { x: [0, -1.4, 0.8, 0], y: [0, -1.2, 0.6, 0], rotate: [0, -10, 6, 0] }
            : { x: 0, y: 0, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.15, times: [0, 0.4, 0.75, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <circle cx="18" cy="17" r="3" />
        <path d="M22 21l-1.875-1.875" />
      </motion.g>
    </IconSvg>
  );
}

/* 56. CalendarSync — CalendarSyncIcon */
export function CalendarSyncIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M16 2v3" />
      <path d="M21 8.517V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.517" />
      <path d="M3 9h4" />
      <path d="M8 2v3" />
      <motion.g
        initial={false}
        style={pivot(16, 16)}
        animate={{ rotate: active && !reduced ? -180 : 0 }}
        transition={easeInOut}
      >
        <path d="M11 10v4h4" />
        <path d="M11 14l1.535-1.605a5 5 0 0 1 8 1.5" />
        <path d="M21 18l-1.535 1.605a5 5 0 0 1-8-1.5" />
        <path d="M21 22v-4h-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 57. CalendarX — CalendarXIcon */
export function CalendarXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M8 2v3m8-3v3" />
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M3 9h18" />
      <motion.path
        d="M14 13l-4 4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M10 13l4 4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 58. CalendarX2 — CalendarX2Icon */
export function CalendarX2Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M16 2v3" />
      <path d="M21 12V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8" />
      <path d="M3 9h18" />
      <path d="M8 2v3" />
      <motion.path
        d="M17 16l5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M17 21l5-5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 59. Camcorder — CamcorderIcon */
export function CamcorderIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 14.472V18a2 2 0 0 1-2 2H5.914a2 2 0 0 1-2-2v-3.606" />
      <path d="M12 16h8a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-6.341" />
      <motion.circle
        cx="8"
        cy="10"
        r="6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.circle
        cx="8"
        cy="10"
        r="2"
        initial={false}
        style={pivot(8, 10)}
        animate={active && !reduced ? { scale: [1, 0.65, 1.15, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.35, 0.72, 1], ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 60. CamcorderOff — CamcorderOffIcon */
export function CamcorderOffIcon({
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
        animate={{ opacity: active && !reduced ? 0.72 : 1 }}
        transition={easeOut}
      >
        <path d="M10 10a2 2 0 1 1-2-2m2.002-3.656A6 6 0 0 1 13.659 8H20a2 2 0 0 1 2 2v4a2 2 0 0 1-.767 1.575M12 14.472V18a2 2 0 0 1-2 2H5.914a2 2 0 0 1-2-2v-3.606M12 16h4" />
        <path d="M13.123 13.123a6 6 0 1 1-8.246-8.246" />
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

/* 61. CameraOff — CameraOffIcon */
export function CameraOffIcon({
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
        animate={{ opacity: active && !reduced ? 0.72 : 1 }}
        transition={easeOut}
      >
        <path d="M14.564 14.558a3 3 0 1 1-4.122-4.121" />
        <path d="M20 20H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 .819-.175m2.879-2.801A2 2 0 0 1 10.004 4h3.993a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v7.344" />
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

/* 62. Can — CanIcon */
export function CanIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 10.5a9 2.5 0 0 1-18 0v8a9 2.5 0 0 0 18 0z" />
      <path d="M3 10.5a9 2.5 0 0 1 6.527-2.405M9 16.858a31 31 0 0 0 6 0" />
      <motion.path
        d="M21 10.5A9 2.5 25.32 0 0 4.59 3.47A9 2.5 25.32 0 0 21 10.5"
        initial={false}
        style={pivot(21, 10.5)}
        animate={{ rotate: active && !reduced ? 10 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 63. CanSoda — CanSodaIcon */
export function CanSodaIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(12, 22)}
        animate={active && !reduced ? { scaleY: [1, 0.94, 1.03, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.35, 0.72, 1], ease: EASE_OUT_CURVE }}
      >
        <path d="m17 22l1.664-2.496a2 2 0 0 0 .336-1.11V5.606a2 2 0 0 0-.336-1.11L17 2" />
        <path d="M18 22H6" />
        <path d="M18 2H6" />
        <path d="M7 22l-1.664-2.496A2 2 0 0 1 5 18.394V5.606a2 2 0 0 1 .336-1.11L7 2" />
      </motion.g>
      <motion.path
        d="M5 7h14"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M5 17h14"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 64. Candy — CandyIcon */
export function CandyIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M16.536 7.465a5 5 0 0 0-7.072 0l-2 2a5 5 0 0 0 0 7.07a5 5 0 0 0 7.072 0l2-2a5 5 0 0 0 0-7.07" />
      <motion.path
        d="M10 7v10.9"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M14 6.1V17"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M16 7V3a1 1 0 0 1 1.707-.707a2.5 2.5 0 0 0 2.152.717a1 1 0 0 1 1.131 1.131a2.5 2.5 0 0 0 .717 2.152A1 1 0 0 1 21 8h-4"
        initial={false}
        style={pivot(16.5, 7.5)}
        animate={active && !reduced ? { rotate: [0, -14, 0] } : { rotate: 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M8 17v4a1 1 0 0 1-1.707.707a2.5 2.5 0 0 0-2.152-.717a1 1 0 0 1-1.131-1.131a2.5 2.5 0 0 0-.717-2.152A1 1 0 0 1 3 16h4"
        initial={false}
        style={pivot(7.5, 16.5)}
        animate={active && !reduced ? { rotate: [0, 14, 0] } : { rotate: 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 65. CandyCane — CandyCaneIcon */
export function CandyCaneIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(4, 20)}
        animate={active && !reduced ? { rotate: [0, -8, 4, 0] } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M5.7 21a2 2 0 0 1-3.5-2l8.6-14a6 6 0 0 1 10.4 6a2 2 0 1 1-3.464-2a2 2 0 1 0-3.464-2z" />
        <motion.path
          d="M4.874 14.647l2.12 4.24"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={quick}
        />
        <motion.path
          d="M7.906 9.712l2.005 4.411"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }}
        />
        <motion.path
          d="m10.8 5l2.111 4.223"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }}
        />
        <motion.path
          d="M17.75 7L15 2.1"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * 0.24 : 0, ease: EASE_OUT_CURVE }}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 66. Cannabis — CannabisIcon */
export function CannabisIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 22v-4" />
      <motion.path
        d="M7 12c-1.5 0-4.5 1.5-5 3c3.5 1.5 6 1 6 1c-1.5 1.5-2 3.5-2 5c2.5 0 4.5-1.5 6-3c1.5 1.5 3.5 3 6 3c0-1.5-.5-3.5-2-5c0 0 2.5.5 6-1c-.5-1.5-3.5-3-5-3c1.5-1 4-4 4-6c-2.5 0-5.5 1.5-7 3c0-2.5-.5-5-2-7c-1.5 2-2 4.5-2 7c-1.5-1.5-4.5-3-7-3c0 2 2.5 5 4 6"
        initial={false}
        style={pivot(12, 18)}
        animate={active && !reduced ? { rotate: [0, -7, 5, 0] } : { rotate: 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 67. CannabisOff — CannabisOffIcon */
export function CannabisOffIcon({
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
        animate={{ opacity: active && !reduced ? 0.72 : 1 }}
        transition={easeOut}
      >
        <path d="M12 22v-4c1.5 1.5 3.5 3 6 3c0-1.5-.5-3.5-2-5" />
        <path d="M13.988 8.327C13.902 6.054 13.365 3.82 12 2a9.3 9.3 0 0 0-1.445 2.9" />
        <path d="M17.375 11.725C18.882 10.53 21 7.841 21 6c-2.324 0-5.08 1.296-6.662 2.684" />
        <path d="M21.024 15.378A15 15 0 0 0 22 15c-.426-1.279-2.67-2.557-4.25-2.907" />
        <path d="M6.995 6.992C5.714 6.4 4.29 6 3 6c0 2 2.5 5 4 6c-1.5 0-4.5 1.5-5 3c3.5 1.5 6 1 6 1c-1.5 1.5-2 3.5-2 5c2.5 0 4.5-1.5 6-3" />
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

/* 68. Cap — CapIcon */
export function CapIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(4, 15)}
        animate={active && !reduced ? { rotate: [0, 9, 0] } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M5 16c3.298 0 6-3 10-3a8 8 0 0 1 6.81 3.799a1.33 1.33 0 0 1 .19.701a.5.5 0 0 1-.5.5c-.732.001-2.04-1.004-3.5-1c-3.005.008-5.197 2.982-8 3c-2.761 0-5-1.79-5-4c-1.5 0-2.543-.664-2.713-1.3A8.5 8.5 0 1 1 19 12.5a8.6 8.6 0 0 1-.131 1.496" />
        <motion.path
          d="M11.04 4.017a12 12 0 0 0-2.631 11.101"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={quick}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 69. Captions — CaptionsIcon */
export function CaptionsIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="18" height="14" x="3" y="5" rx="2" ry="2" />
      <motion.path
        d="M7 11h2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M13 11h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M7 15h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M15 15h2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * 0.24 : 0, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 70. CaptionsOff — CaptionsOffIcon */
export function CaptionsOffIcon({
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
        animate={{ opacity: active && !reduced ? 0.72 : 1 }}
        transition={easeOut}
      >
        <path d="M10.5 5H19a2 2 0 0 1 2 2v8.5" />
        <path d="M17 11h-.5" />
        <path d="M19 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2" />
        <path d="M7 11h4" />
        <path d="M7 15h2.5" />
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

/* 71. Car — CarIcon */
export function CarIcon({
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
        animate={active && !reduced ? { x: [0, 2.4, 0], y: [0, -0.7, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
        <path d="M9 17h6" />
      </motion.g>
      <motion.circle
        cx="7"
        cy="17"
        r="2"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.4, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      />
      <motion.circle
        cx="17"
        cy="17"
        r="2"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.4, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 72. CarBattery — CarBatteryIcon */
export function CarBatteryIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 5v2" />
      <path d="M18 5v2" />
      <rect width="20" height="12" x="2" y="7" rx="2" />
      <motion.path
        d="M6 13h4"
        initial={false}
        style={pivot(8, 13)}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.g
        initial={false}
        style={pivot(16, 13)}
        animate={active && !reduced ? { scale: [1, 1.14, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_OUT_CURVE }}
      >
        <motion.path
          d="M14 13h4"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }}
        />
        <motion.path
          d="M16 15v-4"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 73. CarTaxiFront — CarTaxiFrontIcon */
export function CarTaxiFrontIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M5 18v2m14-2v2" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }}
      >
        <motion.path
          d="M10 2h4"
          initial={false}
          style={pivot(12, 2)}
          animate={active && !reduced ? { scaleX: [1, 1.25, 1] } : { scaleX: 1 }}
          transition={quick}
        />
        <path d="M21 8l-2 2l-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10L3 8" />
        <rect width="18" height="8" x="3" y="10" rx="2" />
        <motion.path
          d="M7 14h.01"
          initial={false}
          style={pivot(7, 14)}
          animate={active && !reduced ? { scale: [1, 1.5, 1] } : { scale: 1 }}
          transition={quick}
        />
        <motion.path
          d="M17 14h.01"
          initial={false}
          style={pivot(17, 14)}
          animate={active && !reduced ? { scale: [1, 1.5, 1] } : { scale: 1 }}
          transition={quick}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 74. Caravan — CaravanIcon */
export function CaravanIcon({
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
        animate={active && !reduced ? { x: [0, 2.4, 0], y: [0, -0.7, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M18 19V9a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v8a2 2 0 0 0 2 2h2" />
        <path d="M2 9h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2m20 4v1a1 1 0 0 1-1 1H10v-9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v9" />
      </motion.g>
      <motion.circle
        cx="8"
        cy="19"
        r="2"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.4, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 75. CardSim — CardSimIcon */
export function CardSimIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M14.172 2a2 2 0 0 1 1.414.586l3.828 3.828A2 2 0 0 1 20 7.828V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
      <motion.rect
        width="8"
        height="8"
        x="8"
        y="10"
        rx="2"
        initial={false}
        style={pivot(12, 14)}
        animate={active && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M8 14h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M12 14v4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 76. CaretsFromAxisDashedHorizontal — CaretsFromAxisDashedHorizontalIcon */
export function CaretsFromAxisDashedHorizontalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10 12H8m8 0h-2m8 0h-2M4 12H2" />
      <motion.path
        d="M7.298 6.288A1 1 0 0 0 8 8h8a1 1 0 0 0 .703-1.712l-3.991-3.99a1 1 0 0 0-1.424-.001z"
        initial={false}
        animate={active && !reduced ? { y: -1.8 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M7.298 17.712A1 1 0 0 1 8 16h8a1 1 0 0 1 .703 1.712l-3.991 3.99a1 1 0 0 1-1.424.001z"
        initial={false}
        animate={active && !reduced ? { y: 1.8 } : { y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 77. CaretsFromAxisDashedVertical — CaretsFromAxisDashedVerticalIcon */
export function CaretsFromAxisDashedVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 14v2m0 4v2m0-20v2m0 4v2" />
      <motion.path
        d="M6.288 16.703A1 1 0 0 0 8.001 16V8a1 1 0 0 0-1.713-.703l-3.99 3.991a1 1 0 0 0-.001 1.424z"
        initial={false}
        animate={active && !reduced ? { x: -1.8 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M17.712 16.703A1 1 0 0 1 15.999 16V8a1 1 0 0 1 1.713-.703l3.99 3.991a1 1 0 0 1 .001 1.424z"
        initial={false}
        animate={active && !reduced ? { x: 1.8 } : { x: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 78. CaretsFromAxisHorizontal — CaretsFromAxisHorizontalIcon */
export function CaretsFromAxisHorizontalIcon({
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
        d="M16.703 6.288A1 1 0 0 1 16 8H8a1 1 0 0 1-.703-1.712l3.991-3.99a1 1 0 0 1 1.425-.001z"
        initial={false}
        animate={active && !reduced ? { y: -1.8 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M7.298 17.712A1 1 0 0 1 8 16h8a1 1 0 0 1 .703 1.712l-3.991 3.99a1 1 0 0 1-1.424.001z"
        initial={false}
        animate={active && !reduced ? { y: 1.8 } : { y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 79. CaretsToAxisDashedHorizontal — CaretsToAxisDashedHorizontalIcon */
export function CaretsToAxisDashedHorizontalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10 12H8m8 0h-2m8 0h-2M4 12H2" />
      <motion.path
        d="M7.298 3.712A1 1 0 0 1 8 2h8a1 1 0 0 1 .703 1.712l-3.991 3.99a1 1 0 0 1-1.424.001z"
        initial={false}
        animate={active && !reduced ? { y: 1.8 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M7.298 20.288A1 1 0 0 0 8 22h8a1 1 0 0 0 .703-1.712l-3.991-3.99a1 1 0 0 0-1.424-.001z"
        initial={false}
        animate={active && !reduced ? { y: -1.8 } : { y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 80. CaretsToAxisDashedVertical — CaretsToAxisDashedVerticalIcon */
export function CaretsToAxisDashedVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 14v2m0 4v2m0-20v2m0 4v2" />
      <motion.path
        d="M3.712 16.703A1 1 0 0 1 2 16V8a1 1 0 0 1 1.712-.703l3.99 3.991a1 1 0 0 1 .001 1.424z"
        initial={false}
        animate={active && !reduced ? { x: 1.8 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M20.288 16.703A1 1 0 0 0 22 16V8a1 1 0 0 0-1.712-.703l-3.99 3.991a1 1 0 0 0-.001 1.424z"
        initial={false}
        animate={active && !reduced ? { x: -1.8 } : { x: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 81. CaretsToAxisHorizontal — CaretsToAxisHorizontalIcon */
export function CaretsToAxisHorizontalIcon({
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
        d="M7.298 3.712A1 1 0 0 1 8 2h8a1 1 0 0 1 .703 1.712l-3.991 3.99a1 1 0 0 1-1.424.001z"
        initial={false}
        animate={active && !reduced ? { y: 1.8 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M7.298 20.288A1 1 0 0 0 8 22h8a1 1 0 0 0 .703-1.712l-3.991-3.99a1 1 0 0 0-1.424-.001z"
        initial={false}
        animate={active && !reduced ? { y: -1.8 } : { y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 82. CaretsToAxisVertical — CaretsToAxisVerticalIcon */
export function CaretsToAxisVerticalIcon({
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
        d="M3.712 16.703A1 1 0 0 1 2 16V8a1 1 0 0 1 1.712-.703l3.99 3.991a1 1 0 0 1 .001 1.424z"
        initial={false}
        animate={active && !reduced ? { x: 1.8 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M20.288 16.703A1 1 0 0 0 22 16V8a1 1 0 0 0-1.712-.703l-3.99 3.991a1 1 0 0 0-.001 1.424z"
        initial={false}
        animate={active && !reduced ? { x: -1.8 } : { x: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 83. Carrot — CarrotIcon */
export function CarrotIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M15 16a1 1 0 0 0-7-7q-4 4-5.987 12.385a.5.5 0 0 0 .602.602Q11 20 15 16l-3-3" />
      <motion.path
        d="M8 15l-2.58-2.58"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M15 9q4 4 7 0q-3-4-7 0q4-4 0-7q-4 3 0 7"
        initial={false}
        style={pivot(15, 9)}
        animate={active && !reduced ? { rotate: [0, -12, 6, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.4, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 84. Carton — CartonIcon */
export function CartonIcon({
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
        style={pivot(6, 21)}
        animate={active && !reduced ? { rotate: [0, -10, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M13 22V10a2 2 0 0 1 .539-1.367L16 6H8L5.539 8.633A2 2 0 0 0 5 10v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V10a2 2 0 0 0-.539-1.367L16 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
        <motion.path
          d="M5 10h8"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={quick}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 85. CartonOff — CartonOffIcon */
export function CartonOffIcon({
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
        animate={{ opacity: active ? 0.75 : 1 }}
        transition={easeOut}
      >
        <path d="M10 10H5v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-1m-6 3v-9m.902-4.755L16 6h-4.343" />
        <path d="M19 13.343V10a2 2 0 0 0-.539-1.367L16 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-.857.486" />
        <path d="M7.034 7.034L5.539 8.633A2 2 0 0 0 5 10" />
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

/* 86. CaseSensitive — CaseSensitiveIcon */
export function CaseSensitiveIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(6.5, 16)}
        animate={active && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={easeOut}
      >
        <path d="M2 16l4.039-9.69a.5.5 0 0 1 .923 0L11 16" />
        <path d="M3.304 13h6.392" />
      </motion.g>
      <motion.circle
        cx="18.5"
        cy="12.5"
        r="3.5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M22 9v7"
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

/* 87. CaseUpper — CaseUpperIcon */
export function CaseUpperIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 16l4.039-9.69a.5.5 0 0 1 .923 0L11 16" />
      <motion.path
        d="M3.304 13h6.392"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M15 11h4.5a1 1 0 0 1 0 5h-4a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h3a1 1 0 0 1 0 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 88. CassetteTape — CassetteTapeIcon */
export function CassetteTapeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeInOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m6 20l.7-2.9A1.4 1.4 0 0 1 8.1 16h7.8a1.4 1.4 0 0 1 1.4 1l.7 3" />
      <motion.circle
        cx="8"
        cy="10"
        r="2"
        initial={false}
        style={pivot(8, 10)}
        animate={active && !reduced ? { pathLength: [0.25, 1], rotate: [0, 90] } : { pathLength: 1, rotate: 0 }}
        transition={easeInOut}
      />
      <motion.circle
        cx="16"
        cy="10"
        r="2"
        initial={false}
        style={pivot(16, 10)}
        animate={active && !reduced ? { pathLength: [0.25, 1], rotate: [0, 90] } : { pathLength: 1, rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.08 : 0, ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M8 12h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 89. Cast — CastIcon */
export function CastIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6" />
      <motion.path
        d="M2 20h.01"
        initial={false}
        style={pivot(2, 20)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={quick}
      />
      <motion.path
        d="M2 16a5 5 0 0 1 4 4"
        initial={false}
        style={pivot(2, 20)}
        animate={active && !reduced ? { opacity: [0.3, 1], scale: [0.92, 1.05, 1] } : { opacity: 1, scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.78, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M2 12a9 9 0 0 1 8 8"
        initial={false}
        style={pivot(2, 20)}
        animate={active && !reduced ? { opacity: [0.3, 1], scale: [0.92, 1.05, 1] } : { opacity: 1, scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.78, delay: active ? baseSec * 0.18 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 90. Castle — CastleIcon */
export function CastleIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9" />
      <path d="M22 11H2" />
      <path d="M18 3v8" />
      <path d="M18 5H6" />
      <path d="M6 3v8" />
      <motion.path
        d="M15 21v-3a3 3 0 0 0-6 0v3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M10 5V3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M14 5V3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 91. Cat — CatIcon */
export function CatIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeInOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(12, 21)}
        animate={active && !reduced ? { rotate: [0, -6, 0] } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M12 5c.67 0 1.35.09 2 .26c1.78-2 5.03-2.84 6.42-2.26c1.4.58-.42 7-.42 7c.57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44c0 0-1.89-6.42-.5-7s4.72.23 6.5 2.23A9 9 0 0 1 12 5" />
        <motion.path
          d="M8 14v.5"
          initial={false}
          style={pivot(8, 14.25)}
          animate={active && !reduced ? { scaleY: [1, 0.15, 1] } : { scaleY: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
          }
        />
        <motion.path
          d="M16 14v.5"
          initial={false}
          style={pivot(16, 14.25)}
          animate={active && !reduced ? { scaleY: [1, 0.15, 1] } : { scaleY: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
          }
        />
        <motion.path
          d="M11.25 16.25h1.5L12 17z"
          initial={false}
          animate={active && !reduced ? { y: [0, -0.8, 0] } : { y: 0 }}
          transition={quick}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 92. Cctv — CctvIcon */
export function CctvIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15" />
      <path d="M2 21v-4" />
      <motion.g
        initial={false}
        style={pivot(9, 15)}
        animate={active && !reduced ? { rotate: [0, -9, 7, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.35, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z" />
        <path d="M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97" />
        <motion.path
          d="M7 9h.01"
          initial={false}
          animate={active && !reduced ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
          transition={quick}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 93. Certificate — CertificateIcon */
export function CertificateIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 6.675V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8" />
      <motion.path
        d="M12 10H6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M6 14h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.circle
        cx="19"
        cy="13"
        r="3"
        initial={false}
        style={pivot(19, 13)}
        animate={active && !reduced ? { scale: [1, 1.14, 1] } : { scale: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M20.69 15.479l1.29 4.88a.5.5 0 0 1-.698.591l-1.843-.849a1 1 0 0 0-.879.001l-1.846.85a.5.5 0 0 1-.692-.593l1.29-4.88"
        initial={false}
        style={pivot(19, 15.5)}
        animate={active && !reduced ? { rotate: [0, -7, 4, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.4, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 94. ChartArea — ChartAreaIcon */
export function ChartAreaIcon({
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
        d="M7 11.207a.5.5 0 0 1 .146-.353l2-2a.5.5 0 0 1 .708 0l3.292 3.292a.5.5 0 0 0 .708 0l4.292-4.292a.5.5 0 0 1 .854.353V16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z"
        initial={false}
        style={pivot(13, 17)}
        animate={active && !reduced ? { scaleY: [0.4, 1.04, 1] } : { scaleY: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 95. ChartBar — ChartBarIcon */
export function ChartBarIcon({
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
        d="M7 6h3"
        initial={false}
        style={pivot(7, 6)}
        animate={active && !reduced ? { scaleX: [0.2, 1] } : { scaleX: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M7 11h12"
        initial={false}
        style={pivot(7, 11)}
        animate={active && !reduced ? { scaleX: [0.2, 1] } : { scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M7 16h8"
        initial={false}
        style={pivot(7, 16)}
        animate={active && !reduced ? { scaleX: [0.2, 1] } : { scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.2 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 96. ChartBarBig — ChartBarBigIcon */
export function ChartBarBigIcon({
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
      <motion.rect
        width="12"
        height="4"
        x="7"
        y="5"
        rx="1"
        initial={false}
        style={pivot(7, 7)}
        animate={active && !reduced ? { scaleX: [0.25, 1] } : { scaleX: 1 }}
        transition={easeOut}
      />
      <motion.rect
        width="9"
        height="4"
        x="7"
        y="13"
        rx="1"
        initial={false}
        style={pivot(7, 15)}
        animate={active && !reduced ? { scaleX: [0.25, 1] } : { scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 97. ChartBarDecreasing — ChartBarDecreasingIcon */
export function ChartBarDecreasingIcon({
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
        d="M7 6h12"
        initial={false}
        style={pivot(7, 6)}
        animate={active && !reduced ? { scaleX: [0.2, 1] } : { scaleX: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M7 11h8"
        initial={false}
        style={pivot(7, 11)}
        animate={active && !reduced ? { scaleX: [0.2, 1] } : { scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M7 16h3"
        initial={false}
        style={pivot(7, 16)}
        animate={active && !reduced ? { scaleX: [0.2, 1] } : { scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.2 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 98. ChartBarIncreasing — ChartBarIncreasingIcon */
export function ChartBarIncreasingIcon({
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
        d="M7 6h3"
        initial={false}
        style={pivot(7, 6)}
        animate={active && !reduced ? { scaleX: [0.2, 1] } : { scaleX: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M7 11h8"
        initial={false}
        style={pivot(7, 11)}
        animate={active && !reduced ? { scaleX: [0.2, 1] } : { scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M7 16h12"
        initial={false}
        style={pivot(7, 16)}
        animate={active && !reduced ? { scaleX: [0.2, 1] } : { scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.2 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 99. ChartBarStacked — ChartBarStackedIcon */
export function ChartBarStackedIcon({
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
      <motion.rect
        width="12"
        height="4"
        x="7"
        y="5"
        rx="1"
        initial={false}
        style={pivot(7, 7)}
        animate={active && !reduced ? { scaleX: [0.25, 1] } : { scaleX: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M15 5v4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.rect
        width="9"
        height="4"
        x="7"
        y="13"
        rx="1"
        initial={false}
        style={pivot(7, 15)}
        animate={active && !reduced ? { scaleX: [0.25, 1] } : { scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M11 13v4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.24 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 100. ChartCandlestick — ChartCandlestickIcon */
export function ChartCandlestickIcon({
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
        animate={active && !reduced ? { y: [0, 1.5, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M9 5v4" />
        <rect width="4" height="6" x="7" y="9" rx="1" />
        <path d="M9 15v2" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.1 : 0,
                times: [0, 0.45, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      >
        <path d="M17 3v2" />
        <rect width="4" height="8" x="15" y="5" rx="1" />
        <path d="M17 13v3" />
      </motion.g>
    </IconSvg>
  );
}

export const ANIMATED_BATCH_3C_ITEMS: AnimatedBatch3CItem[] = [
  { id: "bow-arrow", label: "Bow Arrow", componentName: "BowArrowIcon", motionSpec: "Nock back & arrow release", category: "Batch 3C", Icon: BowArrowIcon },
  { id: "bowl-chopsticks", label: "Bowl Chopsticks", componentName: "BowlChopsticksIcon", motionSpec: "Chopsticks lift & pinch over bowl", category: "Batch 3C", Icon: BowlChopsticksIcon },
  { id: "bowling", label: "Bowling", componentName: "BowlingIcon", motionSpec: "Ball rolls & pin rocks back", category: "Batch 3C", Icon: BowlingIcon },
  { id: "box", label: "Box", componentName: "BoxIcon", motionSpec: "Box shell anchored, seams trace", category: "Batch 3C", Icon: BoxIcon },
  { id: "boxes", label: "Boxes", componentName: "BoxesIcon", motionSpec: "Top cube lifts off base stack", category: "Batch 3C", Icon: BoxesIcon },
  { id: "boxes-linked", label: "Boxes Linked", componentName: "BoxesLinkedIcon", motionSpec: "Sequential link trace & cube pulse", category: "Batch 3C", Icon: BoxesLinkedIcon },
  { id: "boxing-glove", label: "Boxing Glove", componentName: "BoxingGloveIcon", motionSpec: "Wrist-pivoted forward jab", category: "Batch 3C", Icon: BoxingGloveIcon },
  { id: "braces-sigma", label: "Braces Sigma", componentName: "BracesSigmaIcon", motionSpec: "Braces open & sigma draws", category: "Batch 3C", Icon: BracesSigmaIcon },
  { id: "brain", label: "Brain", componentName: "BrainIcon", motionSpec: "Inner neural stem & fork fire", category: "Batch 3C", Icon: BrainIcon },
  { id: "brain-circuit", label: "Brain Circuit", componentName: "BrainCircuitIcon", motionSpec: "Circuit traces & nodes pulse out", category: "Batch 3C", Icon: BrainCircuitIcon },
  { id: "brain-off", label: "Brain Off", componentName: "BrainOffIcon", motionSpec: "Diagonal slash draws, host dims", category: "Batch 3C", Icon: BrainOffIcon },
  { id: "brick-wall", label: "Brick Wall", componentName: "BrickWallIcon", motionSpec: "Courses & brick joints trace up", category: "Batch 3C", Icon: BrickWallIcon },
  { id: "brick-wall-fire", label: "Brick Wall Fire", componentName: "BrickWallFireIcon", motionSpec: "Wall anchored, flame flickers", category: "Batch 3C", Icon: BrickWallFireIcon },
  { id: "brick-wall-shield", label: "Brick Wall Shield", componentName: "BrickWallShieldIcon", motionSpec: "Wall anchored, shield latches", category: "Batch 3C", Icon: BrickWallShieldIcon },
  { id: "bridge", label: "Bridge", componentName: "BridgeIcon", motionSpec: "Towers fixed, cables span across", category: "Batch 3C", Icon: BridgeIcon },
  { id: "briefcase-business", label: "Briefcase Business", componentName: "BriefcaseBusinessIcon", motionSpec: "Handle lifts, case settles into grip", category: "Batch 3C", Icon: BriefcaseBusinessIcon },
  { id: "briefcase-conveyor-belt", label: "Briefcase Conveyor Belt", componentName: "BriefcaseConveyorBeltIcon", motionSpec: "Case glides along conveyor track", category: "Batch 3C", Icon: BriefcaseConveyorBeltIcon },
  { id: "briefcase-plus", label: "Briefcase Plus", componentName: "BriefcasePlusIcon", motionSpec: "Host anchored, plus turns 90°", category: "Batch 3C", Icon: BriefcasePlusIcon },
  { id: "bring-to-front", label: "Bring To Front", componentName: "BringToFrontIcon", motionSpec: "Foreground square pops forward", category: "Batch 3C", Icon: BringToFrontIcon },
  { id: "broccoli", label: "Broccoli", componentName: "BroccoliIcon", motionSpec: "Stalk sway & floret creases trace", category: "Batch 3C", Icon: BroccoliIcon },
  { id: "broom", label: "Broom", componentName: "BroomIcon", motionSpec: "Handle-gripped sweeping arc", category: "Batch 3C", Icon: BroomIcon },
  { id: "broom-sparkles", label: "Broom Sparkles", componentName: "BroomSparklesIcon", motionSpec: "Broom sweeps, sparkles twinkle", category: "Batch 3C", Icon: BroomSparklesIcon },
  { id: "brush", label: "Brush", componentName: "BrushIcon", motionSpec: "Grip-pivoted painting stroke", category: "Batch 3C", Icon: BrushIcon },
  { id: "brush-cleaning", label: "Brush Cleaning", componentName: "BrushCleaningIcon", motionSpec: "Side-to-side scrubbing pass", category: "Batch 3C", Icon: BrushCleaningIcon },
  { id: "bug-off", label: "Bug Off", componentName: "BugOffIcon", motionSpec: "Diagonal slash draws, bug dims", category: "Batch 3C", Icon: BugOffIcon },
  { id: "bug-play", label: "Bug Play", componentName: "BugPlayIcon", motionSpec: "Antennae twitch, play badge nudges", category: "Batch 3C", Icon: BugPlayIcon },
  { id: "bug-stop", label: "Bug Stop", componentName: "BugStopIcon", motionSpec: "Stop square presses at (19,18)", category: "Batch 3C", Icon: BugStopIcon },
  { id: "bug-x", label: "Bug X", componentName: "BugXIcon", motionSpec: "Sequential × stroke draw-on", category: "Batch 3C", Icon: BugXIcon },
  { id: "building", label: "Building", componentName: "BuildingIcon", motionSpec: "Staggered floor lights & door", category: "Batch 3C", Icon: BuildingIcon },
  { id: "building-complex", label: "Building Complex", componentName: "BuildingComplexIcon", motionSpec: "Central tower & floors trace", category: "Batch 3C", Icon: BuildingComplexIcon },
  { id: "building-complex-plus", label: "Building Complex Plus", componentName: "BuildingComplexPlusIcon", motionSpec: "Corner plus badge draws at (19,19)", category: "Batch 3C", Icon: BuildingComplexPlusIcon },
  { id: "bus-front", label: "Bus Front", componentName: "BusFrontIcon", motionSpec: "Chassis suspension lift & headlights", category: "Batch 3C", Icon: BusFrontIcon },
  { id: "cable", label: "Cable", componentName: "CableIcon", motionSpec: "Prongs extend & cable traces", category: "Batch 3C", Icon: CableIcon },
  { id: "cable-car", label: "Cable Car", componentName: "CableCarIcon", motionSpec: "Gondola glides along cable slope", category: "Batch 3C", Icon: CableCarIcon },
  { id: "cake", label: "Cake", componentName: "CakeIcon", motionSpec: "Frosting trace & candle flicker", category: "Batch 3C", Icon: CakeIcon },
  { id: "cake-slice", label: "Cake Slice", componentName: "CakeSliceIcon", motionSpec: "Filling lines & cherry bounce", category: "Batch 3C", Icon: CakeSliceIcon },
  { id: "calculator", label: "Calculator", componentName: "CalculatorIcon", motionSpec: "Keypad tap cascade & display", category: "Batch 3C", Icon: CalculatorIcon },
  { id: "calendar1", label: "Calendar 1", componentName: "Calendar1Icon", motionSpec: "Staggered rings & numeral draw", category: "Batch 3C", Icon: Calendar1Icon },
  { id: "calendar-arrow-left", label: "Calendar Arrow Left", componentName: "CalendarArrowLeftIcon", motionSpec: "Arrow glides left -2.4px", category: "Batch 3C", Icon: CalendarArrowLeftIcon },
  { id: "calendar-arrow-right", label: "Calendar Arrow Right", componentName: "CalendarArrowRightIcon", motionSpec: "Arrow glides right +2.4px", category: "Batch 3C", Icon: CalendarArrowRightIcon },
  { id: "calendar-arrow-up", label: "Calendar Arrow Up", componentName: "CalendarArrowUpIcon", motionSpec: "Arrow glides up -2.4px", category: "Batch 3C", Icon: CalendarArrowUpIcon },
  { id: "calendar-check", label: "Calendar Check", componentName: "CalendarCheckIcon", motionSpec: "Checkmark draws & rings lift", category: "Batch 3C", Icon: CalendarCheckIcon },
  { id: "calendar-check2", label: "Calendar Check 2", componentName: "CalendarCheck2Icon", motionSpec: "Corner checkmark draws in", category: "Batch 3C", Icon: CalendarCheck2Icon },
  { id: "calendar-chevrons-left", label: "Calendar Chevrons Left", componentName: "CalendarChevronsLeftIcon", motionSpec: "Staggered chevrons glide left", category: "Batch 3C", Icon: CalendarChevronsLeftIcon },
  { id: "calendar-clock", label: "Calendar Clock", componentName: "CalendarClockIcon", motionSpec: "Clock hands turn around (17,17)", category: "Batch 3C", Icon: CalendarClockIcon },
  { id: "calendar-cog", label: "Calendar Cog", componentName: "CalendarCogIcon", motionSpec: "Corner cog 45° detent at (18,18)", category: "Batch 3C", Icon: CalendarCogIcon },
  { id: "calendar-fold", label: "Calendar Fold", componentName: "CalendarFoldIcon", motionSpec: "Page fold trace & ring lift", category: "Batch 3C", Icon: CalendarFoldIcon },
  { id: "calendar-heart", label: "Calendar Heart", componentName: "CalendarHeartIcon", motionSpec: "Corner heart lub-dub at (18,17.75)", category: "Batch 3C", Icon: CalendarHeartIcon },
  { id: "calendar-minus", label: "Calendar Minus", componentName: "CalendarMinusIcon", motionSpec: "Corner minus draw at (19,18)", category: "Batch 3C", Icon: CalendarMinusIcon },
  { id: "calendar-minus2", label: "Calendar Minus 2", componentName: "CalendarMinus2Icon", motionSpec: "Rings lift & minus bar expands", category: "Batch 3C", Icon: CalendarMinus2Icon },
  { id: "calendar-off", label: "Calendar Off", componentName: "CalendarOffIcon", motionSpec: "Slash draw-on over dimmed calendar", category: "Batch 3C", Icon: CalendarOffIcon },
  { id: "calendar-plus2", label: "Calendar Plus 2", componentName: "CalendarPlus2Icon", motionSpec: "Ring lift & plus draw-on", category: "Batch 3C", Icon: CalendarPlus2Icon },
  { id: "calendar-range", label: "Calendar Range", componentName: "CalendarRangeIcon", motionSpec: "Staggered range bar sweep", category: "Batch 3C", Icon: CalendarRangeIcon },
  { id: "calendar-rss", label: "Calendar Rss", componentName: "CalendarRssIcon", motionSpec: "Staggered RSS arc ripple", category: "Batch 3C", Icon: CalendarRssIcon },
  { id: "calendar-search", label: "Calendar Search", componentName: "CalendarSearchIcon", motionSpec: "Magnifier inspection sweep", category: "Batch 3C", Icon: CalendarSearchIcon },
  { id: "calendar-sync", label: "Calendar Sync", componentName: "CalendarSyncIcon", motionSpec: "180° sync spin around (16, 16)", category: "Batch 3C", Icon: CalendarSyncIcon },
  { id: "calendar-x", label: "Calendar X", componentName: "CalendarXIcon", motionSpec: "Sequential X cross draw-on", category: "Batch 3C", Icon: CalendarXIcon },
  { id: "calendar-x2", label: "Calendar X 2", componentName: "CalendarX2Icon", motionSpec: "Corner X sequential draw-on", category: "Batch 3C", Icon: CalendarX2Icon },
  { id: "camcorder", label: "Camcorder", componentName: "CamcorderIcon", motionSpec: "Lens ring trace & aperture focus", category: "Batch 3C", Icon: CamcorderIcon },
  { id: "camcorder-off", label: "Camcorder Off", componentName: "CamcorderOffIcon", motionSpec: "Slash draw-on over dimmed body", category: "Batch 3C", Icon: CamcorderOffIcon },
  { id: "camera-off", label: "Camera Off", componentName: "CameraOffIcon", motionSpec: "Slash draw-on over dimmed camera", category: "Batch 3C", Icon: CameraOffIcon },
  { id: "can", label: "Can", componentName: "CanIcon", motionSpec: "Hinged lid swing at (21, 10.5)", category: "Batch 3C", Icon: CanIcon },
  { id: "can-soda", label: "Can Soda", componentName: "CanSodaIcon", motionSpec: "Base settle & label band sweep", category: "Batch 3C", Icon: CanSodaIcon },
  { id: "candy", label: "Candy", componentName: "CandyIcon", motionSpec: "Wrapper end twist & stripe draw", category: "Batch 3C", Icon: CandyIcon },
  { id: "candy-cane", label: "Candy Cane", componentName: "CandyCaneIcon", motionSpec: "Base tilt & staggered stripe cascade", category: "Batch 3C", Icon: CandyCaneIcon },
  { id: "cannabis", label: "Cannabis", componentName: "CannabisIcon", motionSpec: "Leaf sway anchored on stem", category: "Batch 3C", Icon: CannabisIcon },
  { id: "cannabis-off", label: "Cannabis Off", componentName: "CannabisOffIcon", motionSpec: "Slash draw-on over dimmed leaf", category: "Batch 3C", Icon: CannabisOffIcon },
  { id: "cap", label: "Cap", componentName: "CapIcon", motionSpec: "Cap tip & crown seam trace", category: "Batch 3C", Icon: CapIcon },
  { id: "captions", label: "Captions", componentName: "CaptionsIcon", motionSpec: "Staggered subtitle bar draw-on", category: "Batch 3C", Icon: CaptionsIcon },
  { id: "captions-off", label: "Captions Off", componentName: "CaptionsOffIcon", motionSpec: "Slash draw-on over dimmed captions", category: "Batch 3C", Icon: CaptionsOffIcon },
  { id: "car", label: "Car", componentName: "CarIcon", motionSpec: "Forward drive with chassis suspension", category: "Batch 3C", Icon: CarIcon },
  { id: "car-battery", label: "Car Battery", componentName: "CarBatteryIcon", motionSpec: "Anchored case, polarity symbol draw", category: "Batch 3C", Icon: CarBatteryIcon },
  { id: "car-taxi-front", label: "Car Taxi Front", componentName: "CarTaxiFrontIcon", motionSpec: "Planted tires, headlight flash & roof pulse", category: "Batch 3C", Icon: CarTaxiFrontIcon },
  { id: "caravan", label: "Caravan", componentName: "CaravanIcon", motionSpec: "Towed glide with axle suspension", category: "Batch 3C", Icon: CaravanIcon },
  { id: "card-sim", label: "Card Sim", componentName: "CardSimIcon", motionSpec: "Anchored card, chip trace draw-on", category: "Batch 3C", Icon: CardSimIcon },
  { id: "carets-from-axis-dashed-horizontal", label: "Carets From Axis Dashed Horizontal", componentName: "CaretsFromAxisDashedHorizontalIcon", motionSpec: "Carets separate vertically from dashed axis", category: "Batch 3C", Icon: CaretsFromAxisDashedHorizontalIcon },
  { id: "carets-from-axis-dashed-vertical", label: "Carets From Axis Dashed Vertical", componentName: "CaretsFromAxisDashedVerticalIcon", motionSpec: "Carets separate horizontally from dashed axis", category: "Batch 3C", Icon: CaretsFromAxisDashedVerticalIcon },
  { id: "carets-from-axis-horizontal", label: "Carets From Axis Horizontal", componentName: "CaretsFromAxisHorizontalIcon", motionSpec: "Carets separate vertically from solid axis", category: "Batch 3C", Icon: CaretsFromAxisHorizontalIcon },
  { id: "carets-to-axis-dashed-horizontal", label: "Carets To Axis Dashed Horizontal", componentName: "CaretsToAxisDashedHorizontalIcon", motionSpec: "Carets converge vertically toward dashed axis", category: "Batch 3C", Icon: CaretsToAxisDashedHorizontalIcon },
  { id: "carets-to-axis-dashed-vertical", label: "Carets To Axis Dashed Vertical", componentName: "CaretsToAxisDashedVerticalIcon", motionSpec: "Carets converge horizontally toward dashed axis", category: "Batch 3C", Icon: CaretsToAxisDashedVerticalIcon },
  { id: "carets-to-axis-horizontal", label: "Carets To Axis Horizontal", componentName: "CaretsToAxisHorizontalIcon", motionSpec: "Carets converge vertically toward solid axis", category: "Batch 3C", Icon: CaretsToAxisHorizontalIcon },
  { id: "carets-to-axis-vertical", label: "Carets To Axis Vertical", componentName: "CaretsToAxisVerticalIcon", motionSpec: "Carets converge horizontally toward solid axis", category: "Batch 3C", Icon: CaretsToAxisVerticalIcon },
  { id: "carrot", label: "Carrot", componentName: "CarrotIcon", motionSpec: "Leafy greens sway from crown stem", category: "Batch 3C", Icon: CarrotIcon },
  { id: "carton", label: "Carton", componentName: "CartonIcon", motionSpec: "Pour tilt from bottom-left base", category: "Batch 3C", Icon: CartonIcon },
  { id: "carton-off", label: "Carton Off", componentName: "CartonOffIcon", motionSpec: "Host dims; diagonal slash draws", category: "Batch 3C", Icon: CartonOffIcon },
  { id: "case-sensitive", label: "Case Sensitive", componentName: "CaseSensitiveIcon", motionSpec: "Uppercase lift; lowercase traces sequentially", category: "Batch 3C", Icon: CaseSensitiveIcon },
  { id: "case-upper", label: "Case Upper", componentName: "CaseUpperIcon", motionSpec: "Staggered left-to-right stroke trace", category: "Batch 3C", Icon: CaseUpperIcon },
  { id: "cassette-tape", label: "Cassette Tape", componentName: "CassetteTapeIcon", motionSpec: "Dual reels wind; tape feeds across", category: "Batch 3C", Icon: CassetteTapeIcon },
  { id: "cast", label: "Cast", componentName: "CastIcon", motionSpec: "Screen static; staggered signal arcs radiate", category: "Batch 3C", Icon: CastIcon },
  { id: "castle", label: "Castle", componentName: "CastleIcon", motionSpec: "Walls grounded; gate draws & turrets lift", category: "Batch 3C", Icon: CastleIcon },
  { id: "cat", label: "Cat", componentName: "CatIcon", motionSpec: "Attentive head tilt, eye blink & nose twitch", category: "Batch 3C", Icon: CatIcon },
  { id: "cctv", label: "Cctv", componentName: "CctvIcon", motionSpec: "Bracket fixed; camera pans on swivel", category: "Batch 3C", Icon: CctvIcon },
  { id: "certificate", label: "Certificate", componentName: "CertificateIcon", motionSpec: "Frame fixed; lines trace & seal stamps", category: "Batch 3C", Icon: CertificateIcon },
  { id: "chart-area", label: "Chart Area", componentName: "ChartAreaIcon", motionSpec: "Axis fixed; area rises from baseline", category: "Batch 3C", Icon: ChartAreaIcon },
  { id: "chart-bar", label: "Chart Bar", componentName: "ChartBarIcon", motionSpec: "Axis fixed; staggered horizontal bar growth", category: "Batch 3C", Icon: ChartBarIcon },
  { id: "chart-bar-big", label: "Chart Bar Big", componentName: "ChartBarBigIcon", motionSpec: "Axis fixed; staggered wide bars grow", category: "Batch 3C", Icon: ChartBarBigIcon },
  { id: "chart-bar-decreasing", label: "Chart Bar Decreasing", componentName: "ChartBarDecreasingIcon", motionSpec: "Axis fixed; descending bars grow staggered", category: "Batch 3C", Icon: ChartBarDecreasingIcon },
  { id: "chart-bar-increasing", label: "Chart Bar Increasing", componentName: "ChartBarIncreasingIcon", motionSpec: "Axis fixed; ascending bars grow staggered", category: "Batch 3C", Icon: ChartBarIncreasingIcon },
  { id: "chart-bar-stacked", label: "Chart Bar Stacked", componentName: "ChartBarStackedIcon", motionSpec: "Axis fixed; stacked bars & dividers grow", category: "Batch 3C", Icon: ChartBarStackedIcon },
  { id: "chart-candlestick", label: "Chart Candlestick", componentName: "ChartCandlestickIcon", motionSpec: "Axis fixed; candlesticks tick in counter-phase", category: "Batch 3C", Icon: ChartCandlestickIcon },
];
