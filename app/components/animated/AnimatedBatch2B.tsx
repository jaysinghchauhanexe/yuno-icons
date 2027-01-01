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

export interface AnimatedBatch2BItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Extended B";
  Icon: ComponentType<AnimatedIconProps>;
}

/* 1. Cigarette — CigaretteLu */
export function CigaretteIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  const wispTransition = (offset: number) =>
    reduced
      ? INSTANT
      : {
          duration: baseSec,
          delay: active ? baseSec * offset : 0,
          ease: EASE_OUT_CURVE,
        };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M17 12H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h14" />
      <path d="M21 16a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
      <path d="M7 12v4" />
      <motion.path
        d="M18 8c0-2.5-2-2.5-2-5"
        initial={false}
        animate={
          active && !reduced
            ? { y: -2.2, pathLength: [0.35, 1] }
            : { y: 0, pathLength: 1 }
        }
        transition={wispTransition(0)}
      />
      <motion.path
        d="M22 8c0-2.5-2-2.5-2-5"
        initial={false}
        animate={
          active && !reduced
            ? { y: -2.2, pathLength: [0.35, 1] }
            : { y: 0, pathLength: 1 }
        }
        transition={wispTransition(0.14)}
      />
    </IconSvg>
  );
}

/* 2. CircleArrowLeft — CircleArrowLeftLu */
export function CircleArrowLeftIcon({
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
        r="10"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 1.06 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="m12 8l-4 4l4 4m4-4H8"
        initial={false}
        animate={{ x: active && !reduced ? -2.2 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 3. CircleChevronLeft — CircleChevronLeftLu */
export function CircleChevronLeftIcon({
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
        r="10"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 1.06 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="m14 16l-4-4l4-4"
        initial={false}
        animate={{ x: active && !reduced ? -2.2 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 4. CircleDashedCheck — CircleDashedCheckLu */
export function CircleDashedCheckIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, quick } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M10.1 2.182a10 10 0 0 1 3.8 0M13.9 21.818a10 10 0 0 1 -3.8 0M17.609 3.721a10 10 0 0 1 2.69 2.7M2.182 13.9a10 10 0 0 1 0 -3.8M20.279 17.609a10 10 0 0 1 -2.7 2.69M21.818 10.1a10 10 0 0 1 0 3.8M3.721 6.391a10 10 0 0 1 2.7 -2.69M6.391 20.279a10 10 0 0 1 -2.69 -2.7"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M16 9l-5.5 5.5L8 12"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 5. CircleEuro — CircleEuroLu */
export function CircleEuroIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.circle
        cx="12"
        cy="12"
        r="10"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 1.06 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M15 9.4a4 4 0 1 0 0 5.2"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M7 12h5"
        initial={false}
        animate={{ x: active && !reduced ? 1.5 : 0 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 6. CircleLetterC — CircleLetterCLu */
export function CircleLetterCIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.circle
        cx="12"
        cy="12"
        r="10"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 1.06 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M15 9.354a4 4 0 1 0 0 5.292"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 7. CircleLetterJ — CircleLetterJLu */
export function CircleLetterJIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.circle
        cx="12"
        cy="12"
        r="10"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 1.06 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M14 8v5.5a1 1 0 0 1-5 0V13"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 8. CircleLetterQ — CircleLetterQLu */
export function CircleLetterQIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <motion.circle
        cx="12"
        cy="12"
        r="4"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 1.09 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="m16 16l-2.5-2.5"
        initial={false}
        animate={{
          x: active && !reduced ? 1.4 : 0,
          y: active && !reduced ? 1.4 : 0,
        }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 9. CircleLetterY — CircleLetterYLu */
export function CircleLetterYIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.circle
        cx="12"
        cy="12"
        r="10"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 1.06 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="m9 8l3 4l3-4m-3 4v4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 10. CirclePile — CirclePileLu */
export function CirclePileIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  const dotTransition = (offset: number) =>
    reduced
      ? INSTANT
      : {
          duration: baseSec * 0.78,
          delay: active ? baseSec * offset : 0,
          ease: EASE_OUT_CURVE,
        };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.circle
        cx="4"
        cy="19"
        r="2"
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={dotTransition(0)}
      />
      <motion.circle
        cx="12"
        cy="19"
        r="2"
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={dotTransition(0.06)}
      />
      <motion.circle
        cx="20"
        cy="19"
        r="2"
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={dotTransition(0.12)}
      />
      <motion.circle
        cx="8"
        cy="12"
        r="2"
        initial={false}
        animate={{ y: active && !reduced ? -2.0 : 0 }}
        transition={dotTransition(0.16)}
      />
      <motion.circle
        cx="16"
        cy="12"
        r="2"
        initial={false}
        animate={{ y: active && !reduced ? -2.0 : 0 }}
        transition={dotTransition(0.22)}
      />
      <motion.circle
        cx="12"
        cy="5"
        r="2"
        initial={false}
        animate={{ y: active && !reduced ? -2.4 : 0 }}
        transition={dotTransition(0.28)}
      />
    </IconSvg>
  );
}

/* 11. CircleSmallOff — CircleSmallOffLu */
export function CircleSmallOffIcon({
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
        d="M11.666 6.01A6 6 0 0 1 18 12m-1.757 4.243a6 6 0 0 1-8.486-8.486"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 0.92 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 12. CirclesSmall — CirclesSmallLu */
export function CirclesSmallIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M13.563 18.896a6 6 0 1 1-8.459-8.459"
        initial={false}
        animate={{
          x: active && !reduced ? -1.5 : 0,
          y: active && !reduced ? 1.5 : 0,
        }}
        transition={easeInOut}
      />
      <motion.circle
        cx="15"
        cy="9"
        r="6"
        initial={false}
        animate={{
          x: active && !reduced ? 1.5 : 0,
          y: active && !reduced ? -1.5 : 0,
        }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 13. ClipboardCopy — ClipboardCopyLu */
export function ClipboardCopyIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M16 4h2a2 2 0 0 1 2 2v4" />
      <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
      <rect width="8" height="4" x="8" y="2" rx="1" />
      <motion.path
        d="m15 11l-3 3l3 3m5-3h-8"
        initial={false}
        animate={{ x: active && !reduced ? -2.2 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 14. ClipboardX — ClipboardXLu */
export function ClipboardXIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <motion.path
        d="m14.5 11.5l-5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="m9.5 11.5l5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.14 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 15. Clock5 — Clock5Lu */
export function Clock5Icon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M12 6v6l2 4"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 30 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 16. ClockArrowUp — ClockArrowUpLu */
export function ClockArrowUpIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21.92 13.265a10 10 0 1 0-8.073 8.565" />
      <motion.path
        d="M12 6v6l2.229 1.114"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 20 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M18 15v6m3-3l-3-3l-3 3"
        initial={false}
        animate={{ y: active && !reduced ? -2.4 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 17. CloudBackup — CloudBackupLu */
export function CloudBackupIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M21 15.251A4.5 4.5 0 0 0 17.5 8h-1.79A7 7 0 1 0 3 13.607" />
      <motion.g
        initial={false}
        style={pivot(12, 16)}
        animate={{ rotate: active && !reduced ? -90 : 0 }}
        transition={easeInOut}
      >
        <path d="M7 11v4h4" />
        <path d="M8 19a5 5 0 0 0 9-3a4.5 4.5 0 0 0-4.5-4.5a4.82 4.82 0 0 0-3.41 1.41L7 15" />
      </motion.g>
    </IconSvg>
  );
}

/* 18. CloudLightning — CloudLightningLu */
export function CloudLightningIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"
        initial={false}
        animate={{ y: active && !reduced ? -1.4 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="m13 12l-3 5h4l-3 5"
        initial={false}
        animate={
          active && !reduced
            ? { y: 1.6, pathLength: [0, 1] }
            : { y: 0, pathLength: 1 }
        }
        transition={quick}
      />
    </IconSvg>
  );
}

/* 19. CloudSync — CloudSyncLu */
export function CloudSyncIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M20.996 15.251A4.5 4.5 0 0 0 17.495 8h-1.79a7 7 0 1 0-12.709 5.607" />
      <motion.g
        initial={false}
        style={pivot(12, 16)}
        animate={{ rotate: active && !reduced ? 90 : 0 }}
        transition={easeInOut}
      >
        <path d="m17 18l-1.535 1.605a5 5 0 0 1-8-1.5" />
        <path d="M17 22v-4h-4" />
        <path d="M7 10v4h4" />
        <path d="m7 14l1.535-1.605a5 5 0 0 1 8 1.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 20. Columns2PlusRight — Columns2PlusRightLu */
export function Columns2PlusRightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M12 3v18M21 5.536V5a2 2 0 0 0 -2 -2H5a2 2 0 0 0 -2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2 -2v-.535" />
      <motion.path
        d="M16 12h6m-3 3V9"
        initial={false}
        style={pivot(19, 12)}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], scale: [1, 1.1, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 21. Cone — ConeLu */
export function ConeIcon({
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
        style={pivot(12, 19)}
        animate={{ rotate: active && !reduced ? 10 : 0 }}
        transition={easeInOut}
      >
        <path d="m20.9 18.55l-8-15.98a1 1 0 0 0-1.8 0l-8 15.98" />
        <ellipse cx="12" cy="19" rx="9" ry="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 22. CopyCheck — CopyCheckLu */
export function CopyCheckIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"
        initial={false}
        animate={{
          x: active && !reduced ? -1.5 : 0,
          y: active && !reduced ? -1.5 : 0,
        }}
        transition={easeOut}
      />
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <motion.path
        d="m12 15l2 2l4-4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 23. CornerLeftUp — CornerLeftUpLu */
export function CornerLeftUpIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M20 20h-7a4 4 0 0 1-4-4V4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
      <motion.path
        d="M14 9L9 4L4 9"
        initial={false}
        animate={{ y: active && !reduced ? -2.4 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 24. CreditCardPlus — CreditCardPlusLu */
export function CreditCardPlusIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M22 11.354V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8.536M22 10H2m4 4h2" />
      <motion.path
        d="M16 17h6m-3-3v6"
        initial={false}
        style={pivot(19, 17)}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], scale: [1, 1.12, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 25. Cupcake — CupcakeLu */
export function CupcakeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 22v-9m4.5 9l1.5-9m4 0a1 1 0 0 1 .919 1.394l-2.74 6.394A2 2 0 0 1 17.34 22H6.659a2 2 0 0 1-1.838-1.212l-2.74-6.394A1 1 0 0 1 3 13zM8.5 22L7 13" />
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.4 : 0 }}
        transition={easeOut}
      >
        <path d="M14 4h1a3 3 0 0 1 3 3l-.004.125A4 4 0 0 1 21 11v2" />
        <path d="M3 13v-2a4 4 0 0 1 3.003-3.875L6 7a3 3 0 0 1 3-3h1" />
      </motion.g>
      <motion.circle
        cx="12"
        cy="4"
        r="2"
        initial={false}
        animate={{ y: active && !reduced ? -2.2 : 0 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 26. DatabaseCog — DatabaseCogLu */
export function DatabaseCogIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M21 10.5V5M3 12a9 3 0 0 0 7.599 2.963" />
      <path d="M3 5v14a9 3 0 0 0 8.148 2.987" />
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <motion.g
        initial={false}
        style={pivot(18, 18)}
        animate={active && !reduced ? { scale: [1, 1.1, 1] } : { scale: 1 }}
        transition={easeInOut}
      >
        <path d="m14.305 19.53l.923-.382m0-2.296l-.923-.383m2.547-1.241l-.383-.923m.383 6.467l-.383.924m2.679-6.468l.383-.923m-.001 7.391l-.382-.924m1.624-3.92l.924-.383m-.924 2.679l.924.383" />
        <circle cx="18" cy="18" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 27. DecimalsArrowRight — DecimalsArrowRightLu */
export function DecimalsArrowRightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 11h.01" />
      <rect width="5" height="8" x="15" y="3" rx="2.5" />
      <rect width="5" height="8" x="6" y="3" rx="2.5" />
      <motion.path
        d="M10 18h10m-3 3l3-3l-3-3"
        initial={false}
        animate={{ x: active && !reduced ? 2.4 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 28. DiamondMinus — DiamondMinusLu */
export function DiamondMinusIcon({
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
        d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 1.06 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M8 12h8"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scaleX: active && !reduced ? 0.65 : 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 29. Dice6 — Dice6Lu */
export function Dice6Icon({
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
        animate={{ rotate: active && !reduced ? 18 : 0 }}
        transition={easeInOut}
      >
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
        <path d="M16 8h.01M16 12h.01M16 16h.01M8 8h.01M8 12h.01M8 16h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 30. Divide — DivideLu */
export function DivideIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.circle
        cx="12"
        cy="6"
        r="1"
        initial={false}
        animate={{ y: active && !reduced ? -2.0 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M5 12h14"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scaleX: active && !reduced ? 0.78 : 1 }}
        transition={easeOut}
      />
      <motion.circle
        cx="12"
        cy="18"
        r="1"
        initial={false}
        animate={{ y: active && !reduced ? 2.0 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 31. DoorClosed — DoorClosedLu */
export function DoorClosedIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M2 21h20" />
      <motion.g
        initial={false}
        style={pivot(5, 12)}
        animate={{ scaleX: active && !reduced ? 0.84 : 1 }}
        transition={easeInOut}
      >
        <path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" />
        <path d="M9 12h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 32. Drama — DramaLu */
export function DramaIcon({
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
        style={pivot(16, 10)}
        animate={{ rotate: active && !reduced ? 9 : 0 }}
        transition={easeInOut}
      >
        <path d="M14 6h.01M18 6h.01M22 5c0 9-4 12-6 12s-6-3-6-12q0-3 6-3c6 0 6 1 6 3" />
        <path d="M17.4 9.9c-.8.8-2 .8-2.8 0" />
      </motion.g>
      <motion.g
        initial={false}
        style={pivot(8, 14)}
        animate={{ rotate: active && !reduced ? -9 : 0 }}
        transition={easeInOut}
      >
        <path d="M10 11h.01M6.5 13.1h.01" />
        <path d="M10.1 7.1C9 7.2 7.7 7.7 6 8.6c-3.5 2-4.7 3.9-3.7 5.6c4.5 7.8 9.5 8.4 11.2 7.4c.9-.5 1.9-2.1 1.9-4.7" />
        <path d="M9.1 16.5c.3-1.1 1.4-1.7 2.4-1.4" />
      </motion.g>
    </IconSvg>
  );
}

/* 33. Duck — DuckLu */
export function DuckIcon({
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
        style={pivot(12, 16)}
        animate={{
          x: active && !reduced ? 1.5 : 0,
          y: active && !reduced ? 1.4 : 0,
          rotate: active && !reduced ? -8 : 0,
        }}
        transition={easeInOut}
      >
        <path d="M14 7.5h.01M17.744 6H20a2 2 0 0 1 0 4h-2.758" />
        <path d="M9 18H7a5 5 0 0 1-5-5a1 1 0 0 1 1-1h7.5a.5.5 0 0 0 .3-.9a4.5 4.5 0 1 1 5.117.197A4.75 4.75 0 0 1 20 16a8 6 0 0 1-15.87 1.1" />
      </motion.g>
    </IconSvg>
  );
}

/* 34. Eclipse — EclipseLu */
export function EclipseIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M12 2a7 7 0 1 0 10 10"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 20 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 35. Ellipse — EllipseLu */
export function EllipseIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="6"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 18 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 36. Euro — EuroLu */
export function EuroIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  const barTransition = (offset: number) =>
    reduced
      ? INSTANT
      : {
          duration: baseSec * 0.78,
          delay: active ? baseSec * offset : 0,
          ease: EASE_OUT_CURVE,
        };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8c2 0 3.8-.8 5.2-2" />
      <motion.path
        d="M4 10h12"
        initial={false}
        animate={{ x: active && !reduced ? 1.8 : 0 }}
        transition={barTransition(0)}
      />
      <motion.path
        d="M4 14h9"
        initial={false}
        animate={{ x: active && !reduced ? 1.8 : 0 }}
        transition={barTransition(0.1)}
      />
    </IconSvg>
  );
}

/* 37. FaceGrinning — FaceGrinningLu */
export function FaceGrinningIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M15 10V9"
        initial={false}
        style={pivot(15, 9.5)}
        animate={{ scaleY: active && !reduced ? 0.25 : 1 }}
        transition={quick}
      />
      <motion.path
        d="M9 10V9"
        initial={false}
        style={pivot(9, 9.5)}
        animate={{ scaleY: active && !reduced ? 0.25 : 1 }}
        transition={quick}
      />
      <motion.path
        d="M7.084 14.302a5.12 5.12 0 0 0 9.833 0a.24.24 0 0 0-.235-.302H7.32a.24.24 0 0 0-.235.302"
        initial={false}
        style={pivot(12, 15)}
        animate={{ scale: active && !reduced ? 1.09 : 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 38. Fence — FenceLu */
export function FenceIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  const railTransition = (offset: number) =>
    reduced
      ? INSTANT
      : {
          duration: baseSec * 0.78,
          delay: active ? baseSec * offset : 0,
          ease: EASE_OUT_CURVE,
        };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M4 3L2 5v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Zm8 0l-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Zm8 0l-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z" />
      <motion.path
        d="M6 8h4M6 18h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={railTransition(0)}
      />
      <motion.path
        d="M14 8h4M14 18h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={railTransition(0.14)}
      />
    </IconSvg>
  );
}

/* 39. FileChartColumn — FileChartColumnLu */
export function FileChartColumnIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  const barTransition = (offset: number) =>
    reduced
      ? INSTANT
      : {
          duration: baseSec * 0.88,
          delay: active ? baseSec * offset : 0,
          ease: EASE_OUT_CURVE,
        };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M8 18v-1"
        initial={false}
        style={pivot(8, 18)}
        animate={active && !reduced ? { scaleY: [0.15, 2.6, 1] } : { scaleY: 1 }}
        transition={barTransition(0)}
      />
      <motion.path
        d="M12 18v-6"
        initial={false}
        style={pivot(12, 18)}
        animate={active && !reduced ? { scaleY: [0.15, 0.55, 1] } : { scaleY: 1 }}
        transition={barTransition(0.1)}
      />
      <motion.path
        d="M16 18v-3"
        initial={false}
        style={pivot(16, 18)}
        animate={active && !reduced ? { scaleY: [0.15, 1.5, 1] } : { scaleY: 1 }}
        transition={barTransition(0.2)}
      />
    </IconSvg>
  );
}

/* 40. FileDatabase — FileDatabaseLu */
export function FileDatabaseIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path d="M4 6.3V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-2.43" />
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M12 12v8a5 5 0 0 1-10 0v-8" />
        <path d="M12 16a5 5 0 0 1-10 0" />
        <ellipse cx="7" cy="12" rx="5" ry="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 41. FileKey — FileKeyLu */
export function FileKeyIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path d="M9.65 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v4" />
      <motion.g
        initial={false}
        style={pivot(4, 20)}
        animate={{ rotate: active && !reduced ? -16 : 0 }}
        transition={easeInOut}
      >
        <path d="M4 12v6m0-4h2" />
        <circle cx="4" cy="20" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 42. FilePenLine — FilePenLineLu */
export function FilePenLineIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path d="M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516" />
      <motion.path
        d="M8 18h1"
        initial={false}
        style={pivot(8, 18)}
        animate={{ scaleX: active && !reduced ? 2.2 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.3, 1], x: 0.9, y: -0.9 }
            : { pathLength: 1, x: 0, y: 0 }
        }
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 43. FileSpreadsheet — FileSpreadsheetLu */
export function FileSpreadsheetIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  const cellTransition = (offset: number) =>
    reduced
      ? INSTANT
      : {
          duration: baseSec * 0.72,
          delay: active ? baseSec * offset : 0,
          ease: EASE_OUT_CURVE,
        };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M8 13h2m4 0h2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={cellTransition(0)}
      />
      <motion.path
        d="M8 17h2m4 0h2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={cellTransition(0.14)}
      />
    </IconSvg>
  );
}

/* 44. FileVideoCamera — FileVideoCameraLu */
export function FileVideoCameraIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 12V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.g
        initial={false}
        style={pivot(6.5, 19)}
        animate={{
          rotate: active && !reduced ? -10 : 0,
          y: active && !reduced ? -1.4 : 0,
        }}
        transition={easeOut}
      >
        <path d="M10 17.843l3.033-1.755a.64.64 0 0 1 .967.56v4.704a.65.65 0 0 1-.967.56L10 20.157" />
        <rect width="7" height="6" x="3" y="16" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 45. FishingHook — FishingHookLu */
export function FishingHookIcon({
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
        style={pivot(22, 7)}
        animate={{ rotate: active && !reduced ? -14 : 0 }}
        transition={easeInOut}
      >
        <path d="m17.586 11.414l-5.93 5.93a1 1 0 0 1-8-8l3.137-3.137a.707.707 0 0 1 1.207.5V10m12.414-1.414L22 7" />
        <circle cx="19" cy="10" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 46. FlaskConical — FlaskConicalLu */
export function FlaskConicalIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(12, 22)}
        animate={{ rotate: active && !reduced ? -12 : 0 }}
        transition={easeInOut}
      >
        <path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2M8.5 2h7" />
        <motion.path
          d="M6.453 15h11.094"
          initial={false}
          style={pivot(12, 15)}
          animate={{ rotate: active && !reduced ? 11 : 0 }}
          transition={easeInOut}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 47. FolderBox — FolderBoxLu */
export function FolderBoxIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M8.25 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v.95" />
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -2.0 : 0 }}
        transition={easeOut}
      >
        <path d="M12.264 13.752L17 16.5l4.737-2.748" />
        <path d="M12.995 13.014a2 2 0 0 0-.995 1.73v3.516a2 2 0 0 0 .996 1.73l3 1.74a2 2 0 0 0 2.008 0l3-1.74A2 2 0 0 0 22 18.26v-3.517a2 2 0 0 0-.995-1.73l-3-1.742a2 2 0 0 0-1.892-.064zM17 16.5V22" />
      </motion.g>
    </IconSvg>
  );
}

/* 48. FolderGit — FolderGitLu */
export function FolderGitIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      <motion.circle
        cx="12"
        cy="13"
        r="2"
        initial={false}
        style={pivot(12, 13)}
        animate={{ scale: active && !reduced ? 1.12 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M14 13h3M7 13h3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 49. FolderNetwork — FolderNetworkLu */
export function FolderNetworkIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M17 4a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h2.5a1.5 1.5 0 0 1 1.2.6l.6.8a1.5 1.5 0 0 0 1.2.6z"
        initial={false}
        animate={{ y: active && !reduced ? -1.6 : 0 }}
        transition={easeOut}
      />
      <path d="M12 14v4" />
      <motion.path
        d="M21 20h-7M3 20h7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.circle
        cx="12"
        cy="20"
        r="2"
        initial={false}
        style={pivot(12, 20)}
        animate={{ scale: active && !reduced ? 1.12 : 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 50. FolderSearch2 — FolderSearch2Lu */
export function FolderSearch2Icon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      <motion.g
        initial={false}
        animate={{
          x: active && !reduced ? 1.8 : 0,
          y: active && !reduced ? -1.4 : 0,
        }}
        transition={easeInOut}
      >
        <circle cx="11.5" cy="12.5" r="2.5" />
        <path d="M13.3 14.3L15 16" />
      </motion.g>
    </IconSvg>
  );
}

export const ANIMATED_BATCH_2B_ITEMS: AnimatedBatch2BItem[] = [
  { id: "cigarette", label: "Cigarette", componentName: "CigaretteIcon", motionSpec: "Smoke wisps rise and draw", category: "Extended B", Icon: CigaretteIcon },
  { id: "circle-arrow-left", label: "Circle Arrow Left", componentName: "CircleArrowLeftIcon", motionSpec: "Ring pulses, arrow slides left", category: "Extended B", Icon: CircleArrowLeftIcon },
  { id: "circle-chevron-left", label: "Circle Chevron Left", componentName: "CircleChevronLeftIcon", motionSpec: "Ring pulses, chevron nudges left", category: "Extended B", Icon: CircleChevronLeftIcon },
  { id: "circle-dashed-check", label: "Circle Dashed Check", componentName: "CircleDashedCheckIcon", motionSpec: "Dashed ring turns, check draws", category: "Extended B", Icon: CircleDashedCheckIcon },
  { id: "circle-euro", label: "Circle Euro", componentName: "CircleEuroIcon", motionSpec: "Euro arc draws, bar slides", category: "Extended B", Icon: CircleEuroIcon },
  { id: "circle-letter-c", label: "Circle Letter C", componentName: "CircleLetterCIcon", motionSpec: "Ring pulses, C stroke draws", category: "Extended B", Icon: CircleLetterCIcon },
  { id: "circle-letter-j", label: "Circle Letter J", componentName: "CircleLetterJIcon", motionSpec: "Ring pulses, J stroke draws", category: "Extended B", Icon: CircleLetterJIcon },
  { id: "circle-letter-q", label: "Circle Letter Q", componentName: "CircleLetterQIcon", motionSpec: "Inner O scales, tail extends", category: "Extended B", Icon: CircleLetterQIcon },
  { id: "circle-letter-y", label: "Circle Letter Y", componentName: "CircleLetterYIcon", motionSpec: "Ring pulses, Y stroke draws", category: "Extended B", Icon: CircleLetterYIcon },
  { id: "circle-pile", label: "Circle Pile", componentName: "CirclePileIcon", motionSpec: "Pyramid dots ripple upward", category: "Extended B", Icon: CirclePileIcon },
  { id: "circle-small-off", label: "Circle Small Off", componentName: "CircleSmallOffIcon", motionSpec: "Ring tightens, slash draws", category: "Extended B", Icon: CircleSmallOffIcon },
  { id: "circles-small", label: "Circles Small", componentName: "CirclesSmallIcon", motionSpec: "Overlapping rings drift apart", category: "Extended B", Icon: CirclesSmallIcon },
  { id: "clipboard-copy", label: "Clipboard Copy", componentName: "ClipboardCopyIcon", motionSpec: "Copy arrow glides into board", category: "Extended B", Icon: ClipboardCopyIcon },
  { id: "clipboard-x", label: "Clipboard X", componentName: "ClipboardXIcon", motionSpec: "Staggered cross stroke draw", category: "Extended B", Icon: ClipboardXIcon },
  { id: "clock-5", label: "Clock 5", componentName: "Clock5Icon", motionSpec: "Hands advance 30-degree detent", category: "Extended B", Icon: Clock5Icon },
  { id: "clock-arrow-up", label: "Clock Arrow Up", componentName: "ClockArrowUpIcon", motionSpec: "Hands tick, arrow lifts up", category: "Extended B", Icon: ClockArrowUpIcon },
  { id: "cloud-backup", label: "Cloud Backup", componentName: "CloudBackupIcon", motionSpec: "Backup loop turns 90 degrees", category: "Extended B", Icon: CloudBackupIcon },
  { id: "cloud-lightning", label: "Cloud Lightning", componentName: "CloudLightningIcon", motionSpec: "Cloud lifts, bolt strikes down", category: "Extended B", Icon: CloudLightningIcon },
  { id: "cloud-sync", label: "Cloud Sync", componentName: "CloudSyncIcon", motionSpec: "Sync arrows turn 90 degrees", category: "Extended B", Icon: CloudSyncIcon },
  { id: "columns-2-plus-right", label: "Columns 2 Plus Right", componentName: "Columns2PlusRightIcon", motionSpec: "Plus glyph turns 90 degrees", category: "Extended B", Icon: Columns2PlusRightIcon },
  { id: "cone", label: "Cone", componentName: "ConeIcon", motionSpec: "Base-anchored cone tilt", category: "Extended B", Icon: ConeIcon },
  { id: "copy-check", label: "Copy Check", componentName: "CopyCheckIcon", motionSpec: "Back sheet shifts, check draws", category: "Extended B", Icon: CopyCheckIcon },
  { id: "corner-left-up", label: "Corner Left Up", componentName: "CornerLeftUpIcon", motionSpec: "Path draws, head lifts up", category: "Extended B", Icon: CornerLeftUpIcon },
  { id: "credit-card-plus", label: "Credit Card Plus", componentName: "CreditCardPlusIcon", motionSpec: "Plus glyph turns 90 degrees", category: "Extended B", Icon: CreditCardPlusIcon },
  { id: "cupcake", label: "Cupcake", componentName: "CupcakeIcon", motionSpec: "Frosting and cherry lift", category: "Extended B", Icon: CupcakeIcon },
  { id: "database-cog", label: "Database Cog", componentName: "DatabaseCogIcon", motionSpec: "Cog rotates 45-degree detent", category: "Extended B", Icon: DatabaseCogIcon },
  { id: "decimals-arrow-right", label: "Decimals Arrow Right", componentName: "DecimalsArrowRightIcon", motionSpec: "Arrow glides right", category: "Extended B", Icon: DecimalsArrowRightIcon },
  { id: "diamond-minus", label: "Diamond Minus", componentName: "DiamondMinusIcon", motionSpec: "Diamond pulses, minus compresses", category: "Extended B", Icon: DiamondMinusIcon },
  { id: "dice-6", label: "Dice 6", componentName: "Dice6Icon", motionSpec: "Die tilts 18-degree detent", category: "Extended B", Icon: Dice6Icon },
  { id: "divide", label: "Divide", componentName: "DivideIcon", motionSpec: "Dots part, bar compresses", category: "Extended B", Icon: DivideIcon },
  { id: "door-closed", label: "Door Closed", componentName: "DoorClosedIcon", motionSpec: "Door hinges slightly open", category: "Extended B", Icon: DoorClosedIcon },
  { id: "drama", label: "Drama", componentName: "DramaIcon", motionSpec: "Masks sway in opposition", category: "Extended B", Icon: DramaIcon },
  { id: "duck", label: "Duck", componentName: "DuckIcon", motionSpec: "Duck bobs forward on water", category: "Extended B", Icon: DuckIcon },
  { id: "eclipse", label: "Eclipse", componentName: "EclipseIcon", motionSpec: "Shadow arc turns 20 degrees", category: "Extended B", Icon: EclipseIcon },
  { id: "ellipse", label: "Ellipse", componentName: "EllipseIcon", motionSpec: "Oval tilts 18 degrees", category: "Extended B", Icon: EllipseIcon },
  { id: "euro", label: "Euro", componentName: "EuroIcon", motionSpec: "Dual bars slide right", category: "Extended B", Icon: EuroIcon },
  { id: "face-grinning", label: "Face Grinning", componentName: "FaceGrinningIcon", motionSpec: "Eyes blink, grin expands", category: "Extended B", Icon: FaceGrinningIcon },
  { id: "fence", label: "Fence", componentName: "FenceIcon", motionSpec: "Rails draw across anchored posts", category: "Extended B", Icon: FenceIcon },
  { id: "file-chart-column", label: "File Chart Column", componentName: "FileChartColumnIcon", motionSpec: "Bars rise from baseline y=18", category: "Extended B", Icon: FileChartColumnIcon },
  { id: "file-database", label: "File Database", componentName: "FileDatabaseIcon", motionSpec: "Database stack lifts from file", category: "Extended B", Icon: FileDatabaseIcon },
  { id: "file-key", label: "File Key", componentName: "FileKeyIcon", motionSpec: "Key turns from bow pivot", category: "Extended B", Icon: FileKeyIcon },
  { id: "file-pen-line", label: "File Pen Line", componentName: "FilePenLineIcon", motionSpec: "Pen glides, line extends", category: "Extended B", Icon: FilePenLineIcon },
  { id: "file-spreadsheet", label: "File Spreadsheet", componentName: "FileSpreadsheetIcon", motionSpec: "Staggered row cell draw", category: "Extended B", Icon: FileSpreadsheetIcon },
  { id: "file-video-camera", label: "File Video Camera", componentName: "FileVideoCameraIcon", motionSpec: "Camera tilts up and lifts", category: "Extended B", Icon: FileVideoCameraIcon },
  { id: "fishing-hook", label: "Fishing Hook", componentName: "FishingHookIcon", motionSpec: "Hook swings from eyelet pivot", category: "Extended B", Icon: FishingHookIcon },
  { id: "flask-conical", label: "Flask Conical", componentName: "FlaskConicalIcon", motionSpec: "Flask tilts, liquid stays level", category: "Extended B", Icon: FlaskConicalIcon },
  { id: "folder-box", label: "Folder Box", componentName: "FolderBoxIcon", motionSpec: "Box lifts above folder corner", category: "Extended B", Icon: FolderBoxIcon },
  { id: "folder-git", label: "Folder Git", componentName: "FolderGitIcon", motionSpec: "Node scales, branches draw", category: "Extended B", Icon: FolderGitIcon },
  { id: "folder-network", label: "Folder Network", componentName: "FolderNetworkIcon", motionSpec: "Folder lifts, bus lines draw", category: "Extended B", Icon: FolderNetworkIcon },
  { id: "folder-search-2", label: "Folder Search 2", componentName: "FolderSearch2Icon", motionSpec: "Lens sweeps inside folder", category: "Extended B", Icon: FolderSearch2Icon },
];
