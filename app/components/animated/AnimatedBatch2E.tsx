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

export interface AnimatedBatch2EItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Extended E";
  Icon: ComponentType<AnimatedIconProps>;
}

/* 1. SquareArrowUpLeftExit — SquareArrowUpLeftExitLu */
export function SquareArrowUpLeftExitIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <path d="M13 3 H19 A2 2 0 0 1 21 5 V19 A2 2 0 0 1 19 21 H5 A2 2 0 0 1 3 19 V13" />
      <motion.g
        initial={false}
        animate={{
          x: active && !reduced ? -2.2 : 0,
          y: active && !reduced ? -2.2 : 0,
        }}
        transition={easeOut}
      >
        <path d="M3 3 L12 12" />
        <path d="M3 9 V3 H9" />
      </motion.g>
    </IconSvg>
  );
}

/* 2. SquareAxisHorizontal — SquareAxisHorizontalLu */
export function SquareAxisHorizontalIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M21 8 V5 A2 2 0 0 0 19 3 H5 A2 2 0 0 0 3 5 V8"
        initial={false}
        animate={{ y: active && !reduced ? -1.4 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M21 16 V19 A2 2 0 0 1 19 21 H5 A2 2 0 0 1 3 19 V16"
        initial={false}
        animate={{ y: active && !reduced ? 1.4 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M22 12 H2"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scaleX: active && !reduced ? 0.84 : 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 3. SquareChevronLeft — SquareChevronLeftLu */
export function SquareChevronLeftIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="m14 16l-4-4l4-4"
        initial={false}
        animate={{ x: active && !reduced ? -2.2 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 4. SquareDashed — SquareDashedLu */
export function SquareDashedIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M5 3a2 2 0 0 0-2 2m16-2a2 2 0 0 1 2 2m0 14a2 2 0 0 1-2 2M5 21a2 2 0 0 1-2-2M9 3h1M9 21h1m4-18h1m-1 18h1M3 9v1m18-1v1M3 14v1m18-1v1"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 90 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 5. SquareDashedTopSolid — SquareDashedTopSolidLu */
export function SquareDashedTopSolidIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M14 21h1m6-7v1m0 4a2 2 0 0 1-2 2m2-12v1M3 14v1M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2M3 9v1m2 11a2 2 0 0 1-2-2m6 2h1"
        initial={false}
        style={pivot(12, 3)}
        animate={{
          y: active && !reduced ? 1.5 : 0,
          scaleY: active && !reduced ? 0.94 : 1,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 6. SquareFunction — SquareFunctionLu */
export function SquareFunctionIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <motion.path
        d="M9 17 C11 17 11.8 16 11.8 14.2 V10 C11.8 8 12.8 6.7 15 7"
        initial={false}
        animate={{
          y: active && !reduced ? -1.4 : 0,
        }}
        transition={easeOut}
      />
      <motion.path
        d="M9 11.2 H14.7"
        initial={false}
        style={pivot(9, 11.2)}
        animate={{
          scaleX: active && !reduced ? 1.12 : 1,
          y: active && !reduced ? -1.4 : 0,
        }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.08, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 7. SquareLetterE — SquareLetterELu */
export function SquareLetterEIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 1.1 : 1 }}
        transition={easeOut}
      >
        <path d="M15 8 H9.5 A0.5 0.5 0 0 0 9 8.5 V15.5 A0.5 0.5 0 0 0 9.5 16 H15" />
        <motion.path
          d="M9 12 H13"
          initial={false}
          style={pivot(9, 12)}
          animate={{ scaleX: active && !reduced ? 1.12 : 1 }}
          transition={easeOut}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 8. SquareLetterM — SquareLetterMLu */
export function SquareLetterMIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M8 16.001v-7.5a.5.5 0 0 1 .9-.3l2.7 3.599a.5.5 0 0 0 .8 0l2.7-3.6a.5.5 0 0 1 .9.3v7.501"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 1.1 : 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 9. SquareLetterT — SquareLetterTLu */
export function SquareLetterTIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M12 16V8"
        initial={false}
        style={pivot(12, 16)}
        animate={{ scaleY: active && !reduced ? 0.88 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M9 8h6"
        initial={false}
        animate={{ y: active && !reduced ? 1.5 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 10. SquareList — SquareListLu */
export function SquareListIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const rowTransition = (offset: number) =>
    reduced
      ? INSTANT
      : { duration: baseSec * 0.82, delay: baseSec * offset, ease: EASE_OUT_CURVE };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 1.5 : 0 }}
        transition={rowTransition(0)}
      >
        <path d="M8 8 H8.01" />
        <path d="M12 8 H16" />
      </motion.g>
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 1.5 : 0 }}
        transition={rowTransition(0.1)}
      >
        <path d="M8 12 H8.01" />
        <path d="M12 12 H16" />
      </motion.g>
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 1.5 : 0 }}
        transition={rowTransition(0.2)}
      >
        <path d="M8 16 H8.01" />
        <path d="M12 16 H16" />
      </motion.g>
    </IconSvg>
  );
}

/* 11. SquarePaddingLeft — SquarePaddingLeftLu */
export function SquarePaddingLeftIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M7 16V8"
        initial={false}
        animate={{ x: active && !reduced ? 2.6 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 12. SquarePi — SquarePiLu */
export function SquarePiIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 1.09 : 1 }}
        transition={easeOut}
      >
        <path d="M7 7 H17" />
        <motion.path
          d="M10 7 V17"
          initial={false}
          style={pivot(10, 7)}
          animate={{ scaleY: active && !reduced ? 0.92 : 1 }}
          transition={easeOut}
        />
        <motion.path
          d="M16 17 A2 2 0 0 1 14 15 V7"
          initial={false}
          style={pivot(14, 7)}
          animate={{ rotate: active && !reduced ? -8 : 0 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec, delay: baseSec * 0.06, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 13. SquareScissors — SquareScissorsLu */
export function SquareScissorsIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 13 : 0 }}
        transition={easeInOut}
      >
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="M9.56 9.56 L12 12" />
        <path d="M17 17 L14.82 14.82" />
      </motion.g>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? -13 : 0 }}
        transition={easeInOut}
      >
        <circle cx="8.5" cy="15.5" r="1.5" />
        <path d="M9.56 14.44 L17 7" />
      </motion.g>
    </IconSvg>
  );
}

