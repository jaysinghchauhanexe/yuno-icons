"use client";

import { motion } from "framer-motion";
import { useId } from "react";
import {
  DEFAULT_DURATION_MS,
  EASE_IN_OUT_CURVE,
  EASE_OUT_CURVE,
  INSTANT,
  IconSvg,
  pivot,
  useMotionTokens,
  type AnimatedIconProps,
} from "../AnimatedIcons";

/* 1. FoldersIcon — FoldersLu */
export function FoldersIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M3 8.268a2 2 0 0 0-1 1.738V19a2 2 0 0 0 2 2h11a2 2 0 0 0 1.732-1"
        initial={false}
        animate={{
          x: active && !reduced ? -1.4 : 0,
          y: active && !reduced ? 1.2 : 0,
        }}
        transition={easeOut}
      />
      <motion.path
        d="M20 5a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2.5a1.5 1.5 0 0 1 1.2.6l.6.8a1.5 1.5 0 0 0 1.2.6z"
        initial={false}
        animate={{
          x: active && !reduced ? 1.5 : 0,
          y: active && !reduced ? -1.4 : 0,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 2. FuelIcon — FuelLu */
export function FuelIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16m-1 0h13" />
      <motion.path
        d="M3 9h11"
        initial={false}
        style={pivot(8.5, 9)}
        animate={{
          y: active && !reduced ? 2.2 : 0,
        }}
        transition={easeOut}
      />
      <motion.path
        d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"
        initial={false}
        style={pivot(14, 13)}
        animate={{
          rotate: active && !reduced ? -10 : 0,
          y: active && !reduced ? -1.4 : 0,
        }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 3. GalleryVerticalIcon — GalleryVerticalLu */
export function GalleryVerticalIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M3 2h18"
        initial={false}
        animate={{ y: active && !reduced ? -1.4 : 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="18"
        height="12"
        x="3"
        y="6"
        rx="2"
        initial={false}
        style={pivot(12, 12)}
        animate={{
          scaleY: active && !reduced ? 1.08 : 1,
          y: active && !reduced ? -1.6 : 0,
        }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      />
      <motion.path
        d="M3 22h18"
        initial={false}
        animate={{ y: active && !reduced ? 1.4 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 4. GemIcon — GemLu */
export function GemIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{
          scale: active && !reduced ? 1.08 : 1,
          y: active && !reduced ? -1.4 : 0,
        }}
        transition={easeOut}
      >
        <path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z" />
        <motion.path
          d="M2 9h20"
          initial={false}
          animate={{ pathLength: active ? 1 : 1, opacity: active && !reduced ? 0.65 : 1 }}
          transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }}
        />
        <motion.path
          d="M10.5 3L8 9l4 13l4-13l-2.5-6"
          initial={false}
          animate={{ pathLength: active ? 1 : 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 5. GitCompareIcon — GitCompareLu */
export function GitCompareIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(18, 18)}
        animate={{ scale: active && !reduced ? 1.12 : 1 }}
        transition={easeOut}
      >
        <circle cx="18" cy="18" r="3" />
      </motion.g>
      <motion.g
        initial={false}
        style={pivot(6, 6)}
        animate={{ scale: active && !reduced ? 1.12 : 1 }}
        transition={easeOut}
      >
        <circle cx="6" cy="6" r="3" />
      </motion.g>
      <motion.path
        d="M13 6h3a2 2 0 0 1 2 2v7"
        initial={false}
        animate={{ pathLength: active ? 1 : 1, x: active && !reduced ? 1.4 : 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      />
      <motion.path
        d="M11 18H8a2 2 0 0 1-2-2V9"
        initial={false}
        animate={{ pathLength: active ? 1 : 1, x: active && !reduced ? -1.4 : 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 6. GitPullRequestCreateArrowIcon — GitPullRequestCreateArrowLu */
export function GitPullRequestCreateArrowIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="5" cy="6" r="3" />
      <path d="M5 9v12" />
      <motion.path
        d="M12 6h5a2 2 0 0 1 2 2v3"
        initial={false}
        animate={{ x: active && !reduced ? -1.4 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M15 9l-3-3l3-3"
        initial={false}
        animate={{ x: active && !reduced ? -2.2 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M19 15v6m3-3h-6"
        initial={false}
        style={pivot(19, 18)}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], scale: [1, 1.12, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 7. GlobeCodeIcon — GlobeCodeLu */
export function GlobeCodeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M15.861 14A14.5 14.5 0 0 1 12 22a14.48 14.48 0 0 1 0-20a10 10 0 1 0 9.888 11.5M2 12h8.5"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? -12 : 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      />
      <motion.path
        d="M15.5 10L13 7.5L15.5 5"
        initial={false}
        animate={{ x: active && !reduced ? -1.6 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M19.5 5L22 7.5L19.5 10"
        initial={false}
        animate={{ x: active && !reduced ? 1.6 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 8. GraduationCapIcon — GraduationCapLu */
export function GraduationCapIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
      <motion.path
        d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"
        initial={false}
        style={pivot(12, 10)}
        animate={{
          y: active && !reduced ? -2.0 : 0,
          rotate: active && !reduced ? -8 : 0,
        }}
        transition={easeOut}
      />
      <motion.path
        d="M22 10v6"
        initial={false}
        style={pivot(22, 10)}
        animate={{
          y: active && !reduced ? -2.0 : 0,
          rotate: active && !reduced ? 16 : 0,
        }}
        transition={reduced ? INSTANT : { duration: baseSec, delay: baseSec * 0.08, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 9. Grid2x2PlusIcon — Grid2x2PlusLu */
export function Grid2x2PlusIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 0.96 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M16 19h6m-3 3v-6"
        initial={false}
        style={pivot(19, 19)}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], scale: [1, 1.12, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 10. GripHorizontalIcon — GripHorizontalLu */
export function GripHorizontalIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  const dots = [
    { cx: 5, cy: 9, dir: -1.8, delay: 0 },
    { cx: 12, cy: 9, dir: -1.8, delay: 0.06 },
    { cx: 19, cy: 9, dir: -1.8, delay: 0.12 },
    { cx: 5, cy: 15, dir: 1.8, delay: 0 },
    { cx: 12, cy: 15, dir: 1.8, delay: 0.06 },
    { cx: 19, cy: 15, dir: 1.8, delay: 0.12 },
  ];

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      {dots.map((dot) => (
        <motion.circle
          key={`${dot.cx}-${dot.cy}`}
          cx={dot.cx}
          cy={dot.cy}
          r="1"
          initial={false}
          animate={{ y: active && !reduced ? dot.dir : 0 }}
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.85,
                  delay: baseSec * dot.delay,
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      ))}
    </IconSvg>
  );
}

/* 11. HammerBallPeenIcon — HammerBallPeenLu */
export function HammerBallPeenIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(5, 19)}
        animate={{ rotate: active && !reduced ? -20 : 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="m13 14l-3-3m8 4l4-4m-.5.5l-2.207-2.207A1 1 0 0 1 19 8.586V8a4 4 0 0 0-4-4h-.586a1 1 0 0 1-.707-.293l-1.086-1.086a1 1 0 1 0-3 3l1.086 1.086a1 1 0 0 1 .293.707v2.172a1 1 0 0 1-.293.707l-8.086 8.086a1 1 0 0 0 3 3.002l9.027-9.028a1.205 1.205 0 0 1 1.704 0L18.5 14.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 12. HandMetalIcon — HandMetalLu */
export function HandMetalIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(12, 21)}
        animate={{
          rotate: active && !reduced ? -12 : 0,
          y: active && !reduced ? -1.4 : 0,
        }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      >
        <path d="M18 12.5V10a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1.4m0-.4V9a2 2 0 1 0-4 0v2m0-.5V5a2 2 0 1 0-4 0v9" />
        <path d="m7 15l-1.76-1.76a2 2 0 0 0-2.83 2.82l3.6 3.6C7.5 21.14 9.2 22 12 22h2a8 8 0 0 0 8-8V7a2 2 0 1 0-4 0v5" />
      </motion.g>
    </IconSvg>
  );
}

/* 13. HardHatIcon — HardHatLu */
export function HardHatIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5m0-4a6 6 0 0 1 6 6v3M4 15v-3a6 6 0 0 1 6-6"
        initial={false}
        style={pivot(12, 15)}
        animate={{
          y: active && !reduced ? -1.6 : 0,
        }}
        transition={easeOut}
      />
      <motion.rect
        width="20"
        height="4"
        x="2"
        y="15"
        rx="1"
        initial={false}
        style={pivot(12, 17)}
        animate={{
          y: active && !reduced ? 1.2 : 0,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 14. Heading4Icon — Heading4Lu */
export function Heading4Icon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M12 18V6M4 12h8m-8 6V6"
        initial={false}
        style={pivot(8, 12)}
        animate={{ x: active && !reduced ? -1.2 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M17 10v3a1 1 0 0 0 1 1h3m0-4v8"
        initial={false}
        style={pivot(19, 14)}
        animate={{
          y: active && !reduced ? -2.0 : 0,
          scale: active && !reduced ? 1.08 : 1,
        }}
        transition={reduced ? INSTANT : { duration: baseSec, delay: baseSec * 0.08, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 15. HeartOffIcon — HeartOffLu */
export function HeartOffIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M10.5 4.893a5.5 5.5 0 0 1 1.091.931a.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 1.872-1.002 3.356-2.187 4.655m-2.846 2.812l-3.459 3.346a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 2.747-4.761"
        initial={false}
        style={pivot(12, 13)}
        animate={{
          scale: active && !reduced ? 0.94 : 1,
          opacity: active && !reduced ? 0.72 : 1,
        }}
        transition={easeOut}
      />
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={{ pathLength: active ? 1 : 0.99 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 16. HikingStickIcon — HikingStickLu */
export function HikingStickIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(4, 20)}
        animate={{ rotate: active && !reduced ? 12 : 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M13.5 10.5L2 22m14.352-10.352a1.205 1.205 0 0 1-1.704 0l-2.296-2.296a1.205 1.205 0 0 1 0-1.704l.72-.72a2 2 0 0 1 1.022-.546l.599-.12a2 2 0 0 0 1.569-1.57l.12-.598a2 2 0 0 1 .546-1.022l.72-.72a1.205 1.205 0 0 1 1.704 0l2.296 2.296a1.205 1.205 0 0 1 0 1.704l-6.02 6.02a1 1 0 1 0 3 3l.201-.201A7.4 7.4 0 0 0 21 9.93V7M6 21l-3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 17. HotelIcon — HotelLu */
export function HotelIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="16" height="20" x="4" y="2" rx="2" />
      <motion.path
        d="M10 22v-6.57M14 15.43V22m1-6a5 5 0 0 0-6 0"
        initial={false}
        style={pivot(12, 22)}
        animate={{ scaleY: active && !reduced ? 0.88 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M8 11h.01M12 11h.01M16 11h.01"
        initial={false}
        animate={{ opacity: active && !reduced ? 0.35 : 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.65, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M8 7h.01M12 7h.01M16 7h.01"
        initial={false}
        animate={{ opacity: active && !reduced ? 0.35 : 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: baseSec * 0.14, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 18. HousePlusIcon — HousePlusLu */
export function HousePlusIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12.35 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v2.35" />
      <motion.path
        d="M14.8 12.4a1 1 0 0 0-.8-.4h-4a1 1 0 0 0-1 1v8"
        initial={false}
        style={pivot(12, 21)}
        animate={{ scaleY: active && !reduced ? 0.88 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M15 18h6m-3-3v6"
        initial={false}
        style={pivot(18, 18)}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], scale: [1, 1.12, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 19. IdCardLanyardIcon — IdCardLanyardLu */
export function IdCardLanyardIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(12, 2)}
        animate={{ rotate: active && !reduced ? -10 : 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M13.5 8h-3M15 2l-1 2h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h3" />
        <path d="M16 22a4 4 0 0 0-8 0M9 2l3 6" />
        <circle cx="12" cy="15" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 20. ImageUpIcon — ImageUpLu */
export function ImageUpIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  const clipId = useId();

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <defs>
        <clipPath id={clipId}>
          <rect x="12" y="13" width="10" height="10" />
        </clipPath>
      </defs>
      <path d="M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21" />
      <motion.circle
        cx="9"
        cy="9"
        r="2"
        initial={false}
        style={pivot(9, 9)}
        animate={{ scale: active && !reduced ? 1.12 : 1 }}
        transition={easeOut}
      />
      <g clipPath={`url(#${clipId})`}>
        <motion.path
          d="m14 19.5l3-3l3 3M17 22v-5.5"
          initial={false}
          animate={
            active && !reduced
              ? { pathLength: [0.25, 1], y: -1.1 }
              : { pathLength: 1, y: 0 }
          }
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
      </g>
    </IconSvg>
  );
}

/* 21. IterationCcwIcon — IterationCcwLu */
export function IterationCcwIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M20 10a8 8 0 1 0-8 8h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      />
      <motion.path
        d="m16 14l4 4l-4 4"
        initial={false}
        style={pivot(18, 18)}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], scale: [1, 1.08, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec * 0.65, delay: baseSec * 0.22, ease: EASE_OUT_CURVE }
              : quick
        }
      />
    </IconSvg>
  );
}

/* 22. KayakIcon — KayakLu */
export function KayakIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M20.97 3.61a.45.45 0 0 0-.58-.58C10.2 6.6 6.6 10.2 3.03 20.39a.45.45 0 0 0 .58.58C13.8 17.4 17.4 13.8 20.97 3.61"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? -8 : 0 }}
        transition={easeOut}
      />
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 20 : 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M18 17a1 1 0 0 0-1 1v1a2 2 0 1 0 2-2zM6.707 6.707l10.586 10.586M7 5a2 2 0 1 0-2 2h1a1 1 0 0 0 1-1z" />
      </motion.g>
    </IconSvg>
  );
}

/* 23. LampCeilingIcon — LampCeilingLu */
export function LampCeilingIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(12, 2)}
        animate={{ rotate: active && !reduced ? 12 : 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12 2v5" />
        <path d="M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z" />
        <motion.path
          d="M14.829 15.998a3 3 0 1 1-5.658 0"
          initial={false}
          style={pivot(12, 16)}
          animate={{ scale: active && !reduced ? 1.12 : 1 }}
          transition={reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 24. LaptopIcon — LaptopLu */
export function LaptopIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M18 5a2 2 0 0 1 2 2v8.526H4V7a2 2 0 0 1 2-2z"
        initial={false}
        style={pivot(12, 15.5)}
        animate={{ scaleY: active && !reduced ? 0.84 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M20.054 15.987l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127z"
        initial={false}
        animate={{ y: active && !reduced ? 1.0 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 25. LayerArrowDownIcon — LayerArrowDownLu */
export function LayerArrowDownIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M22.017 10.005a1 1 0 0 0-.597-.916l-8.59-3.91a2 2 0 0 0-1.66.001L2.6 9.08a1 1 0 0 0-.02 1.831l5.093 2.316m14.344-3.222a1 1 0 0 1-.59.92l-5.077 2.308"
        initial={false}
        animate={{ y: active && !reduced ? -1.4 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M12 10v10M9 17l3 3l3-3"
        initial={false}
        animate={{ y: active && !reduced ? 2.6 : 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 26. LayoutArrowRightIcon — LayoutArrowRightLu */
export function LayoutArrowRightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.rect
        width="7"
        height="7"
        x="3"
        y="3"
        rx="1"
        initial={false}
        animate={{ x: active && !reduced ? 1.4 : 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="7"
        height="7"
        x="14"
        y="3"
        rx="1"
        initial={false}
        animate={{ x: active && !reduced ? 1.4 : 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.08, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M3 18h18m-3 3l3-3l-3-3"
        initial={false}
        animate={{ x: active && !reduced ? 2.4 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 27. LeafIcon — LeafLu */
export function LeafIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(3, 20)}
        animate={{ rotate: active && !reduced ? -12 : 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M11 20a10 10 0 0 0 10-10a25.9 25.9 0 0 0-1.04-7.281a1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20" />
        <path d="M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13" />
      </motion.g>
    </IconSvg>
  );
}

/* 28. LetterAIcon — LetterALu */
export function LetterAIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M4 20l7.55-15.712a.5.5 0 0 1 .9 0L20 20"
        initial={false}
        style={pivot(12, 20)}
        animate={{ scale: active && !reduced ? 1.07 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M17.117 14H6.883"
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 29. LetterJIcon — LetterJLu */
export function LetterJIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M17 4v11a5 5 0 0 1-10 0"
        initial={false}
        style={pivot(17, 4)}
        animate={{ rotate: active && !reduced ? -10 : 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 30. LetterRIcon — LetterRLu */
export function LetterRIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M6 12h8a4 4 0 0 0 0-8H7a1 1 0 0 0-1 1v15"
        initial={false}
        style={pivot(6, 12)}
        animate={{ x: active && !reduced ? -1.4 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="m10 12l8 8"
        initial={false}
        style={pivot(10, 12)}
        animate={{ rotate: active && !reduced ? -12 : 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 31. LetterYIcon — LetterYLu */
export function LetterYIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M6 4l6 8l6-8"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scaleX: active && !reduced ? 1.12 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M12 12v8"
        initial={false}
        style={pivot(12, 12)}
        animate={{ y: active && !reduced ? 1.6 : 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 32. LightbulbIcon — LightbulbLu */
export function LightbulbIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M15 14c.2-1 .7-1.7 1.5-2.5c1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5c.7.7 1.3 1.5 1.5 2.5"
        initial={false}
        style={pivot(12, 9)}
        animate={{
          scale: active && !reduced ? 1.09 : 1,
          y: active && !reduced ? -1.4 : 0,
        }}
        transition={easeOut}
      />
      <motion.path
        d="M9 18h6"
        initial={false}
        animate={{ opacity: active && !reduced ? 0.55 : 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M10 22h4"
        initial={false}
        animate={{ opacity: active && !reduced ? 0.55 : 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: baseSec * 0.08, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 33. LineSquiggleIcon — LineSquiggleLu */
export function LineSquiggleIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M7 3.5c5-2 7 2.5 3 4C1.5 10 2 15 5 16c5 2 9-10 14-7s.5 13.5-4 12c-5-2.5.5-11 6-2"
        initial={false}
        style={pivot(12, 12)}
        animate={{
          pathLength: active ? 1 : 0.999,
          scale: active && !reduced ? 1.08 : 1,
          x: active && !reduced ? 1.4 : 0,
        }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 34. ListCheckIcon — ListCheckLu */
export function ListCheckIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M16 5H3"
        initial={false}
        animate={{ x: active && !reduced ? 1.4 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M16 12H3"
        initial={false}
        animate={{ x: active && !reduced ? 1.4 : 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.08, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M11 19H3"
        initial={false}
        animate={{ x: active && !reduced ? 1.4 : 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.16, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="m15 18l2 2l4-4"
        initial={false}
        style={pivot(17, 20)}
        animate={{
          scale: active && !reduced ? 1.12 : 1,
          y: active && !reduced ? -1.4 : 0,
        }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 35. ListIndentDecreaseIcon — ListIndentDecreaseLu */
export function ListIndentDecreaseIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M21 5H11"
        initial={false}
        animate={{ x: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M21 12H11"
        initial={false}
        animate={{ x: active && !reduced ? -1.8 : 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.08, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M21 19H11"
        initial={false}
        animate={{ x: active && !reduced ? -1.8 : 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.16, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M7 8l-4 4l4 4"
        initial={false}
        animate={{ x: active && !reduced ? -2.2 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 36. ListSortDescendingIcon — ListSortDescendingLu */
export function ListSortDescendingIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M3 5h18"
        initial={false}
        animate={{ y: active && !reduced ? 2.0 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M15 12H3"
        initial={false}
        animate={{ x: active && !reduced ? 1.8 : 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.08, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M9 19H3"
        initial={false}
        animate={{ y: active && !reduced ? -2.0 : 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.16, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 37. LoaderIcon — LoaderLu */
export function LoaderIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M12 2v4m4.2 1.8l2.9-2.9M18 12h4m-5.8 4.2l2.9 2.9M12 18v4m-7.1-2.9l2.9-2.9M2 12h4M4.9 4.9l2.9 2.9"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 38. LollipopIcon — LollipopLu */
export function LollipopIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="m21 21l-4.3-4.3" />
      <motion.g
        initial={false}
        style={pivot(11, 11)}
        animate={{ rotate: active && !reduced ? 90 : 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      >
        <circle cx="11" cy="11" r="8" />
        <path d="M11 11a2 2 0 0 0 4 0a4 4 0 0 0-8 0a6 6 0 0 0 12 0" />
      </motion.g>
    </IconSvg>
  );
}

/* 39. MailMinusIcon — MailMinusLu */
export function MailMinusIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 15V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" />
      <motion.path
        d="m22 7l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"
        initial={false}
        style={pivot(12, 7)}
        animate={{ scaleY: active && !reduced ? 0.72 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M16 19h6"
        initial={false}
        style={pivot(19, 19)}
        animate={{
          scaleX: active && !reduced ? 1.12 : 1,
          x: active && !reduced ? 1.4 : 0,
        }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 40. MailsIcon — MailsLu */
export function MailsIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M17 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 1-1.732"
        initial={false}
        animate={{
          x: active && !reduced ? -1.4 : 0,
          y: active && !reduced ? 1.2 : 0,
        }}
        transition={easeOut}
      />
      <motion.g
        initial={false}
        animate={{
          x: active && !reduced ? 1.5 : 0,
          y: active && !reduced ? -1.4 : 0,
        }}
        transition={easeOut}
      >
        <rect width="15" height="12" x="7" y="3" rx="2" />
        <path d="M22 5.5l-6.419 4.179a2 2 0 0 1-2.162 0L7 5.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 41. MapPinMinusInsideIcon — MapPinMinusInsideLu */
export function MapPinMinusInsideIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(12, 22)}
        animate={{ y: active && !reduced ? -2.0 : 0 }}
        transition={easeOut}
      >
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
        <motion.path
          d="M9 10h6"
          initial={false}
          style={pivot(12, 10)}
          animate={{ scaleX: active && !reduced ? 0.72 : 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 42. MapPinXInsideIcon — MapPinXInsideLu */
export function MapPinXInsideIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(12, 22)}
        animate={{ y: active && !reduced ? -2.0 : 0 }}
        transition={easeOut}
      >
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
        <motion.path
          d="m14.5 7.5l-5 5m0-5l5 5"
          initial={false}
          style={pivot(12, 10)}
          animate={{ rotate: active && !reduced ? 90 : 0 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 43. MarginTopIcon — MarginTopLu */
export function MarginTopIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M3 3h18"
        initial={false}
        animate={{ y: active && !reduced ? 1.4 : 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="6"
        height="6"
        x="9"
        y="9"
        rx="1"
        initial={false}
        animate={{ y: active && !reduced ? 2.6 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 44. MemoryStickIcon — MemoryStickLu */
export function MemoryStickIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.6 : 0 }}
        transition={easeOut}
      >
        <rect width="20" height="10" x="2" y="6" rx="2" />
        <path d="M2 11h1.5M20.5 11H22" />
        <path d="M8 12v-2m4 2v-2m4 2v-2" />
      </motion.g>
      <motion.path
        d="M4 18v-2m4 2v-2m4 2v-2m4 2v-2m4 2v-2"
        initial={false}
        animate={{
          y: active && !reduced ? -1.6 : 0,
          opacity: active && !reduced ? 0.55 : 1,
        }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 45. MessageCircleMoreIcon — MessageCircleMoreLu */
export function MessageCircleMoreIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  const dots = [
    { d: "M8 12h.01", delay: 0 },
    { d: "M12 12h.01", delay: 0.1 },
    { d: "M16 12h.01", delay: 0.2 },
  ];

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719" />
      {dots.map((dot) => (
        <motion.path
          key={dot.d}
          d={dot.d}
          initial={false}
          animate={{ y: active && !reduced ? -1.8 : 0 }}
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.72,
                  delay: baseSec * dot.delay,
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      ))}
    </IconSvg>
  );
}

/* 46. MessageSquareCodeIcon — MessageSquareCodeLu */
export function MessageSquareCodeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
      <motion.path
        d="m10 8l-3 3l3 3"
        initial={false}
        animate={{ x: active && !reduced ? -1.6 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="m14 14l3-3l-3-3"
        initial={false}
        animate={{ x: active && !reduced ? 1.6 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 47. MessageSquareMoreIcon — MessageSquareMoreLu */
export function MessageSquareMoreIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  const dots = [
    { d: "M8 11h.01", delay: 0 },
    { d: "M12 11h.01", delay: 0.1 },
    { d: "M16 11h.01", delay: 0.2 },
  ];

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
      {dots.map((dot) => (
        <motion.path
          key={dot.d}
          d={dot.d}
          initial={false}
          animate={{ y: active && !reduced ? -1.8 : 0 }}
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.72,
                  delay: baseSec * dot.delay,
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      ))}
    </IconSvg>
  );
}

/* 48. MessagesCircleIcon — MessagesCircleLu */
export function MessagesCircleIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M19.95 10.05a7 7 0 0 1 1.412 7.872a1 1 0 0 0-.058.787l.675 2.089a1 1 0 0 1-1.236 1.168l-2.155-.631a1 1 0 0 0-.745.06a7 7 0 0 1-7.793-1.445"
        initial={false}
        animate={{
          x: active && !reduced ? 1.5 : 0,
          y: active && !reduced ? 1.2 : 0,
        }}
        transition={easeOut}
      />
      <motion.path
        d="M2.696 12.758a1 1 0 0 0-.058-.785a7 7 0 1 1 3.518 3.473a1 1 0 0 0-.744-.061l-2.155.63a1 1 0 0 1-1.236-1.167z"
        initial={false}
        animate={{
          x: active && !reduced ? -1.4 : 0,
          y: active && !reduced ? -1.2 : 0,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 49. MilestoneIcon — MilestoneLu */
export function MilestoneIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 13v8m0-18v3" />
      <motion.path
        d="M18.172 6a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z"
        initial={false}
        style={pivot(12, 9.5)}
        animate={{
          x: active && !reduced ? 1.6 : 0,
          rotate: active && !reduced ? -8 : 0,
        }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 50. MonitorCheckIcon — MonitorCheckLu */
export function MonitorCheckIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M12 17v4m-4 0h8" />
      <motion.path
        d="m9 10l2 2l4-4"
        initial={false}
        style={pivot(12, 10)}
        animate={{
          scale: active && !reduced ? 1.12 : 1,
          y: active && !reduced ? -1.4 : 0,
        }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

export const ANIMATED_BATCH_2C_ITEMS = [
  {
    id: "folders",
    label: "Folders",
    componentName: "FoldersIcon",
    motionSpec: "Front and back folders separate diagonally",
    category: "Extended C",
    Icon: FoldersIcon,
  },
  {
    id: "fuel",
    label: "Fuel",
    componentName: "FuelIcon",
    motionSpec: "Nozzle hose lifts slightly while gauge line shifts down",
    category: "Extended C",
    Icon: FuelIcon,
  },
  {
    id: "gallery-vertical",
    label: "Gallery Vertical",
    componentName: "GalleryVerticalIcon",
    motionSpec: "Center frame expands as top and bottom bars part",
    category: "Extended C",
    Icon: GalleryVerticalIcon,
  },
  {
    id: "gem",
    label: "Gem",
    componentName: "GemIcon",
    motionSpec: "Gem lifts slightly with crisp facet emphasis",
    category: "Extended C",
    Icon: GemIcon,
  },
  {
    id: "git-compare",
    label: "Git Compare",
    componentName: "GitCompareIcon",
    motionSpec: "Branches nudge apart as commit nodes enlarge slightly",
    category: "Extended C",
    Icon: GitCompareIcon,
  },
  {
    id: "git-pull-request-create-arrow",
    label: "Git PR Create Arrow",
    componentName: "GitPullRequestCreateArrowIcon",
    motionSpec: "Arrow shifts left while plus rotates 90 degrees",
    category: "Extended C",
    Icon: GitPullRequestCreateArrowIcon,
  },
  {
    id: "globe-code",
    label: "Globe Code",
    componentName: "GlobeCodeIcon",
    motionSpec: "Globe rotates slightly as code brackets spread outward",
    category: "Extended C",
    Icon: GlobeCodeIcon,
  },
  {
    id: "graduation-cap",
    label: "Graduation Cap",
    componentName: "GraduationCapIcon",
    motionSpec: "Mortarboard lifts and tilts while tassel swings",
    category: "Extended C",
    Icon: GraduationCapIcon,
  },
  {
    id: "grid-2x2-plus",
    label: "Grid 2x2 Plus",
    componentName: "Grid2x2PlusIcon",
    motionSpec: "Plus rotates 90 degrees as grid settles gently",
    category: "Extended C",
    Icon: Grid2x2PlusIcon,
  },
  {
    id: "grip-horizontal",
    label: "Grip Horizontal",
    componentName: "GripHorizontalIcon",
    motionSpec: "Top and bottom dot rows part with staggered travel",
    category: "Extended C",
    Icon: GripHorizontalIcon,
  },
  {
    id: "hammer-ball-peen",
    label: "Hammer Ball Peen",
    componentName: "HammerBallPeenIcon",
    motionSpec: "Hammer pivots back cleanly from its handle end",
    category: "Extended C",
    Icon: HammerBallPeenIcon,
  },
  {
    id: "hand-metal",
    label: "Hand Metal",
    componentName: "HandMetalIcon",
    motionSpec: "Hand tilts up from the wrist in a crisp nod",
    category: "Extended C",
    Icon: HandMetalIcon,
  },
  {
    id: "hard-hat",
    label: "Hard Hat",
    componentName: "HardHatIcon",
    motionSpec: "Helmet dome lifts slightly above the grounded brim",
    category: "Extended C",
    Icon: HardHatIcon,
  },
  {
    id: "heading-4",
    label: "Heading 4",
    componentName: "Heading4Icon",
    motionSpec: "Digit lifts into emphasis as H shifts subtly left",
    category: "Extended C",
    Icon: Heading4Icon,
  },
  {
    id: "heart-off",
    label: "Heart Off",
    componentName: "HeartOffIcon",
    motionSpec: "Heart recedes softly behind the diagonal slash",
    category: "Extended C",
    Icon: HeartOffIcon,
  },
  {
    id: "hiking-stick",
    label: "Hiking Stick",
    componentName: "HikingStickIcon",
    motionSpec: "Stick tilts forward from its planted bottom tip",
    category: "Extended C",
    Icon: HikingStickIcon,
  },
  {
    id: "hotel",
    label: "Hotel",
    componentName: "HotelIcon",
    motionSpec: "Entrance doors settle as window rows blink calmly",
    category: "Extended C",
    Icon: HotelIcon,
  },
  {
    id: "house-plus",
    label: "House Plus",
    componentName: "HousePlusIcon",
    motionSpec: "Plus rotates 90 degrees as the doorway settles",
    category: "Extended C",
    Icon: HousePlusIcon,
  },
  {
    id: "id-card-lanyard",
    label: "ID Card Lanyard",
    componentName: "IdCardLanyardIcon",
    motionSpec: "Badge swings gently from its top lanyard anchor",
    category: "Extended C",
    Icon: IdCardLanyardIcon,
  },
  {
    id: "image-up",
    label: "Image Up",
    componentName: "ImageUpIcon",
    motionSpec: "Upload arrow rises cleanly inside its clipped region",
    category: "Extended C",
    Icon: ImageUpIcon,
  },
  {
    id: "iteration-ccw",
    label: "Iteration CCW",
    componentName: "IterationCcwIcon",
    motionSpec: "Arc rotates counter-clockwise as arrow advances right",
    category: "Extended C",
    Icon: IterationCcwIcon,
  },
  {
    id: "kayak",
    label: "Kayak",
    componentName: "KayakIcon",
    motionSpec: "Paddle rotates across the gently tilting hull",
    category: "Extended C",
    Icon: KayakIcon,
  },
  {
    id: "lamp-ceiling",
    label: "Lamp Ceiling",
    componentName: "LampCeilingIcon",
    motionSpec: "Shade sways from ceiling mount as bulb pulses subtly",
    category: "Extended C",
    Icon: LampCeilingIcon,
  },
  {
    id: "laptop",
    label: "Laptop",
    componentName: "LaptopIcon",
    motionSpec: "Lid folds gently toward its anchored base hinge",
    category: "Extended C",
    Icon: LaptopIcon,
  },
  {
    id: "layer-arrow-down",
    label: "Layer Arrow Down",
    componentName: "LayerArrowDownIcon",
    motionSpec: "Top layer lifts slightly while arrow presses downward",
    category: "Extended C",
    Icon: LayerArrowDownIcon,
  },
  {
    id: "layout-arrow-right",
    label: "Layout Arrow Right",
    componentName: "LayoutArrowRightIcon",
    motionSpec: "Tiles and arrow slide right in causal sequence",
    category: "Extended C",
    Icon: LayoutArrowRightIcon,
  },
  {
    id: "leaf",
    label: "Leaf",
    componentName: "LeafIcon",
    motionSpec: "Leaf sways softly from its lower stem anchor",
    category: "Extended C",
    Icon: LeafIcon,
  },
  {
    id: "letter-a",
    label: "Letter A",
    componentName: "LetterAIcon",
    motionSpec: "Crossbar lifts subtly as the frame gains emphasis",
    category: "Extended C",
    Icon: LetterAIcon,
  },
  {
    id: "letter-j",
    label: "Letter J",
    componentName: "LetterJIcon",
    motionSpec: "Hook swings softly from its top anchor point",
    category: "Extended C",
    Icon: LetterJIcon,
  },
  {
    id: "letter-r",
    label: "Letter R",
    componentName: "LetterRIcon",
    motionSpec: "Diagonal leg steps outward while stem steadies",
    category: "Extended C",
    Icon: LetterRIcon,
  },
  {
    id: "letter-y",
    label: "Letter Y",
    componentName: "LetterYIcon",
    motionSpec: "Upper arms widen slightly as stem settles down",
    category: "Extended C",
    Icon: LetterYIcon,
  },
  {
    id: "lightbulb",
    label: "Lightbulb",
    componentName: "LightbulbIcon",
    motionSpec: "Bulb expands gently while base rings soften",
    category: "Extended C",
    Icon: LightbulbIcon,
  },
  {
    id: "line-squiggle",
    label: "Line Squiggle",
    componentName: "LineSquiggleIcon",
    motionSpec: "Wavy stroke shifts right with subtle expansion",
    category: "Extended C",
    Icon: LineSquiggleIcon,
  },
  {
    id: "list-check",
    label: "List Check",
    componentName: "ListCheckIcon",
    motionSpec: "Lines stagger right as checkmark enlarges cleanly",
    category: "Extended C",
    Icon: ListCheckIcon,
  },
  {
    id: "list-indent-decrease",
    label: "List Indent Decrease",
    componentName: "ListIndentDecreaseIcon",
    motionSpec: "Arrow and lines slide left in staggered sequence",
    category: "Extended C",
    Icon: ListIndentDecreaseIcon,
  },
  {
    id: "list-sort-descending",
    label: "List Sort Descending",
    componentName: "ListSortDescendingIcon",
    motionSpec: "Top and bottom bars cross toward sorted order",
    category: "Extended C",
    Icon: ListSortDescendingIcon,
  },
  {
    id: "loader",
    label: "Loader",
    componentName: "LoaderIcon",
    motionSpec: "Spokes advance one crisp 45-degree detent",
    category: "Extended C",
    Icon: LoaderIcon,
  },
  {
    id: "lollipop",
    label: "Lollipop",
    componentName: "LollipopIcon",
    motionSpec: "Swirl head turns one smooth 90-degree detent",
    category: "Extended C",
    Icon: LollipopIcon,
  },
  {
    id: "mail-minus",
    label: "Mail Minus",
    componentName: "MailMinusIcon",
    motionSpec: "Flap lifts subtly as the minus stroke steadies",
    category: "Extended C",
    Icon: MailMinusIcon,
  },
  {
    id: "mails",
    label: "Mails",
    componentName: "MailsIcon",
    motionSpec: "Front and back envelopes separate cleanly",
    category: "Extended C",
    Icon: MailsIcon,
  },
  {
    id: "map-pin-minus-inside",
    label: "Map Pin Minus Inside",
    componentName: "MapPinMinusInsideIcon",
    motionSpec: "Pin lifts off its point while minus contracts",
    category: "Extended C",
    Icon: MapPinMinusInsideIcon,
  },
  {
    id: "map-pin-x-inside",
    label: "Map Pin X Inside",
    componentName: "MapPinXInsideIcon",
    motionSpec: "Pin lifts off its point as X rotates 90 degrees",
    category: "Extended C",
    Icon: MapPinXInsideIcon,
  },
  {
    id: "margin-top",
    label: "Margin Top",
    componentName: "MarginTopIcon",
    motionSpec: "Content block slides down away from the top rule",
    category: "Extended C",
    Icon: MarginTopIcon,
  },
  {
    id: "memory-stick",
    label: "Memory Stick",
    componentName: "MemoryStickIcon",
    motionSpec: "Module lifts cleanly from its contact pins",
    category: "Extended C",
    Icon: MemoryStickIcon,
  },
  {
    id: "message-circle-more",
    label: "Message Circle More",
    componentName: "MessageCircleMoreIcon",
    motionSpec: "Typing dots ripple upward in left-to-right sequence",
    category: "Extended C",
    Icon: MessageCircleMoreIcon,
  },
  {
    id: "message-square-code",
    label: "Message Square Code",
    componentName: "MessageSquareCodeIcon",
    motionSpec: "Code brackets slide outward inside the bubble",
    category: "Extended C",
    Icon: MessageSquareCodeIcon,
  },
  {
    id: "message-square-more",
    label: "Message Square More",
    componentName: "MessageSquareMoreIcon",
    motionSpec: "Typing dots ripple upward in left-to-right sequence",
    category: "Extended C",
    Icon: MessageSquareMoreIcon,
  },
  {
    id: "messages-circle",
    label: "Messages Circle",
    componentName: "MessagesCircleIcon",
    motionSpec: "Paired chat bubbles separate softly outward",
    category: "Extended C",
    Icon: MessagesCircleIcon,
  },
  {
    id: "milestone",
    label: "Milestone",
    componentName: "MilestoneIcon",
    motionSpec: "Signpost arrow shifts right and tilts on its pole",
    category: "Extended C",
    Icon: MilestoneIcon,
  },
  {
    id: "monitor-check",
    label: "Monitor Check",
    componentName: "MonitorCheckIcon",
    motionSpec: "Checkmark lifts into crisp emphasis on the screen",
    category: "Extended C",
    Icon: MonitorCheckIcon,
  },
];
