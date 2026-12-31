"use client";

import { motion } from "framer-motion";
import type { ReactElement } from "react";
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

/* 1. FileChartPie — FileChartPieLu */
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
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M15.941 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.704l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.512" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5M4.017 11.512a6 6 0 1 0 8.466 8.475" />
        <path d="M9 16a1 1 0 0 1-1-1v-4c0-.552.45-1.008.995-.917a6 6 0 0 1 4.922 4.922c.091.544-.365.995-.917.995z" />
      </motion.g>
    </IconSvg>
  );
}

/* 2. FileCheckCorner — FileCheckCornerLu */
export function FileCheckCornerIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M10.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v6" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5m-6 12l2 2l4-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 3. FileClock — FileClockLu */
export function FileClockIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path d="M14.5 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v4.512M7 15.5v1.7l1 .625" />
        <circle cx="7" cy="17" r="5" />
      </motion.g>
    </IconSvg>
  );
}

/* 4. FileCodeCorner — FileCodeCornerLu */
export function FileCodeCornerIcon({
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
          d="M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
        <motion.path
          d="M14 2v5a1 1 0 0 0 1 1h5M5 16l-3 3l3 3m4 0l3-3l-3-3"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 5. FileCog — FileCogLu */
export function FileCogIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M15 8a1 1 0 0 1-1-1V2a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8zm5 0v12a2 2 0 0 1-2 2h-4.182M3.305 19.53l.923-.382M4 10.592V4a2 2 0 0 1 2-2h8M4.228 16.852l-.924-.383m2.548-1.241l-.383-.923m.383 6.467l-.383.924m2.679-6.468l.383-.923m-.001 7.391l-.382-.924m1.625-3.92l.922-.383m-.922 2.679l.922.383" />
        <circle cx="7" cy="18" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 6. FileDiff — FileDiffLu */
export function FileDiffIcon({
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
          d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2zm3-12h6m-3 3V7M9 17h6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 7. FileDigit — FileDigitLu */
export function FileDigitIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M4 12V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5m-10 8h2v6m-2 0h4" />
        <rect width="4" height="6" x="2" y="16" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 8. FileExclamationPoint — FileExclamationPointLu */
export function FileExclamationPointIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2zm6-13v4m0 4h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 9. FileHeadphone — FileHeadphoneLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M4 6.835V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-.343" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5M2 19a2 2 0 0 1 4 0v1a2 2 0 0 1-4 0v-4a6 6 0 0 1 12 0v4a2 2 0 0 1-4 0v-1a2 2 0 0 1 4 0" />
      </motion.g>
    </IconSvg>
  );
}

/* 10. FileHeart — FileHeartLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M13 22h5a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v7" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5M3.62 18.8A2.25 2.25 0 1 1 7 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a1 1 0 0 1-1.507 0z" />
      </motion.g>
    </IconSvg>
  );
}

/* 11. FileImage — FileImageLu */
export function FileImageIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <circle cx="10" cy="12" r="2" />
        <path d="m20 17l-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22" />
      </motion.g>
    </IconSvg>
  );
}

/* 12. FileInput — FileInputLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path d="M4 11V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1m0-4h8" />
        <path d="m9 18l3-3l-3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 13. FileLock — FileLockLu */
export function FileLockIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M4 9.8V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5M9 17v-2a2 2 0 0 0-4 0v2" />
        <rect width="8" height="5" x="3" y="17" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 14. FileMinus — FileMinusLu */
export function FileMinusIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5M9 15h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 15. FileMinusCorner — FileMinusCornerLu */
export function FileMinusCornerIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M20 14V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5m-6 10h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 16. FileMusic — FileMusicLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M11.65 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v10.35" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5M8 20v-7l3 1.474" />
        <circle cx="6" cy="20" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 17. FileOutput — FileOutputLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path d="M4 9.344V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-1.821-1.172M7 12l-3 3" />
        <path d="m7 18l-3-3h8" />
      </motion.g>
    </IconSvg>
  );
}

/* 18. FilePen — FilePenLu */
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
        <motion.path
          d="M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
        <motion.path
          d="M14 2v5a1 1 0 0 0 1 1h5m-9.622 4.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 19. FilePlay — FilePlayLu */
export function FilePlayIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5m-4.967 5.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56v-4.704a.645.645 0 0 1 .967-.56z" />
      </motion.g>
    </IconSvg>
  );
}

/* 20. FilePlusCorner — FilePlusCornerLu */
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
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M11.35 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5.35" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5m-6 11h6m-3-3v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 21. FileQuestionMark — FileQuestionMarkLu */
export function FileQuestionMarkIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5m0 4h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 22. FileScan — FileScanLu */
export function FileScanIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M20 10V8a2.4 2.4 0 0 0-.706-1.704l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h4.35" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5m-4 6a2 2 0 0 0-2 2m2 6a2 2 0 0 1-2-2m6-6a2 2 0 0 1 2 2m-2 6a2 2 0 0 0 2-2" />
      </motion.g>
    </IconSvg>
  );
}

/* 23. FileSearchCorner — FileSearchCornerLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M11.1 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.589 3.588A2.4 2.4 0 0 1 20 8v3.25" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5m1 14l-2.88-2.88" />
        <circle cx="16" cy="17" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 24. FileSignal — FileSignalLu */
export function FileSignalIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5M8 15h.01m3.49-1.5a2.5 2.5 0 0 1 0 3M15 12a5 5 0 0 1 0 6" />
      </motion.g>
    </IconSvg>
  );
}

