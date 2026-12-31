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

export interface AnimatedBatch4EItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 4E";
  Icon: (props: AnimatedIconProps) => ReactElement;
}

/* 1. SquareLetterF — SquareLetterFLu */
export function SquareLetterFIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M9 16V8.5a.5.5 0 0 1 .5-.5H15m-6 4h4"/>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 2. SquareLetterG — SquareLetterGLu */
export function SquareLetterGIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12.5 12H15v2.268a.88.88 0 0 1-.263.65A4 4 0 1 1 12 8h2.5"/>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 3. SquareLetterH — SquareLetterHLu */
export function SquareLetterHIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M9 16V8m6 8V8m-6 4h6"/>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 4. SquareLetterI — SquareLetterILu */
export function SquareLetterIIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12 16V8"/>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 5. SquareLetterJ — SquareLetterJLu */
export function SquareLetterJIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M14 8v5.5a1 1 0 0 1-5 0V13"/>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 6. SquareLetterK — SquareLetterKLu */
export function SquareLetterKIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M9 16V8m2 4l4 4m0-8l-6 6"/>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 7. SquareLetterL — SquareLetterLLu */
export function SquareLetterLIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M9 8v7.5a.5.5 0 0 0 .5.5H15"/>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 8. SquareLetterN — SquareLetterNLu */
export function SquareLetterNIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M9 16V8.576a.496.496 0 0 1 .937-.243l4.126 7.43A.496.496 0 0 0 15 15.52V8"/>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 9. SquareLetterO — SquareLetterOLu */
export function SquareLetterOIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <circle cx="12" cy="12" r="4"/>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 10. SquareLetterP — SquareLetterPLu */
export function SquareLetterPIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16"/>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 11. SquareLetterPOff — SquareLetterPOffLu */
export function SquareLetterPOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12 12h1a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V9m6.343 12H5a2 2 0 0 1-2-2V8.657M22 22L2 2"/>
        <path d="M3.586 3.586A2 2 0 0 1 5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-.586 1.414M9 14.657V16"/>
      </motion.g>
    </IconSvg>
  );
}

/* 12. SquareLetterQ — SquareLetterQLu */
export function SquareLetterQIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <circle cx="12" cy="12" r="4"/>
        <path d="m16 16l-2.5-2.5"/>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 13. SquareLetterR — SquareLetterRLu */
export function SquareLetterRIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="m11 12l4 4m-6-4h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16"/>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 14. SquareLetterS — SquareLetterSLu */
export function SquareLetterSIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M14.5 8H11a2 2 0 1 0 0 4h2a2 2 0 1 1 0 4H9"/>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 15. SquareLetterU — SquareLetterULu */
export function SquareLetterUIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M15 8v5a3 3 0 1 1-6 0V8"/>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 16. SquareLetterV — SquareLetterVLu */
export function SquareLetterVIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="m9 8l2.525 7.66a.5.5 0 0 0 .95 0L15 8"/>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 17. SquareLetterW — SquareLetterWLu */
export function SquareLetterWIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="m16 8l-1.591 7.598a.497.497 0 0 1-.97.038l-.96-3.276a.5.5 0 0 0-.959 0l-.96 3.276a.496.496 0 0 1-.969-.038L8 8"/>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 18. SquareLetterX — SquareLetterXLu */
export function SquareLetterXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="m9 16l6-8M9 8l6 8"/>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 19. SquareLetterY — SquareLetterYLu */
export function SquareLetterYIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="m9 8l3 4l3-4m-3 4v4"/>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 20. SquareLetterZ — SquareLetterZLu */
export function SquareLetterZIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M9 8h5.501a.5.5 0 0 1 .37.836L9.13 15.164A.5.5 0 0 0 9.5 16H15"/>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 21. SquareLibrary — SquareLibraryLu */
export function SquareLibraryIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <path d="M7 7v10m4-10v10m4-10l2 10"/>
      </motion.g>
    </IconSvg>
  );
}

/* 22. SquareMenu — SquareMenuLu */
export function SquareMenuIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <path d="M7 8h10M7 12h10M7 16h10"/>
      </motion.g>
    </IconSvg>
  );
}

/* 23. SquareMinus — SquareMinusLu */
export function SquareMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <path d="M8 12h8"/>
      </motion.g>
    </IconSvg>
  );
}

/* 24. SquareMousePointer — SquareMousePointerLu */
export function SquareMousePointerIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"/>
        <path d="M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6"/>
      </motion.g>
    </IconSvg>
  );
}

/* 25. SquareOff — SquareOffLu */
export function SquareOffIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M20.4 20.4a2 2 0 0 1-1.4.6H5a2 2 0 0 1-2-2V5a2 2 0 0 1 .59-1.41M21 15.3V5a2 2 0 0 0-2-2H8.7M22 22L2 2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 26. SquarePaddingBottom — SquarePaddingBottomLu */
export function SquarePaddingBottomIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <path d="M8 17h8"/>
      </motion.g>
    </IconSvg>
  );
}

