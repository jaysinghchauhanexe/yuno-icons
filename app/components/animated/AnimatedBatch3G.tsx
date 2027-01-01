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

export interface AnimatedBatch3GItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 3G";
  Icon: (props: AnimatedIconProps) => ReactElement;
}

/* 1. FileChartPie — FileChartPieIcon */
export function FileChartPieIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M15.941 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.704l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.512" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path d="M4.017 11.512a6 6 0 1 0 8.466 8.475" />
      <motion.path
        d="M9 16a1 1 0 0 1-1-1v-4c0-.552.45-1.008.995-.917a6 6 0 0 1 4.922 4.922c.091.544-.365.995-.917.995z"
        initial={false}
        animate={active && !reduced ? { x: 1.8, y: -1.8 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 2. FileCheckCorner — FileCheckCornerIcon */
export function FileCheckCornerIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v6" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M14 20l2 2l4-4"
        initial={false}
        style={pivot(17, 20)}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], scale: [0.92, 1.06, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={quick}
      />
    </IconSvg>
  );
}

/* 3. FileClock — FileClockIcon */
export function FileClockIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path d="M14.5 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v4.512" />
      <circle cx="7" cy="17" r="5" />
      <motion.path
        d="M7 15.5v1.7l1 .625"
        initial={false}
        style={pivot(7, 17)}
        animate={active && !reduced ? { rotate: 60 } : { rotate: 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 4. FileCodeCorner — FileCodeCornerIcon */
export function FileCodeCornerIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M5 16l-3 3l3 3"
        initial={false}
        animate={active && !reduced ? { x: -1.5 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M9 22l3-3l-3-3"
        initial={false}
        animate={active && !reduced ? { x: 1.5 } : { x: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 5. FileCog — FileCogIcon */
export function FileCogIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M15 8a1 1 0 0 1-1-1V2a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8z" />
      <path d="M20 8v12a2 2 0 0 1-2 2h-4.182" />
      <path d="M4 10.592V4a2 2 0 0 1 2-2h8" />
      <motion.g
        initial={false}
        style={pivot(7, 18)}
        animate={active && !reduced ? { rotate: 45 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M3.305 19.53l.923-.382" />
        <path d="M4.228 16.852l-.924-.383" />
        <path d="M5.852 15.228l-.383-.923" />
        <path d="M5.852 20.772l-.383.924" />
        <path d="M8.148 15.228l.383-.923" />
        <path d="M8.53 21.696l-.382-.924" />
        <path d="M9.773 16.852l.922-.383" />
        <path d="M9.773 19.148l.922.383" />
        <circle cx="7" cy="18" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 6. FileDiff — FileDiffIcon */
export function FileDiffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <motion.g
        initial={false}
        style={pivot(12, 10)}
        animate={active && !reduced ? { rotate: 90 } : { rotate: 0 }}
        transition={easeOut}
      >
        <path d="M9 10h6" />
        <path d="M12 13V7" />
      </motion.g>
      <motion.path
        d="M9 17h6"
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
    </IconSvg>
  );
}

/* 7. FileDigit — FileDigitIcon */
export function FileDigitIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 12V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.rect
        width="4"
        height="6"
        x="2"
        y="16"
        rx="2"
        initial={false}
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.8,
                times: [0, 0.45, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.8,
                delay: active ? baseSec * 0.14 : 0,
                times: [0, 0.45, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      >
        <path d="M10 16h2v6" />
        <path d="M10 22h4" />
      </motion.g>
    </IconSvg>
  );
}

/* 8. FileExclamationPoint — FileExclamationPointIcon */
export function FileExclamationPointIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <motion.path
        d="M12 9v4"
        initial={false}
        animate={
          active && !reduced
            ? { y: [0, -1.6, 0], pathLength: [0.3, 1] }
            : { y: 0, pathLength: 1 }
        }
        transition={quick}
      />
      <motion.path
        d="M12 17h.01"
        initial={false}
        style={pivot(12, 17)}
        animate={
          active && !reduced
            ? { y: [0, 0.8, 0], scale: [1, 1.35, 1] }
            : { y: 0, scale: 1 }
        }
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

/* 9. FileHeadphone — FileHeadphoneIcon */
export function FileHeadphoneIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 6.835V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-.343" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M2 19a2 2 0 0 1 4 0v1a2 2 0 0 1-4 0v-4a6 6 0 0 1 12 0v4a2 2 0 0 1-4 0v-1a2 2 0 0 1 4 0"
        initial={false}
        style={pivot(8, 16)}
        animate={
          active && !reduced
            ? { scale: [1, 1.12, 1], y: [0, -1.2, 0] }
            : { scale: 1, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.45, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 10. FileHeart — FileHeartIcon */
export function FileHeartIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M13 22h5a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v7" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M3.62 18.8A2.25 2.25 0 1 1 7 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a1 1 0 0 1-1.507 0z"
        initial={false}
        style={pivot(7, 19)}
        animate={
          active && !reduced
            ? { scale: [1, 1.18, 1.03, 1.12, 1] }
            : { scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.28, 0.5, 0.72, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 11. FileImage — FileImageIcon */
export function FileImageIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.circle
        cx="10"
        cy="12"
        r="2"
        initial={false}
        style={pivot(10, 12)}
        animate={active && !reduced ? { y: -1.5, scale: 1.08 } : { y: 0, scale: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="m20 17l-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.85,
                delay: active ? baseSec * 0.06 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 12. FileInput — FileInputIcon */
export function FileInputIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path d="M4 11V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 2.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      >
        <path d="M4 15h8" />
        <path d="m9 18l3-3l-3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 13. FileLock — FileLockIcon */
export function FileLockIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 9.8V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M9 17v-2a2 2 0 0 0-4 0v2"
        initial={false}
        animate={active && !reduced ? { y: -1.8 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="8"
        height="5"
        x="3"
        y="17"
        rx="1"
        initial={false}
        animate={active && !reduced ? { y: [0, 0.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 14. FileMinus — FileMinusIcon */
export function FileMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M9 15h6"
        initial={false}
        style={pivot(12, 15)}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], scaleX: [0.92, 1.12, 1] }
            : { pathLength: 1, scaleX: 1 }
        }
        transition={quick}
      />
    </IconSvg>
  );
}

/* 15. FileMinusCorner — FileMinusCornerIcon */
export function FileMinusCornerIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M20 14V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M14 18h6"
        initial={false}
        style={pivot(17, 18)}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], scaleX: [0.92, 1.14, 1] }
            : { pathLength: 1, scaleX: 1 }
        }
        transition={quick}
      />
    </IconSvg>
  );
}

/* 16. FileMusic — FileMusicIcon */
export function FileMusicIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M11.65 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v10.35" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.g
        initial={false}
        style={pivot(6, 20)}
        animate={
          active && !reduced
            ? { rotate: [0, -9, 0], y: [0, -1.4, 0] }
            : { rotate: 0, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      >
        <path d="M8 20v-7l3 1.474" />
        <circle cx="6" cy="20" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 17. FileOutput — FileOutputIcon */
export function FileOutputIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path d="M4 9.344V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-1.821-1.172" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, -2.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      >
        <path d="M7 12l-3 3" />
        <path d="m7 18l-3-3h8" />
      </motion.g>
    </IconSvg>
  );
}

/* 18. FilePen — FilePenIcon */
export function FilePenIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z"
        initial={false}
        style={pivot(4.5, 21.5)}
        animate={
          active && !reduced
            ? { x: [0, 1.6, 0], y: [0, -0.8, 0], rotate: [0, -10, 0] }
            : { x: 0, y: 0, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 19. FilePlay — FilePlayIcon */
export function FilePlayIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M15.033 13.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56v-4.704a.645.645 0 0 1 .967-.56z"
        initial={false}
        style={pivot(12.5, 14)}
        animate={
          active && !reduced
            ? { x: [0, 2, 0], scale: [1, 1.08, 1] }
            : { x: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.45, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 20. FilePlusCorner — FilePlusCornerIcon */
export function FilePlusCornerIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M11.35 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5.35" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.g
        initial={false}
        style={pivot(17, 19)}
        animate={active && !reduced ? { rotate: 90 } : { rotate: 0 }}
        transition={easeOut}
      >
        <path d="M14 19h6" />
        <path d="M17 16v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 21. FileQuestionMark — FileQuestionMarkIcon */
export function FileQuestionMarkIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <motion.path
        d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], y: [0, -1, 0] }
            : { pathLength: 1, y: 0 }
        }
        transition={quick}
      />
      <motion.path
        d="M12 17h.01"
        initial={false}
        style={pivot(12, 17)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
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
    </IconSvg>
  );
}

/* 22. FileScan — FileScanIcon */
export function FileScanIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const scanTransition = reduced
    ? INSTANT
    : {
        duration: baseSec,
        times: [0, 0.45, 1],
        ease: EASE_IN_OUT_CURVE,
      };
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M20 10V8a2.4 2.4 0 0 0-.706-1.704l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h4.35" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M16 14a2 2 0 0 0-2 2"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.1, 0], y: [0, -1.1, 0] } : { x: 0, y: 0 }}
        transition={scanTransition}
      />
      <motion.path
        d="M16 22a2 2 0 0 1-2-2"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.1, 0], y: [0, 1.1, 0] } : { x: 0, y: 0 }}
        transition={scanTransition}
      />
      <motion.path
        d="M20 14a2 2 0 0 1 2 2"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.1, 0], y: [0, -1.1, 0] } : { x: 0, y: 0 }}
        transition={scanTransition}
      />
      <motion.path
        d="M20 22a2 2 0 0 0 2-2"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.1, 0], y: [0, 1.1, 0] } : { x: 0, y: 0 }}
        transition={scanTransition}
      />
    </IconSvg>
  );
}