/* 25. FileSliders — FileSlidersLu */
export function FileSlidersIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5M8 12h8m-6-1v2m-2 4h8m-2-1v2" />
      </motion.g>
    </IconSvg>
  );
}

/* 26. FileStack — FileStackLu */
export function FileStackIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M11 21a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1m12 4a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1m12-1a2 2 0 0 0-.586-1.414l-2-2A2 2 0 0 0 17 2h-3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1z" />
      </motion.g>
    </IconSvg>
  );
}

/* 27. FileSymlink — FileSymlinkLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 1.8, 0], y: [0, -1.4, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M4 11V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h7" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5M10 18l3-3l-3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 28. FileTerminal — FileTerminalLu */
export function FileTerminalIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5M8 16l2-2l-2-2m4 6h4" />
      </motion.g>
    </IconSvg>
  );
}

/* 29. FileTextSparkles — FileTextSparklesLu */
export function FileTextSparklesIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M10 9H8m4.536 13H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8m-.5 15H8m7-9a1 1 0 0 1-1-1V2a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8zm1 5H8m10 9v-4m2 2h-4m4-12v1.127M21 13v2m1-1h-2" />
      </motion.g>
    </IconSvg>
  );
}

/* 30. FileType — FileTypeLu */
export function FileTypeIcon({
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
          d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
        <motion.path
          d="M14 2v5a1 1 0 0 0 1 1h5m-9 10h2m-1-6v6m-3-5v-.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 .5.5v.5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 31. FileTypeCorner — FileTypeCornerLu */
export function FileTypeCornerIcon({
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
          d="M12 22h6a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
        <motion.path
          d="M14 2v5a1 1 0 0 0 1 1h5M3 16v-1.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 .5.5V16m-5 6h2m-1-8v8"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 32. FileUser — FileUserLu */
export function FileUserIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5m-4 14a4 4 0 0 0-8 0" />
        <circle cx="12" cy="15" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 33. FileVolume — FileVolumeLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M4 11.55V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-1.95" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5m-8 7a5 5 0 0 1 0 6m-4-6.498a.5.5 0 0 0-.826-.381l-1.893 1.631a1 1 0 0 1-.651.243H3.5a.5.5 0 0 0-.5.501v3.006a.5.5 0 0 0 .5.501h1.129a1 1 0 0 1 .652.243l1.893 1.633a.5.5 0 0 0 .826-.38z" />
      </motion.g>
    </IconSvg>
  );
}

/* 34. FileX — FileXLu */
export function FileXIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5m-5.5 4.5l-5 5m0-5l5 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 35. FileXCorner — FileXCornerLu */
export function FileXCornerIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M11 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5m-5 9l5 5m0-5l-5 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 36. FireExtinguisher — FireExtinguisherLu */
export function FireExtinguisherIcon({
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
        style={pivot(12, 20)}
        animate={{ rotate: active && !reduced ? -10 : 0, y: active && !reduced ? -1 : 0 }}
        transition={easeOut}
      >
        <path d="M15 6.5V3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3.5M9 18h8m1-15h-3" />
        <path d="M11 3a6 6 0 0 0-6 6v11m0-7h4m8-3a4 4 0 0 0-8 0v10a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2Z" />
      </motion.g>
    </IconSvg>
  );
}

/* 37. Fish — FishLu */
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M6.5 12c.94-3.46 4.94-6 8.5-6s6.06 2.54 7 6c-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6M18 12v.5" />
        <path d="M16 17.93a9.77 9.77 0 0 1 0-11.86m-9 4.6C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5c-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33" />
        <path d="M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4m0 11.86l-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98" />
      </motion.g>
    </IconSvg>
  );
}

/* 38. FishOff — FishOffLu */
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M18 12.47v.03m0-.5v.47m-.475 5.056A6.7 6.7 0 0 1 15 18c-3.56 0-7.56-2.53-8.5-6c.348-1.28 1.114-2.433 2.121-3.38m3.444-2.088A8.8 8.8 0 0 1 15 6c3.56 0 6.06 2.54 7 6c-.309 1.14-.786 2.177-1.413 3.058" />
        <path d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5c-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33m7.48-4.372A9.8 9.8 0 0 1 16 6.07m0 11.86a9.8 9.8 0 0 1-1.728-3.618" />
        <path d="m16.01 17.93l-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98M8.53 3h5.27a2 2 0 0 1 1.98 1.67l.23 1.4M2 2l20 20" />
      </motion.g>
    </IconSvg>
  );
}

/* 39. FishSymbol — FishSymbolLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 2, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M2 16s9-15 20-4C11 23 2 8 2 8" />
      </motion.g>
    </IconSvg>
  );
}

/* 40. FishingRod — FishingRodLu */
export function FishingRodIcon({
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
        style={pivot(6, 20)}
        animate={{ rotate: active && !reduced ? -10 : 0, y: active && !reduced ? -1 : 0 }}
        transition={easeOut}
      >
        <path d="M4 11h1m3 4a2 2 0 0 1-4 0V3a1 1 0 0 1 1-1h.5C14 2 20 9 20 18v4" />
        <circle cx="18" cy="18" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 41. FlagOff — FlagOffLu */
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528M2 2l20 20M4 22V4m3.656-2H8c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10.347" />
      </motion.g>
    </IconSvg>
  );
}