/* 27. SquarePaddingHorizontal — SquarePaddingHorizontalLu */
export function SquarePaddingHorizontalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <path d="M17 16V8M7 16V8"/>
      </motion.g>
    </IconSvg>
  );
}

/* 28. SquarePadding — SquarePaddingLu */
export function SquarePaddingIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <path d="M14 17h-4m4-10h-4m7 7v-4M7 14v-4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 29. SquarePaddingRight — SquarePaddingRightLu */
export function SquarePaddingRightIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <path d="M17 16V8"/>
      </motion.g>
    </IconSvg>
  );
}

/* 30. SquarePaddingTop — SquarePaddingTopLu */
export function SquarePaddingTopIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <path d="M8 7h8"/>
      </motion.g>
    </IconSvg>
  );
}

/* 31. SquarePaddingVertical — SquarePaddingVerticalLu */
export function SquarePaddingVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <path d="M8 17h8M8 7h8"/>
      </motion.g>
    </IconSvg>
  );
}

/* 32. SquarePause — SquarePauseLu */
export function SquarePauseIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <path d="M10 15V9m4 6V9"/>
      </motion.g>
    </IconSvg>
  );
}

/* 33. SquarePen — SquarePenLu */
export function SquarePenIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
        <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/>
      </motion.g>
    </IconSvg>
  );
}

/* 34. SquarePercent — SquarePercentLu */
export function SquarePercentIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <path d="m15 9l-6 6m0-6h.01M15 15h.01"/>
      </motion.g>
    </IconSvg>
  );
}

/* 35. SquarePilcrow — SquarePilcrowLu */
export function SquarePilcrowIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <path d="M12 12H9.5a2.5 2.5 0 0 1 0-5H17m-5 0v10m4-10v10"/>
      </motion.g>
    </IconSvg>
  );
}

/* 36. SquarePlay — SquarePlayLu */
export function SquarePlayIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"/>
      </motion.g>
    </IconSvg>
  );
}

/* 37. SquarePlusCorner — SquarePlusCornerLu */
export function SquarePlusCornerIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12.354 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7.354M15 18h6m-3-3v6"/>
      </motion.g>
    </IconSvg>
  );
}

/* 38. SquarePlus — SquarePlusLu */
export function SquarePlusIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <path d="M8 12h8m-4-4v8"/>
      </motion.g>
    </IconSvg>
  );
}

/* 39. SquarePower — SquarePowerLu */
export function SquarePowerIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 7v4M7.998 9.003a5 5 0 1 0 8-.005"/>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 40. SquareRadical — SquareRadicalLu */
export function SquareRadicalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M7 12h2l2 5l2-10h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
      <motion.rect
        width="18" height="18" x="3" y="3" rx="2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
    </IconSvg>
  );
}

/* 41. SquareRoundCorner — SquareRoundCornerLu */
export function SquareRoundCornerIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M21 11a8 8 0 0 0-8-8m8 12v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 42. SquareSigma — SquareSigmaLu */
export function SquareSigmaIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.rect
        width="18" height="18" x="3" y="3" rx="2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M15 9a1 1 0 0 0-.999-1H9.499a.5.5 0 0 0-.416.777l1.774 2.67a1 1 0 0 1 0 1.107l-1.774 2.67a.5.5 0 0 0 .416.776h4.602a.9.9 0 0 0 .9-.9"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
    </IconSvg>
  );
}

/* 43. SquareSlash — SquareSlashLu */
export function SquareSlashIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.rect
        width="18" height="18" x="3" y="3" rx="2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="m9 15l6-6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
    </IconSvg>
  );
}

/* 44. SquareSparkles — SquareSparklesLu */
export function SquareSparklesIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M11 15H7m8.41-12.51a.6.6 0 0 1 1.18 0l.63 3.334a1.2 1.2 0 0 0 .956.955l3.334.631a.6.6 0 0 1 0 1.18l-3.334.63a1.2 1.2 0 0 0-.955.956l-.631 3.334a.6.6 0 0 1-1.18 0l-.63-3.334a1.2 1.2 0 0 0-.956-.955L10.49 8.59a.6.6 0 0 1 0-1.18l3.334-.63a1.2 1.2 0 0 0 .955-.956z"/>
        <path d="M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6M9 13v4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 45. SquareSquare — SquareSquareLu */
export function SquareSquareIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <rect width="8" height="8" x="8" y="8" rx="1"/>
      </motion.g>
    </IconSvg>
  );
}

/* 46. SquareStack — SquareStackLu */
export function SquareStackIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M4 10c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2m0 12c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2"/>
        <rect width="8" height="8" x="14" y="14" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 47. SquareStar — SquareStarLu */
export function SquareStarIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M11.035 7.69a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.866l-1.156-1.153a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z"/>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 48. SquareTerminal — SquareTerminalLu */
export function SquareTerminalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="m7 11l2-2l-2-2m4 6h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
      <motion.rect
        width="18" height="18" x="3" y="3" rx="2" ry="2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
    </IconSvg>
  );
}