/* 14. SquareText — SquareTextLu */
export function SquareTextIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const lineTransition = (offset: number) =>
    reduced
      ? INSTANT
      : { duration: baseSec * 0.85, delay: baseSec * offset, ease: EASE_OUT_CURVE };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M7 8 H15"
        initial={false}
        style={pivot(7, 8)}
        animate={{ scaleX: active && !reduced ? 0.82 : 1 }}
        transition={lineTransition(0)}
      />
      <motion.path
        d="M7 12 H17"
        initial={false}
        style={pivot(7, 12)}
        animate={{ scaleX: active && !reduced ? 0.78 : 1 }}
        transition={lineTransition(0.1)}
      />
      <motion.path
        d="M7 16 H13"
        initial={false}
        style={pivot(7, 16)}
        animate={{ scaleX: active && !reduced ? 1.18 : 1 }}
        transition={lineTransition(0.2)}
      />
    </IconSvg>
  );
}

/* 15. SquareTextAlignTopLeft — SquareTextAlignTopLeftLu */
export function SquareTextAlignTopLeftIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.g
        initial={false}
        animate={{
          x: active && !reduced ? -1.4 : 0,
          y: active && !reduced ? -1.4 : 0,
        }}
        transition={easeOut}
      >
        <path d="M7 7 H15" />
        <path d="M7 11 H10" />
      </motion.g>
    </IconSvg>
  );
}