/* 42. FlagTriangleLeft — FlagTriangleLeftLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, -2, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M18 22V2.8a.8.8 0 0 0-1.17-.71L5.45 7.78a.8.8 0 0 0 0 1.44L18 15.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 43. FlagTriangleRight — FlagTriangleRightLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 2, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M6 22V2.8a.8.8 0 0 1 1.17-.71l11.38 5.69a.8.8 0 0 1 0 1.44L6 15.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 44. FlameKindling — FlameKindlingLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12 2c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 17 10a5 5 0 1 1-10 0c0-.3 0-.6.1-.9a2 2 0 1 0 3.3-2C8 4.5 11 2 12 2M5 22l14-4M5 18l14 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 45. Flashlight — FlashlightLu */
export function FlashlightIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M12 13v1m5-12a1 1 0 0 1 1 1v4a3 3 0 0 1-.6 1.8l-.6.8A4 4 0 0 0 16 12v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-8a4 4 0 0 0-.8-2.4l-.6-.8A3 3 0 0 1 6 7V3a1 1 0 0 1 1-1zM6 6h12" />
      </motion.g>
    </IconSvg>
  );
}

/* 46. FlashlightOff — FlashlightOffLu */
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M11.652 6H18m-6 7v1m4 2v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-8a4 4 0 0 0-.8-2.4l-.6-.8A3 3 0 0 1 6 7V6M2 2l20 20M7.649 2H17a1 1 0 0 1 1 1v4a3 3 0 0 1-.6 1.8l-.6.8a4 4 0 0 0-.55 1.007" />
      </motion.g>
    </IconSvg>
  );
}

/* 47. FlaskConicalOff — FlaskConicalOffLu */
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M10 2v2.343M14 2v6.343M2 2l20 20m-2-2a2 2 0 0 1-2 2H6a2 2 0 0 1-1.755-2.96l5.227-9.563M6.453 15H15M8.5 2h7" />
      </motion.g>
    </IconSvg>
  );
}

/* 48. FlaskRound — FlaskRoundLu */
export function FlaskRoundIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M10 2v6.292a7 7 0 1 0 4 0V2M5 15h14M8.5 2h7" />
      </motion.g>
    </IconSvg>
  );
}

/* 49. Flower — FlowerLu */
export function FlowerIcon({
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
        animate={{ rotate: active && !reduced ? 30 : 0 }}
        transition={easeOut}
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M12 16.5A4.5 4.5 0 1 1 7.5 12A4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5a4.5 4.5 0 1 1-4.5 4.5m0-9V9m-4.5 3H9m7.5 0H15m-3 4.5V15M8 8l1.88 1.88m4.24 0L16 8m-8 8l1.88-1.88m4.24 0L16 16" />
      </motion.g>
    </IconSvg>
  );
}

/* 50. Flower2 — Flower2Lu */
export function Flower2Icon({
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
        animate={{ rotate: active && !reduced ? 30 : 0 }}
        transition={easeOut}
      >
        <path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1" />
        <circle cx="12" cy="8" r="2" />
        <path d="M12 10v12m0 0c4.2 0 7-1.667 7-5c-4.2 0-7 1.667-7 5m0 0c-4.2 0-7-1.667-7-5c4.2 0 7 1.667 7 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 51. FolderArchive — FolderArchiveLu */
export function FolderArchiveIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <circle cx="15" cy="19" r="2" />
        <path d="M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1m5.9-9v-1m0 7v-2" />
      </motion.g>
    </IconSvg>
  );
}

/* 52. FolderBookmark — FolderBookmarkLu */
export function FolderBookmarkIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M12 6v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834a.25.25 0 0 0 .406-.195V6" />
        <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z" />
      </motion.g>
    </IconSvg>
  );
}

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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
        <path d="m9 13l2 2l4-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 54. FolderClock — FolderClockLu */
export function FolderClockIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M17 15.5v1.7l1 .625M8.512 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.516" />
        <circle cx="17" cy="17" r="5" />
      </motion.g>
    </IconSvg>
  );
}

/* 55. FolderClosed — FolderClosedLu */
export function FolderClosedIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2ZM2 10h20" />
      </motion.g>
    </IconSvg>
  );
}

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
        <motion.path
          d="M10 10.5L8 13l2 2.5m4-5l2 2.5l-2 2.5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
        <motion.path
          d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 57. FolderCog — FolderCogLu */
export function FolderCogIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M10.3 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.98a2 2 0 0 1 1.69.9l.66 1.2A2 2 0 0 0 12 6h8a2 2 0 0 1 2 2v3.3m-7.695 8.23l.923-.382m0-2.296l-.923-.383m2.547-1.241l-.383-.923m.383 6.467l-.383.924m2.679-6.468l.383-.923m-.001 7.391l-.382-.924m1.624-3.92l.924-.383m-.924 2.679l.924.383" />
        <circle cx="18" cy="18" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 58. FolderDot — FolderDotLu */
export function FolderDotIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2" />
        <circle cx="12" cy="13" r="1" />
      </motion.g>
    </IconSvg>
  );
}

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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Zm-8-10v6" />
        <path d="m15 13l-3 3l-3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 60. FolderGit2 — FolderGit2Lu */