/* 49. SquareTextAlignBottomCenter — SquareTextAlignBottomCenterLu */
export function SquareTextAlignBottomCenterIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <path d="M8 13h8m-6 4h4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 50. SquareTextAlignBottomLeft — SquareTextAlignBottomLeftLu */
export function SquareTextAlignBottomLeftIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <path d="M7 13h8m-8 4h3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 51. SquareTextAlignBottomRight — SquareTextAlignBottomRightLu */
export function SquareTextAlignBottomRightIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <path d="M9 13h8m-4 4h4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 52. SquareTextAlignMiddleCenter — SquareTextAlignMiddleCenterLu */
export function SquareTextAlignMiddleCenterIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <path d="M8 10h8m-6 4h4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 53. SquareTextAlignMiddleLeft — SquareTextAlignMiddleLeftLu */
export function SquareTextAlignMiddleLeftIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <path d="M7 10h8m-8 4h3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 54. SquareTextAlignMiddleRight — SquareTextAlignMiddleRightLu */
export function SquareTextAlignMiddleRightIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <path d="M9 10h8m-4 4h4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 55. SquareTextAlignTopCenter — SquareTextAlignTopCenterLu */
export function SquareTextAlignTopCenterIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <path d="M8 7h8m-6 4h4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 56. SquareTextAlignTopRight — SquareTextAlignTopRightLu */
export function SquareTextAlignTopRightIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <path d="M9 7h8m-4 4h4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 57. SquareUser — SquareUserLu */
export function SquareUserIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <circle cx="12" cy="10" r="3"/>
        <path d="M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 58. SquareUserRound — SquareUserRoundLu */
export function SquareUserRoundIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M18 21a6 6 0 0 0-12 0"/>
        <circle cx="12" cy="11" r="4"/>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 59. SquareX — SquareXLu */
export function SquareXIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
        <path d="m15 9l-6 6m0-6l6 6"/>
      </motion.g>
    </IconSvg>
  );
}

/* 60. SquaresExclude — SquaresExcludeLu */
export function SquaresExcludeIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M16 12v2a2 2 0 0 1-2 2H9a1 1 0 0 0-1 1v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3a1 1 0 0 1-1 1h-5a2 2 0 0 0-2 2v2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 61. SquaresIntersect — SquaresIntersectLu */
export function SquaresIntersectIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M10 22a2 2 0 0 1-2-2m6-18a2 2 0 0 1 2 2m0 18h-2M2 10V8m0-4a2 2 0 0 1 2-2m16 6a2 2 0 0 1 2 2m0 4v2m0 4a2 2 0 0 1-2 2M4 16a2 2 0 0 1-2-2m6-4a2 2 0 0 1 2-2h5a1 1 0 0 1 1 1v5a2 2 0 0 1-2 2H9a1 1 0 0 1-1-1zm0-8h2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 62. SquaresSubtract — SquaresSubtractLu */
export function SquaresSubtractIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M10 22a2 2 0 0 1-2-2m8 2h-2m2-18a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-5a2 2 0 0 1 2-2h5a1 1 0 0 0 1-1zm4 4a2 2 0 0 1 2 2m0 4v2m0 4a2 2 0 0 1-2 2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 63. SquircleDashed — SquircleDashedLu */
export function SquircleDashedIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M13.77 3.043a34 34 0 0 0-3.54 0m3.541 17.913a33 33 0 0 1-3.541.001m9.95-3.217c-.51 1.15-1.29 1.93-2.439 2.44M20.18 6.259c-.51-1.148-1.291-1.929-2.44-2.438m3.217 6.409a33 33 0 0 1 0 3.54M3.043 10.23a34 34 0 0 0 .001 3.541m3.216 6.408c-1.15-.508-1.93-1.29-2.44-2.438M6.26 3.82c-1.149.51-1.93 1.291-2.44 2.44"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 64. Squircle — SquircleLu */
export function SquircleIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 3c7.2 0 9 1.8 9 9s-1.8 9-9 9s-9-1.8-9-9s1.8-9 9-9"/>
      </motion.g>
    </IconSvg>
  );
}

/* 65. Squirrel — SquirrelLu */
export function SquirrelIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M15.236 22a3 3 0 0 0-2.2-5"/>
        <path d="M16 20a3 3 0 0 1 3-3h1a2 2 0 0 0 2-2v-2a4 4 0 0 0-4-4V4m0 9h.01"/>
        <path d="M18 6a4 4 0 0 0-4 4a7 7 0 0 0-7 7c0-5 4-5 4-10.5a4.5 4.5 0 1 0-9 0a2.5 2.5 0 0 0 5 0C7 10 3 11 3 17c0 2.8 2.2 5 5 5h10"/>
      </motion.g>
    </IconSvg>
  );
}

/* 66. StairsArrowDownLeft — StairsArrowDownLeftLu */
export function StairsArrowDownLeftIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M2 21h4a1 1 0 0 0 1-1v-3a1 1 0 0 1 1-1h3a1 1 0 0 0 1-1v-3a1 1 0 0 1 1-1h3a1 1 0 0 0 1-1V7a1 1 0 0 1 1-1h4M3 9l6-6M7 9H3V5"/>
      </motion.g>
    </IconSvg>
  );
}