/* 16. SquaresUnite — SquaresUniteLu */
export function SquaresUniteIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3a1 1 0 0 0 1 1h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-3a1 1 0 0 0-1-1z"
        initial={false}
        style={pivot(12, 12)}
        animate={{
          scale: active && !reduced ? 1.07 : 1,
          rotate: active && !reduced ? 9 : 0,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 17. StarCheck — StarCheckLu */
export function StarCheckIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M19.06 12.501 L21.84 9.794 A0.53 0.53 0 0 0 21.546 8.889 L16.38 8.134 A2.1 2.1 0 0 1 14.785 6.974 L12.475 2.294 A0.53 0.53 0 0 0 11.525 2.295 L9.216 6.974 A2.1 2.1 0 0 1 7.619 8.134 L2.454 8.889 A0.53 0.53 0 0 0 2.16 9.795 L5.896 13.432 A2.1 2.1 0 0 1 6.507 15.311 L5.627 20.45 A0.53 0.53 0 0 0 6.396 21.01 L11.013 18.582 L11.04 18.568"
        initial={false}
        style={pivot(12, 12)}
        animate={{
          scale: active && !reduced ? 1.06 : 1,
          rotate: active && !reduced ? -8 : 0,
        }}
        transition={easeOut}
      />
      <motion.path
        d="M15 18 L17 20 L21 16"
        initial={false}
        animate={{
          y: active && !reduced ? -1.4 : 0,
          pathLength: active ? [0, 1] : 1,
        }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 18. StepForward — StepForwardLu */
export function StepForwardIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <path d="M3 4 V20" />
      <motion.path
        d="M10.029 4.285 A2 2 0 0 0 7 6 V18 A2 2 0 0 0 10.029 19.715 L20.026 13.717 A2 2 0 0 0 20.029 10.285 Z"
        initial={false}
        animate={{ x: active && !reduced ? 2.4 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 19. StickyNoteX — StickyNoteXLu */
export function StickyNoteXIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M21 12 V9 A2.4 2.4 0 0 0 20.294 7.294 L16.706 3.706 A2.4 2.4 0 0 0 15 3 H5 A2 2 0 0 0 3 5 V19 A2 2 0 0 0 5 21 H12" />
      <motion.path
        d="M15 3 V8 A1 1 0 0 0 16 9 H21"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M16 16 L21 21"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M21 16 L16 21"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 20. StrokeLineCapSquare — StrokeLineCapSquareLu */
export function StrokeLineCapSquareIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const segTransition = (offset: number) =>
    reduced
      ? INSTANT
      : { duration: baseSec * 0.85, delay: baseSec * offset, ease: EASE_OUT_CURVE };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M2 4 H20 A2 2 0 0 1 22 6 V18 A2 2 0 0 1 20 20 H2" />
      <motion.path
        d="M2 12 H4"
        initial={false}
        animate={{ x: active && !reduced ? 2.0 : 0 }}
        transition={segTransition(0)}
      />
      <motion.path
        d="M8 12 H10"
        initial={false}
        animate={{ x: active && !reduced ? 2.0 : 0 }}
        transition={segTransition(0.08)}
      />
      <motion.path
        d="M13.99 12 H14"
        initial={false}
        animate={{ x: active && !reduced ? 2.0 : 0 }}
        transition={segTransition(0.16)}
      />
    </IconSvg>
  );
}

/* 21. SunMedium — SunMediumLu */
export function SunMediumIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.circle
        cx="12"
        cy="12"
        r="4"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 1.1 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M12 3v1m0 16v1m-9-9h1m16 0h1m-2.636-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707.707"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 22. SwitchCamera — SwitchCameraLu */
export function SwitchCameraIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M11 19 H4 A2 2 0 0 1 2 17 V7 A2 2 0 0 1 4 5 H9" />
      <path d="M13 5 H20 A2 2 0 0 1 22 7 V17 A2 2 0 0 1 20 19 H15" />
      <motion.circle
        cx="12"
        cy="12"
        r="3"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 1.12 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M18 22 L15 19 L18 16"
        initial={false}
        animate={{ x: active && !reduced ? -1.8 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M6 2 L9 5 L6 8"
        initial={false}
        animate={{ x: active && !reduced ? 1.8 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 23. TableColumnsSplit — TableColumnsSplitLu */
export function TableColumnsSplitIcon({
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
        animate={{ x: active && !reduced ? -1.5 : 0 }}
        transition={easeOut}
      >
        <path d="M2 15 H10" />
        <path d="M2 3 H8 A2 2 0 0 1 10 5 V19 A2 2 0 0 1 8 21 H2" />
        <path d="M2 9 H10" />
        <path d="M5 3 V21" />
      </motion.g>
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 1.5 : 0 }}
        transition={easeOut}
      >
        <path d="M22 15 H18" />
        <path d="M22 3 H20 A2 2 0 0 0 18 5 V19 A2 2 0 0 0 20 21 H22" />
        <path d="M22 9 H18" />
      </motion.g>
      <motion.g
        initial={false}
        style={pivot(14, 12)}
        animate={{ y: active && !reduced ? -1.4 : 0 }}
        transition={easeOut}
      >
        <path d="M14 2 V4" />
        <path d="M14 8 V10" />
        <path d="M14 14 V16" />
        <path d="M14 20 V22" />
      </motion.g>
    </IconSvg>
  );
}

/* 24. Tablets — TabletsLu */
export function TabletsIcon({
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
        style={pivot(7, 7)}
        animate={{ rotate: active && !reduced ? -20 : 0 }}
        transition={easeInOut}
      >
        <circle cx="7" cy="7" r="5" />
        <path d="M3.46 10.54 L10.54 3.46" />
      </motion.g>
      <motion.g
        initial={false}
        style={pivot(17, 17)}
        animate={{ rotate: active && !reduced ? 20 : 0 }}
        transition={easeInOut}
      >
        <circle cx="17" cy="17" r="5" />
        <path d="M12 17 H22" />
      </motion.g>
    </IconSvg>
  );
}

/* 25. Tally5 — Tally5Lu */
export function Tally5Icon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M4 4 V20" />
      <path d="M9 4 V20" />
      <path d="M14 4 V20" />
      <path d="M19 4 V20" />
      <motion.path
        d="M22 6 L2 18"
        initial={false}
        animate={{ pathLength: active ? [0, 1] : 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 26. TestTubeDiagonal — TestTubeDiagonalLu */
export function TestTubeDiagonalIcon({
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
        animate={{ rotate: active && !reduced ? -16 : 0 }}
        transition={easeInOut}
      >
        <path d="M21 7 L6.82 21.18 A2.83 2.83 0 0 1 2.83 21.17 A2.83 2.83 0 0 1 2.83 17.17 L17 3" />
        <path d="M16 2 L22 8" />
        <motion.path
          d="M12 16 H4"
          initial={false}
          style={pivot(8, 16)}
          animate={{ rotate: active && !reduced ? 16 : 0 }}
          transition={easeInOut}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 27. TextCursor — TextCursorLu */
export function TextCursorIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M17 22h-1a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4h1M7 22h1a4 4 0 0 0 4-4M7 2h1a4 4 0 0 1 4 4"
        initial={false}
        animate={{ x: active && !reduced ? 2.2 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 28. ThermometerSnowflake — ThermometerSnowflakeLu */
export function ThermometerSnowflakeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="m10 20l-1.25-2.5L6 18m4-14L8.75 6.5L6 6m4.585 9H10m-8-3h6.5L10 9"
        initial={false}
        style={pivot(8, 12)}
        animate={active && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={easeInOut}
      />
      <motion.path
        d="m4 10l1.5 2L4 14m3 7l3-6l-1.5-3M7 3l3 6h2"
        initial={false}
        style={pivot(8, 12)}
        animate={active && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={easeInOut}
      />
      <motion.path
        d="M20 14.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z"
        initial={false}
        style={pivot(18, 18)}
        animate={{ scale: active && !reduced ? 1.07 : 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 29. TicketSlash — TicketSlashLu */
export function TicketSlashIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M2 9 A3 3 0 0 1 2 15 V17 A2 2 0 0 0 4 19 H20 A2 2 0 0 0 22 17 V15 A3 3 0 0 1 22 9 V7 A2 2 0 0 0 20 5 H4 A2 2 0 0 0 2 7 Z"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? -6 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M9.5 14.5 L14.5 9.5"
        initial={false}
        animate={{ pathLength: active ? [0, 1] : 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 30. Tombstone — TombstoneLu */
export function TombstoneIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M19 21 V10 A7 7 0 0 0 5 10 V21" />
      <path d="M2 21 H22" />
      <motion.path
        d="M11 10 H13"
        initial={false}
        style={pivot(12, 10)}
        animate={{ scaleX: active && !reduced ? 1.5 : 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.8, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M9 14 H15"
        initial={false}
        style={pivot(12, 14)}
        animate={{ scaleX: active && !reduced ? 0.65 : 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: baseSec * 0.1, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 31. TouchpadOff — TouchpadOffLu */
export function TouchpadOffIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M12 20 V14" />
      <path d="M19.656 14 H22" />
      <path d="M2 14 H14" />
      <path d="M20 20 H4 A2 2 0 0 1 2 18 V6 A2 2 0 0 1 4 4" />
      <path d="M9.656 4 H20 A2 2 0 0 1 22 6 V16.344" />
      <motion.path
        d="M2 2 L22 22"
        initial={false}
        animate={{ pathLength: active ? [0, 1] : 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 32. TrainFront — TrainFrontLu */
export function TrainFrontIcon({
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
        animate={{ y: active && !reduced ? -1.6 : 0 }}
        transition={easeOut}
      >
        <path d="M8 3.1 V7 A4 4 0 0 0 16 7 V3.1" />
        <path d="M9 19 C6.2 19 4 16.8 4 14 V10 A8 8 0 0 1 20 10 V14 C20 16.8 17.8 19 15 19 Z" />
        <motion.path
          d="M9 15 L8 14"
          initial={false}
          style={pivot(8.5, 14.5)}
          animate={{ scale: active && !reduced ? 1.2 : 1 }}
          transition={easeOut}
        />
        <motion.path
          d="M15 15 L16 14"
          initial={false}
          style={pivot(15.5, 14.5)}
          animate={{ scale: active && !reduced ? 1.2 : 1 }}
          transition={easeOut}
        />
      </motion.g>
      <path d="M8 19 L6 22" />
      <path d="M16 19 L18 22" />
    </IconSvg>
  );
}

/* 33. TreeDeciduous — TreeDeciduousLu */
export function TreeDeciduousIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M8 19a4 4 0 0 1-2.24-7.32A3.5 3.5 0 0 1 9 6.03V6a3 3 0 1 1 6 0v.04a3.5 3.5 0 0 1 3.24 5.65A4 4 0 0 1 16 19Zm4 0v3"
        initial={false}
        style={pivot(12, 22)}
        animate={{ rotate: active && !reduced ? -10 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 34. TriangleRight — TriangleRightLu */
export function TriangleRightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M22 18a2 2 0 0 1-2 2H3c-1.1 0-1.3-.6-.4-1.3L20.4 4.3c.9-.7 1.6-.4 1.6.7Z"
        initial={false}
        style={pivot(3, 20)}
        animate={{
          x: active && !reduced ? 1.6 : 0,
          scale: active && !reduced ? 1.06 : 1,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 35. Tv — TvLu */
export function TvIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="20" height="15" x="2" y="7" rx="2" />
      <motion.path
        d="m17 2l-5 5l-5-5"
        initial={false}
        style={pivot(12, 7)}
        animate={{ rotate: active && !reduced ? -14 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 36. Ungroup — UngroupLu */
export function UngroupIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.rect
        width="10"
        height="7"
        x="3"
        y="3"
        rx="2"
        initial={false}
        animate={{
          x: active && !reduced ? -1.6 : 0,
          y: active && !reduced ? -1.6 : 0,
        }}
        transition={easeOut}
      />
      <motion.rect
        width="10"
        height="7"
        x="11"
        y="14"
        rx="2"
        initial={false}
        animate={{
          x: active && !reduced ? 1.6 : 0,
          y: active && !reduced ? 1.6 : 0,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 37. UserGroup — UserGroupLu */
export function UserGroupIcon({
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
        animate={{ x: active && !reduced ? -1.5 : 0 }}
        transition={easeOut}
      >
        <path d="M5 10 H4 A2 2 0 0 0 2 12 V13" />
        <circle cx="6" cy="4" r="2" />
      </motion.g>
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 1.5 : 0 }}
        transition={easeOut}
      >
        <path d="M19 10 H20 A2 2 0 0 1 22 12 V13" />
        <circle cx="18" cy="4" r="2" />
      </motion.g>
      <motion.g
        initial={false}
        style={pivot(12, 16)}
        animate={{ scale: active && !reduced ? 1.07 : 1 }}
        transition={easeOut}
      >
        <path d="M17 21 V20 A2 2 0 0 0 15 18 H9 A2 2 0 0 0 7 20 V21" />
        <circle cx="12" cy="11" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 38. UserRoundCheck — UserRoundCheckLu */
export function UserRoundCheckIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? -1.4 : 0 }}
        transition={easeOut}
      >
        <path d="M2 21 A8 8 0 0 1 15.292 15" />
        <circle cx="10" cy="8" r="5" />
      </motion.g>
      <motion.path
        d="M16 19 L18 21 L22 17"
        initial={false}
        animate={{ pathLength: active ? [0, 1] : 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 39. UserRoundPlus — UserRoundPlusLu */
export function UserRoundPlusIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? -1.4 : 0 }}
        transition={easeOut}
      >
        <path d="M2 21 A8 8 0 0 1 15.292 15" />
        <circle cx="10" cy="8" r="5" />
      </motion.g>
      <motion.path
        d="M19 16 V22"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
      <motion.path
        d="M22 19 H16"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 40. UserShield — UserShieldLu */
export function UserShieldIcon({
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
        animate={{ x: active && !reduced ? -1.4 : 0 }}
        transition={easeOut}
      >
        <path d="M10 15 H6 A4 4 0 0 0 2 19 V21" />
        <circle cx="9" cy="7" r="4" />
      </motion.g>
      <motion.path
        d="M22 17.5 C22 19.999 20.25 21.249 18.17 21.974 A0.5 0.5 0 0 1 17.835 21.969 C15.75 21.249 14 19.999 14 17.499 V14 A0.5 0.5 0 0 1 14.5 13.501 C15.5 13.501 16.75 12.901 17.62 12.141 A0.6 0.6 0 0 1 18.38 12.14 C19.255 12.905 20.5 13.5 21.5 13.5 A0.5 0.5 0 0 1 22 14 Z"
        initial={false}
        style={pivot(18, 17)}
        animate={{ scale: active && !reduced ? 1.1 : 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 41. Van — VanLu */
export function VanIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 2.0 : 0 }}
        transition={easeInOut}
      >
        <path d="M13 6 V11 A1 1 0 0 0 14 12 H20.102 A1 1 0 0 1 20.814 12.298 L21.712 13.208 A1 1 0 0 1 22 13.91 V17 A1 1 0 0 1 21 18 H18" />
        <path d="M5 18 H3 A1 1 0 0 1 2 17 V8 A2 2 0 0 1 4 6 H16 C17.1 6 18.1 6.8 18.4 7.8 L19.576 12" />
        <path d="M9 18 H14" />
        <circle cx="16" cy="18" r="2" />
        <circle cx="7" cy="18" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 42. Venus — VenusLu */
export function VenusIcon({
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
        style={pivot(12, 22)}
        animate={{ rotate: active && !reduced ? -12 : 0 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="9" r="6" />
        <path d="M12 15 V22" />
        <path d="M9 19 H15" />
      </motion.g>
    </IconSvg>
  );
}

/* 43. VirusOff — VirusOffLu */
export function VirusOffIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 12 : 0 }}
        transition={easeInOut}
      >
        <path d="M10.01 10 H10.02" />
        <path d="M12 14.991 H12.01" />
        <path d="M12 22 V19" />
        <path d="M12 2 V5" />
        <path d="M13 22 H11" />
        <path d="M13 2 H11" />
        <path d="M16.5 19.794 L15.5 18.061" />
        <path d="M16.5 4.205 L15.5 5.937" />
        <path d="M18.891 13.235 A7 7 0 0 0 10.765 5.109" />
        <path d="M19.794 7.5 L18.062 8.5" />
        <path d="M2 12 H5" />
        <path d="M2 13 V11" />
        <path d="M22 12 H19" />
        <path d="M22 13 V11" />
        <path d="M4.206 16.5 L5.938 15.5" />
        <path d="M4.206 7.5 L5.938 8.5" />
        <path d="M7.05 7.05 A7 7 0 0 0 16.95 16.95" />
        <path d="M7.5 19.794 L8.5 18.061" />
        <path d="M9 12 H9.01" />
      </motion.g>
      <motion.path
        d="M2 2 L22 22"
        initial={false}
        animate={{ pathLength: active ? [0, 1] : 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 44. WalletMinimal — WalletMinimalLu */
export function WalletMinimalIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M7 7 H19 A2 2 0 0 1 21 9 V19 A2 2 0 0 1 19 21 H5 A2 2 0 0 1 3 19 V5 A2 2 0 0 1 5 3 H19"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 1.06 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M17 14 H17.01"
        initial={false}
        animate={{ x: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 45. Watch — WatchLu */
export function WatchIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M16.13 7.66 L15.32 3.61 A2 2 0 0 0 13.32 2 H10.64 A2 2 0 0 0 8.64 3.61 L7.86 7.66" />
      <path d="M7.88 16.36 L8.68 20.36 A2 2 0 0 0 10.68 21.97 H13.4 A2 2 0 0 0 15.4 20.36 L16.21 16.31" />
      <circle cx="12" cy="12" r="6" />
      <motion.path
        d="M12 10 V12.2 L13.6 13.2"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 46. WebcamOff — WebcamOffLu */
export function WebcamOffIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M12 22 V18" />
      <path d="M12.754 7.096 A3 3 0 0 1 14.904 9.246" />
      <path d="M12.863 12.873 A3 3 0 0 1 9.127 9.138" />
      <path d="M16.566 16.57 A8 8 0 0 1 5.43 5.433" />
      <path d="M7 22 H17" />
      <path d="M8.478 2.817 A8 8 0 0 1 19.183 13.522" />
      <motion.path
        d="M2 2 L22 22"
        initial={false}
        animate={{ pathLength: active ? [0, 1] : 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 47. Whistle — WhistleLu */
export function WhistleIcon({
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
        style={pivot(11, 13)}
        animate={{ rotate: active && !reduced ? -14 : 0 }}
        transition={easeOut}
      >
        <path d="M21 6 A1 1 0 0 1 22 7 V9 A1 1 0 0 1 21 10 H15.325 A7 7 0 1 1 9 6 Z" />
        <motion.path
          d="M10 6 V10"
          initial={false}
          animate={{ y: active && !reduced ? 1.4 : 0 }}
          transition={easeOut}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 48. WifiSync — WifiSyncLu */
export function WifiSyncIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M2 8.82 A15 15 0 0 1 22 8.82"
        initial={false}
        animate={{ opacity: active && !reduced ? 0.5 : 1 }}
        transition={easeOut}
      />
      <path d="M5 12.86 A10 10 0 0 1 8 10.828" />
      <path d="M8.5 16.429 H8.51" />
      <motion.g
        initial={false}
        style={pivot(16.965, 16.105)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={easeInOut}
      >
        <motion.path
          d="M11.965 10.105 V14.105 L13.5 12.5 A5 5 0 0 1 21.5 14"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={easeOut}
        />
        <motion.path
          d="M11.965 14.105 H15.965"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={easeOut}
        />
        <motion.path
          d="M17.965 18.105 H21.965 L20.43 19.71 A5 5 0 0 1 12.43 18.21"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={easeOut}
        />
        <motion.path
          d="M21.965 22.105 V18.105"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={easeOut}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 49. WrenchOff — WrenchOffLu */
export function WrenchOffIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? -12 : 0 }}
        transition={easeInOut}
      >
        <path d="M10.747 5.093 A6 6 0 0 1 17.588 2.211 C18.026 2.331 18.128 2.873 17.807 3.195 L14.7 6.3 A1 1 0 0 0 14.7 7.7 L16.3 9.3 A1 1 0 0 0 17.7 9.3 L20.806 6.195 C21.126 5.873 21.669 5.975 21.789 6.413 A6 6 0 0 1 18.907 13.255" />
        <path d="M13.5 13.5 L5.62 21.38 A1 1 0 0 1 2.621 18.38 L10.501 10.5" />
      </motion.g>
      <motion.path
        d="M2 2 L22 22"
        initial={false}
        animate={{ pathLength: active ? [0, 1] : 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 50. ZodiacLeo — ZodiacLeoLu */
export function ZodiacLeoIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.circle
        cx="7"
        cy="16"
        r="3"
        initial={false}
        style={pivot(7, 16)}
        animate={{ scale: active && !reduced ? 1.12 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M10 16c0-4-3-4.5-3-8a5 5 0 0 1 10 0c0 3.466-3 6.196-3 10a3 3 0 0 0 6 0"
        initial={false}
        animate={{ pathLength: active ? [0, 1] : 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

export const ANIMATED_BATCH_2E_ITEMS: AnimatedBatch2EItem[] = [
  {
    id: "square-arrow-up-left-exit",
    label: "Square Arrow Up Left Exit",
    componentName: "SquareArrowUpLeftExitIcon",
    motionSpec: "Arrow launches -2.2px up-left out of the frame opening",
    category: "Extended E",
    Icon: SquareArrowUpLeftExitIcon,
  },
  {
    id: "square-axis-horizontal",
    label: "Square Axis Horizontal",
    componentName: "SquareAxisHorizontalIcon",
    motionSpec: "Brackets separate ±1.4px while center axis tightens",
    category: "Extended E",
    Icon: SquareAxisHorizontalIcon,
  },
  {
    id: "square-chevron-left",
    label: "Square Chevron Left",
    componentName: "SquareChevronLeftIcon",
    motionSpec: "Chevron shifts -2.2px left inside anchored frame",
    category: "Extended E",
    Icon: SquareChevronLeftIcon,
  },
  {
    id: "square-dashed",
    label: "Square Dashed",
    componentName: "SquareDashedIcon",
    motionSpec: "Dashed square turns one crisp 90° detent",
    category: "Extended E",
    Icon: SquareDashedIcon,
  },
  {
    id: "square-dashed-top-solid",
    label: "Square Dashed Top Solid",
    componentName: "SquareDashedTopSolidIcon",
    motionSpec: "Dashed sides settle 1.5px down from solid top edge",
    category: "Extended E",
    Icon: SquareDashedTopSolidIcon,
  },
  {
    id: "square-function",
    label: "Square Function",
    componentName: "SquareFunctionIcon",
    motionSpec: "Function glyph lifts -1.4px as crossbar extends",
    category: "Extended E",
    Icon: SquareFunctionIcon,
  },
  {
    id: "square-letter-e",
    label: "Square Letter E",
    componentName: "SquareLetterEIcon",
    motionSpec: "Letter E scales 1.1× with extending middle bar",
    category: "Extended E",
    Icon: SquareLetterEIcon,
  },
  {
    id: "square-letter-m",
    label: "Square Letter M",
    componentName: "SquareLetterMIcon",
    motionSpec: "Letter M emphasizes cleanly at 1.1× scale",
    category: "Extended E",
    Icon: SquareLetterMIcon,
  },
  {
    id: "square-letter-t",
    label: "Square Letter T",
    componentName: "SquareLetterTIcon",
    motionSpec: "Top crossbar settles 1.5px as stem compresses",
    category: "Extended E",
    Icon: SquareLetterTIcon,
  },
  {
    id: "square-list",
    label: "Square List",
    componentName: "SquareListIcon",
    motionSpec: "Three list rows step right +1.5px in causal stagger",
    category: "Extended E",
    Icon: SquareListIcon,
  },
  {
    id: "square-padding-left",
    label: "Square Padding Left",
    componentName: "SquarePaddingLeftIcon",
    motionSpec: "Left padding guide slides +2.6px inward",
    category: "Extended E",
    Icon: SquarePaddingLeftIcon,
  },
  {
    id: "square-pi",
    label: "Square Pi",
    componentName: "SquarePiIcon",
    motionSpec: "Pi symbol scales 1.09× with subtle right-leg swing",
    category: "Extended E",
    Icon: SquarePiIcon,
  },
  {
    id: "square-scissors",
    label: "Square Scissors",
    componentName: "SquareScissorsIcon",
    motionSpec: "Blades snip ±13° around center hinge (12,12)",
    category: "Extended E",
    Icon: SquareScissorsIcon,
  },
  {
    id: "square-text",
    label: "Square Text",
    componentName: "SquareTextIcon",
    motionSpec: "Three lines reflow width staggered from left margin",
    category: "Extended E",
    Icon: SquareTextIcon,
  },
  {
    id: "square-text-align-top-left",
    label: "Square Text Align Top Left",
    componentName: "SquareTextAlignTopLeftIcon",
    motionSpec: "Lines snap -1.4px toward top-left corner",
    category: "Extended E",
    Icon: SquareTextAlignTopLeftIcon,
  },
  {
    id: "squares-unite",
    label: "Squares Unite",
    componentName: "SquaresUniteIcon",
    motionSpec: "United shape scales 1.07× with 9° twist",
    category: "Extended E",
    Icon: SquaresUniteIcon,
  },
  {
    id: "star-check",
    label: "Star Check",
    componentName: "StarCheckIcon",
    motionSpec: "Star tilts -8° as check draws smoothly",
    category: "Extended E",
    Icon: StarCheckIcon,
  },
  {
    id: "step-forward",
    label: "Step Forward",
    componentName: "StepForwardIcon",
    motionSpec: "Triangle drives +2.4px right from anchored bar",
    category: "Extended E",
    Icon: StepForwardIcon,
  },
  {
    id: "sticky-note-x",
    label: "Sticky Note X",
    componentName: "StickyNoteXIcon",
    motionSpec: "Fold lifts 8° as X turns a 90° detent",
    category: "Extended E",
    Icon: StickyNoteXIcon,
  },
  {
    id: "stroke-line-cap-square",
    label: "Stroke Line Cap Square",
    componentName: "StrokeLineCapSquareIcon",
    motionSpec: "Dash segments advance +2px staggered in sequence",
    category: "Extended E",
    Icon: StrokeLineCapSquareIcon,
  },
  {
    id: "sun-medium",
    label: "Sun Medium",
    componentName: "SunMediumIcon",
    motionSpec: "Core scales 1.1× while rays turn 45° detent",
    category: "Extended E",
    Icon: SunMediumIcon,
  },
  {
    id: "switch-camera",
    label: "Switch Camera",
    componentName: "SwitchCameraIcon",
    motionSpec: "Arrows slide ±1.8px opposite as lens pulses 1.12×",
    category: "Extended E",
    Icon: SwitchCameraIcon,
  },
  {
    id: "table-columns-split",
    label: "Table Columns Split",
    componentName: "TableColumnsSplitIcon",
    motionSpec: "Columns part ±1.5px around rising center seam",
    category: "Extended E",
    Icon: TableColumnsSplitIcon,
  },
  {
    id: "tablets",
    label: "Tablets",
    componentName: "TabletsIcon",
    motionSpec: "Tablets counter-rotate ±20° around their centers",
    category: "Extended E",
    Icon: TabletsIcon,
  },
  {
    id: "tally-5",
    label: "Tally 5",
    componentName: "Tally5Icon",
    motionSpec: "Fifth diagonal slash draws across the four marks",
    category: "Extended E",
    Icon: Tally5Icon,
  },
  {
    id: "test-tube-diagonal",
    label: "Test Tube Diagonal",
    componentName: "TestTubeDiagonalIcon",
    motionSpec: "Tube tilts -16° while liquid line stays level",
    category: "Extended E",
    Icon: TestTubeDiagonalIcon,
  },
  {
    id: "text-cursor",
    label: "Text Cursor",
    componentName: "TextCursorIcon",
    motionSpec: "I-beam cursor advances +2.2px right",
    category: "Extended E",
    Icon: TextCursorIcon,
  },
  {
    id: "thermometer-snowflake",
    label: "Thermometer Snowflake",
    componentName: "ThermometerSnowflakeIcon",
    motionSpec: "Snowflake rotates -16° as bulb pulses 1.07×",
    category: "Extended E",
    Icon: ThermometerSnowflakeIcon,
  },
  {
    id: "ticket-slash",
    label: "Ticket Slash",
    componentName: "TicketSlashIcon",
    motionSpec: "Ticket tilts -6° while center slash draws",
    category: "Extended E",
    Icon: TicketSlashIcon,
  },
  {
    id: "tombstone",
    label: "Tombstone",
    componentName: "TombstoneIcon",
    motionSpec: "Inscription lines pulse cleanly inside stone arch",
    category: "Extended E",
    Icon: TombstoneIcon,
  },
  {
    id: "touchpad-off",
    label: "Touchpad Off",
    componentName: "TouchpadOffIcon",
    motionSpec: "Diagonal off slash draws across touchpad",
    category: "Extended E",
    Icon: TouchpadOffIcon,
  },
  {
    id: "train-front",
    label: "Train Front",
    componentName: "TrainFrontIcon",
    motionSpec: "Cab lifts -1.6px on rails as headlights brighten",
    category: "Extended E",
    Icon: TrainFrontIcon,
  },
  {
    id: "tree-deciduous",
    label: "Tree Deciduous",
    componentName: "TreeDeciduousIcon",
    motionSpec: "Canopy sways -10° from trunk base (12,22)",
    category: "Extended E",
    Icon: TreeDeciduousIcon,
  },
  {
    id: "triangle-right",
    label: "Triangle Right",
    componentName: "TriangleRightIcon",
    motionSpec: "Triangle glides +1.6px right and scales 1.06×",
    category: "Extended E",
    Icon: TriangleRightIcon,
  },
  {
    id: "tv",
    label: "Tv",
    componentName: "TvIcon",
    motionSpec: "Rabbit-ear antenna tilts -14° from top mount",
    category: "Extended E",
    Icon: TvIcon,
  },
  {
    id: "ungroup",
    label: "Ungroup",
    componentName: "UngroupIcon",
    motionSpec: "Layers separate ±1.6px along diagonal axis",
    category: "Extended E",
    Icon: UngroupIcon,
  },
  {
    id: "user-group",
    label: "User Group",
    componentName: "UserGroupIcon",
    motionSpec: "Side members step ±1.5px outward around center lead",
    category: "Extended E",
    Icon: UserGroupIcon,
  },
  {
    id: "user-round-check",
    label: "User Round Check",
    componentName: "UserRoundCheckIcon",
    motionSpec: "User shifts -1.4px left as check draws smoothly",
    category: "Extended E",
    Icon: UserRoundCheckIcon,
  },
  {
    id: "user-round-plus",
    label: "User Round Plus",
    componentName: "UserRoundPlusIcon",
    motionSpec: "User shifts -1.4px left as plus turns 90° detent",
    category: "Extended E",
    Icon: UserRoundPlusIcon,
  },
  {
    id: "user-shield",
    label: "User Shield",
    componentName: "UserShieldIcon",
    motionSpec: "User shifts -1.4px left as shield scales 1.1×",
    category: "Extended E",
    Icon: UserShieldIcon,
  },
  {
    id: "van",
    label: "Van",
    componentName: "VanIcon",
    motionSpec: "Van drives +2px forward along baseline",
    category: "Extended E",
    Icon: VanIcon,
  },
  {
    id: "venus",
    label: "Venus",
    componentName: "VenusIcon",
    motionSpec: "Symbol tilts -12° from bottom stem anchor",
    category: "Extended E",
    Icon: VenusIcon,
  },
  {
    id: "virus-off",
    label: "Virus Off",
    componentName: "VirusOffIcon",
    motionSpec: "Virus rotates 12° as diagonal slash draws",
    category: "Extended E",
    Icon: VirusOffIcon,
  },
  {
    id: "wallet-minimal",
    label: "Wallet Minimal",
    componentName: "WalletMinimalIcon",
    motionSpec: "Body emphasizes 1.06× while clasp slides -1.8px",
    category: "Extended E",
    Icon: WalletMinimalIcon,
  },
  {
    id: "watch",
    label: "Watch",
    componentName: "WatchIcon",
    motionSpec: "Watch hands advance 45° detent around center",
    category: "Extended E",
    Icon: WatchIcon,
  },
  {
    id: "webcam-off",
    label: "Webcam Off",
    componentName: "WebcamOffIcon",
    motionSpec: "Diagonal off slash draws across camera lens",
    category: "Extended E",
    Icon: WebcamOffIcon,
  },
  {
    id: "whistle",
    label: "Whistle",
    componentName: "WhistleIcon",
    motionSpec: "Whistle tilts -14° as mouthpiece detent presses",
    category: "Extended E",
    Icon: WhistleIcon,
  },
  {
    id: "wifi-sync",
    label: "Wifi Sync",
    componentName: "WifiSyncIcon",
    motionSpec: "Sync arrows turn 120° detent as outer arc breathes",
    category: "Extended E",
    Icon: WifiSyncIcon,
  },
  {
    id: "wrench-off",
    label: "Wrench Off",
    componentName: "WrenchOffIcon",
    motionSpec: "Wrench tilts -12° as diagonal slash draws",
    category: "Extended E",
    Icon: WrenchOffIcon,
  },
  {
    id: "zodiac-leo",
    label: "Zodiac Leo",
    componentName: "ZodiacLeoIcon",
    motionSpec: "Loop pulses 1.12× as crest arch draws cleanly",
    category: "Extended E",
    Icon: ZodiacLeoIcon,
  },
];