export function FolderGit2Icon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M18 19a5 5 0 0 1-5-5v8" />
        <path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5" />
        <circle cx="13" cy="12" r="2" />
        <circle cx="20" cy="19" r="2" />
      </motion.g>
    </IconSvg>
  );
}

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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M10.638 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v3.417" />
        <path d="M14.62 18.8A2.25 2.25 0 1 1 18 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
      </motion.g>
    </IconSvg>
  );
}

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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M2 13h8M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1" />
        <path d="m7 16l3-3l-3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 63. FolderKanban — FolderKanbanLu */
export function FolderKanbanIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2m4-10v4m4-4v2m4-2v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 64. FolderKey — FolderKeyLu */
export function FolderKeyIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M13 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.36M19 12v6m0-4h2" />
        <circle cx="19" cy="20" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 65. FolderLock — FolderLockLu */
export function FolderLockIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <rect width="8" height="5" x="14" y="17" rx="1" />
        <path d="M10 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2.5" />
        <path d="M20 17v-2a2 2 0 1 0-4 0v2" />
      </motion.g>
    </IconSvg>
  );
}

/* 66. FolderMinus — FolderMinusLu */
export function FolderMinusIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M9 13h6m5 7a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      </motion.g>
    </IconSvg>
  );
}

/* 67. FolderOpenDot — FolderOpenDotLu */
export function FolderOpenDotIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="m6 14l1.45-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H18a2 2 0 0 1 2 2v2" />
        <circle cx="14" cy="15" r="1" />
      </motion.g>
    </IconSvg>
  );
}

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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M2 13h8M2 7.37V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-1.796-1" />
        <path d="m5 10l-3 3l3 3" />
      </motion.g>
    </IconSvg>
  );
}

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
        <motion.path
          d="M2 11.5V5a2 2 0 0 1 2-2h3.9c.7 0 1.3.3 1.7.9l.8 1.2c.4.6 1 .9 1.7.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9.5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
        <motion.path
          d="M11.378 13.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 70. FolderPlus — FolderPlusLu */
export function FolderPlusIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M12 10v6m-3-3h6m5 7a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      </motion.g>
    </IconSvg>
  );
}

/* 71. FolderPlusCorner — FolderPlusCornerLu */
export function FolderPlusCornerIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M16 17h6m-3-3v6m3-8.646V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9.354" />
      </motion.g>
    </IconSvg>
  );
}

/* 72. FolderRoot — FolderRootLu */
export function FolderRootIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2" />
        <circle cx="12" cy="13" r="2" />
        <path d="M12 15v5" />
      </motion.g>
    </IconSvg>
  );
}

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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M10.7 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v4.1M21 21l-1.9-1.9" />
        <circle cx="17" cy="17" r="3" />
      </motion.g>
    </IconSvg>
  );
}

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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 1.8, 0], y: [0, -1.4, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M2 9.35V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h7" />
        <path d="m8 16l3-3l-3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 75. FolderSync — FolderSyncLu */
export function FolderSyncIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v.5" />
        <path d="M12 10v4h4" />
        <path d="m12 14l1.535-1.605a5 5 0 0 1 8 1.5M22 22v-4h-4" />
        <path d="m22 18l-1.535 1.605a5 5 0 0 1-8-1.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 76. FolderTree — FolderTreeLu */
export function FolderTreeIcon({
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
          d="M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Zm0 11a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1ZM3 5a2 2 0 0 0 2 2h3"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
        <motion.path
          d="M3 3v13a2 2 0 0 0 2 2h3"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 77. FolderUp — FolderUpLu */
export function FolderUpIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Zm-8-10v6" />
        <path d="m9 13l3-3l3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 78. FolderUser — FolderUserLu */
export function FolderUserIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M10.254 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.255M22 22a4 4 0 0 0-8 0" />
        <circle cx="18" cy="15" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 79. FolderUsers — FolderUsersLu */
export function FolderUsersIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M5.254 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.255" />
        <circle cx="13" cy="15" r="3" />
        <path d="M17 22a4 4 0 0 0-8 0m13 0a4 4 0 0 0-1.76-3.314a1 1 0 0 1-.14-1.543a3 3 0 0 0-.6-4.741" />
      </motion.g>
    </IconSvg>
  );
}

/* 80. FolderX — FolderXLu */
export function FolderXIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2ZM9.5 10.5l5 5m0-5l-5 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 81. Football — FootballLu */
export function FootballIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="m12 7.055l-4.703 3.417l-2.905-.944m11.259 11.784l1.051-2.84l-1.795-2.471l1.797-5.53L12 7.056V4m4.702 14.472l3.026-.122m-3.024-7.878l2.905-.944l.819-2.915m-.819 2.915l2.376 1.877M3.573 6.612l.819 2.916l-2.376 1.877" />
        <path d="M7.297 10.472L9.094 16h5.813M8.35 21.312l-1.052-2.84l-3.026-.122M9.094 16l-1.796 2.472M9.48 2.32L12 4l2.52-1.68" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 82. FootballHelmet — FootballHelmetLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 16)}
        animate={{ rotate: active && !reduced ? -10 : 0, y: active && !reduced ? -1 : 0 }}
        transition={easeOut}
      >
        <path d="M11 13a3 3 0 0 1 3-3h6.577c.632 0 1.107-.582.906-1.181A10 10 0 1 0 4.797 18.936A3.63 3.63 0 0 0 11 16.368z" />
        <path d="M11 14h9a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2a5 5 0 0 1-5-5v-3m7 4H10.7M7 14h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 83. Footprints — FootprintsLu */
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
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0m16 4v-2.38c0-2.12 1.03-3.12 1-5.62c-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0m-4-3h4M4 13h4" />
      </motion.g>
    </IconSvg>
  );
}

