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

export interface AnimatedBatch3AItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 3A";
  Icon: (props: AnimatedIconProps) => ReactElement;
}

/* 1. AArrowUp — AArrowUpIcon */
export function AArrowUpIcon({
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
        style={pivot(6.5, 16)}
        animate={active && !reduced ? { scale: 1.1 } : { scale: 1 }}
        transition={easeOut}
      >
        <path d="M2 16l4.039 -9.69a.5 .5 0 0 1 .923 0L11 16" />
        <path d="M3.304 13h6.392" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M14 11l4 -4l4 4" />
        <path d="M18 16V7" />
      </motion.g>
    </IconSvg>
  );
}

/* 2. ALargeSmall — ALargeSmallIcon */
export function ALargeSmallIcon({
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
        style={pivot(6.5, 16)}
        animate={active && !reduced ? { scale: 1.1 } : { scale: 1 }}
        transition={easeOut}
      >
        <path d="M2 16l4.039 -9.69a.5 .5 0 0 1 .923 0L11 16" />
        <path d="M3.304 13h6.392" />
      </motion.g>
      <motion.g
        initial={false}
        style={pivot(18.5, 16)}
        animate={active && !reduced ? { scale: 0.88 } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      >
        <path d="M15 16l2.536 -7.328a1.02 1.02 1 0 1 1.928 0L22 16" />
        <path d="M15.697 14h5.606" />
      </motion.g>
    </IconSvg>
  );
}

/* 3. Ad — AdIcon */
export function AdIcon({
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
        d="M10 15v-4a2 2 0 0 0 -4 0v4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M10 13H6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M14 14.5a.5 .5 0 0 0 .5 .5h1a2.5 2.5 0 0 0 2.5 -2.5v-1A2.5 2.5 0 0 0 15.5 9h-1a.5 .5 0 0 0 -.5 .5z"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.78, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 4. AirVent — AirVentIcon */
export function AirVentIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 12H4a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2v5a2 2 0 0 1 -2 2h-2" />
      <motion.path
        d="M6 8h12"
        initial={false}
        animate={active && !reduced ? { y: 1.1 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M6.6 15.572A2 2 0 1 0 10 17v-5"
        initial={false}
        style={pivot(10, 12)}
        animate={active && !reduced ? { y: [0, 1.8, 0], rotate: [0, 6, 0] } : { y: 0, rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M18 17.5a2.5 2.5 0 1 1 -4 2.03V12"
        initial={false}
        style={pivot(14, 12)}
        animate={active && !reduced ? { y: [0, 1.8, 0], rotate: [0, -6, 0] } : { y: 0, rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.1 : 0,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 5. Airplay — AirplayIcon */
export function AirplayIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M5 17H4a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-1" />
      <motion.path
        d="M12 15l5 6H7Z"
        initial={false}
        style={pivot(12, 18)}
        animate={active && !reduced ? { y: -2.0, scale: 1.05 } : { y: 0, scale: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 6. AlarmClockCheck — AlarmClockCheckIcon */
export function AlarmClockCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="13" r="8" />
      <path d="M6.38 18.7L4 21" />
      <path d="M17.64 18.67L20 21" />
      <motion.path
        d="M5 3L2 6"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M22 6l-3 -3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.85,
                delay: active ? baseSec * 0.06 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M9 13l2 2l4 -4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 7. AlarmClockOff — AlarmClockOffIcon */
export function AlarmClockOffIcon({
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
        animate={{ opacity: active ? 0.75 : 1 }}
        transition={easeOut}
      >
        <path d="M6.87 6.87a8 8 0 1 0 11.26 11.26" />
        <path d="M19.9 14.25a8 8 0 0 0 -9.15 -9.15" />
        <path d="M22 6l-3 -3" />
        <path d="M6.26 18.67L4 21" />
        <path d="M4 4L2 6" />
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

/* 8. AlarmClockPlus — AlarmClockPlusIcon */
export function AlarmClockPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="13" r="8" />
      <path d="M6.38 18.7L4 21" />
      <path d="M17.64 18.67L20 21" />
      <motion.path
        d="M5 3L2 6"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M22 6l-3 -3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.85,
                delay: active ? baseSec * 0.06 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.g
        initial={false}
        style={pivot(12, 13)}
        animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <motion.path
          d="M12 10v6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.55, ease: EASE_OUT_CURVE }
          }
        />
        <motion.path
          d="M9 13h6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.55, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 9. AlarmSmoke — AlarmSmokeIcon */
export function AlarmSmokeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 3a1 1 0 0 1 1 1v2a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V4a1 1 0 0 1 1 -1z" />
      <path d="M19 8l-.8 3a1.25 1.25 0 0 1 -1.2 1H7a1.25 1.25 0 0 1 -1.2 -1L5 8" />
      <motion.path
        d="M6 21c0 -2.5 2 -2.5 2 -5"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M11 21c0 -2.5 2 -2.5 2 -5"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.1 : 0,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M16 21c0 -2.5 2 -2.5 2 -5"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.2 : 0,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 10. AlignCenterHorizontal — AlignCenterHorizontalIcon */
export function AlignCenterHorizontalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 12h20" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: 1.6 } : { y: 0 }}
        transition={easeOut}
      >
        <path d="M10 8V4a2 2 0 0 0 -2 -2H6a2 2 0 0 0 -2 2v4" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: -1.6 } : { y: 0 }}
        transition={easeOut}
      >
        <path d="M10 16v4a2 2 0 0 1 -2 2H6a2 2 0 0 1 -2 -2v-4" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: 1.6 } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      >
        <path d="M14 8V7c0 -1.1 .9 -2 2 -2h2a2 2 0 0 1 2 2v1" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: -1.6 } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      >
        <path d="M20 16v1a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2v-1" />
      </motion.g>
    </IconSvg>
  );
}

/* 11. AlignCenterVertical — AlignCenterVerticalIcon */
export function AlignCenterVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 2v20" />
      <motion.path
        d="M8 10H4a2 2 0 0 1 -2 -2V6c0 -1.1 .9 -2 2 -2h4"
        initial={false}
        animate={active && !reduced ? { x: 1.6 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M16 10h4a2 2 0 0 0 2 -2V6a2 2 0 0 0 -2 -2h-4"
        initial={false}
        animate={active && !reduced ? { x: -1.6 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M8 20H7a2 2 0 0 1 -2 -2v-2c0 -1.1 .9 -2 2 -2h1"
        initial={false}
        animate={active && !reduced ? { x: 1.6 } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 14h1a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-1"
        initial={false}
        animate={active && !reduced ? { x: -1.6 } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 12. AlignEndHorizontal — AlignEndHorizontalIcon */
export function AlignEndHorizontalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 22H2" />
      <motion.rect
        width="6"
        height="16"
        x="4"
        y="2"
        rx="2"
        initial={false}
        animate={active && !reduced ? { y: 2.2 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="6"
        height="9"
        x="14"
        y="9"
        rx="2"
        initial={false}
        animate={active && !reduced ? { y: 2.2 } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 13. AlignEndVertical — AlignEndVerticalIcon */
export function AlignEndVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 22V2" />
      <motion.rect
        width="16"
        height="6"
        x="2"
        y="4"
        rx="2"
        initial={false}
        animate={active && !reduced ? { x: 2.2 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="9"
        height="6"
        x="9"
        y="14"
        rx="2"
        initial={false}
        animate={active && !reduced ? { x: 2.2 } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 14. AlignHorizontalDistributeEnd — AlignHorizontalDistributeEndIcon */
export function AlignHorizontalDistributeEndIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10 2v20" />
      <path d="M20 2v20" />
      <motion.rect
        width="6"
        height="14"
        x="4"
        y="5"
        rx="2"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.8, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.36, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.rect
        width="6"
        height="10"
        x="14"
        y="7"
        rx="2"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.8, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.1 : 0,
                times: [0, 0.36, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 15. AlignHorizontalDistributeStart — AlignHorizontalDistributeStartIcon */
export function AlignHorizontalDistributeStartIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 2v20" />
      <path d="M14 2v20" />
      <motion.rect
        width="6"
        height="14"
        x="4"
        y="5"
        rx="2"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.8, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.36, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.rect
        width="6"
        height="10"
        x="14"
        y="7"
        rx="2"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.8, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.1 : 0,
                times: [0, 0.36, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 16. AlignHorizontalJustifyCenter — AlignHorizontalJustifyCenterIcon */
export function AlignHorizontalJustifyCenterIcon({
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
      <motion.rect
        width="6"
        height="14"
        x="2"
        y="5"
        rx="2"
        initial={false}
        animate={active && !reduced ? { x: 2.0 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="6"
        height="10"
        x="16"
        y="7"
        rx="2"
        initial={false}
        animate={active && !reduced ? { x: -2.0 } : { x: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 17. AlignHorizontalJustifyEnd — AlignHorizontalJustifyEndIcon */
export function AlignHorizontalJustifyEndIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 2v20" />
      <motion.rect
        width="6"
        height="14"
        x="2"
        y="5"
        rx="2"
        initial={false}
        animate={active && !reduced ? { x: 2.2 } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.rect
        width="6"
        height="10"
        x="12"
        y="7"
        rx="2"
        initial={false}
        animate={active && !reduced ? { x: 2.2 } : { x: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 18. AlignHorizontalJustifyStart — AlignHorizontalJustifyStartIcon */
export function AlignHorizontalJustifyStartIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 2v20" />
      <motion.rect
        width="6"
        height="14"
        x="6"
        y="5"
        rx="2"
        initial={false}
        animate={active && !reduced ? { x: -2.2 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="6"
        height="10"
        x="16"
        y="7"
        rx="2"
        initial={false}
        animate={active && !reduced ? { x: -2.2 } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 19. AlignHorizontalSpaceAround — AlignHorizontalSpaceAroundIcon */
export function AlignHorizontalSpaceAroundIcon({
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
        d="M4 22V2"
        initial={false}
        animate={active && !reduced ? { x: -1.6 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M20 22V2"
        initial={false}
        animate={active && !reduced ? { x: 1.6 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="6"
        height="10"
        x="9"
        y="7"
        rx="2"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: 1.08 } : { scale: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 20. AlignHorizontalSpaceBetween — AlignHorizontalSpaceBetweenIcon */
export function AlignHorizontalSpaceBetweenIcon({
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
        animate={active && !reduced ? { x: -1.5 } : { x: 0 }}
        transition={easeOut}
      >
        <path d="M3 2v20" />
        <rect width="6" height="14" x="3" y="5" rx="2" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: 1.5 } : { x: 0 }}
        transition={easeOut}
      >
        <path d="M21 2v20" />
        <rect width="6" height="10" x="15" y="7" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 21. AlignStartVertical — AlignStartVerticalIcon */
export function AlignStartVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 2v20" />
      <motion.rect
        width="16"
        height="6"
        x="6"
        y="4"
        rx="2"
        initial={false}
        animate={active && !reduced ? { x: -2.2 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="9"
        height="6"
        x="6"
        y="14"
        rx="2"
        initial={false}
        animate={active && !reduced ? { x: -2.2 } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 22. AlignVerticalDistributeCenter — AlignVerticalDistributeCenterIcon */
export function AlignVerticalDistributeCenterIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 17h-3" />
      <path d="M22 7h-5" />
      <path d="M5 17H2" />
      <path d="M7 7H2" />
      <motion.rect
        width="10"
        height="6"
        x="7"
        y="4"
        rx="2"
        initial={false}
        animate={active && !reduced ? { y: -1.4 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="14"
        height="6"
        x="5"
        y="14"
        rx="2"
        initial={false}
        animate={active && !reduced ? { y: 1.4 } : { y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 23. AlignVerticalDistributeEnd — AlignVerticalDistributeEndIcon */
export function AlignVerticalDistributeEndIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 10h20" />
      <path d="M2 20h20" />
      <motion.rect
        width="10"
        height="6"
        x="7"
        y="4"
        rx="2"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.36, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.rect
        width="14"
        height="6"
        x="5"
        y="14"
        rx="2"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.1 : 0,
                times: [0, 0.36, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 24. AlignVerticalDistributeStart — AlignVerticalDistributeStartIcon */
export function AlignVerticalDistributeStartIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 4h20" />
      <path d="M2 14h20" />
      <motion.rect
        width="10"
        height="6"
        x="7"
        y="4"
        rx="2"
        initial={false}
        animate={active && !reduced ? { y: [0, 1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.36, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.rect
        width="14"
        height="6"
        x="5"
        y="14"
        rx="2"
        initial={false}
        animate={active && !reduced ? { y: [0, 1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.1 : 0,
                times: [0, 0.36, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 25. AlignVerticalJustifyCenter — AlignVerticalJustifyCenterIcon */
export function AlignVerticalJustifyCenterIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 12h20" />
      <motion.rect
        width="10"
        height="6"
        x="7"
        y="2"
        rx="2"
        initial={false}
        animate={active && !reduced ? { y: 2.0 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="14"
        height="6"
        x="5"
        y="16"
        rx="2"
        initial={false}
        animate={active && !reduced ? { y: -2.0 } : { y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 26. AlignVerticalJustifyEnd — AlignVerticalJustifyEndIcon */
export function AlignVerticalJustifyEndIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 22h20" />
      <motion.rect
        width="14"
        height="6"
        x="5"
        y="12"
        rx="2"
        initial={false}
        animate={active && !reduced ? { y: 2.2 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="10"
        height="6"
        x="7"
        y="2"
        rx="2"
        initial={false}
        animate={active && !reduced ? { y: 2.6 } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 27. AlignVerticalJustifyStart — AlignVerticalJustifyStartIcon */
export function AlignVerticalJustifyStartIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 2h20" />
      <motion.rect
        width="10"
        height="6"
        x="7"
        y="6"
        rx="2"
        initial={false}
        animate={active && !reduced ? { y: -2.2 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="14"
        height="6"
        x="5"
        y="16"
        rx="2"
        initial={false}
        animate={active && !reduced ? { y: -2.6 } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 28. AlignVerticalSpaceBetween — AlignVerticalSpaceBetweenIcon */
export function AlignVerticalSpaceBetweenIcon({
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
        animate={active && !reduced ? { y: -1.8 } : { y: 0 }}
        transition={easeOut}
      >
        <path d="M2 3h20" />
        <rect width="10" height="6" x="7" y="3" rx="2" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: 1.8 } : { y: 0 }}
        transition={easeOut}
      >
        <path d="M2 21h20" />
        <rect width="14" height="6" x="5" y="15" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 29. Ambulance — AmbulanceIcon */
export function AmbulanceIcon({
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
        animate={active && !reduced ? { x: [0, 2.4, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.25, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <circle cx="17" cy="18" r="2" />
        <circle cx="7" cy="18" r="2" />
        <motion.g
          initial={false}
          animate={active && !reduced ? { y: [0, -0.9, 0] } : { y: 0 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 1.25, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
          }
        >
          <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
          <path d="M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14" />
          <path d="M9 18h6" />
          <motion.g
            initial={false}
            style={pivot(8, 10)}
            animate={active && !reduced ? { scale: [1, 1.22, 1] } : { scale: 1 }}
            transition={
              reduced
                ? INSTANT
                : { duration: baseSec * 1.1, times: [0, 0.42, 1], ease: EASE_OUT_CURVE }
            }
          >
            <path d="M10 10H6" />
            <path d="M8 8v4" />
          </motion.g>
        </motion.g>
      </motion.g>
    </IconSvg>
  );
}

/* 30. Ampersand — AmpersandIcon */
export function AmpersandIcon({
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
        d="M17.5 12a8 8 0 0 1-8 8A4.5 4.5 0 0 1 5 15.5c0-6 8-4 8-8.5a3 3 0 1 0-6 0c0 3 2.5 8.5 12 13"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M16 12h3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 31. Ampersands — AmpersandsIcon */
export function AmpersandsIcon({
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
        d="M10 17c-5-3-7-7-7-9a2 2 0 0 1 4 0c0 2.5-5 2.5-5 6c0 1.7 1.3 3 3 3c2.8 0 5-2.2 5-5"
        initial={false}
        style={pivot(6, 12.5)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], scale: [1, 1.06, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={easeOut}
      />
      <motion.path
        d="M22 17c-5-3-7-7-7-9a2 2 0 0 1 4 0c0 2.5-5 2.5-5 6c0 1.7 1.3 3 3 3c2.8 0 5-2.2 5-5"
        initial={false}
        style={pivot(18, 12.5)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], scale: [1, 1.06, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 32. Amphora — AmphoraIcon */
export function AmphoraIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M18 22H6" />
      <motion.g
        initial={false}
        style={pivot(12, 22)}
        animate={active && !reduced ? { rotate: [0, -7, 4, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 1.25,
                times: [0, 0.38, 0.72, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      >
        <path d="M10 2v5.632c0 .424-.272.795-.653.982A6 6 0 0 0 6 14c.006 4 3 7 5 8" />
        <path d="M10 5H8a2 2 0 0 0 0 4h.68" />
        <path d="M14 2v5.632c0 .424.272.795.652.982A6 6 0 0 1 18 14c0 4-3 7-5 8" />
        <path d="M14 5h2a2 2 0 0 1 0 4h-.68" />
        <path d="M9 2h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 33. Angle — AngleIcon */
export function AngleIcon({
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
        d="M3 11a10 10 0 0 1 10 10"
        initial={false}
        style={pivot(3, 21)}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], scale: [0.94, 1.05, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 34. Antenna — AntennaIcon */
export function AntennaIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 16v6" />
      <path d="M4.5 7h15" />
      <motion.path
        d="M2 12L7 2"
        initial={false}
        style={pivot(4.5, 7)}
        animate={active && !reduced ? { scaleY: [1, 1.18, 1], y: [0, -0.8, 0] } : { scaleY: 1, y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M7 12l5-10"
        initial={false}
        style={pivot(9.5, 7)}
        animate={active && !reduced ? { scaleY: [1, 1.18, 1], y: [0, -0.8, 0] } : { scaleY: 1, y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.85,
                delay: active ? baseSec * 0.08 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M12 12l5-10"
        initial={false}
        style={pivot(14.5, 7)}
        animate={active && !reduced ? { scaleY: [1, 1.18, 1], y: [0, -0.8, 0] } : { scaleY: 1, y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.85,
                delay: active ? baseSec * 0.16 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M17 12l5-10"
        initial={false}
        style={pivot(19.5, 7)}
        animate={active && !reduced ? { scaleY: [1, 1.18, 1], y: [0, -0.8, 0] } : { scaleY: 1, y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.85,
                delay: active ? baseSec * 0.24 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 35. AppWindowMac — AppWindowMacIcon */
export function AppWindowMacIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <motion.path
        d="M6 8h.01"
        initial={false}
        style={pivot(6, 8)}
        animate={active && !reduced ? { y: [0, -1.2, 0], scale: [1, 1.35, 1] } : { y: 0, scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M10 8h.01"
        initial={false}
        style={pivot(10, 8)}
        animate={active && !reduced ? { y: [0, -1.2, 0], scale: [1, 1.35, 1] } : { y: 0, scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.09 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M14 8h.01"
        initial={false}
        style={pivot(14, 8)}
        animate={active && !reduced ? { y: [0, -1.2, 0], scale: [1, 1.35, 1] } : { y: 0, scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.18 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 36. AppWindowMacMinus — AppWindowMacMinusIcon */
export function AppWindowMacMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M13.354 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v7" />
      <path d="M6 8h.01" />
      <path d="M10 8h.01" />
      <motion.path
        d="M16 17h6"
        initial={false}
        style={pivot(19, 17)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], scaleX: [1, 1.14, 1] }
            : { pathLength: 1, scaleX: 1 }
        }
        transition={quick}
      />
    </IconSvg>
  );
}

/* 37. AppWindowMacPlus — AppWindowMacPlusIcon */
export function AppWindowMacPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 11V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h9" />
      <path d="M6 8h.01" />
      <path d="M10 8h.01" />
      <motion.g
        initial={false}
        style={pivot(19, 17)}
        animate={active && !reduced ? { rotate: 90, scale: [1, 1.12, 1] } : { rotate: 0, scale: 1 }}
        transition={easeOut}
      >
        <path d="M16 17h6" />
        <path d="M19 14v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 38. AppWindowMacX — AppWindowMacXIcon */
export function AppWindowMacXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12.5 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4.5" />
      <path d="M6 8h.01" />
      <path d="M10 8h.01" />
      <motion.path
        d="M16.5 14.5l5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M21.5 14.5l-5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 39. AppWindowMinus — AppWindowMinusIcon */
export function AppWindowMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M13.354 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v7" />
      <path d="M14 4v4" />
      <path d="M18 4v4" />
      <path d="M22 8H2" />
      <motion.path
        d="M16 17h6"
        initial={false}
        style={pivot(19, 17)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], scaleX: [1, 1.14, 1] }
            : { pathLength: 1, scaleX: 1 }
        }
        transition={quick}
      />
    </IconSvg>
  );
}

/* 40. AppWindowPlus — AppWindowPlusIcon */
export function AppWindowPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 11V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h9" />
      <path d="M14 4v4" />
      <path d="M18 4v4" />
      <path d="M2 8h20" />
      <motion.g
        initial={false}
        style={pivot(19, 17)}
        animate={active && !reduced ? { rotate: 90, scale: [1, 1.12, 1] } : { rotate: 0, scale: 1 }}
        transition={easeOut}
      >
        <path d="M16 17h6" />
        <path d="M19 14v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 41. Apple — AppleIcon */
export function AppleIcon({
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
        style={pivot(12, 21.5)}
        animate={active && !reduced ? { rotate: [0, -4.5, 2.5, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.15, times: [0, 0.35, 0.7, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10a3 3 0 0 0 3.648.648a5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21" />
        <motion.path
          d="M12 6.528V3a1 1 0 0 1 1-1"
          initial={false}
          style={pivot(12, 6.5)}
          animate={active && !reduced ? { rotate: [0, -14, 5, 0] } : { rotate: 0 }}
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 1.15,
                  delay: active ? baseSec * 0.05 : 0,
                  times: [0, 0.38, 0.72, 1],
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 42. ArchiveArrowDown — ArchiveArrowDownIcon */
export function ArchiveArrowDownIcon({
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
          <rect x="2" y="9" width="20" height="13.2" />
        </clipPath>
      </defs>
      <motion.rect
        width="20"
        height="5"
        x="2"
        y="3"
        rx="1"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.4, times: [0, 0.35, 1], ease: EASE_OUT_CURVE }
        }
      />
      <path d="M20 8v11a2 2 0 0 1-2 2h-.343" />
      <path d="M4 8v11a2 2 0 0 0 2 2h.343" />
      <g clipPath={`url(#${clipId})`}>
        <motion.g
          initial={false}
          animate={
            active && !reduced
              ? { y: [0, 3.6, 10, -12, -5, 0], opacity: [1, 0.9, 0, 0, 0.85, 1] }
              : { y: 0, opacity: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 1.65,
                  times: [0, 0.24, 0.44, 0.5, 0.72, 1],
                  ease: EASE_IN_OUT_CURVE,
                }
          }
        >
          <path d="M12 13v8" />
          <path d="M9 18l3 3l3-3" />
        </motion.g>
      </g>
    </IconSvg>
  );
}

/* 43. ArchiveArrowUp — ArchiveArrowUpIcon */
export function ArchiveArrowUpIcon({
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
          <rect x="2" y="9" width="20" height="13.2" />
        </clipPath>
      </defs>
      <motion.rect
        width="20"
        height="5"
        x="2"
        y="3"
        rx="1"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.4, times: [0, 0.38, 1], ease: EASE_OUT_CURVE }
        }
      />
      <path d="M20 8v11a2 2 0 0 1-2 2h-2" />
      <path d="M4 8v11a2 2 0 0 0 2 2h2" />
      <g clipPath={`url(#${clipId})`}>
        <motion.g
          initial={false}
          animate={
            active && !reduced
              ? { y: [0, -4, -12.5, 10, 4.5, 0], opacity: [1, 0.9, 0, 0, 0.85, 1] }
              : { y: 0, opacity: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 1.65,
                  times: [0, 0.24, 0.44, 0.5, 0.72, 1],
                  ease: EASE_IN_OUT_CURVE,
                }
          }
        >
          <path d="M12 13v8" />
          <path d="M9 16l3-3l3 3" />
        </motion.g>
      </g>
    </IconSvg>
  );
}

/* 44. ArchiveX — ArchiveXIcon */
export function ArchiveXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.rect
        width="20"
        height="5"
        x="2"
        y="3"
        rx="1"
        initial={false}
        animate={active && !reduced ? { y: [0, -1, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.42, 1], ease: EASE_OUT_CURVE }
        }
      />
      <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
      <motion.path
        d="M9.5 17l5-5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M9.5 12l5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 45. Armchair — ArmchairIcon */
export function ArmchairIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M5 18v2" />
      <path d="M19 18v2" />
      <motion.path
        d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"
        initial={false}
        style={pivot(12, 18)}
        animate={active && !reduced ? { y: [0, 1.2, 0], scaleY: [1, 0.94, 1] } : { y: 0, scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.44, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"
        initial={false}
        style={pivot(12, 9)}
        animate={active && !reduced ? { y: [0, 1.4, 0], scaleY: [1, 0.95, 1] } : { y: 0, scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.06 : 0,
                times: [0, 0.44, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 46. ArmenianDram — ArmenianDramIcon */
export function ArmenianDramIcon({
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
        d="M17 20V10a6 6 0 0 0-12 0"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M11 10h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M11 14h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.2 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 47. ArrowBigDown — ArrowBigDownIcon */
export function ArrowBigDownIcon({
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
        d="M9 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6a1 1 0 0 0 1 1h3.293a.707.707 0 0 1 .5 1.207l-7.086 7.086a1 1 0 0 1-1.414 0l-7.086-7.086a.707.707 0 0 1 .5-1.207H8a1 1 0 0 0 1-1z"
        initial={false}
        animate={active && !reduced ? { y: [0, 3.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 48. ArrowBigLeft — ArrowBigLeftIcon */
export function ArrowBigLeftIcon({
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
        d="M10.793 19.793a.707.707 0 0 0 1.207-.5V16a1 1 0 0 1 1-1h6a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-6a1 1 0 0 1-1-1V4.707a.707.707 0 0 0-1.207-.5l-6.94 6.94a1.207 1.207 0 0 0 0 1.707z"
        initial={false}
        animate={active && !reduced ? { x: [0, -3.2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 49. ArrowBigLeftDash — ArrowBigLeftDashIcon */
export function ArrowBigLeftDashIcon({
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
        d="M20 9v6"
        initial={false}
        style={pivot(20, 12)}
        animate={
          active && !reduced
            ? { scaleY: [1, 1.2, 1], opacity: [1, 0.65, 1] }
            : { scaleY: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M13 9a1 1 0 0 1-1-1V4.707a.707.707 0 0 0-1.207-.5l-6.94 6.94a1.207 1.207 0 0 0 0 1.707l6.94 6.94a.707.707 0 0 0 1.207-.5V16a1 1 0 0 1 1-1h2a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1z"
        initial={false}
        animate={active && !reduced ? { x: [0, -3, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 50. ArrowBigRight — ArrowBigRightIcon */
export function ArrowBigRightIcon({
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
        d="M13.207 19.793a.707.707 0 0 1-1.207-.5V16a1 1 0 0 0-1-1H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h6a1 1 0 0 0 1-1V4.707a.707.707 0 0 1 1.207-.5l6.94 6.94a1.207 1.207 0 0 1 0 1.707z"
        initial={false}
        animate={active && !reduced ? { x: [0, 3.2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 51. ArrowBigRightDash — ArrowBigRightDashIcon */
export function ArrowBigRightDashIcon({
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
        d="M4 9v6"
        initial={false}
        style={pivot(4, 12)}
        animate={active && !reduced ? { scaleY: 1.2 } : { scaleY: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M11 9a1 1 0 0 0 1 -1V4.707a.707 .707 0 0 1 1.207 -.5l6.94 6.94a1.207 1.207 0 0 1 0 1.707l-6.94 6.94a.707 .707 0 0 1 -1.207 -.5V16a1 1 0 0 0 -1 -1H9a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1z"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.8, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 52. ArrowBigUp — ArrowBigUpIcon */
export function ArrowBigUpIcon({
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
        d="M9 19a1 1 0 0 0 1 1h4a1 1 0 0 0 1 -1v-6a1 1 0 0 1 1 -1h3.293a.707 .707 0 0 0 .5 -1.207l-7.086 -7.086a1 1 0 0 0 -1.414 0l-7.086 7.086a.707 .707 0 0 0 .5 1.207H8a1 1 0 0 1 1 1z"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 0.85, 1], y: [0, -2.4, 0] }
            : { pathLength: 1, y: 0 }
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

/* 53. ArrowBigUpDash — ArrowBigUpDashIcon */
export function ArrowBigUpDashIcon({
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
        d="M9 20h6"
        initial={false}
        style={pivot(12, 20)}
        animate={active && !reduced ? { scaleX: 1.2 } : { scaleX: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M14 16a1 1 0 0 0 1 -1v-2a1 1 0 0 1 1 -1h3.293a.707 .707 0 0 0 .5 -1.207l-6.939 -6.939a1.207 1.207 0 0 0 -1.708 0l-6.94 6.94a.707 .707 0 0 0 .5 1.206H8a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1z"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 54. ArrowDown01 — ArrowDown01Icon */
export function ArrowDown01Icon({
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
        animate={active && !reduced ? { y: [0, 2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M3 16l4 4l4 -4" />
        <path d="M7 20V4" />
      </motion.g>
      <motion.rect
        width="4"
        height="6"
        x="15"
        y="4"
        ry="2"
        initial={false}
        animate={active && !reduced ? { y: -1.6 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: 1.6 } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      >
        <path d="M17 20v-6h-2" />
        <path d="M15 20h4" />
      </motion.g>
    </IconSvg>
  );
}

/* 55. ArrowDownAZ — ArrowDownAZIcon */
export function ArrowDownAZIcon({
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
        animate={active && !reduced ? { y: [0, 2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M3 16l4 4l4 -4" />
        <path d="M7 20V4" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: -1.5 } : { y: 0 }}
        transition={easeOut}
      >
        <path d="M20 8h-5" />
        <path d="M15 10V6.5a2.5 2.5 0 0 1 5 0V10" />
      </motion.g>
      <motion.path
        d="M15 14h5l-5 6h5"
        initial={false}
        animate={active && !reduced ? { y: 1.5 } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 56. ArrowDownFromLine — ArrowDownFromLineIcon */
export function ArrowDownFromLineIcon({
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
          <rect x="0" y="3.5" width="24" height="23.5" />
        </clipPath>
      </defs>
      <path d="M19 3H5" />
      <g clipPath={`url(#${clipId})`}>
        <motion.g
          initial={false}
          animate={active && !reduced ? { y: [0, 2.8, 0] } : { y: 0 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
          }
        >
          <path d="M12 21V7" />
          <path d="M6 15l6 6l6 -6" />
        </motion.g>
      </g>
    </IconSvg>
  );
}

/* 57. ArrowDownNarrowWide — ArrowDownNarrowWideIcon */
export function ArrowDownNarrowWideIcon({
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
        animate={active && !reduced ? { y: [0, 2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M3 16l4 4l4 -4" />
        <path d="M7 20V4" />
      </motion.g>
      <motion.path
        d="M11 4h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M11 8h7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M11 12h10"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 58. ArrowDownToDot — ArrowDownToDotIcon */
export function ArrowDownToDotIcon({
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
        animate={active && !reduced ? { y: [0, 2.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 2v14" />
        <path d="M19 9l-7 7l-7 -7" />
      </motion.g>
      <motion.circle
        cx="12"
        cy="21"
        r="1"
        initial={false}
        style={pivot(12, 21)}
        animate={active && !reduced ? { scale: 1.15 } : { scale: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 59. ArrowDownToLine — ArrowDownToLineIcon */
export function ArrowDownToLineIcon({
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
          <rect x="0" y="0" width="24" height="20.5" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <motion.g
          initial={false}
          animate={active && !reduced ? { y: [0, 2.8, 0] } : { y: 0 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
          }
        >
          <path d="M12 17V3" />
          <path d="M6 11l6 6l6 -6" />
        </motion.g>
      </g>
      <path d="M19 21H5" />
    </IconSvg>
  );
}

/* 60. ArrowDownUp — ArrowDownUpIcon */
export function ArrowDownUpIcon({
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
        animate={active && !reduced ? { y: [0, 2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M3 16l4 4l4 -4" />
        <path d="M7 20V4" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M21 8l-4 -4l-4 4" />
        <path d="M17 4v16" />
      </motion.g>
    </IconSvg>
  );
}

/* 61. ArrowDownZA — ArrowDownZAIcon */
export function ArrowDownZAIcon({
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
        animate={active && !reduced ? { y: [0, 2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M3 16l4 4l4 -4" />
        <path d="M7 4v16" />
      </motion.g>
      <motion.path
        d="M15 4h5l-5 6h5"
        initial={false}
        animate={active && !reduced ? { y: -1.5 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: 1.5 } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      >
        <path d="M15 20v-3.5a2.5 2.5 0 0 1 5 0V20" />
        <path d="M20 18h-5" />
      </motion.g>
    </IconSvg>
  );
}

/* 62. ArrowLeftToLine — ArrowLeftToLineIcon */
export function ArrowLeftToLineIcon({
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
          <rect x="3.5" y="0" width="20.5" height="24" />
        </clipPath>
      </defs>
      <path d="M3 19V5" />
      <g clipPath={`url(#${clipId})`}>
        <motion.g
          initial={false}
          animate={active && !reduced ? { x: [0, -2.8, 0] } : { x: 0 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
          }
        >
          <path d="M13 6l-6 6l6 6" />
          <path d="M7 12h14" />
        </motion.g>
      </g>
    </IconSvg>
  );
}

/* 63. ArrowRightFromLine — ArrowRightFromLineIcon */
export function ArrowRightFromLineIcon({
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
          <rect x="3.5" y="0" width="23.5" height="24" />
        </clipPath>
      </defs>
      <path d="M3 5v14" />
      <g clipPath={`url(#${clipId})`}>
        <motion.g
          initial={false}
          animate={active && !reduced ? { x: [0, 2.8, 0] } : { x: 0 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
          }
        >
          <path d="M21 12H7" />
          <path d="M15 18l6 -6l-6 -6" />
        </motion.g>
      </g>
    </IconSvg>
  );
}

/* 64. ArrowRightLeft — ArrowRightLeftIcon */
export function ArrowRightLeftIcon({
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
        animate={active && !reduced ? { x: [0, 2.4, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M16 3l4 4l-4 4" />
        <path d="M20 7H4" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, -2.4, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M8 21l-4 -4l4 -4" />
        <path d="M4 17h16" />
      </motion.g>
    </IconSvg>
  );
}

/* 65. ArrowRightToLine — ArrowRightToLineIcon */
export function ArrowRightToLineIcon({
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
          <rect x="0" y="0" width="20.5" height="24" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <motion.g
          initial={false}
          animate={active && !reduced ? { x: [0, 2.8, 0] } : { x: 0 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
          }
        >
          <path d="M17 12H3" />
          <path d="M11 18l6 -6l-6 -6" />
        </motion.g>
      </g>
      <path d="M21 5v14" />
    </IconSvg>
  );
}

/* 66. ArrowUp01 — ArrowUp01Icon */
export function ArrowUp01Icon({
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
        animate={active && !reduced ? { y: [0, -2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M3 8l4 -4l4 4" />
        <path d="M7 4v16" />
      </motion.g>
      <motion.rect
        width="4"
        height="6"
        x="15"
        y="4"
        ry="2"
        initial={false}
        animate={active && !reduced ? { y: -1.6 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: 1.6 } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      >
        <path d="M17 20v-6h-2" />
        <path d="M15 20h4" />
      </motion.g>
    </IconSvg>
  );
}

/* 67. ArrowUp10 — ArrowUp10Icon */
export function ArrowUp10Icon({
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
        animate={active && !reduced ? { y: [0, -2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M3 8l4 -4l4 4" />
        <path d="M7 4v16" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: -1.6 } : { y: 0 }}
        transition={easeOut}
      >
        <path d="M17 10V4h-2" />
        <path d="M15 10h4" />
      </motion.g>
      <motion.rect
        width="4"
        height="6"
        x="15"
        y="14"
        ry="2"
        initial={false}
        animate={active && !reduced ? { y: 1.6 } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 68. ArrowUpAZ — ArrowUpAZIcon */
export function ArrowUpAZIcon({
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
        animate={active && !reduced ? { y: [0, -2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M3 8l4 -4l4 4" />
        <path d="M7 4v16" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: -1.5 } : { y: 0 }}
        transition={easeOut}
      >
        <path d="M20 8h-5" />
        <path d="M15 10V6.5a2.5 2.5 0 0 1 5 0V10" />
      </motion.g>
      <motion.path
        d="M15 14h5l-5 6h5"
        initial={false}
        animate={active && !reduced ? { y: 1.5 } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 69. ArrowUpFromLine — ArrowUpFromLineIcon */
export function ArrowUpFromLineIcon({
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
          <rect x="0" y="-3" width="24" height="23.5" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <motion.g
          initial={false}
          animate={active && !reduced ? { y: [0, -2.8, 0] } : { y: 0 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
          }
        >
          <path d="M18 9l-6 -6l-6 6" />
          <path d="M12 3v14" />
        </motion.g>
      </g>
      <path d="M5 21h14" />
    </IconSvg>
  );
}

/* 70. ArrowUpToLine — ArrowUpToLineIcon */
export function ArrowUpToLineIcon({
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
          <rect x="0" y="3.5" width="24" height="20.5" />
        </clipPath>
      </defs>
      <path d="M5 3h14" />
      <g clipPath={`url(#${clipId})`}>
        <motion.g
          initial={false}
          animate={active && !reduced ? { y: [0, -2.8, 0] } : { y: 0 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
          }
        >
          <path d="M18 13l-6 -6l-6 6" />
          <path d="M12 7v14" />
        </motion.g>
      </g>
    </IconSvg>
  );
}

/* 71. ArrowUpWideNarrow — ArrowUpWideNarrowIcon */
export function ArrowUpWideNarrowIcon({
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
        animate={active && !reduced ? { y: [0, -2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M3 8l4 -4l4 4" />
        <path d="M7 4v16" />
      </motion.g>
      <motion.path
        d="M11 20h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M11 16h7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M11 12h10"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 72. ArrowUpZA — ArrowUpZAIcon */
export function ArrowUpZAIcon({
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
        animate={active && !reduced ? { y: [0, -2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M3 8l4 -4l4 4" />
        <path d="M7 4v16" />
      </motion.g>
      <motion.path
        d="M15 4h5l-5 6h5"
        initial={false}
        animate={active && !reduced ? { y: -1.5 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: 1.5 } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      >
        <path d="M15 20v-3.5a2.5 2.5 0 0 1 5 0V20" />
        <path d="M20 18h-5" />
      </motion.g>
    </IconSvg>
  );
}

/* 73. ArrowsFromAxisDashedHorizontal — ArrowsFromAxisDashedHorizontalIcon */
export function ArrowsFromAxisDashedHorizontalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10 12H8" />
      <path d="M16 12h-2" />
      <path d="M22 12h-2" />
      <path d="M4 12H2" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: -2 } : { y: 0 }}
        transition={easeOut}
      >
        <path d="M12 2v6" />
        <path d="M9 5l3 -3l3 3" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: 2 } : { y: 0 }}
        transition={easeOut}
      >
        <path d="M12 16v6" />
        <path d="M9 19l3 3l3 -3" />
      </motion.g>
    </IconSvg>
  );
}

/* 74. ArrowsFromAxisDashedVertical — ArrowsFromAxisDashedVerticalIcon */
export function ArrowsFromAxisDashedVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 10V8" />
      <path d="M12 16v-2" />
      <path d="M12 22v-2" />
      <path d="M12 4V2" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: 2 } : { x: 0 }}
        transition={easeOut}
      >
        <path d="M19 15l3 -3l-3 -3" />
        <path d="M22 12h-6" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: -2 } : { x: 0 }}
        transition={easeOut}
      >
        <path d="M5 15l-3 -3l3 -3" />
        <path d="M8 12H2" />
      </motion.g>
    </IconSvg>
  );
}

/* 75. ArrowsFromAxisVertical — ArrowsFromAxisVerticalIcon */
export function ArrowsFromAxisVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 22V2" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: 2 } : { x: 0 }}
        transition={easeOut}
      >
        <path d="M19 15l3 -3l-3 -3" />
        <path d="M22 12h-6" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: -2 } : { x: 0 }}
        transition={easeOut}
      >
        <path d="M5 15l-3 -3l3 -3" />
        <path d="M8 12H2" />
      </motion.g>
    </IconSvg>
  );
}

/* 76. ArrowsToAxisDashedHorizontal — ArrowsToAxisDashedHorizontalIcon */
export function ArrowsToAxisDashedHorizontalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const transition = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10 12H8" />
      <path d="M16 12h-2" />
      <path d="M22 12h-2" />
      <path d="M4 12H2" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={transition}
      >
        <path d="M12 8V2" />
        <path d="M15 5l-3 3l-3 -3" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={transition}
      >
        <path d="M12 22v-6" />
        <path d="M15 19l-3 -3l-3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 77. ArrowsToAxisDashedVertical — ArrowsToAxisDashedVerticalIcon */
export function ArrowsToAxisDashedVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const transition = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 10V8" />
      <path d="M12 16v-2" />
      <path d="M12 22v-2" />
      <path d="M12 4V2" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={transition}
      >
        <path d="M2 12h6" />
        <path d="M5 15l3 -3l-3 -3" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, -2.2, 0] } : { x: 0 }}
        transition={transition}
      >
        <path d="M16 12h6" />
        <path d="M19 15l-3 -3l3 -3" />
      </motion.g>
    </IconSvg>
  );
}

/* 78. ArrowsToAxisHorizontal — ArrowsToAxisHorizontalIcon */
export function ArrowsToAxisHorizontalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const transition = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 12H2" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={transition}
      >
        <path d="M12 8V2" />
        <path d="M15 5l-3 3l-3 -3" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={transition}
      >
        <path d="M12 22v-6" />
        <path d="M15 19l-3 -3l-3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 79. ArrowsToAxisVertical — ArrowsToAxisVerticalIcon */
export function ArrowsToAxisVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const transition = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 22V2" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={transition}
      >
        <path d="M2 12h6" />
        <path d="M5 15l3 -3l-3 -3" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, -2.2, 0] } : { x: 0 }}
        transition={transition}
      >
        <path d="M16 12h6" />
        <path d="M19 15l-3 -3l3 -3" />
      </motion.g>
    </IconSvg>
  );
}

/* 80. ArrowsUpFromLine — ArrowsUpFromLineIcon */
export function ArrowsUpFromLineIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 21h16" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M4 6l3 -3l3 3" />
        <path d="M7 17V3" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.09 : 0,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      >
        <path d="M14 6l3 -3l3 3" />
        <path d="M17 17V3" />
      </motion.g>
    </IconSvg>
  );
}

/* 81. Asterisk — AsteriskIcon */
export function AsteriskIcon({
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
        <path d="M12 5v14" />
        <path d="M18.065 8.496l-12.125 7" />
        <path d="M5.94 8.504l12.125 7" />
      </motion.g>
    </IconSvg>
  );
}

/* 82. Astroid — AstroidIcon */
export function AstroidIcon({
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
        d="M12.983 21.186a1 1 0 0 1 -1.966 0a10 10 0 0 0 -8.203 -8.203a1 1 0 0 1 0 -1.966a10 10 0 0 0 8.203 -8.203a1 1 0 0 1 1.966 0a10 10 0 0 0 8.203 8.203a1 1 0 0 1 0 1.966a10 10 0 0 0 -8.203 8.203"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.22, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 83. Atom — AtomIcon */
export function AtomIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="1" />
      <motion.path
        d="M20.2 20.2c2.04 -2.03 .02 -7.36 -4.5 -11.9c-4.54 -4.52 -9.87 -6.54 -11.9 -4.5c-2.04 2.03 -.02 7.36 4.5 11.9c4.54 4.52 9.87 6.54 11.9 4.5"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 90 } : { rotate: 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M15.7 15.7c4.52 -4.54 6.54 -9.87 4.5 -11.9c-2.03 -2.04 -7.36 -.02 -11.9 4.5c-4.52 4.54 -6.54 9.87 -4.5 11.9c2.03 2.04 7.36 .02 11.9 -4.5"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: -90 } : { rotate: 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 84. AudioLines — AudioLinesIcon */
export function AudioLinesIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const bars = [
    { d: "M2 10v3", cx: 2, cy: 11.5, target: 1.45, delay: 0 },
    { d: "M6 6v11", cx: 6, cy: 11.5, target: 0.65, delay: 0.06 },
    { d: "M10 3v18", cx: 10, cy: 12, target: 0.58, delay: 0.12 },
    { d: "M14 8v7", cx: 14, cy: 11.5, target: 1.45, delay: 0.18 },
    { d: "M18 5v13", cx: 18, cy: 11.5, target: 0.68, delay: 0.24 },
    { d: "M22 10v3", cx: 22, cy: 11.5, target: 1.45, delay: 0.3 },
  ];

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      {bars.map((bar) => (
        <motion.path
          key={bar.d}
          d={bar.d}
          initial={false}
          style={pivot(bar.cx, bar.cy)}
          animate={active && !reduced ? { scaleY: [1, bar.target, 1] } : { scaleY: 1 }}
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.85,
                  delay: active ? baseSec * bar.delay : 0,
                  times: [0, 0.5, 1],
                  ease: EASE_IN_OUT_CURVE,
                }
          }
        />
      ))}
    </IconSvg>
  );
}

/* 85. AudioLinesOff — AudioLinesOffIcon */
export function AudioLinesOffIcon({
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
        <path d="M10 10v11" />
        <path d="M10 3v1.35" />
        <path d="M14 14v1" />
        <path d="M14 8v.35" />
        <path d="M18 5v7.35" />
        <path d="M2 10v3" />
        <path d="M22 10v3" />
        <path d="M6 6v11" />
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

/* 86. AudioLinesX — AudioLinesXIcon */
export function AudioLinesXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10 3v18" />
      <path d="M14 8v6.35" />
      <path d="M18 5v8.1" />
      <path d="M2 10v3" />
      <path d="M22 10v3" />
      <path d="M6 6v11" />
      <motion.path
        d="M17 17l5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M22 17l-5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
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
    </IconSvg>
  );
}

/* 87. AudioWaveform — AudioWaveformIcon */
export function AudioWaveformIcon({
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
        d="M2 13a2 2 0 0 0 2 -2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2 -2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 88. Avocado — AvocadoIcon */
export function AvocadoIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M13.465 3.464a5 5 0 0 1 7.07 0a5 5 0 0 1 0 7.072c-1.204 1.203 -2.38 2.89 -2.614 4.577A8 8 0 1 1 8.886 6.08c1.687 -.235 3.375 -1.41 4.579 -2.615" />
      <motion.circle
        cx="10"
        cy="14"
        r="3"
        initial={false}
        style={pivot(10, 14)}
        animate={active && !reduced ? { scale: [1, 1.16, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 89. Axis3d — Axis3dIcon */
export function Axis3dIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const zSegments = [
    { d: "M4.293 19.707L6 18", delay: 0 },
    { d: "M9 15l1.5 -1.5", delay: 0.08 },
    { d: "M13.5 10.5L15 9", delay: 0.16 },
  ];

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M4 4v15a1 1 0 0 0 1 1h15" />
      {zSegments.map((seg) => (
        <motion.path
          key={seg.d}
          d={seg.d}
          initial={false}
          animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.72,
                  delay: active ? baseSec * seg.delay : 0,
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      ))}
    </IconSvg>
  );
}

/* 90. AzerbaijaniManat — AzerbaijaniManatIcon */
export function AzerbaijaniManatIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M12 4v16" />
      <motion.path
        d="M18 20v-8a6 6 0 0 0 -12 0v8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 91. Baby — BabyIcon */
export function BabyIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6a9 9 0 0 1 -17.6 0a2 2 0 0 1 0 -3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5 -2 2.5c-.8 0 -1.5 -.4 -1.5 -1" />
      <motion.path
        d="M9 12h.01"
        initial={false}
        style={pivot(9, 12)}
        animate={active && !reduced ? { scaleY: [1, 0.2, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M15 12h.01"
        initial={false}
        style={pivot(15, 12)}
        animate={active && !reduced ? { scaleY: [1, 0.2, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M10 16c.5 .3 1.2 .5 2 .5s1.5 -.2 2 -.5"
        initial={false}
        style={pivot(12, 16.25)}
        animate={active && !reduced ? { y: [0, -0.8, 0], scaleX: [1, 1.08, 1] } : { y: 0, scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.08 : 0,
                times: [0, 0.5, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 92. Backpack — BackpackIcon */
export function BackpackIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 10a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v10a2 2 0 0 1 -2 2H6a2 2 0 0 1 -2 -2z" />
      <path d="M8 10h8" />
      <path d="M8 22v-6a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v6" />
      <motion.path
        d="M8 18h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M9 6V4a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v2"
        initial={false}
        style={pivot(12, 6)}
        animate={active && !reduced ? { scaleY: [1, 1.28, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 93. Bacon — BaconIcon */
export function BaconIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M2.795 16.804c-.789 -.79 -1.09 -2.018 -.442 -2.928c1.933 -2.713 4.414 -1.05 6.145 -5.378c1.868 -4.67 4.608 -2.366 6.592 -6.107c.218 -.412 .78 -.53 1.11 -.2l5.005 5.005c.789 .79 1.09 2.018 .442 2.928c-1.933 2.713 -4.414 1.05 -6.145 5.378c-1.868 4.67 -4.608 2.366 -6.591 6.107c-.22 .412 -.78 .53 -1.11 .2z" />
      <motion.path
        d="M4.5 18.5c2 -5 5 -2 7 -7s5 -2 7 -7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 94. Badge — BadgeIcon */
export function BadgeIcon({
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
        d="M3.85 8.62a4 4 0 0 1 4.78 -4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1 -4.77 4.78a4 4 0 0 1 -6.75 0a4 4 0 0 1 -4.78 -4.77a4 4 0 0 1 0 -6.76"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 45 } : { rotate: 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 95. BadgeCent — BadgeCentIcon */
export function BadgeCentIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M3.85 8.62a4 4 0 0 1 4.78 -4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1 -4.77 4.78a4 4 0 0 1 -6.75 0a4 4 0 0 1 -4.78 -4.77a4 4 0 0 1 0 -6.76" />
      <motion.path
        d="M12 7v10"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M15.4 10a4 4 0 1 0 0 4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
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
    </IconSvg>
  );
}

/* 96. BadgeDollarSign — BadgeDollarSignIcon */
export function BadgeDollarSignIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M3.85 8.62a4 4 0 0 1 4.78 -4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1 -4.77 4.78a4 4 0 0 1 -6.75 0a4 4 0 0 1 -4.78 -4.77a4 4 0 0 1 0 -6.76" />
      <motion.path
        d="M12 18V6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.82,
                delay: active ? baseSec * 0.1 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 97. BadgeEuro — BadgeEuroIcon */
export function BadgeEuroIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M3.85 8.62a4 4 0 0 1 4.78 -4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1 -4.77 4.78a4 4 0 0 1 -6.75 0a4 4 0 0 1 -4.78 -4.77a4 4 0 0 1 0 -6.76" />
      <motion.path
        d="M15 9.4a4 4 0 1 0 0 5.2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M7 12h5"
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
    </IconSvg>
  );
}

/* 98. BadgeExclamationPoint — BadgeExclamationPointIcon */
export function BadgeExclamationPointIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M3.85 8.62a4 4 0 0 1 4.78 -4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1 -4.77 4.78a4 4 0 0 1 -6.75 0a4 4 0 0 1 -4.78 -4.77a4 4 0 0 1 0 -6.76" />
      <motion.path
        d="M12 8v4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M12 16h.01"
        initial={false}
        style={pivot(12, 16)}
        animate={active && !reduced ? { scale: [1, 1.4, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.1 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 99. BadgeIndianRupee — BadgeIndianRupeeIcon */
export function BadgeIndianRupeeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M3.85 8.62a4 4 0 0 1 4.78 -4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1 -4.77 4.78a4 4 0 0 1 -6.75 0a4 4 0 0 1 -4.78 -4.77a4 4 0 0 1 0 -6.76" />
      <motion.path
        d="M8 8h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M8 12h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.07 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M13 17l-5 -1h1a4 4 0 0 0 0 -8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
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

/* 100. BadgeInfo — BadgeInfoIcon */
export function BadgeInfoIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M3.85 8.62a4 4 0 0 1 4.78 -4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1 -4.77 4.78a4 4 0 0 1 -6.75 0a4 4 0 0 1 -4.78 -4.77a4 4 0 0 1 0 -6.76" />
      <motion.path
        d="M12 16v-4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M12 8h.01"
        initial={false}
        style={pivot(12, 8)}
        animate={active && !reduced ? { scale: [1, 1.4, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.1 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

export const ANIMATED_BATCH_3A_ITEMS: AnimatedBatch3AItem[] = [
  { id: "a-arrow-up", label: "A Arrow Up", componentName: "AArrowUpIcon", motionSpec: "Arrow glides up, A scales up", category: "Batch 3A", Icon: AArrowUpIcon },
  { id: "a-large-small", label: "A Large Small", componentName: "ALargeSmallIcon", motionSpec: "Opposite baseline scale contrast", category: "Batch 3A", Icon: ALargeSmallIcon },
  { id: "ad", label: "Ad", componentName: "AdIcon", motionSpec: "Anchored frame, sequential glyph draw", category: "Batch 3A", Icon: AdIcon },
  { id: "air-vent", label: "Air Vent", componentName: "AirVentIcon", motionSpec: "Louver drops, air streams billow", category: "Batch 3A", Icon: AirVentIcon },
  { id: "airplay", label: "Airplay", componentName: "AirplayIcon", motionSpec: "Screen fixed, triangle casts up", category: "Batch 3A", Icon: AirplayIcon },
  { id: "alarm-clock-check", label: "Alarm Clock Check", componentName: "AlarmClockCheckIcon", motionSpec: "Checkmark draws, bells tap", category: "Batch 3A", Icon: AlarmClockCheckIcon },
  { id: "alarm-clock-off", label: "Alarm Clock Off", componentName: "AlarmClockOffIcon", motionSpec: "Slash draws, clock dims", category: "Batch 3A", Icon: AlarmClockOffIcon },
  { id: "alarm-clock-plus", label: "Alarm Clock Plus", componentName: "AlarmClockPlusIcon", motionSpec: "Bells tap, upright + draws in", category: "Batch 3A", Icon: AlarmClockPlusIcon },
  { id: "alarm-smoke", label: "Alarm Smoke", componentName: "AlarmSmokeIcon", motionSpec: "Detector fixed, wisps rise in wave", category: "Batch 3A", Icon: AlarmSmokeIcon },
  { id: "align-center-horizontal", label: "Align Center Horizontal", componentName: "AlignCenterHorizontalIcon", motionSpec: "Halves converge to center axis", category: "Batch 3A", Icon: AlignCenterHorizontalIcon },
  { id: "align-center-vertical", label: "Align Center Vertical", componentName: "AlignCenterVerticalIcon", motionSpec: "Halves converge to center axis", category: "Batch 3A", Icon: AlignCenterVerticalIcon },
  { id: "align-end-horizontal", label: "Align End Horizontal", componentName: "AlignEndHorizontalIcon", motionSpec: "Blocks drop to bottom rail", category: "Batch 3A", Icon: AlignEndHorizontalIcon },
  { id: "align-end-vertical", label: "Align End Vertical", componentName: "AlignEndVerticalIcon", motionSpec: "Bars slide to right rail", category: "Batch 3A", Icon: AlignEndVerticalIcon },
  { id: "align-horizontal-distribute-end", label: "Align Horizontal Distribute End", componentName: "AlignHorizontalDistributeEndIcon", motionSpec: "Blocks snap to end guides", category: "Batch 3A", Icon: AlignHorizontalDistributeEndIcon },
  { id: "align-horizontal-distribute-start", label: "Align Horizontal Distribute Start", componentName: "AlignHorizontalDistributeStartIcon", motionSpec: "Blocks snap to start guides", category: "Batch 3A", Icon: AlignHorizontalDistributeStartIcon },
  { id: "align-horizontal-justify-center", label: "Align Horizontal Justify Center", componentName: "AlignHorizontalJustifyCenterIcon", motionSpec: "Blocks pack toward center axis", category: "Batch 3A", Icon: AlignHorizontalJustifyCenterIcon },
  { id: "align-horizontal-justify-end", label: "Align Horizontal Justify End", componentName: "AlignHorizontalJustifyEndIcon", motionSpec: "Blocks pack to right wall", category: "Batch 3A", Icon: AlignHorizontalJustifyEndIcon },
  { id: "align-horizontal-justify-start", label: "Align Horizontal Justify Start", componentName: "AlignHorizontalJustifyStartIcon", motionSpec: "Blocks pack to left wall", category: "Batch 3A", Icon: AlignHorizontalJustifyStartIcon },
  { id: "align-horizontal-space-around", label: "Align Horizontal Space Around", componentName: "AlignHorizontalSpaceAroundIcon", motionSpec: "Outer bounds widen, block scales", category: "Batch 3A", Icon: AlignHorizontalSpaceAroundIcon },
  { id: "align-horizontal-space-between", label: "Align Horizontal Space Between", componentName: "AlignHorizontalSpaceBetweenIcon", motionSpec: "Opposite sides separate outward", category: "Batch 3A", Icon: AlignHorizontalSpaceBetweenIcon },
  { id: "align-start-vertical", label: "Align Start Vertical", componentName: "AlignStartVerticalIcon", motionSpec: "Bars slide to left rail", category: "Batch 3A", Icon: AlignStartVerticalIcon },
  { id: "align-vertical-distribute-center", label: "Align Vertical Distribute Center", componentName: "AlignVerticalDistributeCenterIcon", motionSpec: "Guide ticks fixed, bars separate", category: "Batch 3A", Icon: AlignVerticalDistributeCenterIcon },
  { id: "align-vertical-distribute-end", label: "Align Vertical Distribute End", componentName: "AlignVerticalDistributeEndIcon", motionSpec: "Bars snap down to end guides", category: "Batch 3A", Icon: AlignVerticalDistributeEndIcon },
  { id: "align-vertical-distribute-start", label: "Align Vertical Distribute Start", componentName: "AlignVerticalDistributeStartIcon", motionSpec: "Bars snap up to start guides", category: "Batch 3A", Icon: AlignVerticalDistributeStartIcon },
  { id: "align-vertical-justify-center", label: "Align Vertical Justify Center", componentName: "AlignVerticalJustifyCenterIcon", motionSpec: "Bars pack toward center axis", category: "Batch 3A", Icon: AlignVerticalJustifyCenterIcon },
  { id: "align-vertical-justify-end", label: "Align Vertical Justify End", componentName: "AlignVerticalJustifyEndIcon", motionSpec: "Blocks settle down toward bottom rail", category: "Batch 3A", Icon: AlignVerticalJustifyEndIcon },
  { id: "align-vertical-justify-start", label: "Align Vertical Justify Start", componentName: "AlignVerticalJustifyStartIcon", motionSpec: "Blocks lift toward top rail", category: "Batch 3A", Icon: AlignVerticalJustifyStartIcon },
  { id: "align-vertical-space-between", label: "Align Vertical Space Between", componentName: "AlignVerticalSpaceBetweenIcon", motionSpec: "Outer pairs spread to expand gap", category: "Batch 3A", Icon: AlignVerticalSpaceBetweenIcon },
  { id: "ambulance", label: "Ambulance", componentName: "AmbulanceIcon", motionSpec: "Drives forward with cross pulse", category: "Batch 3A", Icon: AmbulanceIcon },
  { id: "ampersand", label: "Ampersand", componentName: "AmpersandIcon", motionSpec: "Ligature loop and crossbar trace", category: "Batch 3A", Icon: AmpersandIcon },
  { id: "ampersands", label: "Ampersands", componentName: "AmpersandsIcon", motionSpec: "Paired ampersands trace in sequence", category: "Batch 3A", Icon: AmpersandsIcon },
  { id: "amphora", label: "Amphora", componentName: "AmphoraIcon", motionSpec: "Vessel rocks on anchored pedestal", category: "Batch 3A", Icon: AmphoraIcon },
  { id: "angle", label: "Angle", componentName: "AngleIcon", motionSpec: "Angle arc sweeps across fixed arms", category: "Batch 3A", Icon: AngleIcon },
  { id: "antenna", label: "Antenna", componentName: "AntennaIcon", motionSpec: "Elements resonate along fixed crossbar", category: "Batch 3A", Icon: AntennaIcon },
  { id: "app-window-mac", label: "App Window Mac", componentName: "AppWindowMacIcon", motionSpec: "Window dots cascade left to right", category: "Batch 3A", Icon: AppWindowMacIcon },
  { id: "app-window-mac-minus", label: "App Window Mac Minus", componentName: "AppWindowMacMinusIcon", motionSpec: "Corner minus badge draws at (19,17)", category: "Batch 3A", Icon: AppWindowMacMinusIcon },
  { id: "app-window-mac-plus", label: "App Window Mac Plus", componentName: "AppWindowMacPlusIcon", motionSpec: "Corner plus turns 90° at (19,17)", category: "Batch 3A", Icon: AppWindowMacPlusIcon },
  { id: "app-window-mac-x", label: "App Window Mac X", componentName: "AppWindowMacXIcon", motionSpec: "Corner cross strokes draw in sequence", category: "Batch 3A", Icon: AppWindowMacXIcon },
  { id: "app-window-minus", label: "App Window Minus", componentName: "AppWindowMinusIcon", motionSpec: "Corner minus badge draws at (19,17)", category: "Batch 3A", Icon: AppWindowMinusIcon },
  { id: "app-window-plus", label: "App Window Plus", componentName: "AppWindowPlusIcon", motionSpec: "Corner plus turns 90° at (19,17)", category: "Batch 3A", Icon: AppWindowPlusIcon },
  { id: "apple", label: "Apple", componentName: "AppleIcon", motionSpec: "Body rocks gently as stem springs", category: "Batch 3A", Icon: AppleIcon },
  { id: "archive-arrow-down", label: "Archive Arrow Down", componentName: "ArchiveArrowDownIcon", motionSpec: "Arrow deposits into clipped archive", category: "Batch 3A", Icon: ArchiveArrowDownIcon },
  { id: "archive-arrow-up", label: "Archive Arrow Up", componentName: "ArchiveArrowUpIcon", motionSpec: "Arrow rises out beneath lifting lid", category: "Batch 3A", Icon: ArchiveArrowUpIcon },
  { id: "archive-x", label: "Archive X", componentName: "ArchiveXIcon", motionSpec: "Lid settles as cross draws sequentially", category: "Batch 3A", Icon: ArchiveXIcon },
  { id: "armchair", label: "Armchair", componentName: "ArmchairIcon", motionSpec: "Cushion and backrest compress on fixed legs", category: "Batch 3A", Icon: ArmchairIcon },
  { id: "armenian-dram", label: "Armenian Dram", componentName: "ArmenianDramIcon", motionSpec: "Stem and currency bars draw in order", category: "Batch 3A", Icon: ArmenianDramIcon },
  { id: "arrow-big-down", label: "Arrow Big Down", componentName: "ArrowBigDownIcon", motionSpec: "Arrow thrusts down +3.2px along vector", category: "Batch 3A", Icon: ArrowBigDownIcon },
  { id: "arrow-big-left", label: "Arrow Big Left", componentName: "ArrowBigLeftIcon", motionSpec: "Arrow glides left -3.2px along vector", category: "Batch 3A", Icon: ArrowBigLeftIcon },
  { id: "arrow-big-left-dash", label: "Arrow Big Left Dash", componentName: "ArrowBigLeftDashIcon", motionSpec: "Arrow launches left from trailing dash", category: "Batch 3A", Icon: ArrowBigLeftDashIcon },
  { id: "arrow-big-right", label: "Arrow Big Right", componentName: "ArrowBigRightIcon", motionSpec: "Arrow glides right +3.2px along vector", category: "Batch 3A", Icon: ArrowBigRightIcon },
  { id: "arrow-big-right-dash", label: "Arrow Big Right Dash", componentName: "ArrowBigRightDashIcon", motionSpec: "Dash holds, arrow surges right", category: "Batch 3A", Icon: ArrowBigRightDashIcon },
  { id: "arrow-big-up", label: "Arrow Big Up", componentName: "ArrowBigUpIcon", motionSpec: "Outline traces & surges up", category: "Batch 3A", Icon: ArrowBigUpIcon },
  { id: "arrow-big-up-dash", label: "Arrow Big Up Dash", componentName: "ArrowBigUpDashIcon", motionSpec: "Dash anchors, arrow surges up", category: "Batch 3A", Icon: ArrowBigUpDashIcon },
  { id: "arrow-down-01", label: "Arrow Down 01", componentName: "ArrowDown01Icon", motionSpec: "Arrow descends, 0/1 separate", category: "Batch 3A", Icon: ArrowDown01Icon },
  { id: "arrow-down-az", label: "Arrow Down AZ", componentName: "ArrowDownAZIcon", motionSpec: "Arrow descends, A/Z separate", category: "Batch 3A", Icon: ArrowDownAZIcon },
  { id: "arrow-down-from-line", label: "Arrow Down From Line", componentName: "ArrowDownFromLineIcon", motionSpec: "Line anchored, arrow departs down", category: "Batch 3A", Icon: ArrowDownFromLineIcon },
  { id: "arrow-down-narrow-wide", label: "Arrow Down Narrow Wide", componentName: "ArrowDownNarrowWideIcon", motionSpec: "Arrow glides, bars cascade", category: "Batch 3A", Icon: ArrowDownNarrowWideIcon },
  { id: "arrow-down-to-dot", label: "Arrow Down To Dot", componentName: "ArrowDownToDotIcon", motionSpec: "Arrow descends to target dot", category: "Batch 3A", Icon: ArrowDownToDotIcon },
  { id: "arrow-down-to-line", label: "Arrow Down To Line", componentName: "ArrowDownToLineIcon", motionSpec: "Arrow descends to anchored line", category: "Batch 3A", Icon: ArrowDownToLineIcon },
  { id: "arrow-down-up", label: "Arrow Down Up", componentName: "ArrowDownUpIcon", motionSpec: "Opposing vertical arrow travel", category: "Batch 3A", Icon: ArrowDownUpIcon },
  { id: "arrow-down-za", label: "Arrow Down ZA", componentName: "ArrowDownZAIcon", motionSpec: "Arrow descends, Z/A separate", category: "Batch 3A", Icon: ArrowDownZAIcon },
  { id: "arrow-left-to-line", label: "Arrow Left To Line", componentName: "ArrowLeftToLineIcon", motionSpec: "Arrow glides left to line", category: "Batch 3A", Icon: ArrowLeftToLineIcon },
  { id: "arrow-right-from-line", label: "Arrow Right From Line", componentName: "ArrowRightFromLineIcon", motionSpec: "Line anchored, arrow departs right", category: "Batch 3A", Icon: ArrowRightFromLineIcon },
  { id: "arrow-right-left", label: "Arrow Right Left", componentName: "ArrowRightLeftIcon", motionSpec: "Opposing horizontal arrow travel", category: "Batch 3A", Icon: ArrowRightLeftIcon },
  { id: "arrow-right-to-line", label: "Arrow Right To Line", componentName: "ArrowRightToLineIcon", motionSpec: "Arrow glides right to line", category: "Batch 3A", Icon: ArrowRightToLineIcon },
  { id: "arrow-up-01", label: "Arrow Up 01", componentName: "ArrowUp01Icon", motionSpec: "Arrow ascends, 0/1 separate", category: "Batch 3A", Icon: ArrowUp01Icon },
  { id: "arrow-up-10", label: "Arrow Up 10", componentName: "ArrowUp10Icon", motionSpec: "Arrow ascends, 1/0 separate", category: "Batch 3A", Icon: ArrowUp10Icon },
  { id: "arrow-up-az", label: "Arrow Up AZ", componentName: "ArrowUpAZIcon", motionSpec: "Arrow ascends, A/Z separate", category: "Batch 3A", Icon: ArrowUpAZIcon },
  { id: "arrow-up-from-line", label: "Arrow Up From Line", componentName: "ArrowUpFromLineIcon", motionSpec: "Line anchored, arrow departs up", category: "Batch 3A", Icon: ArrowUpFromLineIcon },
  { id: "arrow-up-to-line", label: "Arrow Up To Line", componentName: "ArrowUpToLineIcon", motionSpec: "Arrow ascends to anchored line", category: "Batch 3A", Icon: ArrowUpToLineIcon },
  { id: "arrow-up-wide-narrow", label: "Arrow Up Wide Narrow", componentName: "ArrowUpWideNarrowIcon", motionSpec: "Arrow glides, bars cascade up", category: "Batch 3A", Icon: ArrowUpWideNarrowIcon },
  { id: "arrow-up-za", label: "Arrow Up ZA", componentName: "ArrowUpZAIcon", motionSpec: "Arrow ascends, Z/A separate", category: "Batch 3A", Icon: ArrowUpZAIcon },
  { id: "arrows-from-axis-dashed-horizontal", label: "Arrows From Axis Dashed Horizontal", componentName: "ArrowsFromAxisDashedHorizontalIcon", motionSpec: "Dashed axis static, arrows expand", category: "Batch 3A", Icon: ArrowsFromAxisDashedHorizontalIcon },
  { id: "arrows-from-axis-dashed-vertical", label: "Arrows From Axis Dashed Vertical", componentName: "ArrowsFromAxisDashedVerticalIcon", motionSpec: "Dashed axis static, arrows expand", category: "Batch 3A", Icon: ArrowsFromAxisDashedVerticalIcon },
  { id: "arrows-from-axis-vertical", label: "Arrows From Axis Vertical", componentName: "ArrowsFromAxisVerticalIcon", motionSpec: "Axis static, arrows expand", category: "Batch 3A", Icon: ArrowsFromAxisVerticalIcon },
  { id: "arrows-to-axis-dashed-horizontal", label: "Arrows To Axis Dashed Horizontal", componentName: "ArrowsToAxisDashedHorizontalIcon", motionSpec: "Opposing arrows converge onto dashed axis", category: "Batch 3A", Icon: ArrowsToAxisDashedHorizontalIcon },
  { id: "arrows-to-axis-dashed-vertical", label: "Arrows To Axis Dashed Vertical", componentName: "ArrowsToAxisDashedVerticalIcon", motionSpec: "Opposing arrows converge onto vertical dashes", category: "Batch 3A", Icon: ArrowsToAxisDashedVerticalIcon },
  { id: "arrows-to-axis-horizontal", label: "Arrows To Axis Horizontal", componentName: "ArrowsToAxisHorizontalIcon", motionSpec: "Opposing arrows converge to solid axis", category: "Batch 3A", Icon: ArrowsToAxisHorizontalIcon },
  { id: "arrows-to-axis-vertical", label: "Arrows To Axis Vertical", componentName: "ArrowsToAxisVerticalIcon", motionSpec: "Opposing arrows converge to vertical axis", category: "Batch 3A", Icon: ArrowsToAxisVerticalIcon },
  { id: "arrows-up-from-line", label: "Arrows Up From Line", componentName: "ArrowsUpFromLineIcon", motionSpec: "Staggered upward lift from baseline", category: "Batch 3A", Icon: ArrowsUpFromLineIcon },
  { id: "asterisk", label: "Asterisk", componentName: "AsteriskIcon", motionSpec: "60° symmetric detent around (12, 12)", category: "Batch 3A", Icon: AsteriskIcon },
  { id: "astroid", label: "Astroid", componentName: "AstroidIcon", motionSpec: "Continuous cusp perimeter trace", category: "Batch 3A", Icon: AstroidIcon },
  { id: "atom", label: "Atom", componentName: "AtomIcon", motionSpec: "Counter-rotating ±90° orbital rings", category: "Batch 3A", Icon: AtomIcon },
  { id: "audio-lines", label: "Audio Lines", componentName: "AudioLinesIcon", motionSpec: "Staggered 6-bar equalizer wave", category: "Batch 3A", Icon: AudioLinesIcon },
  { id: "audio-lines-off", label: "Audio Lines Off", componentName: "AudioLinesOffIcon", motionSpec: "Slash draw-on while bars dim", category: "Batch 3A", Icon: AudioLinesOffIcon },
  { id: "audio-lines-x", label: "Audio Lines X", componentName: "AudioLinesXIcon", motionSpec: "Static bars with sequential corner X", category: "Batch 3A", Icon: AudioLinesXIcon },
  { id: "audio-waveform", label: "Audio Waveform", componentName: "AudioWaveformIcon", motionSpec: "Left-to-right waveform trace", category: "Batch 3A", Icon: AudioWaveformIcon },
  { id: "avocado", label: "Avocado", componentName: "AvocadoIcon", motionSpec: "Grounded shell with pulsing pit", category: "Batch 3A", Icon: AvocadoIcon },
  { id: "axis-3-d", label: "Axis 3 d", componentName: "Axis3dIcon", motionSpec: "Anchored X/Y axes with staggered Z-ray", category: "Batch 3A", Icon: Axis3dIcon },
  { id: "azerbaijani-manat", label: "Azerbaijani Manat", componentName: "AzerbaijaniManatIcon", motionSpec: "Anchored stem with drawn arch", category: "Batch 3A", Icon: AzerbaijaniManatIcon },
  { id: "baby", label: "Baby", componentName: "BabyIcon", motionSpec: "Gentle eye blink and smile lift", category: "Batch 3A", Icon: BabyIcon },
  { id: "backpack", label: "Backpack", componentName: "BackpackIcon", motionSpec: "Anchored body with handle tug & zip trace", category: "Batch 3A", Icon: BackpackIcon },
  { id: "bacon", label: "Bacon", componentName: "BaconIcon", motionSpec: "Anchored strip with wavy inner trace", category: "Batch 3A", Icon: BaconIcon },
  { id: "badge", label: "Badge", componentName: "BadgeIcon", motionSpec: "45° symmetric seal detent", category: "Batch 3A", Icon: BadgeIcon },
  { id: "badge-cent", label: "Badge Cent", componentName: "BadgeCentIcon", motionSpec: "Static seal with drawn cent glyph", category: "Batch 3A", Icon: BadgeCentIcon },
  { id: "badge-dollar-sign", label: "Badge Dollar Sign", componentName: "BadgeDollarSignIcon", motionSpec: "Static seal with drawn dollar glyph", category: "Batch 3A", Icon: BadgeDollarSignIcon },
  { id: "badge-euro", label: "Badge Euro", componentName: "BadgeEuroIcon", motionSpec: "Static seal with drawn euro glyph", category: "Batch 3A", Icon: BadgeEuroIcon },
  { id: "badge-exclamation-point", label: "Badge Exclamation Point", componentName: "BadgeExclamationPointIcon", motionSpec: "Static seal with stem draw & dot pop", category: "Batch 3A", Icon: BadgeExclamationPointIcon },
  { id: "badge-indian-rupee", label: "Badge Indian Rupee", componentName: "BadgeIndianRupeeIcon", motionSpec: "Static seal with staggered rupee strokes", category: "Batch 3A", Icon: BadgeIndianRupeeIcon },
  { id: "badge-info", label: "Badge Info", componentName: "BadgeInfoIcon", motionSpec: "Static seal with info stem & dot pop", category: "Batch 3A", Icon: BadgeInfoIcon },
];