/* 23. FileSearchCorner — FileSearchCornerIcon */
export function FileSearchCornerIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M11.1 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.589 3.588A2.4 2.4 0 0 1 20 8v3.25" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.g
        initial={false}
        style={pivot(16, 17)}
        animate={
          active && !reduced
            ? { x: [0, -1.6, 0], y: [0, -1.2, 0] }
            : { x: 0, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      >
        <path d="M21 22l-2.88-2.88" />
        <circle cx="16" cy="17" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 24. FileSignal — FileSignalIcon */
export function FileSignalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M8 15h.01"
        initial={false}
        style={pivot(8, 15)}
        animate={active && !reduced ? { scale: [1, 1.3, 1] } : { scale: 1 }}
        transition={quick}
      />
      <motion.path
        d="M11.5 13.5a2.5 2.5 0 0 1 0 3"
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, 0.8, 0], opacity: [1, 0.45, 1] }
            : { x: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.8,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M15 12a5 5 0 0 1 0 6"
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, 1.2, 0], opacity: [1, 0.45, 1] }
            : { x: 0, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.8,
                delay: active ? baseSec * 0.14 : 0,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 25. FileSliders — FileSlidersIcon */
export function FileSlidersIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path d="M8 12h8" />
      <path d="M8 17h8" />
      <motion.path
        d="M10 11v2"
        initial={false}
        animate={active && !reduced ? { x: 4 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M14 16v2"
        initial={false}
        animate={active && !reduced ? { x: -4 } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.1 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 26. FileStack — FileStackIcon */
export function FileStackIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M11 21a1 1 0 0 1 -1 1H4a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1" />
      <motion.path
        d="M16 16a1 1 0 0 1 -1 1H9a1 1 0 0 1 -1 -1V8a1 1 0 0 1 1 -1"
        initial={false}
        animate={active && !reduced ? { x: 1.2, y: -1.2 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M21 6a2 2 0 0 0 -.586 -1.414l-2 -2A2 2 0 0 0 17 2h-3a1 1 0 0 0 -1 1v8a1 1 0 0 0 1 1h6a1 1 0 0 0 1 -1z"
        initial={false}
        animate={active && !reduced ? { x: 2.2, y: -2.2 } : { x: 0, y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 27. FileSymlink — FileSymlinkIcon */
export function FileSymlinkIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 11V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h7" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M10 18l3 -3l-3 -3"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 28. FileTerminal — FileTerminalIcon */
export function FileTerminalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M8 16l2 -2l-2 -2"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 18h4"
        initial={false}
        style={pivot(14, 18)}
        animate={
          active && !reduced
            ? { opacity: [1, 0.22, 1], scaleX: [1, 0.86, 1] }
            : { opacity: 1, scaleX: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 29. FileTextSparkles — FileTextSparklesIcon */
export function FileTextSparklesIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12.536 22H6a2 2 0 0 1 -2 -2V4a2 2 0 0 1 2 -2h8" />
      <path d="M15 8a1 1 0 0 1 -1 -1V2a2.4 2.4 0 0 1 1.704 .706l3.588 3.588A2.4 2.4 0 0 1 20 8z" />
      <path d="M20 8v1.127" />
      <motion.path
        d="M10 9H8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M16 13H8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M13.5 17H8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.g
        initial={false}
        style={pivot(18, 20)}
        animate={
          active && !reduced
            ? { rotate: 90, scale: [1, 1.16, 1] }
            : { rotate: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      >
        <path d="M18 22v-4" />
        <path d="M20 20h-4" />
      </motion.g>
      <motion.g
        initial={false}
        style={pivot(21, 14)}
        animate={
          active && !reduced
            ? { rotate: -90, scale: [1, 1.16, 1] }
            : { rotate: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
        }
      >
        <path d="M21 13v2" />
        <path d="M22 14h-2" />
      </motion.g>
    </IconSvg>
  );
}

/* 30. FileType — FileTypeIcon */
export function FileTypeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M9 13v-.5a.5 .5 0 0 1 .5 -.5h5a.5 .5 0 0 1 .5 .5v.5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M12 12v6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M11 18h2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 31. FileTypeCorner — FileTypeCornerIcon */
export function FileTypeCornerIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 22h6a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v6" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.g
        initial={false}
        style={pivot(7, 18)}
        animate={active && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      >
        <motion.path
          d="M3 16v-1.5a.5 .5 0 0 1 .5 -.5h7a.5 .5 0 0 1 .5 .5V16"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={quick}
        />
        <motion.path
          d="M7 14v8"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
          }
        />
        <motion.path
          d="M6 22h2"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 32. FileUser — FileUserIcon */
export function FileUserIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M16 22a4 4 0 0 0 -8 0"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.circle
        cx="12"
        cy="15"
        r="3"
        initial={false}
        style={pivot(12, 15)}
        animate={
          active && !reduced
            ? { y: [0, -1.4, 0], scale: [1, 1.07, 1] }
            : { y: 0, scale: 1 }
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

/* 33. FileVolume — FileVolumeIcon */
export function FileVolumeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 11.55V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-1.95" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M8 14.502a.5 .5 0 0 0 -.826 -.381l-1.893 1.631a1 1 0 0 1 -.651 .243H3.5a.5 .5 0 0 0 -.5 .501v3.006a.5 .5 0 0 0 .5 .501h1.129a1 1 0 0 1 .652 .243l1.893 1.633a.5 .5 0 0 0 .826 -.38z"
        initial={false}
        style={pivot(5.5, 18)}
        animate={active && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M12 15a5 5 0 0 1 0 6"
        initial={false}
        style={pivot(11, 18)}
        animate={
          active && !reduced
            ? { x: [0, 1.5, 0], scale: [1, 1.12, 1], opacity: [0.35, 1, 1] }
            : { x: 0, scale: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 34. FileX — FileXIcon */
export function FileXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M14.5 12.5l-5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M9.5 12.5l5 5"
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

/* 35. FileXCorner — FileXCornerIcon */
export function FileXCornerIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M11 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.g
        initial={false}
        style={pivot(17.5, 19.5)}
        animate={active && !reduced ? { scale: [1, 1.1, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      >
        <motion.path
          d="M15 17l5 5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={quick}
        />
        <motion.path
          d="M20 17l-5 5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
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

/* 36. FireExtinguisher — FireExtinguisherIcon */
export function FireExtinguisherIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M15 6.5V3a1 1 0 0 0 -1 -1h-2a1 1 0 0 0 -1 1v3.5" />
      <path d="M9 18h8" />
      <path d="M5 13h4" />
      <motion.path
        d="M17 10a4 4 0 0 0 -8 0v10a2 2 0 0 0 2 2h4a2 2 0 0 0 2 -2Z"
        initial={false}
        style={pivot(13, 22)}
        animate={active && !reduced ? { scaleY: [1, 0.96, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M18 3h-3"
        initial={false}
        style={pivot(15, 3)}
        animate={active && !reduced ? { rotate: [0, 22, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.42, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M11 3a6 6 0 0 0 -6 6v11"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 37. Fish — FishIcon */
export function FishIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M6.5 12c.94 -3.46 4.94 -6 8.5 -6s6.06 2.54 7 6c-.94 3.47 -3.44 6 -7 6s-7.56 -2.53 -8.5 -6" />
        <path d="M18 12v.5" />
        <path d="M16 17.93a9.77 9.77 0 0 1 0 -11.86" />
        <path d="M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4" />
        <path d="M16.01 17.93l-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49 -3.98" />
        <motion.path
          d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5 -1 5 .23 6.5c-1.24 1.5 -1.24 5 -.23 6.5C5.58 18.03 7 16 7 13.33"
          initial={false}
          style={pivot(7, 12)}
          animate={
            active && !reduced
              ? { rotate: [0, -14, 12, 0], scaleX: [1, 0.9, 1] }
              : { rotate: 0, scaleX: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec, times: [0, 0.32, 0.68, 1], ease: EASE_IN_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 38. FishOff — FishOffIcon */
export function FishOffIcon({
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
        animate={active && !reduced ? { opacity: 0.78 } : { opacity: 1 }}
        transition={easeOut}
      >
        <path d="M18 12.47v.03" />
        <path d="M18 12v.47" />
        <path d="M17.525 17.526A6.7 6.7 0 0 1 15 18c-3.56 0 -7.56 -2.53 -8.5 -6c.348 -1.28 1.114 -2.433 2.121 -3.38" />
        <path d="M12.065 6.532A8.8 8.8 0 0 1 15 6c3.56 0 6.06 2.54 7 6c-.309 1.14 -.786 2.177 -1.413 3.058" />
        <path d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5 -1 5 .23 6.5c-1.24 1.5 -1.24 5 -.23 6.5C5.58 18.03 7 16 7 13.33" />
        <path d="M14.48 8.958A9.8 9.8 0 0 1 16 6.07" />
        <path d="M16 17.93a9.8 9.8 0 0 1 -1.728 -3.618" />
        <path d="M16.01 17.93l-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49 -3.98" />
        <path d="M8.53 3h5.27a2 2 0 0 1 1.98 1.67l.23 1.4" />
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

/* 39. FishSymbol — FishSymbolIcon */
export function FishSymbolIcon({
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
        d="M2 16s9-15 20-4C11 23 2 8 2 8"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], x: [0, 1.8, 0] }
            : { pathLength: 1, x: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 40. FishingRod — FishingRodIcon */
export function FishingRodIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(4, 11)}
        animate={active && !reduced ? { rotate: [0, -8, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M4 11h1" />
        <path d="M8 15a2 2 0 0 1 -4 0V3a1 1 0 0 1 1 -1h.5C14 2 20 9 20 18v4" />
        <motion.circle
          cx="18"
          cy="18"
          r="2"
          initial={false}
          animate={active && !reduced ? { y: [0, 2, -0.5, 0] } : { y: 0 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 41. FlagOff — FlagOffIcon */
export function FlagOffIcon({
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
        animate={active && !reduced ? { opacity: 0.78 } : { opacity: 1 }}
        transition={easeOut}
      >
        <path d="M16 16c-3 0 -5 -2 -8 -2a6 6 0 0 0 -4 1.528" />
        <path d="M4 22V4" />
        <path d="M7.656 2H8c3 0 5 2 7.333 2q2 0 3.067 -.8A1 1 0 0 1 20 4v10.347" />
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

/* 42. FlagTriangleLeft — FlagTriangleLeftIcon */
export function FlagTriangleLeftIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M18 22V2.8" />
      <motion.path
        d="M18 2.8a.8 .8 0 0 0 -1.17 -.71L5.45 7.78a.8 .8 0 0 0 0 1.44L18 15.5"
        initial={false}
        style={pivot(18, 9)}
        animate={
          active && !reduced
            ? { scaleX: [1, 0.86, 1.03, 1], skewY: [0, 4, -2, 0] }
            : { scaleX: 1, skewY: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 43. FlagTriangleRight — FlagTriangleRightIcon */
export function FlagTriangleRightIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 22V2.8" />
      <motion.path
        d="M6 2.8a.8 .8 0 0 1 1.17 -.71l11.38 5.69a.8 .8 0 0 1 0 1.44L6 15.5"
        initial={false}
        style={pivot(6, 9)}
        animate={
          active && !reduced
            ? { scaleX: [1, 0.86, 1.03, 1], skewY: [0, -4, 2, 0] }
            : { scaleX: 1, skewY: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 44. FlameKindling — FlameKindlingIcon */
export function FlameKindlingIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M5 22l14 -4" />
      <path d="M5 18l14 4" />
      <motion.path
        d="M12 2c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 17 10a5 5 0 1 1 -10 0c0 -.3 0 -.6 .1 -.9a2 2 0 1 0 3.3 -2C8 4.5 11 2 12 2"
        initial={false}
        style={pivot(12, 15)}
        animate={
          active && !reduced
            ? { scaleY: [1, 1.12, 0.96, 1], scaleX: [1, 0.94, 1.04, 1], rotate: [0, -4, 3, 0] }
            : { scaleY: 1, scaleX: 1, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.36, 0.7, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 45. Flashlight — FlashlightIcon */
export function FlashlightIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M17 2a1 1 0 0 1 1 1v4a3 3 0 0 1 -.6 1.8l-.6 .8A4 4 0 0 0 16 12v8a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2v-8a4 4 0 0 0 -.8 -2.4l-.6 -.8A3 3 0 0 1 6 7V3a1 1 0 0 1 1 -1z" />
      <motion.path
        d="M6 6h12"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M12 13v1"
        initial={false}
        animate={active && !reduced ? { y: -1.5 } : { y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 46. FlashlightOff — FlashlightOffIcon */
export function FlashlightOffIcon({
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
        animate={active && !reduced ? { opacity: 0.78 } : { opacity: 1 }}
        transition={easeOut}
      >
        <path d="M11.652 6H18" />
        <path d="M12 13v1" />
        <path d="M16 16v4a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2v-8a4 4 0 0 0 -.8 -2.4l-.6 -.8A3 3 0 0 1 6 7V6" />
        <path d="M7.649 2H17a1 1 0 0 1 1 1v4a3 3 0 0 1 -.6 1.8l-.6 .8a4 4 0 0 0 -.55 1.007" />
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

/* 47. FlaskConicalOff — FlaskConicalOffIcon */
export function FlaskConicalOffIcon({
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
        animate={active && !reduced ? { opacity: 0.78 } : { opacity: 1 }}
        transition={easeOut}
      >
        <path d="M10 2v2.343" />
        <path d="M14 2v6.343" />
        <path d="M20 20a2 2 0 0 1 -2 2H6a2 2 0 0 1 -1.755 -2.96l5.227 -9.563" />
        <path d="M6.453 15H15" />
        <path d="M8.5 2h7" />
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

/* 48. FlaskRound — FlaskRoundIcon */
export function FlaskRoundIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(12, 15)}
        animate={active && !reduced ? { rotate: [0, -12, 7, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.4, 0.74, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M10 2v6.292a7 7 0 1 0 4 0V2" />
        <path d="M8.5 2h7" />
      </motion.g>
      <motion.path
        d="M5 15h14"
        initial={false}
        style={pivot(12, 15)}
        animate={active && !reduced ? { rotate: [0, 6, -3, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.4, 0.74, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 49. Flower — FlowerIcon */
export function FlowerIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.circle
        cx="12"
        cy="12"
        r="3"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 0.92, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { rotate: 45, scale: [1, 1.06, 1] }
            : { rotate: 0, scale: 1 }
        }
        transition={easeInOut}
      >
        <path d="M12 16.5A4.5 4.5 0 1 1 7.5 12A4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5a4.5 4.5 0 1 1 -4.5 4.5" />
        <path d="M12 7.5V9" />
        <path d="M7.5 12H9" />
        <path d="M16.5 12H15" />
        <path d="M12 16.5V15" />
        <path d="M8 8l1.88 1.88" />
        <path d="M14.12 9.88L16 8" />
        <path d="M8 16l1.88 -1.88" />
        <path d="M14.12 14.12L16 16" />
      </motion.g>
    </IconSvg>
  );
}

/* 50. Flower2 — Flower2Icon */
export function Flower2Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 10v12" />
      <motion.path
        d="M12 22c-4.2 0 -7 -1.667 -7 -5c4.2 0 7 1.667 7 5"
        initial={false}
        style={pivot(12, 22)}
        animate={active && !reduced ? { rotate: -8 } : { rotate: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M12 22c4.2 0 7 -1.667 7 -5c-4.2 0 -7 1.667 -7 5"
        initial={false}
        style={pivot(12, 22)}
        animate={active && !reduced ? { rotate: 8 } : { rotate: 0 }}
        transition={easeOut}
      />
      <circle cx="12" cy="8" r="2" />
      <motion.path
        d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"
        initial={false}
        style={pivot(12, 8)}
        animate={active && !reduced ? { rotate: 45 } : { rotate: 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 51. FolderArchive — FolderArchiveIcon */
/* 51. FolderArchive — FolderArchiveLu */
export function FolderArchiveIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1" />
      <motion.path
        d="M15 11v-1"
        initial={false}
        style={pivot(15, 10.5)}
        animate={active && !reduced ? { scaleY: [1, 1.35, 1] } : { scaleY: 1 }}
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
        d="M15 17v-2"
        initial={false}
        style={pivot(15, 15)}
        animate={active && !reduced ? { scaleY: [1, 0.45, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.circle
        cx="15"
        cy="19"
        r="2"
        initial={false}
        style={pivot(15, 19)}
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 52. FolderBookmark — FolderBookmarkIcon */
/* 52. FolderBookmark — FolderBookmarkLu */
export function FolderBookmarkIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const clipId = useId();
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <defs>
        <clipPath id={clipId}>
          <rect x="10" y="6" width="10" height="14" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <motion.path
          d="M12 6v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834a.25.25 0 0 0 .406-.195V6"
          initial={false}
          animate={active && !reduced ? { y: [0, -2.6, 0] } : { y: 0 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec, times: [0, 0.42, 1], ease: EASE_IN_OUT_CURVE }
          }
        />
      </g>
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z" />
    </IconSvg>
  );
}

/* 53. FolderCheck — FolderCheckIcon */
/* 53. FolderCheck — FolderCheckLu */
export function FolderCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      <motion.path
        d="m9 13l2 2l4-4"
        initial={false}
        style={pivot(12, 13)}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], scale: [0.92, 1.08, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 54. FolderClock — FolderClockIcon */
/* 54. FolderClock — FolderClockLu */
export function FolderClockIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M8.512 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.516" />
      <motion.circle
        cx="17"
        cy="17"
        r="5"
        initial={false}
        style={pivot(17, 17)}
        animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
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

/* 55. FolderClosed — FolderClosedIcon */
/* 55. FolderClosed — FolderClosedLu */
export function FolderClosedIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      <motion.path
        d="M2 10h20"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.36, 0.72, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 56. FolderCode — FolderCodeIcon */
/* 56. FolderCode — FolderCodeLu */
export function FolderCodeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z" />
      <motion.path
        d="M10 10.5L8 13l2 2.5"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.5, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M14 10.5l2 2.5l-2 2.5"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.5, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 57. FolderCog — FolderCogIcon */
/* 57. FolderCog — FolderCogLu */
export function FolderCogIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10.3 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.98a2 2 0 0 1 1.69.9l.66 1.2A2 2 0 0 0 12 6h8a2 2 0 0 1 2 2v3.3" />
      <motion.g
        initial={false}
        style={pivot(18, 18)}
        animate={active && !reduced ? { rotate: 45 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M14.305 19.53l.923-.382m0-2.296l-.923-.383m2.547-1.241l-.383-.923m.383 6.467l-.383.924m2.679-6.468l.383-.923m-.001 7.391l-.382-.924m1.624-3.92l.924-.383m-.924 2.679l.924.383" />
        <circle cx="18" cy="18" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 58. FolderDot — FolderDotIcon */
/* 58. FolderDot — FolderDotLu */
export function FolderDotIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2" />
      <motion.circle
        cx="12"
        cy="13"
        r="1"
        initial={false}
        style={pivot(12, 13)}
        animate={
          active && !reduced
            ? { scale: [1, 1.45, 1], opacity: [1, 0.72, 1] }
            : { scale: 1, opacity: 1 }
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

/* 59. FolderDown — FolderDownIcon */
/* 59. FolderDown — FolderDownLu */
export function FolderDownIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 10v6" />
        <path d="m15 13l-3 3l-3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 60. FolderGit2 — FolderGit2Icon */
/* 60. FolderGit2 — FolderGit2Lu */
export function FolderGit2Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5" />
      <motion.path
        d="M18 19a5 5 0 0 1-5-5v8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      />
      <motion.circle
        cx="13"
        cy="12"
        r="2"
        initial={false}
        style={pivot(13, 12)}
        animate={active && !reduced ? { scale: [1, 1.2, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.circle
        cx="20"
        cy="19"
        r="2"
        initial={false}
        style={pivot(20, 19)}
        animate={active && !reduced ? { scale: [1, 1.2, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.8,
                delay: active ? baseSec * 0.1 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 61. FolderHeart — FolderHeartIcon */
/* 61. FolderHeart — FolderHeartLu */
export function FolderHeartIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10.638 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v3.417" />
      <motion.path
        d="M14.62 18.8A2.25 2.25 0 1 1 18 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z"
        initial={false}
        style={pivot(18, 19)}
        animate={
          active && !reduced
            ? { scale: [1, 1.18, 1.03, 1.12, 1] }
            : { scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 1.15,
                times: [0, 0.24, 0.48, 0.72, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 62. FolderInput — FolderInputIcon */
/* 62. FolderInput — FolderInputLu */
export function FolderInputIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 2.8, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M2 13h8" />
        <path d="m7 16l3-3l-3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 63. FolderKanban — FolderKanbanIcon */
/* 63. FolderKanban — FolderKanbanLu */
export function FolderKanbanIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2" />
      <motion.path
        d="M8 10v4"
        initial={false}
        style={pivot(8, 10)}
        animate={active && !reduced ? { scaleY: [0.35, 1.1, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.78, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 10v2"
        initial={false}
        style={pivot(12, 10)}
        animate={active && !reduced ? { scaleY: [0.35, 1.1, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.78,
                delay: active ? baseSec * 0.08 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M16 10v6"
        initial={false}
        style={pivot(16, 10)}
        animate={active && !reduced ? { scaleY: [0.35, 1.1, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.78,
                delay: active ? baseSec * 0.16 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 64. FolderKey — FolderKeyIcon */
/* 64. FolderKey — FolderKeyLu */
export function FolderKeyIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M13 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.36" />
      <motion.g
        initial={false}
        style={pivot(19, 20)}
        animate={active && !reduced ? { rotate: [0, -22, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M19 12v6" />
        <path d="M19 14h2" />
        <circle cx="19" cy="20" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 65. FolderLock — FolderLockIcon */
/* 65. FolderLock — FolderLockLu */
export function FolderLockIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2.5" />
      <motion.path
        d="M20 17v-2a2 2 0 1 0-4 0v2"
        initial={false}
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.rect
        width="8"
        height="5"
        x="14"
        y="17"
        rx="1"
        initial={false}
        style={pivot(18, 19.5)}
        animate={active && !reduced ? { y: [0, 0.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 66. FolderMinus — FolderMinusIcon */
/* 66. FolderMinus — FolderMinusLu */
export function FolderMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      <motion.path
        d="M9 13h6"
        initial={false}
        style={pivot(12, 13)}
        animate={active && !reduced ? { scaleX: [0.35, 1.14, 1] } : { scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 67. FolderOpenDot — FolderOpenDotIcon */
/* 67. FolderOpenDot — FolderOpenDotLu */
export function FolderOpenDotIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="m6 14l1.45-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H18a2 2 0 0 1 2 2v2" />
      <motion.circle
        cx="14"
        cy="15"
        r="1"
        initial={false}
        style={pivot(14, 15)}
        animate={
          active && !reduced
            ? { scale: [1, 1.5, 1], opacity: [1, 0.72, 1] }
            : { scale: 1, opacity: 1 }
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

/* 68. FolderOutput — FolderOutputIcon */
/* 68. FolderOutput — FolderOutputLu */
export function FolderOutputIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 7.37V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-1.796-1" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, -2.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M2 13h8" />
        <path d="m5 10l-3 3l3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 69. FolderPen — FolderPenIcon */
/* 69. FolderPen — FolderPenLu */
export function FolderPenIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 11.5V5a2 2 0 0 1 2-2h3.9c.7 0 1.3.3 1.7.9l.8 1.2c.4.6 1 .9 1.7.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9.5" />
      <motion.path
        d="M11.378 13.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"
        initial={false}
        style={pivot(2.5, 19.5)}
        animate={
          active && !reduced
            ? { rotate: [0, -10, 6, 0], x: [0, 1.2, 0], y: [0, -0.8, 0] }
            : { rotate: 0, x: 0, y: 0 }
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

/* 70. FolderPlus — FolderPlusIcon */
/* 70. FolderPlus — FolderPlusLu */
export function FolderPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      <motion.g
        initial={false}
        style={pivot(12, 13)}
        animate={active && !reduced ? { rotate: 90, scale: [1, 1.1, 1] } : { rotate: 0, scale: 1 }}
        transition={easeInOut}
      >
        <path d="M12 10v6" />
        <path d="M9 13h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 71. FolderPlusCorner — FolderPlusCornerIcon */
/* 71. FolderPlusCorner — FolderPlusCornerLu */
export function FolderPlusCornerIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 11.354V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9.354" />
      <motion.g
        initial={false}
        style={pivot(19, 17)}
        animate={active && !reduced ? { rotate: 90, scale: [1, 1.1, 1] } : { rotate: 0, scale: 1 }}
        transition={easeInOut}
      >
        <path d="M16 17h6" />
        <path d="M19 14v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 72. FolderRoot — FolderRootIcon */
/* 72. FolderRoot — FolderRootLu */
export function FolderRootIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2" />
      <motion.path
        d="M12 15v5"
        initial={false}
        style={pivot(12, 20)}
        animate={active && !reduced ? { scaleY: [0.3, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }
        }
      />
      <motion.circle
        cx="12"
        cy="13"
        r="2"
        initial={false}
        style={pivot(12, 13)}
        animate={active && !reduced ? { scale: [0.85, 1.16, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.78,
                delay: active ? baseSec * 0.1 : 0,
                times: [0, 0.5, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 73. FolderSearch — FolderSearchIcon */
/* 73. FolderSearch — FolderSearchLu */
export function FolderSearchIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10.7 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v4.1" />
      <motion.g
        initial={false}
        style={pivot(17, 17)}
        animate={
          active && !reduced
            ? { x: [0, -1.3, 1.1, 0], y: [0, -1.1, 0.7, 0], rotate: [0, -10, 8, 0] }
            : { x: 0, y: 0, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.35, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M21 21l-1.9-1.9" />
        <circle cx="17" cy="17" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 74. FolderSymlink — FolderSymlinkIcon */
/* 74. FolderSymlink — FolderSymlinkLu */
export function FolderSymlinkIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 9.35V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h7" />
      <motion.path
        d="m8 16l3-3l-3-3"
        initial={false}
        style={pivot(9.5, 13)}
        animate={active && !reduced ? { x: [0, 2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 75. FolderSync — FolderSyncIcon */
/* 75. FolderSync — FolderSyncLu */
export function FolderSyncIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v.5" />
      <motion.g
        initial={false}
        style={pivot(17, 16)}
        animate={active && !reduced ? { rotate: 180 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M12 10v4h4" />
        <path d="m12 14l1.535-1.605a5 5 0 0 1 8 1.5M22 22v-4h-4" />
        <path d="m22 18l-1.535 1.605a5 5 0 0 1-8-1.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 76. FolderTree — FolderTreeIcon */
export function FolderTreeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 3v13a2 2 0 0 0 2 2h3" />
      <motion.path
        d="M3 5a2 2 0 0 0 2 2h3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.8, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.8, 0] } : { x: 0 }}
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
      />
    </IconSvg>
  );
}

/* 77. FolderUp — FolderUpIcon */
export function FolderUpIcon({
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
          <rect x="2" y="6" width="20" height="14" rx="2" />
        </clipPath>
      </defs>
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      <g clipPath={`url(#${clipId})`}>
        <motion.g
          initial={false}
          animate={
            active && !reduced
              ? { y: [0, -4.5, -6.5, 5.5, 0], opacity: [1, 0.85, 0, 0, 1] }
              : { y: 0, opacity: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 1.45,
                  times: [0, 0.34, 0.48, 0.52, 1],
                  ease: EASE_IN_OUT_CURVE,
                }
          }
        >
          <path d="M12 10v6" />
          <path d="M9 13l3-3l3 3" />
        </motion.g>
      </g>
    </IconSvg>
  );
}

/* 78. FolderUser — FolderUserIcon */
export function FolderUserIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10.254 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.255" />
      <motion.path
        d="M22 22a4 4 0 0 0-8 0"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.circle
        cx="18"
        cy="15"
        r="3"
        initial={false}
        style={pivot(18, 15)}
        animate={
          active && !reduced
            ? { scale: [1, 1.12, 1], y: [0, -1, 0] }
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

/* 79. FolderUsers — FolderUsersIcon */
export function FolderUsersIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M5.254 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.255" />
      <motion.g
        initial={false}
        style={pivot(13, 18.5)}
        animate={active && !reduced ? { scale: [1, 1.09, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <circle cx="13" cy="15" r="3" />
        <path d="M17 22a4 4 0 0 0-8 0" />
      </motion.g>
      <motion.path
        d="M22 22a4 4 0 0 0-1.76-3.314a1 1 0 0 1-.14-1.543a3 3 0 0 0-.6-4.741"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.4, 0] } : { x: 0 }}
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
      />
    </IconSvg>
  );
}

/* 80. FolderX — FolderXIcon */
export function FolderXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      <motion.path
        d="M9.5 10.5l5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M14.5 10.5l-5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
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
    </IconSvg>
  );
}

/* 81. Football — FootballIcon */
export function FootballIcon({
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 72 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="m12 7.055l-4.703 3.417l-2.905-.944m11.259 11.784l1.051-2.84l-1.795-2.471l1.797-5.53L12 7.056V4m4.702 14.472l3.026-.122m-3.024-7.878l2.905-.944l.819-2.915m-.819 2.915l2.376 1.877M3.573 6.612l.819 2.916l-2.376 1.877" />
        <path d="M7.297 10.472L9.094 16h5.813M8.35 21.312l-1.052-2.84l-3.026-.122M9.094 16l-1.796 2.472M9.48 2.32L12 4l2.52-1.68" />
      </motion.g>
    </IconSvg>
  );
}

/* 82. FootballHelmet — FootballHelmetIcon */
export function FootballHelmetIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M11 13a3 3 0 0 1 3-3h6.577c.632 0 1.107-.582.906-1.181A10 10 0 1 0 4.797 18.936A3.63 3.63 0 0 0 11 16.368z" />
      <path d="M7 14h.01" />
      <motion.g
        initial={false}
        style={pivot(11, 14)}
        animate={active && !reduced ? { rotate: -12 } : { rotate: 0 }}
        transition={easeOut}
      >
        <path d="M11 14h9a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2a5 5 0 0 1-5-5v-3" />
        <path d="M22 18H10.7" />
      </motion.g>
    </IconSvg>
  );
}

/* 83. Footprints — FootprintsIcon */
export function FootprintsIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2.4, 0, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 1.2,
                times: [0, 0.34, 0.68, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      >
        <path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0" />
        <path d="M4 13h4" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 0, -2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 1.2,
                times: [0, 0.28, 0.64, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      >
        <path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62c-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0" />
        <path d="M16 17h4" />
      </motion.g>
    </IconSvg>
  );
}

/* 84. Forklift — ForkliftIcon */
export function ForkliftIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 12H5a2 2 0 0 0-2 2v5" />
      <path d="M16 19V2" />
      <path d="M6 12V7a2 2 0 0 1 2-2h2.172a2 2 0 0 1 1.414.586l3.828 3.828A2 2 0 0 1 16 10.828" />
      <path d="M7 19h4" />
      <circle cx="13" cy="19" r="2" />
      <circle cx="5" cy="19" r="2" />
      <motion.path
        d="M15 19h7"
        initial={false}
        animate={active && !reduced ? { y: -5.5 } : { y: 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 85. Form — FormIcon */
export function FormIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M4 2h10"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.rect
        width="16"
        height="4"
        x="4"
        y="6"
        rx="1"
        initial={false}
        style={pivot(4, 8)}
        animate={active && !reduced ? { scaleX: [1, 1.05, 1] } : { scaleX: 1 }}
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
        d="M4 14h6"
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
      <motion.rect
        width="16"
        height="4"
        x="4"
        y="18"
        rx="1"
        initial={false}
        style={pivot(4, 20)}
        animate={active && !reduced ? { scaleX: [1, 1.05, 1] } : { scaleX: 1 }}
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

/* 86. Frame — FrameIcon */
export function FrameIcon({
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
        d="M22 6H2"
        initial={false}
        animate={active && !reduced ? { y: 1.2 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M22 18H2"
        initial={false}
        animate={active && !reduced ? { y: -1.2 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M6 2v20"
        initial={false}
        animate={active && !reduced ? { x: 1.2 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M18 2v20"
        initial={false}
        animate={active && !reduced ? { x: -1.2 } : { x: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 87. Fullscreen — FullscreenIcon */
export function FullscreenIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="10" height="8" x="7" y="8" rx="1" />
      <motion.path
        d="M3 7V5a2 2 0 0 1 2-2h2"
        initial={false}
        animate={active && !reduced ? { x: -1.6, y: -1.6 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M17 3h2a2 2 0 0 1 2 2v2"
        initial={false}
        animate={active && !reduced ? { x: 1.6, y: -1.6 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M21 17v2a2 2 0 0 1-2 2h-2"
        initial={false}
        animate={active && !reduced ? { x: 1.6, y: 1.6 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M7 21H5a2 2 0 0 1-2-2v-2"
        initial={false}
        animate={active && !reduced ? { x: -1.6, y: 1.6 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 88. FunnelPlus — FunnelPlusIcon */
export function FunnelPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M13.354 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14v6a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341l1.218-1.348" />
      <motion.g
        initial={false}
        style={pivot(19, 6)}
        animate={active && !reduced ? { rotate: 90 } : { rotate: 0 }}
        transition={easeOut}
      >
        <path d="M16 6h6" />
        <path d="M19 3v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 89. FunnelX — FunnelXIcon */
export function FunnelXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12.531 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14v6a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341l.427-.473" />
      <motion.path
        d="M16.5 3.5l5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M21.5 3.5l-5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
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
    </IconSvg>
  );
}

/* 90. Galaxy — GalaxyIcon */
export function GalaxyIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="1" fill="currentColor" />
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 45 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M16.005 15.108a5.041 6.52 28.25 0 0-8.008-6.217a5.041 6.52 28.25 0 0 8.008 6.217A11.884 7.288-60.76 0 1 4.029 7.001" />
        <path d="M7.997 8.891a11.885 7.288-60.756 0 1 11.977 8.107" />
      </motion.g>
      <motion.path
        d="M17 21h.01"
        initial={false}
        style={pivot(17, 21)}
        animate={active && !reduced ? { scale: [1, 1.45, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M7 3h.01"
        initial={false}
        style={pivot(7, 3)}
        animate={active && !reduced ? { scale: [1, 1.45, 1] } : { scale: 1 }}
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
      />
    </IconSvg>
  );
}

/* 91. GalleryHorizontal — GalleryHorizontalIcon */
export function GalleryHorizontalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 3v18" />
      <motion.rect
        width="12"
        height="18"
        x="6"
        y="3"
        rx="2"
        initial={false}
        animate={active && !reduced ? { x: 2.2 } : { x: 0 }}
        transition={easeOut}
      />
      <path d="M22 3v18" />
    </IconSvg>
  );
}

/* 92. GalleryHorizontalEnd — GalleryHorizontalEndIcon */
export function GalleryHorizontalEndIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 7v10" />
      <motion.path
        d="M6 5v14"
        initial={false}
        animate={active && !reduced ? { x: 1.1 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="12"
        height="18"
        x="10"
        y="3"
        rx="2"
        initial={false}
        animate={active && !reduced ? { x: 2.2 } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.08 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 93. GalleryThumbnails — GalleryThumbnailsIcon */
export function GalleryThumbnailsIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="18" height="14" x="3" y="3" rx="2" />
      <motion.path
        d="M4 21h1"
        initial={false}
        style={pivot(4.5, 21)}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M9 21h1"
        initial={false}
        style={pivot(9.5, 21)}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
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
        d="M14 21h1"
        initial={false}
        style={pivot(14.5, 21)}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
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
        d="M19 21h1"
        initial={false}
        style={pivot(19.5, 21)}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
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

/* 94. GalleryVerticalEnd — GalleryVerticalEndIcon */
export function GalleryVerticalEndIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="18" height="12" x="3" y="10" rx="2" />
      <motion.path
        d="M5 6h14"
        initial={false}
        animate={active && !reduced ? { y: -1.1 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M7 2h10"
        initial={false}
        animate={active && !reduced ? { y: -2.2 } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.08 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 95. Gamepad — GamepadIcon */
export function GamepadIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="20" height="12" x="2" y="6" rx="2" />
      <motion.g
        initial={false}
        style={pivot(8, 12)}
        animate={active && !reduced ? { rotate: [0, -10, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M6 12h4" />
        <path d="M8 10v4" />
      </motion.g>
      <motion.path
        d="M15 13h.01"
        initial={false}
        style={pivot(15, 13)}
        animate={active && !reduced ? { scale: [1, 1.55, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.78, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M18 11h.01"
        initial={false}
        style={pivot(18, 11)}
        animate={active && !reduced ? { scale: [1, 1.55, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.78,
                delay: active ? baseSec * 0.14 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 96. Gamepad2 — Gamepad2Icon */
export function Gamepad2Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5" />
      <motion.g
        initial={false}
        style={pivot(8, 11)}
        animate={active && !reduced ? { rotate: [0, -10, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M6 11h4" />
        <path d="M8 9v4" />
      </motion.g>
      <motion.path
        d="M15 12h.01"
        initial={false}
        style={pivot(15, 12)}
        animate={active && !reduced ? { scale: [1, 1.55, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.78, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M18 10h.01"
        initial={false}
        style={pivot(18, 10)}
        animate={active && !reduced ? { scale: [1, 1.55, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.78,
                delay: active ? baseSec * 0.14 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 97. GamepadDirectional — GamepadDirectionalIcon */
export function GamepadDirectionalIcon({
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
        d="M9 3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2.172a2 2 0 0 1-.586 1.414l-1.56 1.56a1.207 1.207 0 0 1-1.708 0l-1.56-1.56A2 2 0 0 1 9 5.172z"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.78, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M18.828 15a2 2 0 0 1-1.414-.586l-1.56-1.56a1.207 1.207 0 0 1 0-1.708l1.56-1.56A2 2 0 0 1 18.828 9H21a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1z"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.4, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.78,
                delay: active ? baseSec * 0.08 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M11.146 15.854a1.207 1.207 0 0 1 1.708 0l1.56 1.56A2 2 0 0 1 15 18.828V21a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-2.172a2 2 0 0 1 .586-1.414z"
        initial={false}
        animate={active && !reduced ? { y: [0, 1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.78,
                delay: active ? baseSec * 0.16 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M6.586 14.414A2 2 0 0 1 5.172 15H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h2.172a2 2 0 0 1 1.414.586l1.56 1.56a1.207 1.207 0 0 1 0 1.708z"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.4, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.78,
                delay: active ? baseSec * 0.24 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 98. GapHorizontal — GapHorizontalIcon */
export function GapHorizontalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 2v2" />
      <path d="M12 8v2" />
      <path d="M12 14v2" />
      <path d="M12 20v2" />
      <motion.path
        d="M3 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H3"
        initial={false}
        animate={active && !reduced ? { x: -1.8 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M21 3h-3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3"
        initial={false}
        animate={active && !reduced ? { x: 1.8 } : { x: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 99. GapVertical — GapVerticalIcon */
export function GapVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 12h2" />
      <path d="M8 12h2" />
      <path d="M14 12h2" />
      <path d="M20 12h2" />
      <motion.path
        d="M3 3v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V3"
        initial={false}
        animate={active && !reduced ? { y: -1.8 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M3 21v-3a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3"
        initial={false}
        animate={active && !reduced ? { y: 1.8 } : { y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 100. Gavel — GavelIcon */
export function GavelIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        animate={active && !reduced ? { rotate: [0, -16, 8, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.32, 0.68, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      >
        <path d="M14 13l-8.381 8.38a1 1 0 0 1-3.001-3l8.384-8.381" />
        <path d="M16 16l6-6" />
        <path d="M21.5 10.5l-8-8" />
        <path d="M8 8l6-6" />
        <path d="M8.5 7.5l8 8" />
      </motion.g>
    </IconSvg>
  );
}

export const ANIMATED_BATCH_3G_ITEMS: AnimatedBatch3GItem[] = [
  { id: "file-chart-pie", label: "File Chart Pie", componentName: "FileChartPieIcon", motionSpec: "Pie wedge explodes +1.8px", category: "Batch 3G", Icon: FileChartPieIcon },
  { id: "file-check-corner", label: "File Check Corner", componentName: "FileCheckCornerIcon", motionSpec: "Corner checkmark draws left-to-right", category: "Batch 3G", Icon: FileCheckCornerIcon },
  { id: "file-clock", label: "File Clock", componentName: "FileClockIcon", motionSpec: "Clock hands sweep +60°", category: "Batch 3G", Icon: FileClockIcon },
  { id: "file-code-corner", label: "File Code Corner", componentName: "FileCodeCornerIcon", motionSpec: "Code brackets part ±1.5px", category: "Batch 3G", Icon: FileCodeCornerIcon },
  { id: "file-cog", label: "File Cog", componentName: "FileCogIcon", motionSpec: "Corner cog turns 45° detent", category: "Batch 3G", Icon: FileCogIcon },
  { id: "file-diff", label: "File Diff", componentName: "FileDiffIcon", motionSpec: "Plus turns 90°, minus draws", category: "Batch 3G", Icon: FileDiffIcon },
  { id: "file-digit", label: "File Digit", componentName: "FileDigitIcon", motionSpec: "Digits 0 & 1 step sequentially", category: "Batch 3G", Icon: FileDigitIcon },
  { id: "file-exclamation-point", label: "File Exclamation Point", componentName: "FileExclamationPointIcon", motionSpec: "Stem draws, dot pulses", category: "Batch 3G", Icon: FileExclamationPointIcon },
  { id: "file-headphone", label: "File Headphone", componentName: "FileHeadphoneIcon", motionSpec: "Headphone pulses at (8, 16)", category: "Batch 3G", Icon: FileHeadphoneIcon },
  { id: "file-heart", label: "File Heart", componentName: "FileHeartIcon", motionSpec: "Corner heart lub-dub pulse", category: "Batch 3G", Icon: FileHeartIcon },
  { id: "file-image", label: "File Image", componentName: "FileImageIcon", motionSpec: "Sun rises, mountain ridge draws", category: "Batch 3G", Icon: FileImageIcon },
  { id: "file-input", label: "File Input", componentName: "FileInputIcon", motionSpec: "Input arrow glides in +2.6px", category: "Batch 3G", Icon: FileInputIcon },
  { id: "file-lock", label: "File Lock", componentName: "FileLockIcon", motionSpec: "Padlock shackle lifts -1.8px", category: "Batch 3G", Icon: FileLockIcon },
  { id: "file-minus", label: "File Minus", componentName: "FileMinusIcon", motionSpec: "Minus stroke draws & firms", category: "Batch 3G", Icon: FileMinusIcon },
  { id: "file-minus-corner", label: "File Minus Corner", componentName: "FileMinusCornerIcon", motionSpec: "Corner minus draws at (17, 18)", category: "Batch 3G", Icon: FileMinusCornerIcon },
  { id: "file-music", label: "File Music", componentName: "FileMusicIcon", motionSpec: "Music note lilts at (6, 20)", category: "Batch 3G", Icon: FileMusicIcon },
  { id: "file-output", label: "File Output", componentName: "FileOutputIcon", motionSpec: "Output arrow glides out -2.6px", category: "Batch 3G", Icon: FileOutputIcon },
  { id: "file-pen", label: "File Pen", componentName: "FilePenIcon", motionSpec: "Pen writes from nib (4.5, 21.5)", category: "Batch 3G", Icon: FilePenIcon },
  { id: "file-play", label: "File Play", componentName: "FilePlayIcon", motionSpec: "Play triangle nudges +2px", category: "Batch 3G", Icon: FilePlayIcon },
  { id: "file-plus-corner", label: "File Plus Corner", componentName: "FilePlusCornerIcon", motionSpec: "Corner plus turns 90° at (17, 19)", category: "Batch 3G", Icon: FilePlusCornerIcon },
  { id: "file-question-mark", label: "File Question Mark", componentName: "FileQuestionMarkIcon", motionSpec: "Question curve draws, dot pulses", category: "Batch 3G", Icon: FileQuestionMarkIcon },
  { id: "file-scan", label: "File Scan", componentName: "FileScanIcon", motionSpec: "Scan brackets lock around (18, 18)", category: "Batch 3G", Icon: FileScanIcon },
  { id: "file-search-corner", label: "File Search Corner", componentName: "FileSearchCornerIcon", motionSpec: "Magnifier sweeps -1.6px, -1.2px", category: "Batch 3G", Icon: FileSearchCornerIcon },
  { id: "file-signal", label: "File Signal", componentName: "FileSignalIcon", motionSpec: "Signal arcs ripple outward", category: "Batch 3G", Icon: FileSignalIcon },
  { id: "file-sliders", label: "File Sliders", componentName: "FileSlidersIcon", motionSpec: "Slider thumbs glide ±4px on rails", category: "Batch 3G", Icon: FileSlidersIcon },
  { id: "file-stack", label: "File Stack", componentName: "FileStackIcon", motionSpec: "Stacked sheets fan up-right", category: "Batch 3G", Icon: FileStackIcon },
  { id: "file-symlink", label: "File Symlink", componentName: "FileSymlinkIcon", motionSpec: "Symlink arrow glides forward", category: "Batch 3G", Icon: FileSymlinkIcon },
  { id: "file-terminal", label: "File Terminal", componentName: "FileTerminalIcon", motionSpec: "Prompt nudges, cursor blinks", category: "Batch 3G", Icon: FileTerminalIcon },
  { id: "file-text-sparkles", label: "File Text Sparkles", componentName: "FileTextSparklesIcon", motionSpec: "Text draws, sparkles twinkle", category: "Batch 3G", Icon: FileTextSparklesIcon },
  { id: "file-type", label: "File Type", componentName: "FileTypeIcon", motionSpec: "Inner T strokes draw", category: "Batch 3G", Icon: FileTypeIcon },
  { id: "file-type-corner", label: "File Type Corner", componentName: "FileTypeCornerIcon", motionSpec: "Corner T badge draws", category: "Batch 3G", Icon: FileTypeCornerIcon },
  { id: "file-user", label: "File User", componentName: "FileUserIcon", motionSpec: "Portrait head lifts, shoulders trace", category: "Batch 3G", Icon: FileUserIcon },
  { id: "file-volume", label: "File Volume", componentName: "FileVolumeIcon", motionSpec: "Speaker pulses, wave radiates", category: "Batch 3G", Icon: FileVolumeIcon },
  { id: "file-x", label: "File X", componentName: "FileXIcon", motionSpec: "Inner X strokes draw", category: "Batch 3G", Icon: FileXIcon },
  { id: "file-x-corner", label: "File X Corner", componentName: "FileXCornerIcon", motionSpec: "Corner X badge draws", category: "Batch 3G", Icon: FileXCornerIcon },
  { id: "fire-extinguisher", label: "Fire Extinguisher", componentName: "FireExtinguisherIcon", motionSpec: "Trigger squeezes, hose surges", category: "Batch 3G", Icon: FireExtinguisherIcon },
  { id: "fish", label: "Fish", componentName: "FishIcon", motionSpec: "Tail swishes, fish glides", category: "Batch 3G", Icon: FishIcon },
  { id: "fish-off", label: "Fish Off", componentName: "FishOffIcon", motionSpec: "Diagonal slash draws across", category: "Batch 3G", Icon: FishOffIcon },
  { id: "fish-symbol", label: "Fish Symbol", componentName: "FishSymbolIcon", motionSpec: "Ribbon draws & glides", category: "Batch 3G", Icon: FishSymbolIcon },
  { id: "fishing-rod", label: "Fishing Rod", componentName: "FishingRodIcon", motionSpec: "Rod casts, float bobs", category: "Batch 3G", Icon: FishingRodIcon },
  { id: "flag-off", label: "Flag Off", componentName: "FlagOffIcon", motionSpec: "Diagonal slash draws across", category: "Batch 3G", Icon: FlagOffIcon },
  { id: "flag-triangle-left", label: "Flag Triangle Left", componentName: "FlagTriangleLeftIcon", motionSpec: "Pennant flutters on pole", category: "Batch 3G", Icon: FlagTriangleLeftIcon },
  { id: "flag-triangle-right", label: "Flag Triangle Right", componentName: "FlagTriangleRightIcon", motionSpec: "Pennant flutters on pole", category: "Batch 3G", Icon: FlagTriangleRightIcon },
  { id: "flame-kindling", label: "Flame Kindling", componentName: "FlameKindlingIcon", motionSpec: "Flame flickers above logs", category: "Batch 3G", Icon: FlameKindlingIcon },
  { id: "flashlight", label: "Flashlight", componentName: "FlashlightIcon", motionSpec: "Switch slides up, bezel draws", category: "Batch 3G", Icon: FlashlightIcon },
  { id: "flashlight-off", label: "Flashlight Off", componentName: "FlashlightOffIcon", motionSpec: "Diagonal slash draws across", category: "Batch 3G", Icon: FlashlightOffIcon },
  { id: "flask-conical-off", label: "Flask Conical Off", componentName: "FlaskConicalOffIcon", motionSpec: "Diagonal slash draws across", category: "Batch 3G", Icon: FlaskConicalOffIcon },
  { id: "flask-round", label: "Flask Round", componentName: "FlaskRoundIcon", motionSpec: "Flask tilts, liquid counter-sloshes", category: "Batch 3G", Icon: FlaskRoundIcon },
  { id: "flower", label: "Flower", componentName: "FlowerIcon", motionSpec: "Petals turn 45° around center", category: "Batch 3G", Icon: FlowerIcon },
  { id: "flower2", label: "Flower 2", componentName: "Flower2Icon", motionSpec: "Bloom turns at (12,8), leaves open", category: "Batch 3G", Icon: Flower2Icon },
  { id: "folder-archive", label: "Folder Archive", componentName: "FolderArchiveIcon", motionSpec: "Zipper pull slides up track", category: "Batch 3G", Icon: FolderArchiveIcon },
  { id: "folder-bookmark", label: "Folder Bookmark", componentName: "FolderBookmarkIcon", motionSpec: "Bookmark tucks behind rim", category: "Batch 3G", Icon: FolderBookmarkIcon },
  { id: "folder-check", label: "Folder Check", componentName: "FolderCheckIcon", motionSpec: "Checkmark draws inside folder", category: "Batch 3G", Icon: FolderCheckIcon },
  { id: "folder-clock", label: "Folder Clock", componentName: "FolderClockIcon", motionSpec: "Clock hands sweep 45° at (17, 17)", category: "Batch 3G", Icon: FolderClockIcon },
  { id: "folder-closed", label: "Folder Closed", componentName: "FolderClosedIcon", motionSpec: "Closure seam latches shut", category: "Batch 3G", Icon: FolderClosedIcon },
  { id: "folder-code", label: "Folder Code", componentName: "FolderCodeIcon", motionSpec: "Code brackets spread outward", category: "Batch 3G", Icon: FolderCodeIcon },
  { id: "folder-cog", label: "Folder Cog", componentName: "FolderCogIcon", motionSpec: "Corner gear turns 45° detent", category: "Batch 3G", Icon: FolderCogIcon },
  { id: "folder-dot", label: "Folder Dot", componentName: "FolderDotIcon", motionSpec: "Center dot pulses in place", category: "Batch 3G", Icon: FolderDotIcon },
  { id: "folder-down", label: "Folder Down", componentName: "FolderDownIcon", motionSpec: "Arrow dips into folder", category: "Batch 3G", Icon: FolderDownIcon },
  { id: "folder-git2", label: "Folder Git 2", componentName: "FolderGit2Icon", motionSpec: "Branch traces, nodes pulse", category: "Batch 3G", Icon: FolderGit2Icon },
  { id: "folder-heart", label: "Folder Heart", componentName: "FolderHeartIcon", motionSpec: "Heart lub-dub at (18, 19)", category: "Batch 3G", Icon: FolderHeartIcon },
  { id: "folder-input", label: "Folder Input", componentName: "FolderInputIcon", motionSpec: "Arrow glides into folder", category: "Batch 3G", Icon: FolderInputIcon },
  { id: "folder-kanban", label: "Folder Kanban", componentName: "FolderKanbanIcon", motionSpec: "Columns cascade from top rail", category: "Batch 3G", Icon: FolderKanbanIcon },
  { id: "folder-key", label: "Folder Key", componentName: "FolderKeyIcon", motionSpec: "Key turns around bow (19, 20)", category: "Batch 3G", Icon: FolderKeyIcon },
  { id: "folder-lock", label: "Folder Lock", componentName: "FolderLockIcon", motionSpec: "Shackle lifts and latches", category: "Batch 3G", Icon: FolderLockIcon },
  { id: "folder-minus", label: "Folder Minus", componentName: "FolderMinusIcon", motionSpec: "Minus stroke draws from center", category: "Batch 3G", Icon: FolderMinusIcon },
  { id: "folder-open-dot", label: "Folder Open Dot", componentName: "FolderOpenDotIcon", motionSpec: "Status dot pulses at (14, 15)", category: "Batch 3G", Icon: FolderOpenDotIcon },
  { id: "folder-output", label: "Folder Output", componentName: "FolderOutputIcon", motionSpec: "Arrow glides out of folder", category: "Batch 3G", Icon: FolderOutputIcon },
  { id: "folder-pen", label: "Folder Pen", componentName: "FolderPenIcon", motionSpec: "Pen writes from nib pivot", category: "Batch 3G", Icon: FolderPenIcon },
  { id: "folder-plus", label: "Folder Plus", componentName: "FolderPlusIcon", motionSpec: "Plus turns 90° detent", category: "Batch 3G", Icon: FolderPlusIcon },
  { id: "folder-plus-corner", label: "Folder Plus Corner", componentName: "FolderPlusCornerIcon", motionSpec: "Corner plus turns 90° at (19, 17)", category: "Batch 3G", Icon: FolderPlusCornerIcon },
  { id: "folder-root", label: "Folder Root", componentName: "FolderRootIcon", motionSpec: "Root stem rises to node", category: "Batch 3G", Icon: FolderRootIcon },
  { id: "folder-search", label: "Folder Search", componentName: "FolderSearchIcon", motionSpec: "Lens sweeps around (17, 17)", category: "Batch 3G", Icon: FolderSearchIcon },
  { id: "folder-symlink", label: "Folder Symlink", componentName: "FolderSymlinkIcon", motionSpec: "Symlink arrow nudges right", category: "Batch 3G", Icon: FolderSymlinkIcon },
  { id: "folder-sync", label: "Folder Sync", componentName: "FolderSyncIcon", motionSpec: "Sync arrows rotate 180° at (17, 16)", category: "Batch 3G", Icon: FolderSyncIcon },
  { id: "folder-tree", label: "Folder Tree", componentName: "FolderTreeIcon", motionSpec: "Tree branches trace & folders stagger", category: "Batch 3G", Icon: FolderTreeIcon },
  { id: "folder-up", label: "Folder Up", componentName: "FolderUpIcon", motionSpec: "Arrow exits folder rim & rises back", category: "Batch 3G", Icon: FolderUpIcon },
  { id: "folder-user", label: "Folder User", componentName: "FolderUserIcon", motionSpec: "Folder anchored; user badge draws & pops", category: "Batch 3G", Icon: FolderUserIcon },
  { id: "folder-users", label: "Folder Users", componentName: "FolderUsersIcon", motionSpec: "Folder fixed; user pair staggers outward", category: "Batch 3G", Icon: FolderUsersIcon },
  { id: "folder-x", label: "Folder X", componentName: "FolderXIcon", motionSpec: "Folder fixed; × strokes draw in sequence", category: "Batch 3G", Icon: FolderXIcon },
  { id: "football", label: "Football", componentName: "FootballIcon", motionSpec: "Inner seams rotate 72° inside static sphere", category: "Batch 3G", Icon: FootballIcon },
  { id: "football-helmet", label: "Football Helmet", componentName: "FootballHelmetIcon", motionSpec: "Shell anchored; facemask hinges -12° at mount", category: "Batch 3G", Icon: FootballHelmetIcon },
  { id: "footprints", label: "Footprints", componentName: "FootprintsIcon", motionSpec: "Left & right footprints step in alternation", category: "Batch 3G", Icon: FootprintsIcon },
  { id: "forklift", label: "Forklift", componentName: "ForkliftIcon", motionSpec: "Chassis anchored; fork slides -5.5px up mast", category: "Batch 3G", Icon: ForkliftIcon },
  { id: "form", label: "Form", componentName: "FormIcon", motionSpec: "Labels draw & fields pulse top-to-bottom", category: "Batch 3G", Icon: FormIcon },
  { id: "frame", label: "Frame", componentName: "FrameIcon", motionSpec: "Four frame guides cinch 1.2px inward", category: "Batch 3G", Icon: FrameIcon },
  { id: "fullscreen", label: "Fullscreen", componentName: "FullscreenIcon", motionSpec: "Corner brackets expand 1.6px outward", category: "Batch 3G", Icon: FullscreenIcon },
  { id: "funnel-plus", label: "Funnel Plus", componentName: "FunnelPlusIcon", motionSpec: "Funnel anchored; + badge rotates 90° at (19,6)", category: "Batch 3G", Icon: FunnelPlusIcon },
  { id: "funnel-x", label: "Funnel X", componentName: "FunnelXIcon", motionSpec: "Funnel anchored; × strokes draw sequentially", category: "Batch 3G", Icon: FunnelXIcon },
  { id: "galaxy", label: "Galaxy", componentName: "GalaxyIcon", motionSpec: "Spiral arms orbit 45° around core (12,12)", category: "Batch 3G", Icon: GalaxyIcon },
  { id: "gallery-horizontal", label: "Gallery Horizontal", componentName: "GalleryHorizontalIcon", motionSpec: "Side rails fixed; center card glides +2.2px", category: "Batch 3G", Icon: GalleryHorizontalIcon },
  { id: "gallery-horizontal-end", label: "Gallery Horizontal End", componentName: "GalleryHorizontalEndIcon", motionSpec: "Back edge anchored; stack fans forward +2.2px", category: "Batch 3G", Icon: GalleryHorizontalEndIcon },
  { id: "gallery-thumbnails", label: "Gallery Thumbnails", componentName: "GalleryThumbnailsIcon", motionSpec: "Preview anchored; 4 thumbnails wave left-to-right", category: "Batch 3G", Icon: GalleryThumbnailsIcon },
  { id: "gallery-vertical-end", label: "Gallery Vertical End", componentName: "GalleryVerticalEndIcon", motionSpec: "Front card grounded; stacked tabs fan -2.2px", category: "Batch 3G", Icon: GalleryVerticalEndIcon },
  { id: "gamepad", label: "Gamepad", componentName: "GamepadIcon", motionSpec: "Body anchored; D-pad tilts & buttons pulse", category: "Batch 3G", Icon: GamepadIcon },
  { id: "gamepad2", label: "Gamepad 2", componentName: "Gamepad2Icon", motionSpec: "Shell anchored; D-pad tilts & buttons pulse", category: "Batch 3G", Icon: Gamepad2Icon },
  { id: "gamepad-directional", label: "Gamepad Directional", componentName: "GamepadDirectionalIcon", motionSpec: "Four D-pad buttons pulse radially in sequence", category: "Batch 3G", Icon: GamepadDirectionalIcon },
  { id: "gap-horizontal", label: "Gap Horizontal", componentName: "GapHorizontalIcon", motionSpec: "Divider fixed; left & right blocks separate ±1.8px", category: "Batch 3G", Icon: GapHorizontalIcon },
  { id: "gap-vertical", label: "Gap Vertical", componentName: "GapVerticalIcon", motionSpec: "Divider fixed; top & bottom blocks separate ±1.8px", category: "Batch 3G", Icon: GapVerticalIcon },
  { id: "gavel", label: "Gavel", componentName: "GavelIcon", motionSpec: "Swings -16° back & strikes from grip (4.5,19.5)", category: "Batch 3G", Icon: GavelIcon },
];