/* 84. Forklift — ForkliftLu */
export function ForkliftIcon({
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
        animate={active && !reduced ? { x: [0, 2, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12 12H5a2 2 0 0 0-2 2v5m12 0h7m-6 0V2M6 12V7a2 2 0 0 1 2-2h2.172a2 2 0 0 1 1.414.586l3.828 3.828A2 2 0 0 1 16 10.828M7 19h4" />
        <circle cx="13" cy="19" r="2" />
        <circle cx="5" cy="19" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 85. Form — FormLu */
export function FormIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M4 14h6M4 2h10" />
        <rect width="16" height="4" x="4" y="18" rx="1" />
        <rect width="16" height="4" x="4" y="6" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 86. Frame — FrameLu */
export function FrameIcon({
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
          d="M22 6H2m20 12H2M6 2v20M18 2v20"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 87. Fullscreen — FullscreenLu */
export function FullscreenIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M3 7V5a2 2 0 0 1 2-2h2m10 0h2a2 2 0 0 1 2 2v2m0 10v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
        <rect width="10" height="8" x="7" y="8" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 88. FunnelPlus — FunnelPlusLu */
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
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M13.354 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14v6a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341l1.218-1.348M16 6h6m-3-3v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 89. FunnelX — FunnelXLu */
export function FunnelXIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M12.531 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14v6a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341l.427-.473M16.5 3.5l5 5m0-5l-5 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 90. Galaxy — GalaxyLu */
export function GalaxyIcon({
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
        animate={{ rotate: active && !reduced ? 36 : 0 }}
        transition={easeOut}
      >
        <path d="M16.005 15.108a5.041 6.52 28.25 0 0-8.008-6.217a5.041 6.52 28.25 0 0 8.008 6.217A11.884 7.288-60.76 0 1 4.029 7.001M17 21h.01M7 3h.01" />
        <path d="M7.997 8.891a11.885 7.288-60.756 0 1 11.977 8.107" />
        <circle cx="12" cy="12" r="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 91. GalleryHorizontal — GalleryHorizontalLu */
export function GalleryHorizontalIcon({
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
        animate={active && !reduced ? { x: [0, 2, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M2 3v18" />
        <rect width="12" height="18" x="6" y="3" rx="2" />
        <path d="M22 3v18" />
      </motion.g>
    </IconSvg>
  );
}

/* 92. GalleryHorizontalEnd — GalleryHorizontalEndLu */
export function GalleryHorizontalEndIcon({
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
        animate={active && !reduced ? { x: [0, 2, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M2 7v10M6 5v14" />
        <rect width="12" height="18" x="10" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 93. GalleryThumbnails — GalleryThumbnailsLu */
export function GalleryThumbnailsIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <rect width="18" height="14" x="3" y="3" rx="2" />
        <path d="M4 21h1m4 0h1m4 0h1m4 0h1" />
      </motion.g>
    </IconSvg>
  );
}

/* 94. GalleryVerticalEnd — GalleryVerticalEndLu */
export function GalleryVerticalEndIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M7 2h10M5 6h14" />
        <rect width="18" height="12" x="3" y="10" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 95. Gamepad — GamepadLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M6 12h4m-2-2v4m7-1h.01M18 11h.01" />
        <rect width="20" height="12" x="2" y="6" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 96. Gamepad2 — Gamepad2Lu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M6 11h4M8 9v4m7-1h.01M18 10h.01m-.69-5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 97. GamepadDirectional — GamepadDirectionalLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M11.146 15.854a1.207 1.207 0 0 1 1.708 0l1.56 1.56A2 2 0 0 1 15 18.828V21a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-2.172a2 2 0 0 1 .586-1.414zM18.828 15a2 2 0 0 1-1.414-.586l-1.56-1.56a1.207 1.207 0 0 1 0-1.708l1.56-1.56A2 2 0 0 1 18.828 9H21a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1zm-12.242-.586A2 2 0 0 1 5.172 15H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h2.172a2 2 0 0 1 1.414.586l1.56 1.56a1.207 1.207 0 0 1 0 1.708zM9 3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2.172a2 2 0 0 1-.586 1.414l-1.56 1.56a1.207 1.207 0 0 1-1.708 0l-1.56-1.56A2 2 0 0 1 9 5.172z" />
      </motion.g>
    </IconSvg>
  );
}

/* 98. GapHorizontal — GapHorizontalLu */
export function GapHorizontalIcon({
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
        animate={active && !reduced ? { x: [0, 2, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12 2v2m0 4v2m0 4v2m0 4v2m9-19h-3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3M3 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H3" />
      </motion.g>
    </IconSvg>
  );
}

/* 99. GapVertical — GapVerticalLu */
export function GapVerticalIcon({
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
        animate={active && !reduced ? { y: [0, 2, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M2 12h2m4 0h2m4 0h2m4 0h2M3 21v-3a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3M3 3v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V3" />
      </motion.g>
    </IconSvg>
  );
}

/* 100. Gavel — GavelLu */
export function GavelIcon({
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
        style={pivot(16, 18)}
        animate={{ rotate: active && !reduced ? -14 : 0, y: active && !reduced ? -1 : 0 }}
        transition={easeOut}
      >
        <path d="m14 13l-8.381 8.38a1 1 0 0 1-3.001-3l8.384-8.381M16 16l6-6m-.5.5l-8-8M8 8l6-6M8.5 7.5l8 8" />
      </motion.g>
    </IconSvg>
  );
}

export const ANIMATED_BATCH_3G_ITEMS: AnimatedBatch3GItem[] = [
  { id: "file-chart-pie", label: "File Chart Pie", componentName: "FileChartPieIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3G", Icon: FileChartPieIcon },
  { id: "file-check-corner", label: "File Check Corner", componentName: "FileCheckCornerIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3G", Icon: FileCheckCornerIcon },
  { id: "file-clock", label: "File Clock", componentName: "FileClockIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3G", Icon: FileClockIcon },
  { id: "file-code-corner", label: "File Code Corner", componentName: "FileCodeCornerIcon", motionSpec: "Smooth stroke draw-on preserving layout", category: "Batch 3G", Icon: FileCodeCornerIcon },
  { id: "file-cog", label: "File Cog", componentName: "FileCogIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3G", Icon: FileCogIcon },
  { id: "file-diff", label: "File Diff", componentName: "FileDiffIcon", motionSpec: "Smooth stroke draw-on preserving layout", category: "Batch 3G", Icon: FileDiffIcon },
  { id: "file-digit", label: "File Digit", componentName: "FileDigitIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3G", Icon: FileDigitIcon },
  { id: "file-exclamation-point", label: "File Exclamation Point", componentName: "FileExclamationPointIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3G", Icon: FileExclamationPointIcon },
  { id: "file-headphone", label: "File Headphone", componentName: "FileHeadphoneIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3G", Icon: FileHeadphoneIcon },
  { id: "file-heart", label: "File Heart", componentName: "FileHeartIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3G", Icon: FileHeartIcon },
  { id: "file-image", label: "File Image", componentName: "FileImageIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3G", Icon: FileImageIcon },
  { id: "file-input", label: "File Input", componentName: "FileInputIcon", motionSpec: "File slides in +2.2px", category: "Batch 3G", Icon: FileInputIcon },
  { id: "file-lock", label: "File Lock", componentName: "FileLockIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3G", Icon: FileLockIcon },
  { id: "file-minus", label: "File Minus", componentName: "FileMinusIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3G", Icon: FileMinusIcon },
  { id: "file-minus-corner", label: "File Minus Corner", componentName: "FileMinusCornerIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3G", Icon: FileMinusCornerIcon },
  { id: "file-music", label: "File Music", componentName: "FileMusicIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3G", Icon: FileMusicIcon },
  { id: "file-output", label: "File Output", componentName: "FileOutputIcon", motionSpec: "File outputs +2.2px", category: "Batch 3G", Icon: FileOutputIcon },
  { id: "file-pen", label: "File Pen", componentName: "FilePenIcon", motionSpec: "Smooth stroke draw-on preserving layout", category: "Batch 3G", Icon: FilePenIcon },
  { id: "file-play", label: "File Play", componentName: "FilePlayIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3G", Icon: FilePlayIcon },
  { id: "file-plus-corner", label: "File Plus Corner", componentName: "FilePlusCornerIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3G", Icon: FilePlusCornerIcon },
  { id: "file-question-mark", label: "File Question Mark", componentName: "FileQuestionMarkIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3G", Icon: FileQuestionMarkIcon },
  { id: "file-scan", label: "File Scan", componentName: "FileScanIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3G", Icon: FileScanIcon },
  { id: "file-search-corner", label: "File Search Corner", componentName: "FileSearchCornerIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3G", Icon: FileSearchCornerIcon },
  { id: "file-signal", label: "File Signal", componentName: "FileSignalIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3G", Icon: FileSignalIcon },
  { id: "file-sliders", label: "File Sliders", componentName: "FileSlidersIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3G", Icon: FileSlidersIcon },
  { id: "file-stack", label: "File Stack", componentName: "FileStackIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3G", Icon: FileStackIcon },
  { id: "file-symlink", label: "File Symlink", componentName: "FileSymlinkIcon", motionSpec: "File symlink nudges up-right", category: "Batch 3G", Icon: FileSymlinkIcon },
  { id: "file-terminal", label: "File Terminal", componentName: "FileTerminalIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3G", Icon: FileTerminalIcon },
  { id: "file-text-sparkles", label: "File Text Sparkles", componentName: "FileTextSparklesIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3G", Icon: FileTextSparklesIcon },
  { id: "file-type", label: "File Type", componentName: "FileTypeIcon", motionSpec: "Smooth stroke draw-on preserving layout", category: "Batch 3G", Icon: FileTypeIcon },
  { id: "file-type-corner", label: "File Type Corner", componentName: "FileTypeCornerIcon", motionSpec: "Smooth stroke draw-on preserving layout", category: "Batch 3G", Icon: FileTypeCornerIcon },
  { id: "file-user", label: "File User", componentName: "FileUserIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3G", Icon: FileUserIcon },
  { id: "file-volume", label: "File Volume", componentName: "FileVolumeIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3G", Icon: FileVolumeIcon },
  { id: "file-x", label: "File X", componentName: "FileXIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3G", Icon: FileXIcon },
  { id: "file-x-corner", label: "File X Corner", componentName: "FileXCornerIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3G", Icon: FileXCornerIcon },
  { id: "fire-extinguisher", label: "Fire Extinguisher", componentName: "FireExtinguisherIcon", motionSpec: "Extinguisher tilts -10°", category: "Batch 3G", Icon: FireExtinguisherIcon },
  { id: "fish", label: "Fish", componentName: "FishIcon", motionSpec: "Fish swims forward +2.2px", category: "Batch 3G", Icon: FishIcon },
  { id: "fish-off", label: "Fish Off", componentName: "FishOffIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3G", Icon: FishOffIcon },
  { id: "fish-symbol", label: "Fish Symbol", componentName: "FishSymbolIcon", motionSpec: "Fish symbol glides +2px", category: "Batch 3G", Icon: FishSymbolIcon },
  { id: "fishing-rod", label: "Fishing Rod", componentName: "FishingRodIcon", motionSpec: "Rod tilts -10° from grip", category: "Batch 3G", Icon: FishingRodIcon },
  { id: "flag-off", label: "Flag Off", componentName: "FlagOffIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3G", Icon: FlagOffIcon },
  { id: "flag-triangle-left", label: "Flag Triangle Left", componentName: "FlagTriangleLeftIcon", motionSpec: "Flag shifts left -2px", category: "Batch 3G", Icon: FlagTriangleLeftIcon },
  { id: "flag-triangle-right", label: "Flag Triangle Right", componentName: "FlagTriangleRightIcon", motionSpec: "Flag shifts right +2px", category: "Batch 3G", Icon: FlagTriangleRightIcon },
  { id: "flame-kindling", label: "Flame Kindling", componentName: "FlameKindlingIcon", motionSpec: "Restrained pulse 1.07 around center", category: "Batch 3G", Icon: FlameKindlingIcon },
  { id: "flashlight", label: "Flashlight", componentName: "FlashlightIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3G", Icon: FlashlightIcon },
  { id: "flashlight-off", label: "Flashlight Off", componentName: "FlashlightOffIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3G", Icon: FlashlightOffIcon },
  { id: "flask-conical-off", label: "Flask Conical Off", componentName: "FlaskConicalOffIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3G", Icon: FlaskConicalOffIcon },
  { id: "flask-round", label: "Flask Round", componentName: "FlaskRoundIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3G", Icon: FlaskRoundIcon },
  { id: "flower", label: "Flower", componentName: "FlowerIcon", motionSpec: "Flower petals turn 30° detent", category: "Batch 3G", Icon: FlowerIcon },
  { id: "flower2", label: "Flower 2", componentName: "Flower2Icon", motionSpec: "Flower bloom turns 30° detent", category: "Batch 3G", Icon: Flower2Icon },
  { id: "folder-archive", label: "Folder Archive", componentName: "FolderArchiveIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3G", Icon: FolderArchiveIcon },
  { id: "folder-bookmark", label: "Folder Bookmark", componentName: "FolderBookmarkIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3G", Icon: FolderBookmarkIcon },
  { id: "folder-check", label: "Folder Check", componentName: "FolderCheckIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3G", Icon: FolderCheckIcon },
  { id: "folder-clock", label: "Folder Clock", componentName: "FolderClockIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3G", Icon: FolderClockIcon },
  { id: "folder-closed", label: "Folder Closed", componentName: "FolderClosedIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3G", Icon: FolderClosedIcon },
  { id: "folder-code", label: "Folder Code", componentName: "FolderCodeIcon", motionSpec: "Smooth stroke draw-on preserving layout", category: "Batch 3G", Icon: FolderCodeIcon },
  { id: "folder-cog", label: "Folder Cog", componentName: "FolderCogIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3G", Icon: FolderCogIcon },
  { id: "folder-dot", label: "Folder Dot", componentName: "FolderDotIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3G", Icon: FolderDotIcon },
  { id: "folder-down", label: "Folder Down", componentName: "FolderDownIcon", motionSpec: "Folder arrow dips +2.2px", category: "Batch 3G", Icon: FolderDownIcon },
  { id: "folder-git2", label: "Folder Git 2", componentName: "FolderGit2Icon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3G", Icon: FolderGit2Icon },
  { id: "folder-heart", label: "Folder Heart", componentName: "FolderHeartIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3G", Icon: FolderHeartIcon },
  { id: "folder-input", label: "Folder Input", componentName: "FolderInputIcon", motionSpec: "Folder input glides +2.2px", category: "Batch 3G", Icon: FolderInputIcon },
  { id: "folder-kanban", label: "Folder Kanban", componentName: "FolderKanbanIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3G", Icon: FolderKanbanIcon },
  { id: "folder-key", label: "Folder Key", componentName: "FolderKeyIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3G", Icon: FolderKeyIcon },
  { id: "folder-lock", label: "Folder Lock", componentName: "FolderLockIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3G", Icon: FolderLockIcon },
  { id: "folder-minus", label: "Folder Minus", componentName: "FolderMinusIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3G", Icon: FolderMinusIcon },
  { id: "folder-open-dot", label: "Folder Open Dot", componentName: "FolderOpenDotIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3G", Icon: FolderOpenDotIcon },
  { id: "folder-output", label: "Folder Output", componentName: "FolderOutputIcon", motionSpec: "Folder output glides +2.2px", category: "Batch 3G", Icon: FolderOutputIcon },
  { id: "folder-pen", label: "Folder Pen", componentName: "FolderPenIcon", motionSpec: "Smooth stroke draw-on preserving layout", category: "Batch 3G", Icon: FolderPenIcon },
  { id: "folder-plus", label: "Folder Plus", componentName: "FolderPlusIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3G", Icon: FolderPlusIcon },
  { id: "folder-plus-corner", label: "Folder Plus Corner", componentName: "FolderPlusCornerIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3G", Icon: FolderPlusCornerIcon },
  { id: "folder-root", label: "Folder Root", componentName: "FolderRootIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3G", Icon: FolderRootIcon },
  { id: "folder-search", label: "Folder Search", componentName: "FolderSearchIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3G", Icon: FolderSearchIcon },
  { id: "folder-symlink", label: "Folder Symlink", componentName: "FolderSymlinkIcon", motionSpec: "Folder symlink nudges up-right", category: "Batch 3G", Icon: FolderSymlinkIcon },
  { id: "folder-sync", label: "Folder Sync", componentName: "FolderSyncIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3G", Icon: FolderSyncIcon },
  { id: "folder-tree", label: "Folder Tree", componentName: "FolderTreeIcon", motionSpec: "Smooth stroke draw-on preserving layout", category: "Batch 3G", Icon: FolderTreeIcon },
  { id: "folder-up", label: "Folder Up", componentName: "FolderUpIcon", motionSpec: "Folder arrow lifts -2.2px", category: "Batch 3G", Icon: FolderUpIcon },
  { id: "folder-user", label: "Folder User", componentName: "FolderUserIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3G", Icon: FolderUserIcon },
  { id: "folder-users", label: "Folder Users", componentName: "FolderUsersIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3G", Icon: FolderUsersIcon },
  { id: "folder-x", label: "Folder X", componentName: "FolderXIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3G", Icon: FolderXIcon },
  { id: "football", label: "Football", componentName: "FootballIcon", motionSpec: "Restrained pulse 1.07 around center", category: "Batch 3G", Icon: FootballIcon },
  { id: "football-helmet", label: "Football Helmet", componentName: "FootballHelmetIcon", motionSpec: "Helmet nods -10°", category: "Batch 3G", Icon: FootballHelmetIcon },
  { id: "footprints", label: "Footprints", componentName: "FootprintsIcon", motionSpec: "Footprints step upward -2px", category: "Batch 3G", Icon: FootprintsIcon },
  { id: "forklift", label: "Forklift", componentName: "ForkliftIcon", motionSpec: "Forklift advances +2px", category: "Batch 3G", Icon: ForkliftIcon },
  { id: "form", label: "Form", componentName: "FormIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 3G", Icon: FormIcon },
  { id: "frame", label: "Frame", componentName: "FrameIcon", motionSpec: "Smooth stroke draw-on reveal", category: "Batch 3G", Icon: FrameIcon },
  { id: "fullscreen", label: "Fullscreen", componentName: "FullscreenIcon", motionSpec: "Restrained pulse 1.07 around center", category: "Batch 3G", Icon: FullscreenIcon },
  { id: "funnel-plus", label: "Funnel Plus", componentName: "FunnelPlusIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3G", Icon: FunnelPlusIcon },
  { id: "funnel-x", label: "Funnel X", componentName: "FunnelXIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3G", Icon: FunnelXIcon },
  { id: "galaxy", label: "Galaxy", componentName: "GalaxyIcon", motionSpec: "Galaxy rotates smoothly 36°", category: "Batch 3G", Icon: GalaxyIcon },
  { id: "gallery-horizontal", label: "Gallery Horizontal", componentName: "GalleryHorizontalIcon", motionSpec: "Gallery slides right +2px", category: "Batch 3G", Icon: GalleryHorizontalIcon },
  { id: "gallery-horizontal-end", label: "Gallery Horizontal End", componentName: "GalleryHorizontalEndIcon", motionSpec: "Gallery stack advances +2px", category: "Batch 3G", Icon: GalleryHorizontalEndIcon },
  { id: "gallery-thumbnails", label: "Gallery Thumbnails", componentName: "GalleryThumbnailsIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 3G", Icon: GalleryThumbnailsIcon },
  { id: "gallery-vertical-end", label: "Gallery Vertical End", componentName: "GalleryVerticalEndIcon", motionSpec: "Vertical stack rises -2px", category: "Batch 3G", Icon: GalleryVerticalEndIcon },
  { id: "gamepad", label: "Gamepad", componentName: "GamepadIcon", motionSpec: "Restrained pulse 1.07 around center", category: "Batch 3G", Icon: GamepadIcon },
  { id: "gamepad2", label: "Gamepad 2", componentName: "Gamepad2Icon", motionSpec: "Restrained pulse 1.07 around center", category: "Batch 3G", Icon: Gamepad2Icon },
  { id: "gamepad-directional", label: "Gamepad Directional", componentName: "GamepadDirectionalIcon", motionSpec: "Restrained pulse 1.07 around center", category: "Batch 3G", Icon: GamepadDirectionalIcon },
  { id: "gap-horizontal", label: "Gap Horizontal", componentName: "GapHorizontalIcon", motionSpec: "Horizontal gap shifts +2px", category: "Batch 3G", Icon: GapHorizontalIcon },
  { id: "gap-vertical", label: "Gap Vertical", componentName: "GapVerticalIcon", motionSpec: "Vertical gap shifts +2px", category: "Batch 3G", Icon: GapVerticalIcon },
  { id: "gavel", label: "Gavel", componentName: "GavelIcon", motionSpec: "Gavel swings -14° from handle", category: "Batch 3G", Icon: GavelIcon },
];