/* 67. StairsArrowUpRight — StairsArrowUpRightLu */
export function StairsArrowUpRightIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M2 21h4a1 1 0 0 0 1-1v-3a1 1 0 0 1 1-1h3a1 1 0 0 0 1-1v-3a1 1 0 0 1 1-1h3a1 1 0 0 0 1-1V7a1 1 0 0 1 1-1h4M5 3h4v4m0-4L3 9"/>
      </motion.g>
    </IconSvg>
  );
}

/* 68. Stamp — StampLu */
export function StampIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        animate={active && !reduced ? { rotate: [0, -11, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }}
      >
        <path d="M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13m10 2.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1zM5 22h14"/>
      </motion.g>
    </IconSvg>
  );
}

/* 69. StarHalf — StarHalfLu */
export function StarHalfIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 18.338a2.1 2.1 0 0 0-.987.244L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16l2.309-4.679A.53.53 0 0 1 12 2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 70. StarMinus — StarMinusLu */
export function StarMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M15 18h6m-3.312-4a2.1 2.1 0 0 1 .416-.568l3.736-3.638a.53.53 0 0 0-.294-.905l-5.166-.755a2.1 2.1 0 0 1-1.595-1.16l-2.31-4.68a.53.53 0 0 0-.95.001L9.216 6.974a2.1 2.1 0 0 1-1.597 1.16l-5.165.755a.53.53 0 0 0-.294.906l3.736 3.637a2.1 2.1 0 0 1 .611 1.879l-.88 5.139a.53.53 0 0 0 .769.56l4.617-2.428l.027-.014"/>
      </motion.g>
    </IconSvg>
  );
}

/* 71. StarOff — StarOffLu */
export function StarOffIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m10.344 4.688l1.181-2.393a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.237 3.152m-.658 4.999l.43 2.505a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a8 8 0 0 0 .4-.099M2 2l20 20"/>
      </motion.g>
    </IconSvg>
  );
}

/* 72. StarPlus — StarPlusLu */
export function StarPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M11.013 18.582L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16l2.309-4.679a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904L20 11.5M15 18h6m-3-3v6"/>
      </motion.g>
    </IconSvg>
  );
}

/* 73. StarX — StarXLu */
export function StarXIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m15.5 15.5l5 5m-.437-8.975l1.777-1.731a.53.53 0 0 0-.294-.905l-5.166-.755a2.1 2.1 0 0 1-1.595-1.16l-2.31-4.68a.53.53 0 0 0-.95.001L9.216 6.974a2.1 2.1 0 0 1-1.597 1.16l-5.165.755a.53.53 0 0 0-.294.906l3.736 3.637a2.1 2.1 0 0 1 .611 1.879l-.88 5.139a.53.53 0 0 0 .769.56l4.617-2.428a2.1 2.1 0 0 1 .987-.243a2 2 0 0 1 .132.004M20.5 15.5l-5 5"/>
      </motion.g>
    </IconSvg>
  );
}

/* 74. SteeringWheel — SteeringWheelLu */
export function SteeringWheelIcon({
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
        animate={active && !reduced ? { rotate: 24 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M10.07 11.483L2.341 9.412M12 22v-8m1.933-2.517l7.728-2.071"/>
        <circle cx="12" cy="12" r="10"/>
        <circle cx="12" cy="12" r="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 75. StepBack — StepBackLu */
export function StepBackIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M13.971 4.285A2 2 0 0 1 17 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432zM21 20V4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 76. Stethoscope — StethoscopeLu */
export function StethoscopeIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        animate={active && !reduced ? { rotate: [0, -11, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }}
      >
        <path d="M11 2v2M5 2v2m0-1H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/>
        <path d="M8 15a6 6 0 0 0 12 0v-3"/>
        <circle cx="20" cy="10" r="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 77. Sticker — StickerLu */
export function StickerIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        animate={active && !reduced ? { rotate: [0, -11, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }}
      >
        <path d="M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z"/>
        <path d="M15 3v5a1 1 0 0 0 1 1h5M8 13h.01M16 13h.01M10 16s.8 1 2 1c1.3 0 2-1 2-1"/>
      </motion.g>
    </IconSvg>
  );
}

/* 78. StickyNoteCheck — StickyNoteCheckLu */
export function StickyNoteCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="m15 19l2 2l4-4M15 3v5a1 1 0 0 0 1 1h5"/>
        <path d="M21 13V9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6.5"/>
      </motion.g>
    </IconSvg>
  );
}

/* 79. StickyNote — StickyNoteLu */
export function StickyNoteIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z"/>
        <path d="M15 3v5a1 1 0 0 0 1 1h5"/>
      </motion.g>
    </IconSvg>
  );
}

/* 80. StickyNoteMinus — StickyNoteMinusLu */
export function StickyNoteMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M15 3v5a1 1 0 0 0 1 1h5"/>
        <path d="M21 14V9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.35M21 18h-6"/>
      </motion.g>
    </IconSvg>
  );
}

