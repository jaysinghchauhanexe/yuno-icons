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

export interface AnimatedBatch3AItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 3A";
  Icon: (props: AnimatedIconProps) => ReactElement;
}

/* 1. AArrowUp — AArrowUpLu */
export function AArrowUpIcon({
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
        <path d="m14 11l4-4l4 4m-4 5V7M2 16l4.039-9.69a.5.5 0 0 1 .923 0L11 16m-7.696-3h6.392" />
      </motion.g>
    </IconSvg>
  );
}

/* 2. ALargeSmall — ALargeSmallLu */
export function ALargeSmallIcon({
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
        <path d="m15 16l2.536-7.328a1.02 1.02 1 0 1 1.928 0L22 16m-6.303-2h5.606M2 16l4.039-9.69a.5.5 0 0 1 .923 0L11 16m-7.696-3h6.392" />
      </motion.g>
    </IconSvg>
  );
}

/* 3. Ad — AdLu */
export function AdIcon({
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
        <path d="M10 13H6m4 2v-4a2 2 0 0 0-4 0v4m8-.5a.5.5 0 0 0 .5.5h1a2.5 2.5 0 0 0 2.5-2.5v-1A2.5 2.5 0 0 0 15.5 9h-1a.5.5 0 0 0-.5.5z" /><rect width="20" height="14" x="2" y="5" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 4. AirVent — AirVentLu */
export function AirVentIcon({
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
        <path d="M18 17.5a2.5 2.5 0 1 1-4 2.03V12m-8 0H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 8h12M6.6 15.572A2 2 0 1 0 10 17v-5" />
      </motion.g>
    </IconSvg>
  );
}

/* 5. Airplay — AirplayLu */
export function AirplayIcon({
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
        <path d="M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1" /><path d="m12 15l5 6H7Z" />
      </motion.g>
    </IconSvg>
  );
}

/* 6. AlarmClockCheck — AlarmClockCheckLu */
export function AlarmClockCheckIcon({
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
        <circle cx="12" cy="13" r="8" /><path d="M5 3L2 6m20 0l-3-3M6.38 18.7L4 21m13.64-2.33L20 21M9 13l2 2l4-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 7. AlarmClockOff — AlarmClockOffLu */
export function AlarmClockOffIcon({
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
        <path d="M6.87 6.87a8 8 0 1 0 11.26 11.26m1.77-3.88a8 8 0 0 0-9.15-9.15M22 6l-3-3M6.26 18.67L4 21M2 2l20 20M4 4L2 6" />
      </motion.g>
    </IconSvg>
  );
}

/* 8. AlarmClockPlus — AlarmClockPlusLu */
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
        <circle cx="12" cy="13" r="8" /><path d="M5 3L2 6m20 0l-3-3M6.38 18.7L4 21m13.64-2.33L20 21m-8-11v6m-3-3h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 9. AlarmSmoke — AlarmSmokeLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M11 21c0-2.5 2-2.5 2-5m3 5c0-2.5 2-2.5 2-5m1-8l-.8 3a1.25 1.25 0 0 1-1.2 1H7a1.25 1.25 0 0 1-1.2-1L5 8m16-5a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a1 1 0 0 1 1-1zM6 21c0-2.5 2-2.5 2-5" />
      </motion.g>
    </IconSvg>
  );
}

/* 10. AlignCenterHorizontal — AlignCenterHorizontalLu */
export function AlignCenterHorizontalIcon({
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
        animate={active && !reduced ? { scaleX: [1, 1.08, 1] } : { scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M2 12h20m-12 4v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4m6-8V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v4m16 8v1a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-1m0-8V7c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2v1" />
      </motion.g>
    </IconSvg>
  );
}

/* 11. AlignCenterVertical — AlignCenterVerticalLu */
export function AlignCenterVerticalIcon({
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
        animate={active && !reduced ? { scaleY: [1, 1.08, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 2v20M8 10H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2h4m8 6h4a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-4M8 20H7a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h1m8 0h1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1" />
      </motion.g>
    </IconSvg>
  );
}

/* 12. AlignEndHorizontal — AlignEndHorizontalLu */
export function AlignEndHorizontalIcon({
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
        animate={active && !reduced ? { x: [0, 1.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <rect width="6" height="16" x="4" y="2" rx="2" /><rect width="6" height="9" x="14" y="9" rx="2" /><path d="M22 22H2" />
      </motion.g>
    </IconSvg>
  );
}

/* 13. AlignEndVertical — AlignEndVerticalLu */
export function AlignEndVerticalIcon({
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
        animate={active && !reduced ? { x: [0, 1.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <rect width="16" height="6" x="2" y="4" rx="2" /><rect width="9" height="6" x="9" y="14" rx="2" /><path d="M22 22V2" />
      </motion.g>
    </IconSvg>
  );
}

/* 14. AlignHorizontalDistributeEnd — AlignHorizontalDistributeEndLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 1.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <rect width="6" height="14" x="4" y="5" rx="2" /><rect width="6" height="10" x="14" y="7" rx="2" /><path d="M10 2v20M20 2v20" />
      </motion.g>
    </IconSvg>
  );
}

/* 15. AlignHorizontalDistributeStart — AlignHorizontalDistributeStartLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, -1.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <rect width="6" height="14" x="4" y="5" rx="2" /><rect width="6" height="10" x="14" y="7" rx="2" /><path d="M4 2v20M14 2v20" />
      </motion.g>
    </IconSvg>
  );
}

/* 16. AlignHorizontalJustifyCenter — AlignHorizontalJustifyCenterLu */
export function AlignHorizontalJustifyCenterIcon({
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
        animate={active && !reduced ? { scaleX: [1, 1.08, 1] } : { scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <rect width="6" height="14" x="2" y="5" rx="2" /><rect width="6" height="10" x="16" y="7" rx="2" /><path d="M12 2v20" />
      </motion.g>
    </IconSvg>
  );
}

/* 17. AlignHorizontalJustifyEnd — AlignHorizontalJustifyEndLu */
export function AlignHorizontalJustifyEndIcon({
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
        animate={active && !reduced ? { x: [0, 1.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <rect width="6" height="14" x="2" y="5" rx="2" /><rect width="6" height="10" x="12" y="7" rx="2" /><path d="M22 2v20" />
      </motion.g>
    </IconSvg>
  );
}

/* 18. AlignHorizontalJustifyStart — AlignHorizontalJustifyStartLu */
export function AlignHorizontalJustifyStartIcon({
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
        animate={active && !reduced ? { x: [0, -1.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <rect width="6" height="14" x="6" y="5" rx="2" /><rect width="6" height="10" x="16" y="7" rx="2" /><path d="M2 2v20" />
      </motion.g>
    </IconSvg>
  );
}

/* 19. AlignHorizontalSpaceAround — AlignHorizontalSpaceAroundLu */
export function AlignHorizontalSpaceAroundIcon({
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
        animate={active && !reduced ? { scaleX: [1, 1.08, 1] } : { scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <rect width="6" height="10" x="9" y="7" rx="2" /><path d="M4 22V2m16 20V2" />
      </motion.g>
    </IconSvg>
  );
}

/* 20. AlignHorizontalSpaceBetween — AlignHorizontalSpaceBetweenLu */
export function AlignHorizontalSpaceBetweenIcon({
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
        animate={active && !reduced ? { scaleX: [1, 1.08, 1] } : { scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <rect width="6" height="14" x="3" y="5" rx="2" /><rect width="6" height="10" x="15" y="7" rx="2" /><path d="M3 2v20M21 2v20" />
      </motion.g>
    </IconSvg>
  );
}

/* 21. AlignStartVertical — AlignStartVerticalLu */
export function AlignStartVerticalIcon({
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
        animate={active && !reduced ? { x: [0, -1.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <rect width="9" height="6" x="6" y="14" rx="2" /><rect width="16" height="6" x="6" y="4" rx="2" /><path d="M2 2v20" />
      </motion.g>
    </IconSvg>
  );
}

/* 22. AlignVerticalDistributeCenter — AlignVerticalDistributeCenterLu */
export function AlignVerticalDistributeCenterIcon({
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
        animate={active && !reduced ? { scaleY: [1, 1.08, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M22 17h-3m3-10h-5M5 17H2M7 7H2" /><rect width="14" height="6" x="5" y="14" rx="2" /><rect width="10" height="6" x="7" y="4" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 23. AlignVerticalDistributeEnd — AlignVerticalDistributeEndLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 1.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <rect width="14" height="6" x="5" y="14" rx="2" /><rect width="10" height="6" x="7" y="4" rx="2" /><path d="M2 20h20M2 10h20" />
      </motion.g>
    </IconSvg>
  );
}

/* 24. AlignVerticalDistributeStart — AlignVerticalDistributeStartLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, -1.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <rect width="14" height="6" x="5" y="14" rx="2" /><rect width="10" height="6" x="7" y="4" rx="2" /><path d="M2 14h20M2 4h20" />
      </motion.g>
    </IconSvg>
  );
}

/* 25. AlignVerticalJustifyCenter — AlignVerticalJustifyCenterLu */
export function AlignVerticalJustifyCenterIcon({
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
        animate={active && !reduced ? { scaleY: [1, 1.08, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <rect width="14" height="6" x="5" y="16" rx="2" /><rect width="10" height="6" x="7" y="2" rx="2" /><path d="M2 12h20" />
      </motion.g>
    </IconSvg>
  );
}

/* 26. AlignVerticalJustifyEnd — AlignVerticalJustifyEndLu */
export function AlignVerticalJustifyEndIcon({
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
        animate={active && !reduced ? { x: [0, 1.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <rect width="14" height="6" x="5" y="12" rx="2" /><rect width="10" height="6" x="7" y="2" rx="2" /><path d="M2 22h20" />
      </motion.g>
    </IconSvg>
  );
}

/* 27. AlignVerticalJustifyStart — AlignVerticalJustifyStartLu */
export function AlignVerticalJustifyStartIcon({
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
        animate={active && !reduced ? { x: [0, -1.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <rect width="14" height="6" x="5" y="16" rx="2" /><rect width="10" height="6" x="7" y="6" rx="2" /><path d="M2 2h20" />
      </motion.g>
    </IconSvg>
  );
}

/* 28. AlignVerticalSpaceBetween — AlignVerticalSpaceBetweenLu */
export function AlignVerticalSpaceBetweenIcon({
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
        animate={active && !reduced ? { scaleY: [1, 1.08, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <rect width="14" height="6" x="5" y="15" rx="2" /><rect width="10" height="6" x="7" y="3" rx="2" /><path d="M2 21h20M2 3h20" />
      </motion.g>
    </IconSvg>
  );
}

/* 29. Ambulance — AmbulanceLu */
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
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M10 10H6m8 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2m14 0h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14M8 8v4m1 6h6" /><circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 30. Ampersand — AmpersandLu */
export function AmpersandIcon({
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
        <path d="M16 12h3m-1.5 0a8 8 0 0 1-8 8A4.5 4.5 0 0 1 5 15.5c0-6 8-4 8-8.5a3 3 0 1 0-6 0c0 3 2.5 8.5 12 13" />
      </motion.g>
    </IconSvg>
  );
}

/* 31. Ampersands — AmpersandsLu */
export function AmpersandsIcon({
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
        <path d="M10 17c-5-3-7-7-7-9a2 2 0 0 1 4 0c0 2.5-5 2.5-5 6c0 1.7 1.3 3 3 3c2.8 0 5-2.2 5-5m12 5c-5-3-7-7-7-9a2 2 0 0 1 4 0c0 2.5-5 2.5-5 6c0 1.7 1.3 3 3 3c2.8 0 5-2.2 5-5" />
      </motion.g>
    </IconSvg>
  );
}

/* 32. Amphora — AmphoraLu */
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
        <path d="M10 2v5.632c0 .424-.272.795-.653.982A6 6 0 0 0 6 14c.006 4 3 7 5 8" /><path d="M10 5H8a2 2 0 0 0 0 4h.68M14 2v5.632c0 .424.272.795.652.982A6 6 0 0 1 18 14c0 4-3 7-5 8" /><path d="M14 5h2a2 2 0 0 1 0 4h-.68M18 22H6M9 2h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 33. Angle — AngleLu */
export function AngleIcon({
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
        <path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="M3 11a10 10 0 0 1 10 10" />
      </motion.g>
    </IconSvg>
  );
}

/* 34. Antenna — AntennaLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M2 12L7 2m0 10l5-10m0 10l5-10m0 10l5-10M4.5 7h15M12 16v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 35. AppWindowMac — AppWindowMacLu */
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
        <rect width="20" height="16" x="2" y="4" rx="2" /><path d="M6 8h.01M10 8h.01M14 8h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 36. AppWindowMacMinus — AppWindowMacMinusLu */
export function AppWindowMacMinusIcon({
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
        <path d="M10 8h.01m3.344 12H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v7m-6 4h6M6 8h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 37. AppWindowMacPlus — AppWindowMacPlusLu */
export function AppWindowMacPlusIcon({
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
        <path d="M10 8h.01M16 17h6m-3-3v6m3-9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h9M6 8h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 38. AppWindowMacX — AppWindowMacXLu */
export function AppWindowMacXIcon({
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
        <path d="M10 8h.01m2.49 12H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4.5m-5.5 4l5 5m0-5l-5 5M6 8h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 39. AppWindowMinus — AppWindowMinusLu */
export function AppWindowMinusIcon({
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
        <path d="M13.354 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v7m-8-9v4m2 9h6M18 4v4m4 0H2" />
      </motion.g>
    </IconSvg>
  );
}

/* 40. AppWindowPlus — AppWindowPlusLu */
export function AppWindowPlusIcon({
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
        <path d="M14 4v4m2 9h6M18 4v4m1 6v6M2 8h20m0 3V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h9" />
      </motion.g>
    </IconSvg>
  );
}

/* 41. Apple — AppleLu */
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
        <path d="M12 6.528V3a1 1 0 0 1 1-1" /><path d="M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10a3 3 0 0 0 3.648.648a5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21" />
      </motion.g>
    </IconSvg>
  );
}

/* 42. ArchiveArrowDown — ArchiveArrowDownLu */
export function ArchiveArrowDownIcon({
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
        <path d="M12 13v8m8-13v11a2 2 0 0 1-2 2h-.343M4 8v11a2 2 0 0 0 2 2h.343M9 18l3 3l3-3" /><rect width="20" height="5" x="2" y="3" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 43. ArchiveArrowUp — ArchiveArrowUpLu */
export function ArchiveArrowUpIcon({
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
        <path d="M12 13v8m8-13v11a2 2 0 0 1-2 2h-2M4 8v11a2 2 0 0 0 2 2h2m1-5l3-3l3 3" /><rect width="20" height="5" x="2" y="3" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 44. ArchiveX — ArchiveXLu */
export function ArchiveXIcon({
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
        <rect width="20" height="5" x="2" y="3" rx="1" /><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M9.5 17l5-5m-5 0l5 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 45. Armchair — ArmchairLu */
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
        <path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" /><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0zm2 2v2m14-2v2" />
      </motion.g>
    </IconSvg>
  );
}

/* 46. ArmenianDram — ArmenianDramLu */
export function ArmenianDramIcon({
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
        <path d="M11 10h8m-8 4h8m-2 6V10a6 6 0 0 0-12 0" />
      </motion.g>
    </IconSvg>
  );
}

/* 47. ArrowBigDown — ArrowBigDownLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M9 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6a1 1 0 0 0 1 1h3.293a.707.707 0 0 1 .5 1.207l-7.086 7.086a1 1 0 0 1-1.414 0l-7.086-7.086a.707.707 0 0 1 .5-1.207H8a1 1 0 0 0 1-1z" />
      </motion.g>
    </IconSvg>
  );
}

/* 48. ArrowBigLeft — ArrowBigLeftLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, -2.2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M10.793 19.793a.707.707 0 0 0 1.207-.5V16a1 1 0 0 1 1-1h6a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-6a1 1 0 0 1-1-1V4.707a.707.707 0 0 0-1.207-.5l-6.94 6.94a1.207 1.207 0 0 0 0 1.707z" />
      </motion.g>
    </IconSvg>
  );
}

/* 49. ArrowBigLeftDash — ArrowBigLeftDashLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, -2.2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M13 9a1 1 0 0 1-1-1V4.707a.707.707 0 0 0-1.207-.5l-6.94 6.94a1.207 1.207 0 0 0 0 1.707l6.94 6.94a.707.707 0 0 0 1.207-.5V16a1 1 0 0 1 1-1h2a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1zm7 0v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 50. ArrowBigRight — ArrowBigRightLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M13.207 19.793a.707.707 0 0 1-1.207-.5V16a1 1 0 0 0-1-1H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h6a1 1 0 0 0 1-1V4.707a.707.707 0 0 1 1.207-.5l6.94 6.94a1.207 1.207 0 0 1 0 1.707z" />
      </motion.g>
    </IconSvg>
  );
}

/* 51. ArrowBigRightDash — ArrowBigRightDashLu */
export function ArrowBigRightDashIcon({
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
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M11 9a1 1 0 0 0 1-1V4.707a.707.707 0 0 1 1.207-.5l6.94 6.94a1.207 1.207 0 0 1 0 1.707l-6.94 6.94a.707.707 0 0 1-1.207-.5V16a1 1 0 0 0-1-1H9a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1zM4 9v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 52. ArrowBigUp — ArrowBigUpLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M9 19a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-6a1 1 0 0 1 1-1h3.293a.707.707 0 0 0 .5-1.207l-7.086-7.086a1 1 0 0 0-1.414 0l-7.086 7.086a.707.707 0 0 0 .5 1.207H8a1 1 0 0 1 1 1z" />
      </motion.g>
    </IconSvg>
  );
}

/* 53. ArrowBigUpDash — ArrowBigUpDashLu */
export function ArrowBigUpDashIcon({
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
        <path d="M14 16a1 1 0 0 0 1-1v-2a1 1 0 0 1 1-1h3.293a.707.707 0 0 0 .5-1.207l-6.939-6.939a1.207 1.207 0 0 0-1.708 0l-6.94 6.94a.707.707 0 0 0 .5 1.206H8a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1zm-5 4h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 54. ArrowDown01 — ArrowDown01Lu */
export function ArrowDown01Icon({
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
        <path d="m3 16l4 4l4-4m-4 4V4" /><rect width="4" height="6" x="15" y="4" ry="2" /><path d="M17 20v-6h-2m0 6h4" />
      </motion.g>
    </IconSvg>
  );
}

/* 55. ArrowDownAZ — ArrowDownAZLu */
export function ArrowDownAZIcon({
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
        <path d="m3 16l4 4l4-4m-4 4V4m13 4h-5m0 2V6.5a2.5 2.5 0 0 1 5 0V10m-5 4h5l-5 6h5" />
      </motion.g>
    </IconSvg>
  );
}

/* 56. ArrowDownFromLine — ArrowDownFromLineLu */
export function ArrowDownFromLineIcon({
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
        <path d="M19 3H5m7 18V7m-6 8l6 6l6-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 57. ArrowDownNarrowWide — ArrowDownNarrowWideLu */
export function ArrowDownNarrowWideIcon({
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
        <path d="m3 16l4 4l4-4m-4 4V4m4 0h4m-4 4h7m-7 4h10" />
      </motion.g>
    </IconSvg>
  );
}

/* 58. ArrowDownToDot — ArrowDownToDotLu */
export function ArrowDownToDotIcon({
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
        <path d="M12 2v14m7-7l-7 7l-7-7" /><circle cx="12" cy="21" r="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 59. ArrowDownToLine — ArrowDownToLineLu */
export function ArrowDownToLineIcon({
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
        <path d="M12 17V3m-6 8l6 6l6-6m1 10H5" />
      </motion.g>
    </IconSvg>
  );
}

/* 60. ArrowDownUp — ArrowDownUpLu */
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m3 16l4 4l4-4m-4 4V4m14 4l-4-4l-4 4m4-4v16" />
      </motion.g>
    </IconSvg>
  );
}

/* 61. ArrowDownZA — ArrowDownZALu */
export function ArrowDownZAIcon({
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
        <path d="m3 16l4 4l4-4M7 4v16m8-16h5l-5 6h5m-5 10v-3.5a2.5 2.5 0 0 1 5 0V20m0-2h-5" />
      </motion.g>
    </IconSvg>
  );
}

/* 62. ArrowLeftToLine — ArrowLeftToLineLu */
export function ArrowLeftToLineIcon({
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
        animate={active && !reduced ? { x: [0, -2.2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M3 19V5m10 1l-6 6l6 6m-6-6h14" />
      </motion.g>
    </IconSvg>
  );
}

/* 63. ArrowRightFromLine — ArrowRightFromLineLu */
export function ArrowRightFromLineIcon({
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
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M3 5v14m18-7H7m8 6l6-6l-6-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 64. ArrowRightLeft — ArrowRightLeftLu */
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m16 3l4 4l-4 4m4-4H4m4 14l-4-4l4-4m-4 4h16" />
      </motion.g>
    </IconSvg>
  );
}

/* 65. ArrowRightToLine — ArrowRightToLineLu */
export function ArrowRightToLineIcon({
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
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M17 12H3m8 6l6-6l-6-6m10-1v14" />
      </motion.g>
    </IconSvg>
  );
}

/* 66. ArrowUp01 — ArrowUp01Lu */
export function ArrowUp01Icon({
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
        <path d="m3 8l4-4l4 4M7 4v16" /><rect width="4" height="6" x="15" y="4" ry="2" /><path d="M17 20v-6h-2m0 6h4" />
      </motion.g>
    </IconSvg>
  );
}

/* 67. ArrowUp10 — ArrowUp10Lu */
export function ArrowUp10Icon({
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
        <path d="m3 8l4-4l4 4M7 4v16m10-10V4h-2m0 6h4" /><rect width="4" height="6" x="15" y="14" ry="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 68. ArrowUpAZ — ArrowUpAZLu */
export function ArrowUpAZIcon({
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
        <path d="m3 8l4-4l4 4M7 4v16M20 8h-5m0 2V6.5a2.5 2.5 0 0 1 5 0V10m-5 4h5l-5 6h5" />
      </motion.g>
    </IconSvg>
  );
}

/* 69. ArrowUpFromLine — ArrowUpFromLineLu */
export function ArrowUpFromLineIcon({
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
        <path d="m18 9l-6-6l-6 6m6-6v14m-7 4h14" />
      </motion.g>
    </IconSvg>
  );
}

/* 70. ArrowUpToLine — ArrowUpToLineLu */
export function ArrowUpToLineIcon({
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
        <path d="M5 3h14m-1 10l-6-6l-6 6m6-6v14" />
      </motion.g>
    </IconSvg>
  );
}

/* 71. ArrowUpWideNarrow — ArrowUpWideNarrowLu */
export function ArrowUpWideNarrowIcon({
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
        <path d="m3 8l4-4l4 4M7 4v16m4-8h10m-10 4h7m-7 4h4" />
      </motion.g>
    </IconSvg>
  );
}

/* 72. ArrowUpZA — ArrowUpZALu */
export function ArrowUpZAIcon({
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
        <path d="m3 8l4-4l4 4M7 4v16m8-16h5l-5 6h5m-5 10v-3.5a2.5 2.5 0 0 1 5 0V20m0-2h-5" />
      </motion.g>
    </IconSvg>
  );
}

/* 73. ArrowsFromAxisDashedHorizontal — ArrowsFromAxisDashedHorizontalLu */
export function ArrowsFromAxisDashedHorizontalIcon({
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
        <path d="M10 12H8m4 4v6m0-20v6m4 4h-2m8 0h-2M4 12H2m7 7l3 3l3-3M9 5l3-3l3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 74. ArrowsFromAxisDashedVertical — ArrowsFromAxisDashedVerticalLu */
export function ArrowsFromAxisDashedVerticalIcon({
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
        <path d="M12 10V8m0 8v-2m0 8v-2m0-16V2m7 13l3-3l-3-3m3 3h-6M5 15l-3-3l3-3m3 3H2" />
      </motion.g>
    </IconSvg>
  );
}

/* 75. ArrowsFromAxisVertical — ArrowsFromAxisVerticalLu */
export function ArrowsFromAxisVerticalIcon({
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
        <path d="M12 22V2m7 13l3-3l-3-3m3 3h-6M5 15l-3-3l3-3m3 3H2" />
      </motion.g>
    </IconSvg>
  );
}

/* 76. ArrowsToAxisDashedHorizontal — ArrowsToAxisDashedHorizontalLu */
export function ArrowsToAxisDashedHorizontalIcon({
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
        <path d="M10 12H8m4 10v-6m0-8V2m3 17l-3-3l-3 3m6-14l-3 3l-3-3m7 7h-2m8 0h-2M4 12H2" />
      </motion.g>
    </IconSvg>
  );
}

/* 77. ArrowsToAxisDashedVertical — ArrowsToAxisDashedVerticalLu */
export function ArrowsToAxisDashedVerticalIcon({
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
        <path d="M12 10V8m0 8v-2m0 8v-2m0-16V2m4 10h6m-3 3l-3-3l3-3M2 12h6m-3 3l3-3l-3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 78. ArrowsToAxisHorizontal — ArrowsToAxisHorizontalLu */
export function ArrowsToAxisHorizontalIcon({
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
        <path d="M12 22v-6m0-8V2m3 17l-3-3l-3 3m6-14l-3 3l-3-3m13 7H2" />
      </motion.g>
    </IconSvg>
  );
}

/* 79. ArrowsToAxisVertical — ArrowsToAxisVerticalLu */
export function ArrowsToAxisVerticalIcon({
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
        <path d="M12 22V2m4 10h6m-3 3l-3-3l3-3M2 12h6m-3 3l3-3l-3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 80. ArrowsUpFromLine — ArrowsUpFromLineLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="m4 6l3-3l3 3M7 17V3m7 3l3-3l3 3m-3 11V3M4 21h16" />
      </motion.g>
    </IconSvg>
  );
}

/* 81. Asterisk — AsteriskLu */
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
        animate={active && !reduced ? { rotate: 45 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M12 5v14m6.065-10.504l-12.125 7m0-6.992l12.125 7" />
      </motion.g>
    </IconSvg>
  );
}

/* 82. Astroid — AstroidLu */
export function AstroidIcon({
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
        <path d="M12.983 21.186a1 1 0 0 1-1.966 0a10 10 0 0 0-8.203-8.203a1 1 0 0 1 0-1.966a10 10 0 0 0 8.203-8.203a1 1 0 0 1 1.966 0a10 10 0 0 0 8.203 8.203a1 1 0 0 1 0 1.966a10 10 0 0 0-8.203 8.203" />
      </motion.g>
    </IconSvg>
  );
}

/* 83. Atom — AtomLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 45 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="12" r="1" /><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9c-4.54-4.52-9.87-6.54-11.9-4.5c-2.04 2.03-.02 7.36 4.5 11.9c4.54 4.52 9.87 6.54 11.9 4.5" /><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9c-2.03-2.04-7.36-.02-11.9 4.5c-4.52 4.54-6.54 9.87-4.5 11.9c2.03 2.04 7.36.02 11.9-4.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 84. AudioLines — AudioLinesLu */
export function AudioLinesIcon({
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
        <path d="M2 10v3m4-7v11m4-14v18m4-13v7m4-10v13m4-8v3" />
      </motion.g>
    </IconSvg>
  );
}

/* 85. AudioLinesOff — AudioLinesOffLu */
export function AudioLinesOffIcon({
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
        <path d="M10 10v11m0-18v1.35M14 14v1m0-7v.35M18 5v7.35M2 10v3M2 2l20 20m0-12v3M6 6v11" />
      </motion.g>
    </IconSvg>
  );
}

/* 86. AudioLinesX — AudioLinesXLu */
export function AudioLinesXIcon({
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
        <path d="M10 3v18m4-13v6.35M17 17l5 5M18 5v8.1M2 10v3m20-3v3m0 4l-5 5M6 6v11" />
      </motion.g>
    </IconSvg>
  );
}

/* 87. AudioWaveform — AudioWaveformLu */
export function AudioWaveformIcon({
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
        <path d="M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2" />
      </motion.g>
    </IconSvg>
  );
}

/* 88. Avocado — AvocadoLu */
export function AvocadoIcon({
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
        <path d="M13.465 3.464a5 5 0 0 1 7.07 0a5 5 0 0 1 0 7.072c-1.204 1.203-2.38 2.89-2.614 4.577A8 8 0 1 1 8.886 6.08c1.687-.235 3.375-1.41 4.579-2.615" /><circle cx="10" cy="14" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 89. Axis3d — Axis3dLu */
export function Axis3dIcon({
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
        <path d="M13.5 10.5L15 9M4 4v15a1 1 0 0 0 1 1h15m-15.707-.293L6 18m3-3l1.5-1.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 90. AzerbaijaniManat — AzerbaijaniManatLu */
export function AzerbaijaniManatIcon({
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
        <path d="M12 4v16m6 0v-8a6 6 0 0 0-12 0v8" />
      </motion.g>
    </IconSvg>
  );
}

/* 91. Baby — BabyLu */
export function BabyIcon({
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
        <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5m1-4h.01" /><path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6a9 9 0 0 1-17.6 0a2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1m-3 5h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 92. Backpack — BackpackLu */
export function BackpackIcon({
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
        <path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm4 0h8m-8 8h8" /><path d="M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
      </motion.g>
    </IconSvg>
  );
}

/* 93. Bacon — BaconLu */
export function BaconIcon({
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
        <path d="M2.795 16.804c-.789-.79-1.09-2.018-.442-2.928c1.933-2.713 4.414-1.05 6.145-5.378c1.868-4.67 4.608-2.366 6.592-6.107c.218-.412.78-.53 1.11-.2l5.005 5.005c.789.79 1.09 2.018.442 2.928c-1.933 2.713-4.414 1.05-6.145 5.378c-1.868 4.67-4.608 2.366-6.591 6.107c-.22.412-.78.53-1.11.2z" /><path d="M4.5 18.5c2-5 5-2 7-7s5-2 7-7" />
      </motion.g>
    </IconSvg>
  );
}

/* 94. Badge — BadgeLu */
export function BadgeIcon({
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
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76" />
      </motion.g>
    </IconSvg>
  );
}

/* 95. BadgeCent — BadgeCentLu */
export function BadgeCentIcon({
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
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76M12 7v10" /><path d="M15.4 10a4 4 0 1 0 0 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 96. BadgeDollarSign — BadgeDollarSignLu */
export function BadgeDollarSignIcon({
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
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76" /><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8m4 2V6" />
      </motion.g>
    </IconSvg>
  );
}

/* 97. BadgeEuro — BadgeEuroLu */
export function BadgeEuroIcon({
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
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76M7 12h5" /><path d="M15 9.4a4 4 0 1 0 0 5.2" />
      </motion.g>
    </IconSvg>
  );
}

/* 98. BadgeExclamationPoint — BadgeExclamationPointLu */
export function BadgeExclamationPointIcon({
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
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76M12 8v4m0 4h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 99. BadgeIndianRupee — BadgeIndianRupeeLu */
export function BadgeIndianRupeeIcon({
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
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76M8 8h8m-8 4h8" /><path d="m13 17l-5-1h1a4 4 0 0 0 0-8" />
      </motion.g>
    </IconSvg>
  );
}

/* 100. BadgeInfo — BadgeInfoLu */
export function BadgeInfoIcon({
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
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76M12 16v-4m0-4h.01" />
      </motion.g>
    </IconSvg>
  );
}

export const ANIMATED_BATCH_3A_ITEMS: AnimatedBatch3AItem[] = [
  { id: "a-arrow-up", label: "A Arrow Up", componentName: "AArrowUpIcon", motionSpec: "Cohesive upward glide -2.2px", category: "Batch 3A", Icon: AArrowUpIcon },
  { id: "a-large-small", label: "A Large Small", componentName: "ALargeSmallIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3A", Icon: ALargeSmallIcon },
  { id: "ad", label: "Ad", componentName: "AdIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3A", Icon: AdIcon },
  { id: "air-vent", label: "Air Vent", componentName: "AirVentIcon", motionSpec: "Gentle upward lift -2.0px", category: "Batch 3A", Icon: AirVentIcon },
  { id: "airplay", label: "Airplay", componentName: "AirplayIcon", motionSpec: "Gentle upward lift -2.0px", category: "Batch 3A", Icon: AirplayIcon },
  { id: "alarm-clock-check", label: "Alarm Clock Check", componentName: "AlarmClockCheckIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 3A", Icon: AlarmClockCheckIcon },
  { id: "alarm-clock-off", label: "Alarm Clock Off", componentName: "AlarmClockOffIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 3A", Icon: AlarmClockOffIcon },
  { id: "alarm-clock-plus", label: "Alarm Clock Plus", componentName: "AlarmClockPlusIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 3A", Icon: AlarmClockPlusIcon },
  { id: "alarm-smoke", label: "Alarm Smoke", componentName: "AlarmSmokeIcon", motionSpec: "Gentle upward lift -2.0px", category: "Batch 3A", Icon: AlarmSmokeIcon },
  { id: "align-center-horizontal", label: "Align Center Horizontal", componentName: "AlignCenterHorizontalIcon", motionSpec: "Horizontal alignment pulses around (12, 12)", category: "Batch 3A", Icon: AlignCenterHorizontalIcon },
  { id: "align-center-vertical", label: "Align Center Vertical", componentName: "AlignCenterVerticalIcon", motionSpec: "Vertical alignment pulses around (12, 12)", category: "Batch 3A", Icon: AlignCenterVerticalIcon },
  { id: "align-end-horizontal", label: "Align End Horizontal", componentName: "AlignEndHorizontalIcon", motionSpec: "Alignment shifts right +1.6px", category: "Batch 3A", Icon: AlignEndHorizontalIcon },
  { id: "align-end-vertical", label: "Align End Vertical", componentName: "AlignEndVerticalIcon", motionSpec: "Alignment shifts right +1.6px", category: "Batch 3A", Icon: AlignEndVerticalIcon },
  { id: "align-horizontal-distribute-end", label: "Align Horizontal Distribute End", componentName: "AlignHorizontalDistributeEndIcon", motionSpec: "Alignment shifts right +1.6px", category: "Batch 3A", Icon: AlignHorizontalDistributeEndIcon },
  { id: "align-horizontal-distribute-start", label: "Align Horizontal Distribute Start", componentName: "AlignHorizontalDistributeStartIcon", motionSpec: "Alignment shifts left -1.6px", category: "Batch 3A", Icon: AlignHorizontalDistributeStartIcon },
  { id: "align-horizontal-justify-center", label: "Align Horizontal Justify Center", componentName: "AlignHorizontalJustifyCenterIcon", motionSpec: "Horizontal alignment pulses around (12, 12)", category: "Batch 3A", Icon: AlignHorizontalJustifyCenterIcon },
  { id: "align-horizontal-justify-end", label: "Align Horizontal Justify End", componentName: "AlignHorizontalJustifyEndIcon", motionSpec: "Alignment shifts right +1.6px", category: "Batch 3A", Icon: AlignHorizontalJustifyEndIcon },
  { id: "align-horizontal-justify-start", label: "Align Horizontal Justify Start", componentName: "AlignHorizontalJustifyStartIcon", motionSpec: "Alignment shifts left -1.6px", category: "Batch 3A", Icon: AlignHorizontalJustifyStartIcon },
  { id: "align-horizontal-space-around", label: "Align Horizontal Space Around", componentName: "AlignHorizontalSpaceAroundIcon", motionSpec: "Horizontal alignment pulses around (12, 12)", category: "Batch 3A", Icon: AlignHorizontalSpaceAroundIcon },
  { id: "align-horizontal-space-between", label: "Align Horizontal Space Between", componentName: "AlignHorizontalSpaceBetweenIcon", motionSpec: "Horizontal alignment pulses around (12, 12)", category: "Batch 3A", Icon: AlignHorizontalSpaceBetweenIcon },
  { id: "align-start-vertical", label: "Align Start Vertical", componentName: "AlignStartVerticalIcon", motionSpec: "Alignment shifts left -1.6px", category: "Batch 3A", Icon: AlignStartVerticalIcon },
  { id: "align-vertical-distribute-center", label: "Align Vertical Distribute Center", componentName: "AlignVerticalDistributeCenterIcon", motionSpec: "Vertical alignment pulses around (12, 12)", category: "Batch 3A", Icon: AlignVerticalDistributeCenterIcon },
  { id: "align-vertical-distribute-end", label: "Align Vertical Distribute End", componentName: "AlignVerticalDistributeEndIcon", motionSpec: "Alignment shifts right +1.6px", category: "Batch 3A", Icon: AlignVerticalDistributeEndIcon },
  { id: "align-vertical-distribute-start", label: "Align Vertical Distribute Start", componentName: "AlignVerticalDistributeStartIcon", motionSpec: "Alignment shifts left -1.6px", category: "Batch 3A", Icon: AlignVerticalDistributeStartIcon },
  { id: "align-vertical-justify-center", label: "Align Vertical Justify Center", componentName: "AlignVerticalJustifyCenterIcon", motionSpec: "Vertical alignment pulses around (12, 12)", category: "Batch 3A", Icon: AlignVerticalJustifyCenterIcon },
  { id: "align-vertical-justify-end", label: "Align Vertical Justify End", componentName: "AlignVerticalJustifyEndIcon", motionSpec: "Alignment shifts right +1.6px", category: "Batch 3A", Icon: AlignVerticalJustifyEndIcon },
  { id: "align-vertical-justify-start", label: "Align Vertical Justify Start", componentName: "AlignVerticalJustifyStartIcon", motionSpec: "Alignment shifts left -1.6px", category: "Batch 3A", Icon: AlignVerticalJustifyStartIcon },
  { id: "align-vertical-space-between", label: "Align Vertical Space Between", componentName: "AlignVerticalSpaceBetweenIcon", motionSpec: "Vertical alignment pulses around (12, 12)", category: "Batch 3A", Icon: AlignVerticalSpaceBetweenIcon },
  { id: "ambulance", label: "Ambulance", componentName: "AmbulanceIcon", motionSpec: "Ambulance glides forward +2.2px", category: "Batch 3A", Icon: AmbulanceIcon },
  { id: "ampersand", label: "Ampersand", componentName: "AmpersandIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3A", Icon: AmpersandIcon },
  { id: "ampersands", label: "Ampersands", componentName: "AmpersandsIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3A", Icon: AmpersandsIcon },
  { id: "amphora", label: "Amphora", componentName: "AmphoraIcon", motionSpec: "Gentle physical sway -8° around (12, 12)", category: "Batch 3A", Icon: AmphoraIcon },
  { id: "angle", label: "Angle", componentName: "AngleIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3A", Icon: AngleIcon },
  { id: "antenna", label: "Antenna", componentName: "AntennaIcon", motionSpec: "Gentle upward lift -2.0px", category: "Batch 3A", Icon: AntennaIcon },
  { id: "app-window-mac", label: "App Window Mac", componentName: "AppWindowMacIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3A", Icon: AppWindowMacIcon },
  { id: "app-window-mac-minus", label: "App Window Mac Minus", componentName: "AppWindowMacMinusIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 3A", Icon: AppWindowMacMinusIcon },
  { id: "app-window-mac-plus", label: "App Window Mac Plus", componentName: "AppWindowMacPlusIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 3A", Icon: AppWindowMacPlusIcon },
  { id: "app-window-mac-x", label: "App Window Mac X", componentName: "AppWindowMacXIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 3A", Icon: AppWindowMacXIcon },
  { id: "app-window-minus", label: "App Window Minus", componentName: "AppWindowMinusIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 3A", Icon: AppWindowMinusIcon },
  { id: "app-window-plus", label: "App Window Plus", componentName: "AppWindowPlusIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 3A", Icon: AppWindowPlusIcon },
  { id: "apple", label: "Apple", componentName: "AppleIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3A", Icon: AppleIcon },
  { id: "archive-arrow-down", label: "Archive Arrow Down", componentName: "ArchiveArrowDownIcon", motionSpec: "Cohesive downward glide +2.2px", category: "Batch 3A", Icon: ArchiveArrowDownIcon },
  { id: "archive-arrow-up", label: "Archive Arrow Up", componentName: "ArchiveArrowUpIcon", motionSpec: "Cohesive upward glide -2.2px", category: "Batch 3A", Icon: ArchiveArrowUpIcon },
  { id: "archive-x", label: "Archive X", componentName: "ArchiveXIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 3A", Icon: ArchiveXIcon },
  { id: "armchair", label: "Armchair", componentName: "ArmchairIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3A", Icon: ArmchairIcon },
  { id: "armenian-dram", label: "Armenian Dram", componentName: "ArmenianDramIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3A", Icon: ArmenianDramIcon },
  { id: "arrow-big-down", label: "Arrow Big Down", componentName: "ArrowBigDownIcon", motionSpec: "Cohesive downward glide +2.2px", category: "Batch 3A", Icon: ArrowBigDownIcon },
  { id: "arrow-big-left", label: "Arrow Big Left", componentName: "ArrowBigLeftIcon", motionSpec: "Cohesive leftward glide -2.2px", category: "Batch 3A", Icon: ArrowBigLeftIcon },
  { id: "arrow-big-left-dash", label: "Arrow Big Left Dash", componentName: "ArrowBigLeftDashIcon", motionSpec: "Cohesive leftward glide -2.2px", category: "Batch 3A", Icon: ArrowBigLeftDashIcon },
  { id: "arrow-big-right", label: "Arrow Big Right", componentName: "ArrowBigRightIcon", motionSpec: "Cohesive rightward glide +2.2px", category: "Batch 3A", Icon: ArrowBigRightIcon },
  { id: "arrow-big-right-dash", label: "Arrow Big Right Dash", componentName: "ArrowBigRightDashIcon", motionSpec: "Cohesive rightward glide +2.2px", category: "Batch 3A", Icon: ArrowBigRightDashIcon },
  { id: "arrow-big-up", label: "Arrow Big Up", componentName: "ArrowBigUpIcon", motionSpec: "Cohesive upward glide -2.2px", category: "Batch 3A", Icon: ArrowBigUpIcon },
  { id: "arrow-big-up-dash", label: "Arrow Big Up Dash", componentName: "ArrowBigUpDashIcon", motionSpec: "Cohesive upward glide -2.2px", category: "Batch 3A", Icon: ArrowBigUpDashIcon },
  { id: "arrow-down-01", label: "Arrow Down 01", componentName: "ArrowDown01Icon", motionSpec: "Cohesive downward glide +2.2px", category: "Batch 3A", Icon: ArrowDown01Icon },
  { id: "arrow-down-az", label: "Arrow Down AZ", componentName: "ArrowDownAZIcon", motionSpec: "Cohesive downward glide +2.2px", category: "Batch 3A", Icon: ArrowDownAZIcon },
  { id: "arrow-down-from-line", label: "Arrow Down From Line", componentName: "ArrowDownFromLineIcon", motionSpec: "Cohesive downward glide +2.2px", category: "Batch 3A", Icon: ArrowDownFromLineIcon },
  { id: "arrow-down-narrow-wide", label: "Arrow Down Narrow Wide", componentName: "ArrowDownNarrowWideIcon", motionSpec: "Cohesive downward glide +2.2px", category: "Batch 3A", Icon: ArrowDownNarrowWideIcon },
  { id: "arrow-down-to-dot", label: "Arrow Down To Dot", componentName: "ArrowDownToDotIcon", motionSpec: "Cohesive downward glide +2.2px", category: "Batch 3A", Icon: ArrowDownToDotIcon },
  { id: "arrow-down-to-line", label: "Arrow Down To Line", componentName: "ArrowDownToLineIcon", motionSpec: "Cohesive downward glide +2.2px", category: "Batch 3A", Icon: ArrowDownToLineIcon },
  { id: "arrow-down-up", label: "Arrow Down Up", componentName: "ArrowDownUpIcon", motionSpec: "Opposing arrows pulse 1.07 around center", category: "Batch 3A", Icon: ArrowDownUpIcon },
  { id: "arrow-down-za", label: "Arrow Down ZA", componentName: "ArrowDownZAIcon", motionSpec: "Cohesive downward glide +2.2px", category: "Batch 3A", Icon: ArrowDownZAIcon },
  { id: "arrow-left-to-line", label: "Arrow Left To Line", componentName: "ArrowLeftToLineIcon", motionSpec: "Cohesive leftward glide -2.2px", category: "Batch 3A", Icon: ArrowLeftToLineIcon },
  { id: "arrow-right-from-line", label: "Arrow Right From Line", componentName: "ArrowRightFromLineIcon", motionSpec: "Cohesive rightward glide +2.2px", category: "Batch 3A", Icon: ArrowRightFromLineIcon },
  { id: "arrow-right-left", label: "Arrow Right Left", componentName: "ArrowRightLeftIcon", motionSpec: "Opposing arrows pulse 1.07 around center", category: "Batch 3A", Icon: ArrowRightLeftIcon },
  { id: "arrow-right-to-line", label: "Arrow Right To Line", componentName: "ArrowRightToLineIcon", motionSpec: "Cohesive rightward glide +2.2px", category: "Batch 3A", Icon: ArrowRightToLineIcon },
  { id: "arrow-up-01", label: "Arrow Up 01", componentName: "ArrowUp01Icon", motionSpec: "Cohesive upward glide -2.2px", category: "Batch 3A", Icon: ArrowUp01Icon },
  { id: "arrow-up-10", label: "Arrow Up 10", componentName: "ArrowUp10Icon", motionSpec: "Cohesive upward glide -2.2px", category: "Batch 3A", Icon: ArrowUp10Icon },
  { id: "arrow-up-az", label: "Arrow Up AZ", componentName: "ArrowUpAZIcon", motionSpec: "Cohesive upward glide -2.2px", category: "Batch 3A", Icon: ArrowUpAZIcon },
  { id: "arrow-up-from-line", label: "Arrow Up From Line", componentName: "ArrowUpFromLineIcon", motionSpec: "Cohesive upward glide -2.2px", category: "Batch 3A", Icon: ArrowUpFromLineIcon },
  { id: "arrow-up-to-line", label: "Arrow Up To Line", componentName: "ArrowUpToLineIcon", motionSpec: "Cohesive upward glide -2.2px", category: "Batch 3A", Icon: ArrowUpToLineIcon },
  { id: "arrow-up-wide-narrow", label: "Arrow Up Wide Narrow", componentName: "ArrowUpWideNarrowIcon", motionSpec: "Cohesive upward glide -2.2px", category: "Batch 3A", Icon: ArrowUpWideNarrowIcon },
  { id: "arrow-up-za", label: "Arrow Up ZA", componentName: "ArrowUpZAIcon", motionSpec: "Cohesive upward glide -2.2px", category: "Batch 3A", Icon: ArrowUpZAIcon },
  { id: "arrows-from-axis-dashed-horizontal", label: "Arrows From Axis Dashed Horizontal", componentName: "ArrowsFromAxisDashedHorizontalIcon", motionSpec: "Opposing arrows pulse 1.07 around center", category: "Batch 3A", Icon: ArrowsFromAxisDashedHorizontalIcon },
  { id: "arrows-from-axis-dashed-vertical", label: "Arrows From Axis Dashed Vertical", componentName: "ArrowsFromAxisDashedVerticalIcon", motionSpec: "Opposing arrows pulse 1.07 around center", category: "Batch 3A", Icon: ArrowsFromAxisDashedVerticalIcon },
  { id: "arrows-from-axis-vertical", label: "Arrows From Axis Vertical", componentName: "ArrowsFromAxisVerticalIcon", motionSpec: "Opposing arrows pulse 1.07 around center", category: "Batch 3A", Icon: ArrowsFromAxisVerticalIcon },
  { id: "arrows-to-axis-dashed-horizontal", label: "Arrows To Axis Dashed Horizontal", componentName: "ArrowsToAxisDashedHorizontalIcon", motionSpec: "Opposing arrows pulse 1.07 around center", category: "Batch 3A", Icon: ArrowsToAxisDashedHorizontalIcon },
  { id: "arrows-to-axis-dashed-vertical", label: "Arrows To Axis Dashed Vertical", componentName: "ArrowsToAxisDashedVerticalIcon", motionSpec: "Opposing arrows pulse 1.07 around center", category: "Batch 3A", Icon: ArrowsToAxisDashedVerticalIcon },
  { id: "arrows-to-axis-horizontal", label: "Arrows To Axis Horizontal", componentName: "ArrowsToAxisHorizontalIcon", motionSpec: "Opposing arrows pulse 1.07 around center", category: "Batch 3A", Icon: ArrowsToAxisHorizontalIcon },
  { id: "arrows-to-axis-vertical", label: "Arrows To Axis Vertical", componentName: "ArrowsToAxisVerticalIcon", motionSpec: "Opposing arrows pulse 1.07 around center", category: "Batch 3A", Icon: ArrowsToAxisVerticalIcon },
  { id: "arrows-up-from-line", label: "Arrows Up From Line", componentName: "ArrowsUpFromLineIcon", motionSpec: "Cohesive upward glide -2.2px", category: "Batch 3A", Icon: ArrowsUpFromLineIcon },
  { id: "asterisk", label: "Asterisk", componentName: "AsteriskIcon", motionSpec: "Symmetric 45° detent around (12, 12)", category: "Batch 3A", Icon: AsteriskIcon },
  { id: "astroid", label: "Astroid", componentName: "AstroidIcon", motionSpec: "Symmetric 45° detent around (12, 12)", category: "Batch 3A", Icon: AstroidIcon },
  { id: "atom", label: "Atom", componentName: "AtomIcon", motionSpec: "Symmetric 45° detent around (12, 12)", category: "Batch 3A", Icon: AtomIcon },
  { id: "audio-lines", label: "Audio Lines", componentName: "AudioLinesIcon", motionSpec: "Waveform/bars pulse vertically around (12, 12)", category: "Batch 3A", Icon: AudioLinesIcon },
  { id: "audio-lines-off", label: "Audio Lines Off", componentName: "AudioLinesOffIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 3A", Icon: AudioLinesOffIcon },
  { id: "audio-lines-x", label: "Audio Lines X", componentName: "AudioLinesXIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 3A", Icon: AudioLinesXIcon },
  { id: "audio-waveform", label: "Audio Waveform", componentName: "AudioWaveformIcon", motionSpec: "Waveform/bars pulse vertically around (12, 12)", category: "Batch 3A", Icon: AudioWaveformIcon },
  { id: "avocado", label: "Avocado", componentName: "AvocadoIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3A", Icon: AvocadoIcon },
  { id: "axis-3-d", label: "Axis 3 d", componentName: "Axis3dIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3A", Icon: Axis3dIcon },
  { id: "azerbaijani-manat", label: "Azerbaijani Manat", componentName: "AzerbaijaniManatIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3A", Icon: AzerbaijaniManatIcon },
  { id: "baby", label: "Baby", componentName: "BabyIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3A", Icon: BabyIcon },
  { id: "backpack", label: "Backpack", componentName: "BackpackIcon", motionSpec: "Gentle physical sway -8° around (12, 12)", category: "Batch 3A", Icon: BackpackIcon },
  { id: "bacon", label: "Bacon", componentName: "BaconIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3A", Icon: BaconIcon },
  { id: "badge", label: "Badge", componentName: "BadgeIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 3A", Icon: BadgeIcon },
  { id: "badge-cent", label: "Badge Cent", componentName: "BadgeCentIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3A", Icon: BadgeCentIcon },
  { id: "badge-dollar-sign", label: "Badge Dollar Sign", componentName: "BadgeDollarSignIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3A", Icon: BadgeDollarSignIcon },
  { id: "badge-euro", label: "Badge Euro", componentName: "BadgeEuroIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3A", Icon: BadgeEuroIcon },
  { id: "badge-exclamation-point", label: "Badge Exclamation Point", componentName: "BadgeExclamationPointIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 3A", Icon: BadgeExclamationPointIcon },
  { id: "badge-indian-rupee", label: "Badge Indian Rupee", componentName: "BadgeIndianRupeeIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 3A", Icon: BadgeIndianRupeeIcon },
  { id: "badge-info", label: "Badge Info", componentName: "BadgeInfoIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 3A", Icon: BadgeInfoIcon },
];