/* 81. StickyNoteOff — StickyNoteOffLu */
export function StickyNoteOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M15 3v5a1 1 0 0 0 1 1h5M2 2l20 20M3.586 3.586A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.414-.586"/>
        <path d="M8.656 3H15a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 21 9v6.344"/>
      </motion.g>
    </IconSvg>
  );
}

/* 82. StickyNotePlus — StickyNotePlusLu */
export function StickyNotePlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M15 3v5a1 1 0 0 0 1 1h5m-3 6v6"/>
        <path d="M21 12.356V9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.355M21 18h-6"/>
      </motion.g>
    </IconSvg>
  );
}

/* 83. StickyNotes — StickyNotesLu */
export function StickyNotesIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M10 8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 16 14v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z"/>
        <path d="M10 8v5a1 1 0 0 0 1 1h5M8 4a2 2 0 0 1 2-2h6a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 22 8v6a2 2 0 0 1-2 2"/>
        <path d="M16 2v5a1 1 0 0 0 1 1h5"/>
      </motion.g>
    </IconSvg>
  );
}

/* 84. Stone — StoneLu */
export function StoneIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M11.264 2.205A4 4 0 0 0 6.42 4.211l-4 8a4 4 0 0 0 1.359 5.117l6 4a4 4 0 0 0 4.438 0l6-4a4 4 0 0 0 1.576-4.592l-2-6a4 4 0 0 0-2.53-2.53z"/>
        <path d="M11.99 22L14 12l7.822 3.184M14 12L8.47 2.302"/>
      </motion.g>
    </IconSvg>
  );
}

/* 85. StretchHorizontal — StretchHorizontalLu */
export function StretchHorizontalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 1.8, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="20" height="6" x="2" y="4" rx="2"/>
        <rect width="20" height="6" x="2" y="14" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 86. StretchVertical — StretchVerticalLu */
export function StretchVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="6" height="20" x="4" y="2" rx="2"/>
        <rect width="6" height="20" x="14" y="2" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 87. Strikethrough — StrikethroughLu */
export function StrikethroughIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M16 4H9a3 3 0 0 0-2.83 4M14 12a4 4 0 0 1 0 8H6m-2-8h16"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 88. StrokeLineCapButt — StrokeLineCapButtLu */
export function StrokeLineCapButtIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M14 12h2M2 12h2M2 4h18a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2m18-8h2M8 12h2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 89. StrokeLineCapRound — StrokeLineCapRoundLu */
export function StrokeLineCapRoundIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M13.99 12H14M2 12h2M2 4h12a8 8 0 0 1 0 16H2m6-8h2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 90. StrokeLineJoinBevel — StrokeLineJoinBevelLu */
export function StrokeLineJoinBevelIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M11 21v-2.002M3 3h8.002a2.4 2.4 0 0 1 1.704.706l7.588 7.588A2.4 2.4 0 0 1 21 12.998V21M5 13H3m6 0h1a1 1 0 0 1 1 1v1"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 91. StrokeLineJoinMiter — StrokeLineJoinMiterLu */
export function StrokeLineJoinMiterIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M11 21v-2.002M3 3h16a2 2 0 0 1 2 2v16M5 13H3m6 0h1a1 1 0 0 1 1 1v1"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 92. StrokeLineJoinRound — StrokeLineJoinRoundLu */
export function StrokeLineJoinRoundIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M11 21v-2.002M3 3h8a10 10 0 0 1 10 10v8M5 13H3m6 0h1a1 1 0 0 1 1 1v1"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 93. StrokeWidth — StrokeWidthLu */
export function StrokeWidthIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M3.25 3h17.5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
      <motion.rect
        width="18" height="4" x="3" y="7" rx="1"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
      <motion.rect
        width="18" height="6" x="3" y="15" rx="1"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.12 }}
      />
    </IconSvg>
  );
}

/* 94. Subscript — SubscriptLu */
export function SubscriptIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m4 5l8 8m0-8l-8 8m16 6h-4c0-1.5.44-2 1.5-2.5S20 15.33 20 14c0-.47-.17-.93-.48-1.29a2.11 2.11 0 0 0-2.62-.44c-.42.24-.74.62-.9 1.07"/>
      </motion.g>
    </IconSvg>
  );
}

/* 95. Summary — SummaryLu */
export function SummaryIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M15 4H7m11 12l3 3l-3 3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M3 4v13a2 2 0 0 0 2 2h16M7 14h7M7 9h12"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
    </IconSvg>
  );
}

/* 96. SunDim — SunDimLu */
export function SunDimIcon({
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
        <circle cx="12" cy="12" r="4"/>
        <path d="M12 4h.01M20 12h.01M12 20h.01M4 12h.01m13.647-5.657h.01m-.01 11.314h.01m-11.324 0h.01m-.01-11.314h.01"/>
      </motion.g>
    </IconSvg>
  );
}

/* 97. SunSnow — SunSnowLu */
export function SunSnowIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M10 21v-1m0-16V3m0 6a3 3 0 0 0 0 6m4 5l1.25-2.5L18 18M14 4l1.25 2.5L18 6"/>
        <path d="m17 21l-3-6l1.5-3H22m-5-9l-3 6l1.5 3M2 12h1"/>
        <path d="m20 10l-1.5 2l1.5 2M3.64 18.36l.7-.7m0-11.32l-.7-.7"/>
      </motion.g>
    </IconSvg>
  );
}

/* 98. Sunrise — SunriseLu */
export function SunriseIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12 3v6m4 8a4 4 0 0 0-8 0m11.07-7.07l-1.41 1.41M2 17h2m16 0h2m0 4H2M4.93 9.93l1.41 1.41M9 6l3-3l3 3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 99. Sunset — SunsetLu */
export function SunsetIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12 9V3m3 3l-3 3l-3-3m7 11a4 4 0 0 0-8 0m11.07-7.07l-1.41 1.41M2 17h2m16 0h2m0 4H2M4.93 9.93l1.41 1.41"/>
      </motion.g>
    </IconSvg>
  );
}

/* 100. Superscript — SuperscriptLu */
export function SuperscriptIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m4 19l8-8m0 8l-8-8m16 1h-4c0-1.5.442-2 1.5-2.5S20 8.334 20 7.002c0-.472-.17-.93-.484-1.29a2.105 2.105 0 0 0-2.617-.436c-.42.239-.738.614-.899 1.06"/>
      </motion.g>
    </IconSvg>
  );
}

export const ANIMATED_BATCH_4E_ITEMS: AnimatedBatch4EItem[] = [
  { id: "square-letter-f", label: "Square Letter F", componentName: "SquareLetterFIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareLetterFIcon },
  { id: "square-letter-g", label: "Square Letter G", componentName: "SquareLetterGIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareLetterGIcon },
  { id: "square-letter-h", label: "Square Letter H", componentName: "SquareLetterHIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareLetterHIcon },
  { id: "square-letter-i", label: "Square Letter I", componentName: "SquareLetterIIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareLetterIIcon },
  { id: "square-letter-j", label: "Square Letter J", componentName: "SquareLetterJIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareLetterJIcon },
  { id: "square-letter-k", label: "Square Letter K", componentName: "SquareLetterKIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareLetterKIcon },
  { id: "square-letter-l", label: "Square Letter L", componentName: "SquareLetterLIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareLetterLIcon },
  { id: "square-letter-n", label: "Square Letter N", componentName: "SquareLetterNIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareLetterNIcon },
  { id: "square-letter-o", label: "Square Letter O", componentName: "SquareLetterOIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareLetterOIcon },
  { id: "square-letter-p", label: "Square Letter P", componentName: "SquareLetterPIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareLetterPIcon },
  { id: "square-letter-p-off", label: "Square Letter P Off", componentName: "SquareLetterPOffIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareLetterPOffIcon },
  { id: "square-letter-q", label: "Square Letter Q", componentName: "SquareLetterQIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareLetterQIcon },
  { id: "square-letter-r", label: "Square Letter R", componentName: "SquareLetterRIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareLetterRIcon },
  { id: "square-letter-s", label: "Square Letter S", componentName: "SquareLetterSIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareLetterSIcon },
  { id: "square-letter-u", label: "Square Letter U", componentName: "SquareLetterUIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareLetterUIcon },
  { id: "square-letter-v", label: "Square Letter V", componentName: "SquareLetterVIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareLetterVIcon },
  { id: "square-letter-w", label: "Square Letter W", componentName: "SquareLetterWIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareLetterWIcon },
  { id: "square-letter-x", label: "Square Letter X", componentName: "SquareLetterXIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareLetterXIcon },
  { id: "square-letter-y", label: "Square Letter Y", componentName: "SquareLetterYIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareLetterYIcon },
  { id: "square-letter-z", label: "Square Letter Z", componentName: "SquareLetterZIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareLetterZIcon },
  { id: "square-library", label: "Square Library", componentName: "SquareLibraryIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareLibraryIcon },
  { id: "square-menu", label: "Square Menu", componentName: "SquareMenuIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareMenuIcon },
  { id: "square-minus", label: "Square Minus", componentName: "SquareMinusIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SquareMinusIcon },
  { id: "square-mouse-pointer", label: "Square Mouse Pointer", componentName: "SquareMousePointerIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SquareMousePointerIcon },
  { id: "square-off", label: "Square Off", componentName: "SquareOffIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SquareOffIcon },
  { id: "square-padding-bottom", label: "Square Padding Bottom", componentName: "SquarePaddingBottomIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquarePaddingBottomIcon },
  { id: "square-padding-horizontal", label: "Square Padding Horizontal", componentName: "SquarePaddingHorizontalIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquarePaddingHorizontalIcon },
  { id: "square-padding", label: "Square Padding", componentName: "SquarePaddingIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquarePaddingIcon },
  { id: "square-padding-right", label: "Square Padding Right", componentName: "SquarePaddingRightIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquarePaddingRightIcon },
  { id: "square-padding-top", label: "Square Padding Top", componentName: "SquarePaddingTopIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquarePaddingTopIcon },
  { id: "square-padding-vertical", label: "Square Padding Vertical", componentName: "SquarePaddingVerticalIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquarePaddingVerticalIcon },
  { id: "square-pause", label: "Square Pause", componentName: "SquarePauseIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SquarePauseIcon },
  { id: "square-pen", label: "Square Pen", componentName: "SquarePenIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SquarePenIcon },
  { id: "square-percent", label: "Square Percent", componentName: "SquarePercentIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SquarePercentIcon },
  { id: "square-pilcrow", label: "Square Pilcrow", componentName: "SquarePilcrowIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SquarePilcrowIcon },
  { id: "square-play", label: "Square Play", componentName: "SquarePlayIcon", motionSpec: "Nudges forward +2px and settles", category: "Batch 4E", Icon: SquarePlayIcon },
  { id: "square-plus-corner", label: "Square Plus Corner", componentName: "SquarePlusCornerIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SquarePlusCornerIcon },
  { id: "square-plus", label: "Square Plus", componentName: "SquarePlusIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SquarePlusIcon },
  { id: "square-power", label: "Square Power", componentName: "SquarePowerIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SquarePowerIcon },
  { id: "square-radical", label: "Square Radical", componentName: "SquareRadicalIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4E", Icon: SquareRadicalIcon },
  { id: "square-round-corner", label: "Square Round Corner", componentName: "SquareRoundCornerIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SquareRoundCornerIcon },
  { id: "square-sigma", label: "Square Sigma", componentName: "SquareSigmaIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4E", Icon: SquareSigmaIcon },
  { id: "square-slash", label: "Square Slash", componentName: "SquareSlashIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4E", Icon: SquareSlashIcon },
  { id: "square-sparkles", label: "Square Sparkles", componentName: "SquareSparklesIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SquareSparklesIcon },
  { id: "square-square", label: "Square Square", componentName: "SquareSquareIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SquareSquareIcon },
  { id: "square-stack", label: "Square Stack", componentName: "SquareStackIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareStackIcon },
  { id: "square-star", label: "Square Star", componentName: "SquareStarIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SquareStarIcon },
  { id: "square-terminal", label: "Square Terminal", componentName: "SquareTerminalIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4E", Icon: SquareTerminalIcon },
  { id: "square-text-align-bottom-center", label: "Square Text Align Bottom Center", componentName: "SquareTextAlignBottomCenterIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareTextAlignBottomCenterIcon },
  { id: "square-text-align-bottom-left", label: "Square Text Align Bottom Left", componentName: "SquareTextAlignBottomLeftIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareTextAlignBottomLeftIcon },
  { id: "square-text-align-bottom-right", label: "Square Text Align Bottom Right", componentName: "SquareTextAlignBottomRightIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareTextAlignBottomRightIcon },
  { id: "square-text-align-middle-center", label: "Square Text Align Middle Center", componentName: "SquareTextAlignMiddleCenterIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareTextAlignMiddleCenterIcon },
  { id: "square-text-align-middle-left", label: "Square Text Align Middle Left", componentName: "SquareTextAlignMiddleLeftIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareTextAlignMiddleLeftIcon },
  { id: "square-text-align-middle-right", label: "Square Text Align Middle Right", componentName: "SquareTextAlignMiddleRightIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareTextAlignMiddleRightIcon },
  { id: "square-text-align-top-center", label: "Square Text Align Top Center", componentName: "SquareTextAlignTopCenterIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareTextAlignTopCenterIcon },
  { id: "square-text-align-top-right", label: "Square Text Align Top Right", componentName: "SquareTextAlignTopRightIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: SquareTextAlignTopRightIcon },
  { id: "square-user", label: "Square User", componentName: "SquareUserIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SquareUserIcon },
  { id: "square-user-round", label: "Square User Round", componentName: "SquareUserRoundIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SquareUserRoundIcon },
  { id: "square-x", label: "Square X", componentName: "SquareXIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SquareXIcon },
  { id: "squares-exclude", label: "Squares Exclude", componentName: "SquaresExcludeIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SquaresExcludeIcon },
  { id: "squares-intersect", label: "Squares Intersect", componentName: "SquaresIntersectIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SquaresIntersectIcon },
  { id: "squares-subtract", label: "Squares Subtract", componentName: "SquaresSubtractIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SquaresSubtractIcon },
  { id: "squircle-dashed", label: "Squircle Dashed", componentName: "SquircleDashedIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4E", Icon: SquircleDashedIcon },
  { id: "squircle", label: "Squircle", componentName: "SquircleIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SquircleIcon },
  { id: "squirrel", label: "Squirrel", componentName: "SquirrelIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SquirrelIcon },
  { id: "stairs-arrow-down-left", label: "Stairs Arrow Down Left", componentName: "StairsArrowDownLeftIcon", motionSpec: "Glides left -2px and settles", category: "Batch 4E", Icon: StairsArrowDownLeftIcon },
  { id: "stairs-arrow-up-right", label: "Stairs Arrow Up Right", componentName: "StairsArrowUpRightIcon", motionSpec: "Glides right +2px and settles", category: "Batch 4E", Icon: StairsArrowUpRightIcon },
  { id: "stamp", label: "Stamp", componentName: "StampIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 4E", Icon: StampIcon },
  { id: "star-half", label: "Star Half", componentName: "StarHalfIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: StarHalfIcon },
  { id: "star-minus", label: "Star Minus", componentName: "StarMinusIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: StarMinusIcon },
  { id: "star-off", label: "Star Off", componentName: "StarOffIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: StarOffIcon },
  { id: "star-plus", label: "Star Plus", componentName: "StarPlusIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: StarPlusIcon },
  { id: "star-x", label: "Star X", componentName: "StarXIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: StarXIcon },
  { id: "steering-wheel", label: "Steering Wheel", componentName: "SteeringWheelIcon", motionSpec: "Turns 24° detent around hub", category: "Batch 4E", Icon: SteeringWheelIcon },
  { id: "step-back", label: "Step Back", componentName: "StepBackIcon", motionSpec: "Steps back -2.2px and settles", category: "Batch 4E", Icon: StepBackIcon },
  { id: "stethoscope", label: "Stethoscope", componentName: "StethoscopeIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 4E", Icon: StethoscopeIcon },
  { id: "sticker", label: "Sticker", componentName: "StickerIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 4E", Icon: StickerIcon },
  { id: "sticky-note-check", label: "Sticky Note Check", componentName: "StickyNoteCheckIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: StickyNoteCheckIcon },
  { id: "sticky-note", label: "Sticky Note", componentName: "StickyNoteIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: StickyNoteIcon },
  { id: "sticky-note-minus", label: "Sticky Note Minus", componentName: "StickyNoteMinusIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: StickyNoteMinusIcon },
  { id: "sticky-note-off", label: "Sticky Note Off", componentName: "StickyNoteOffIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: StickyNoteOffIcon },
  { id: "sticky-note-plus", label: "Sticky Note Plus", componentName: "StickyNotePlusIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: StickyNotePlusIcon },
  { id: "sticky-notes", label: "Sticky Notes", componentName: "StickyNotesIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4E", Icon: StickyNotesIcon },
  { id: "stone", label: "Stone", componentName: "StoneIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: StoneIcon },
  { id: "stretch-horizontal", label: "Stretch Horizontal", componentName: "StretchHorizontalIcon", motionSpec: "Slides +1.8px horizontally", category: "Batch 4E", Icon: StretchHorizontalIcon },
  { id: "stretch-vertical", label: "Stretch Vertical", componentName: "StretchVerticalIcon", motionSpec: "Slides -1.8px vertically", category: "Batch 4E", Icon: StretchVerticalIcon },
  { id: "strikethrough", label: "Strikethrough", componentName: "StrikethroughIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4E", Icon: StrikethroughIcon },
  { id: "stroke-line-cap-butt", label: "Stroke Line Cap Butt", componentName: "StrokeLineCapButtIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4E", Icon: StrokeLineCapButtIcon },
  { id: "stroke-line-cap-round", label: "Stroke Line Cap Round", componentName: "StrokeLineCapRoundIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4E", Icon: StrokeLineCapRoundIcon },
  { id: "stroke-line-join-bevel", label: "Stroke Line Join Bevel", componentName: "StrokeLineJoinBevelIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4E", Icon: StrokeLineJoinBevelIcon },
  { id: "stroke-line-join-miter", label: "Stroke Line Join Miter", componentName: "StrokeLineJoinMiterIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4E", Icon: StrokeLineJoinMiterIcon },
  { id: "stroke-line-join-round", label: "Stroke Line Join Round", componentName: "StrokeLineJoinRoundIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4E", Icon: StrokeLineJoinRoundIcon },
  { id: "stroke-width", label: "Stroke Width", componentName: "StrokeWidthIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4E", Icon: StrokeWidthIcon },
  { id: "subscript", label: "Subscript", componentName: "SubscriptIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SubscriptIcon },
  { id: "summary", label: "Summary", componentName: "SummaryIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4E", Icon: SummaryIcon },
  { id: "sun-dim", label: "Sun Dim", componentName: "SunDimIcon", motionSpec: "Rotates 30° detent around center", category: "Batch 4E", Icon: SunDimIcon },
  { id: "sun-snow", label: "Sun Snow", componentName: "SunSnowIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SunSnowIcon },
  { id: "sunrise", label: "Sunrise", componentName: "SunriseIcon", motionSpec: "Rises upward -2.2px and settles", category: "Batch 4E", Icon: SunriseIcon },
  { id: "sunset", label: "Sunset", componentName: "SunsetIcon", motionSpec: "Sinks downward +2.2px and settles", category: "Batch 4E", Icon: SunsetIcon },
  { id: "superscript", label: "Superscript", componentName: "SuperscriptIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4E", Icon: SuperscriptIcon },
];
