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

export interface AnimatedBatch3HItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 3H";
  Icon: (props: AnimatedIconProps) => ReactElement;
}

/* 1. GeorgianLari — GeorgianLariLu */
export function GeorgianLariIcon({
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
          d="M10 10V3m4 7V3m5 10a7 7 0 1 0-7 7m-7 0h14"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 2. Germ — GermLu */
export function GermIcon({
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
        <path d="m11 2l.925 1.848M13 15h.01M16 21l-1-2.472M19 2l-1 1.804M2 19l2.746-1.373M22 16l-2.474-2.13M22 5l-1.804 1M3 10l2 2m4 4h.01M9 20v2m.33-14.965c-.51 1.478-1.786 2.93-3.09 3.794A5 5 0 0 0 9 20a12.1 12.1 0 0 0 11.902-9.916A6 6 0 0 0 9.33 7.035" />
        <circle cx="15" cy="9" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 3. GermOff — GermOffLu */
export function GermOffIcon({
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
        <path d="m11 2l.925 1.848M13 15h.01m.414-7.232a2 2 0 1 1 2.808 2.808M16 21l-1-2.472m1.988-1.54A12 12 0 0 1 9 20a5 5 0 0 1-2.759-9.171a8.8 8.8 0 0 0 2.307-2.28M19 2l-1 1.804M2 19l2.746-1.373M2 2l20 20" />
        <path d="m22 16l-2.474-2.13a12 12 0 0 0 1.376-3.786a6 6 0 0 0-10.313-5.151M22 5l-1.804 1M3 10l2 2m4 4h.01M9 20v2" />
      </motion.g>
    </IconSvg>
  );
}

/* 4. Ghost — GhostLu */
export function GhostIcon({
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
        animate={active && !reduced ? { y: [0, -2.4, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M15 10v1m-7.472 9.472a1.6 1.6 0 0 1 2.277 0l1.057 1.056a1.6 1.6 0 0 0 2.276 0l1.057-1.056a1.6 1.6 0 0 1 2.277 0l1.114 1.114a1.4 1.4 0 0 0 2.414-1V10a8 8 0 0 0-16 0v10.586a1.4 1.4 0 0 0 2.414 1zM9 10v1" />
      </motion.g>
    </IconSvg>
  );
}

/* 5. GitBranchMinus — GitBranchMinusLu */
export function GitBranchMinusIcon({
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
        <path d="M15 6a9 9 0 0 0-9 9V3m15 15h-6" />
        <circle cx="18" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 6. GitBranchPlus — GitBranchPlusLu */
export function GitBranchPlusIcon({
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
        <path d="M6 3v12m12-6a3 3 0 1 0 0-6a3 3 0 0 0 0 6M6 21a3 3 0 1 0 0-6a3 3 0 0 0 0 6" />
        <path d="M15 6a9 9 0 0 0-9 9m12 0v6m3-3h-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 7. GitCommitVertical — GitCommitVerticalLu */
export function GitCommitVerticalIcon({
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
        <path d="M12 3v6" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 15v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 8. GitCompareArrows — GitCompareArrowsLu */
export function GitCompareArrowsIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <circle cx="5" cy="6" r="3" />
        <path d="M12 6h5a2 2 0 0 1 2 2v7" />
        <path d="m15 9l-3-3l3-3" />
        <circle cx="19" cy="18" r="3" />
        <path d="M12 18H7a2 2 0 0 1-2-2V9" />
        <path d="m9 15l3 3l-3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 9. GitFork — GitForkLu */
export function GitForkIcon({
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
        <circle cx="12" cy="18" r="3" />
        <circle cx="6" cy="6" r="3" />
        <circle cx="18" cy="6" r="3" />
        <path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9m6 3v3" />
      </motion.g>
    </IconSvg>
  );
}

/* 10. GitGraph — GitGraphLu */
export function GitGraphIcon({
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
        <circle cx="5" cy="6" r="3" />
        <path d="M5 9v6" />
        <circle cx="5" cy="18" r="3" />
        <path d="M12 3v18" />
        <circle cx="19" cy="6" r="3" />
        <path d="M16 15.7A9 9 0 0 0 19 9" />
      </motion.g>
    </IconSvg>
  );
}

/* 11. GitMergeConflict — GitMergeConflictLu */
export function GitMergeConflictIcon({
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
        <path d="M12 6h4a2 2 0 0 1 2 2v7M6 12v9M8.5 3.5l-5 5m5 0l-5-5" />
        <circle cx="18" cy="18" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 12. GitPullRequestArrow — GitPullRequestArrowLu */
export function GitPullRequestArrowIcon({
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
        <circle cx="5" cy="6" r="3" />
        <path d="M5 9v12" />
        <circle cx="19" cy="18" r="3" />
        <path d="m15 9l-3-3l3-3" />
        <path d="M12 6h5a2 2 0 0 1 2 2v7" />
      </motion.g>
    </IconSvg>
  );
}

/* 13. GitPullRequestClosed — GitPullRequestClosedLu */
export function GitPullRequestClosedIcon({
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
        <path d="m15.5 3.5l5 5m-5 0l5-5M18 11.62V15M6 9v12" />
        <circle cx="18" cy="18" r="3" />
        <circle cx="6" cy="6" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 14. GitPullRequestCreate — GitPullRequestCreateLu */
export function GitPullRequestCreateIcon({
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
        <circle cx="6" cy="6" r="3" />
        <path d="M6 9v12m7-15h3a2 2 0 0 1 2 2v3m0 4v6m3-3h-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 15. GitPullRequestDraft — GitPullRequestDraftLu */
export function GitPullRequestDraftIcon({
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
        <circle cx="18" cy="18" r="3" />
        <circle cx="6" cy="6" r="3" />
        <path d="M18 6V5m0 6v-1M6 9v12" />
      </motion.g>
    </IconSvg>
  );
}

/* 16. GlassWater — GlassWaterLu */
export function GlassWaterIcon({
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
        <path d="M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79z" />
        <path d="M6 12a5 5 0 0 1 6 0a5 5 0 0 0 6 0" />
      </motion.g>
    </IconSvg>
  );
}

/* 17. Glasses — GlassesLu */
export function GlassesIcon({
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
        <circle cx="6" cy="15" r="4" />
        <circle cx="18" cy="15" r="4" />
        <path d="M14 15a2 2 0 0 0-2-2a2 2 0 0 0-2 2m-7.5-2L5 7c.7-1.3 1.4-2 3-2m13.5 8L19 7c-.7-1.3-1.5-2-3-2" />
      </motion.g>
    </IconSvg>
  );
}

/* 18. GlobeBan — GlobeBanLu */
export function GlobeBanIcon({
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
        <path d="M12 22a14.48 14.48 0 0 1-4.008-10C7.993 9.136 9 5.258 11 2.05A10 10 0 0 0 12 22m3.172-18.828l5.656 5.656M15.86 14a14.5 14.5 0 0 1-3.859 8a10 10 0 0 0 9.949-9M2 12h10.5" />
        <circle cx="18" cy="6" r="4" />
      </motion.g>
    </IconSvg>
  );
}

/* 19. GlobeCheck — GlobeCheckLu */
export function GlobeCheckIcon({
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
        <path d="m15 6l2 2l4-4" />
        <path d="M2 12h20A10 10 0 1 1 12 2a14.5 14.5 0 0 0 0 20a14.5 14.5 0 0 0 4-10" />
      </motion.g>
    </IconSvg>
  );
}

/* 20. GlobeClock — GlobeClockLu */
export function GlobeClockIcon({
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
        <path d="M15.5 15.758A14.5 14.5 0 0 1 12.001 22A10 10 0 0 1 9.5 2.316M17 5.5v1.7l1 .625M2 12h7.5" />
        <path d="M21.678 14.5a10 10 0 0 1-9.677 7.5a14.48 14.48 0 0 1-4.009-10a16 16 0 0 1 .307-3" />
        <circle cx="17" cy="7" r="5" />
      </motion.g>
    </IconSvg>
  );
}

/* 21. GlobeLock — GlobeLockLu */
export function GlobeLockIcon({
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
        <path d="M15.686 15A14.5 14.5 0 0 1 12 22a14.5 14.5 0 0 1 0-20a10 10 0 1 0 9.542 13M2 12h8.5M20 6V4a2 2 0 1 0-4 0v2" />
        <rect width="8" height="5" x="14" y="6" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 22. GlobeOff — GlobeOffLu */
export function GlobeOffIcon({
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
        <path d="M10.114 4.462A14.5 14.5 0 0 1 12 2a10 10 0 0 1 9.313 13.643m-5.756-.087A14.5 14.5 0 0 1 12 22A10 10 0 0 1 4.929 4.929" />
        <path d="M15.892 10.234A14.5 14.5 0 0 0 12 2a10 10 0 0 0-3.643.687M17.656 12H22m-2.929 7.071A10 10 0 0 1 12 22A14.5 14.5 0 0 1 8.44 8.45M2 12h10M2 2l20 20" />
      </motion.g>
    </IconSvg>
  );
}

/* 23. GlobePlus — GlobePlusLu */
export function GlobePlusIcon({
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
        <path d="M15.929 10.563A14.5 14.5 0 0 1 12 22a1 1 0 0 1 0-20a15 15 0 0 1 .68.768M19 2v6" />
        <path d="M21.92 10.734A10 10 0 0 1 12 22a14.5 14.5 0 0 1 0-20a10 10 0 0 1 1.266.08M22 12H2m20-7h-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 24. GlobeX — GlobeXLu */
export function GlobeXIcon({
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
        <path d="m16 3l5 5M2 12h20A10 10 0 1 1 12 2a14.5 14.5 0 0 0 0 20a14.5 14.5 0 0 0 4-10m5-9l-5 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 25. Goal — GoalLu */
export function GoalIcon({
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
        <path d="M12 13V2l8 4l-8 4" />
        <path d="M20.561 10.222a9 9 0 1 1-12.55-5.29" />
        <path d="M8.002 9.997a5 5 0 1 0 8.9 2.02" />
      </motion.g>
    </IconSvg>
  );
}

/* 26. GolfBall — GolfBallLu */
export function GolfBallIcon({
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
        <circle cx="12" cy="12" r="10" />
        <path d="M10 16h.01M13 13h.01m.99 4h.01M16 10h.01m.99 4h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 27. Gpu — GpuLu */
export function GpuIcon({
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
        <path d="M2 17h18a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H2m0 16V3m5 14v3a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-3" />
        <circle cx="16" cy="11" r="2" />
        <circle cx="8" cy="11" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 28. Grape — GrapeLu */
export function GrapeIcon({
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
        <path d="M22 5V2l-5.89 5.89" />
        <circle cx="16.6" cy="15.89" r="3" />
        <circle cx="8.11" cy="7.4" r="3" />
        <circle cx="12.35" cy="11.65" r="3" />
        <circle cx="13.91" cy="5.85" r="3" />
        <circle cx="18.15" cy="10.09" r="3" />
        <circle cx="6.56" cy="13.2" r="3" />
        <circle cx="10.8" cy="17.44" r="3" />
        <circle cx="5" cy="19" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 29. GraphHub — GraphHubLu */
export function GraphHubIcon({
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
        <circle cx="12" cy="7" r="4" />
        <circle cx="4" cy="19" r="2" />
        <circle cx="12" cy="19" r="2" />
        <circle cx="20" cy="19" r="2" />
        <path d="M8 7a4 4 0 0 0-4 4v6m8-6v6m4-10a4 4 0 0 1 4 4v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 30. GraphPath — GraphPathLu */
export function GraphPathIcon({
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
        <path d="m10.628 11.163l3.744 2.674m2.523-.627l2.21-4.42M5.163 15.372l2.674-3.744" />
        <circle cx="16" cy="15" r="2" />
        <circle cx="20" cy="7" r="2" />
        <circle cx="4" cy="17" r="2" />
        <circle cx="9" cy="10" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 31. GraphRing — GraphRingLu */
export function GraphRingIcon({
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
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeOut}
      >
        <path d="M17.006 19.241a8 8 0 0 1-10.011 0m12.924-5.098a8 8 0 0 0-4.971-8.583M4.081 14.143A8 8 0 0 1 9.052 5.56" />
        <circle cx="12" cy="5.001" r="3" />
        <circle cx="19" cy="17" r="3" />
        <circle cx="5" cy="17" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 32. GraphStar — GraphStarLu */
export function GraphStarIcon({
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
        <path d="m12.342 9.316l1.764-3.527m-1.516 8.756l2.35 3.759m-.958-5.972l4.03.447M5.414 17.586L8.88 14.12m.145-4.378L5.317 5.505" />
        <circle cx="11" cy="12" r="3" />
        <circle cx="15" cy="4" r="2" />
        <circle cx="16" cy="20" r="2" />
        <circle cx="20" cy="13" r="2" />
        <circle cx="4" cy="19" r="2" />
        <circle cx="4" cy="4" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 33. Grid2x2 — Grid2x2Lu */
export function Grid2x2Icon({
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
        <path d="M12 3v18m-9-9h18" />
        <rect width="18" height="18" x="3" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 34. Grid2x2Check — Grid2x2CheckLu */
export function Grid2x2CheckIcon({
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
        <path d="M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3m13 7l2 2l4-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 35. Grid2x2X — Grid2x2XLu */
export function Grid2x2XIcon({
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
        <path d="M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3m13.5 4.5l5 5m-5 0l5-5" />
      </motion.g>
    </IconSvg>
  );
}

/* 36. Grid3x2 — Grid3x2Lu */
export function Grid3x2Icon({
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
        <path d="M15 3v18M3 12h18M9 3v18" />
        <rect width="18" height="18" x="3" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 37. Grid3x3Off — Grid3x3OffLu */
export function Grid3x3OffIcon({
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
        <path d="M15 9.344V3M2 2l20 20m-1.586-1.586A2 2 0 0 1 19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 .586-1.414M20.656 15H21m0-6h-6.344" />
        <path d="M3 15h12v6" />
        <path d="M3 9h6v12M8.656 3H19a2 2 0 0 1 2 2v10.343M9 3v.344" />
      </motion.g>
    </IconSvg>
  );
}

/* 38. GridLines — GridLinesLu */
export function GridLinesIcon({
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
          d="M3 9h18M3 15h18M9 3v18m6-18v18"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 39. GridLinesHorizontal — GridLinesHorizontalLu */
export function GridLinesHorizontalIcon({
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
          d="M3 9h18M3 15h18"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 40. GridLinesVertical — GridLinesVerticalLu */
export function GridLinesVerticalIcon({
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
          d="M9 3v18m6-18v18"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 41. Grip — GripLu */
export function GripIcon({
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
        <circle cx="12" cy="5" r="1" />
        <circle cx="19" cy="5" r="1" />
        <circle cx="5" cy="5" r="1" />
        <circle cx="12" cy="12" r="1" />
        <circle cx="19" cy="12" r="1" />
        <circle cx="5" cy="12" r="1" />
        <circle cx="12" cy="19" r="1" />
        <circle cx="19" cy="19" r="1" />
        <circle cx="5" cy="19" r="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 42. Groceries — GroceriesLu */
export function GroceriesIcon({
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
        <path d="M10 15h4m5.424-3.905a2.5 2.5 0 0 0 .471-2.309a2 2 0 0 0 .424-3.286a2 2 0 0 0-2.143-3.322a2 2 0 0 0-.676.502a2 2 0 0 0-3.287.424a2.5 2.5 0 0 0-3.189 2.06A3 3 0 0 0 12 11l4-4" />
        <path d="M4 12.006A1 1 0 0 1 4.994 11H19a1 1 0 0 1 1 1v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM7 11a4 4 0 0 1-4-4V5a1 1 0 0 1 1-1h2a4 4 0 0 1 3.584 2.222" />
      </motion.g>
    </IconSvg>
  );
}

/* 43. Group — GroupLu */
export function GroupIcon({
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
        <path d="M3 7V5c0-1.1.9-2 2-2h2m10 0h2c1.1 0 2 .9 2 2v2m0 10v2c0 1.1-.9 2-2 2h-2M7 21H5c-1.1 0-2-.9-2-2v-2" />
        <rect width="7" height="5" x="7" y="7" rx="1" />
        <rect width="7" height="5" x="10" y="12" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 44. Guitar — GuitarLu */
export function GuitarIcon({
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
        style={pivot(12, 14)}
        animate={{ rotate: active && !reduced ? -10 : 0, y: active && !reduced ? -1 : 0 }}
        transition={easeOut}
      >
        <path d="m11.9 12.1l4.514-4.514M20.1 2.3a1 1 0 0 0-1.4 0l-1.114 1.114A2 2 0 0 0 17 4.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 17.828 7h1.344a2 2 0 0 0 1.414-.586L21.7 5.3a1 1 0 0 0 0-1.4zM6 16l2 2m.23-8.15A3 3 0 0 1 11 8a5 5 0 0 1 5 5a3 3 0 0 1-1.85 2.77l-.92.38A2 2 0 0 0 12 18a4 4 0 0 1-4 4a6 6 0 0 1-6-6a4 4 0 0 1 4-4a2 2 0 0 0 1.85-1.23z" />
      </motion.g>
    </IconSvg>
  );
}

/* 45. GuitarElectric — GuitarElectricLu */
export function GuitarElectricIcon({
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
        style={pivot(12, 14)}
        animate={{ rotate: active && !reduced ? -10 : 0, y: active && !reduced ? -1 : 0 }}
        transition={easeOut}
      >
        <path d="m12.172 11.828l4.242-4.242m0 0A2 2 0 0 0 17 6.172V5a2 2 0 0 1 1.177-1.823L20.59 2.09a1 1 0 0 1 1.32 1.32l-1.088 2.412A2 2 0 0 1 19 7h-1a2 2 0 0 0-1.586.586M6 16l2 2m.23-8.15a3 3 0 0 1 1.28-1.454a1 1 0 0 1 1.496.815a4 4 0 0 0 3.783 3.783a1 1 0 0 1 .815 1.496a3 3 0 0 1-1.454 1.28l-.92.38A2 2 0 0 0 12 18a4 4 0 0 1-4 4a6 6 0 0 1-6-6a4 4 0 0 1 4-4a2 2 0 0 0 1.85-1.23z" />
      </motion.g>
    </IconSvg>
  );
}

/* 46. HalfNote — HalfNoteLu */
export function HalfNoteIcon({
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
        <circle cx="12" cy="18" r="4" />
        <path d="M16 18V2" />
      </motion.g>
    </IconSvg>
  );
}

/* 47. Ham — HamLu */
export function HamIcon({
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
        <path d="M13.144 21.144A7.274 10.445 45 1 0 2.856 10.856" />
        <path d="M13.144 21.144A7.274 4.365 45 0 0 2.856 10.856a7.274 4.365 45 0 0 10.288 10.288m3.421-10.709L18.6 8.4a2.501 2.501 0 1 0 1.65-4.65a2.5 2.5 0 1 0-4.66 1.66l-2.024 2.025M8.5 16.5l-1-1" />
      </motion.g>
    </IconSvg>
  );
}

/* 48. Hamburger — HamburgerLu */
export function HamburgerIcon({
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
        <path d="M12 16H4a2 2 0 1 1 0-4h16a2 2 0 1 1 0 4h-4.25M5 12a2 2 0 0 1-2-2a9 7 0 0 1 18 0a2 2 0 0 1-2 2M5 16a2 2 0 0 0-2 2a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3a2 2 0 0 0-2-2" />
        <path d="m6.67 12l6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2" />
      </motion.g>
    </IconSvg>
  );
}

/* 49. Hand — HandLu */
export function HandIcon({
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
        animate={{ rotate: active && !reduced ? -12 : 0, y: active && !reduced ? -1 : 0 }}
        transition={easeOut}
      >
        <path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2m0 4V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2m0 4.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" />
        <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
      </motion.g>
    </IconSvg>
  );
}

/* 50. HandCoins — HandCoinsLu */
export function HandCoinsIcon({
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
        style={pivot(12, 19)}
        animate={{ rotate: active && !reduced ? -8 : 0, y: active && !reduced ? -1 : 0 }}
        transition={easeOut}
      >
        <path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17" />
        <path d="m7 21l1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9M2 16l6 6" />
        <circle cx="16" cy="9" r="2.9" />
        <circle cx="6" cy="5" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 51. HandFist — HandFistLu */
export function HandFistIcon({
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
        <path d="M12.035 17.012a3 3 0 0 0-3-3l-.311-.002a.72.72 0 0 1-.505-1.229l1.195-1.195A2 2 0 0 1 10.828 11H12a2 2 0 0 0 0-4H9.243a3 3 0 0 0-2.122.879l-2.707 2.707A4.83 4.83 0 0 0 3 14a8 8 0 0 0 8 8h2a8 8 0 0 0 8-8V7a2 2 0 1 0-4 0v2a2 2 0 1 0 4 0" />
        <path d="M13.888 9.662A2 2 0 0 0 17 8V5a2 2 0 1 0-4 0M9 5a2 2 0 1 0-4 0v5m4-3V4a2 2 0 1 1 4 0v3.268" />
      </motion.g>
    </IconSvg>
  );
}

/* 52. HandGrab — HandGrabLu */
export function HandGrabIcon({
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
        <path d="M18 11.5V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1.4m0-.4V8a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2m0-.1V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v5m0 0a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
        <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8a2 2 0 1 1 4 0" />
      </motion.g>
    </IconSvg>
  );
}

/* 53. HandHeart — HandHeartLu */
export function HandHeartIcon({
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
        style={pivot(12, 19)}
        animate={{ rotate: active && !reduced ? -8 : 0, y: active && !reduced ? -1 : 0 }}
        transition={easeOut}
      >
        <path d="M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />
        <path d="m14.45 13.39l5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837a.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95M2 15l6 6" />
        <path d="m7 20l1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91" />
      </motion.g>
    </IconSvg>
  );
}

/* 54. HandHelping — HandHelpingLu */
export function HandHelpingIcon({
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
        style={pivot(12, 19)}
        animate={{ rotate: active && !reduced ? -8 : 0, y: active && !reduced ? -1 : 0 }}
        transition={easeOut}
      >
        <path d="M11 12h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 14" />
        <path d="m7 18l1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9M2 13l6 6" />
      </motion.g>
    </IconSvg>
  );
}

/* 55. HandPlatter — HandPlatterLu */
export function HandPlatterIcon({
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
        style={pivot(12, 19)}
        animate={{ rotate: active && !reduced ? -8 : 0, y: active && !reduced ? -1 : 0 }}
        transition={easeOut}
      >
        <path d="M12 3V2m3.4 15.4l3.2-2.8a2 2 0 1 1 2.8 2.9l-3.6 3.3c-.7.8-1.7 1.2-2.8 1.2h-4c-1.1 0-2.1-.4-2.8-1.2l-1.302-1.464A1 1 0 0 0 6.151 19H5" />
        <path d="M2 14h12a2 2 0 0 1 0 4h-2m-8-8h16M5 10a7 7 0 0 1 14 0" />
        <path d="M5 14v6a1 1 0 0 1-1 1H2" />
      </motion.g>
    </IconSvg>
  );
}

/* 56. HandTruck — HandTruckLu */
export function HandTruckIcon({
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
        <path d="m15.614 7.108l-2.115-4.53a1 1 0 0 0-1.329-.484l-2.3 1.073a1 1 0 0 0-.484 1.33l4.783 10.247a1 1 0 0 0 1.329.483l5.925-2.765a1 1 0 0 0 .483-1.329l-2.245-4.81a1 1 0 0 0-1.329-.484l-6.831 3.188" />
        <path d="M2 3.268a2 2 0 0 1 2.812.886l7 15a2 2 0 0 0 2.659.967L20 17.54" />
        <circle cx="10" cy="20" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 57. Handbag — HandbagLu */
export function HandbagIcon({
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
        style={pivot(12, 6)}
        animate={{ rotate: active && !reduced ? -10 : 0, y: active && !reduced ? -1 : 0 }}
        transition={easeOut}
      >
        <path d="M2.048 18.566A2 2 0 0 0 4 21h16a2 2 0 0 0 1.952-2.434l-2-9A2 2 0 0 0 18 8H6a2 2 0 0 0-1.952 1.566z" />
        <path d="M8 11V6a4 4 0 0 1 8 0v5" />
      </motion.g>
    </IconSvg>
  );
}

/* 58. HandleBottomRight — HandleBottomRightLu */
export function HandleBottomRightIcon({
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
        animate={active && !reduced ? { x: [0, 1.6, 0], y: [0, 1.6, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M21 8L8 21m13-6l-6 6" />
      </motion.g>
    </IconSvg>
  );
}

/* 59. HandsFolded — HandsFoldedLu */
export function HandsFoldedIcon({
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
        animate={{ rotate: active && !reduced ? -8 : 0, y: active && !reduced ? -1 : 0 }}
        transition={easeOut}
      >
        <path d="M12 14V4a2 2 0 0 0-4 0v3c0 1.5-1 3-1 4v1c0 1-.667 1.667-1 2l-3.5 3.5M12 4a2 2 0 0 1 4 0v3c0 1.5 1 3 1 4v1c0 1 .667 1.667 1 2l3.5 3.5m-4 4l-4.328-4.328A4 4 0 0 1 12 14.343a4 4 0 0 1-1.172 2.829L6.5 21.5M2 17l5 5m15-5l-5 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 60. HardDriveDownload — HardDriveDownloadLu */
export function HardDriveDownloadIcon({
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
        <path d="M10 18h.01M12 2v8m3-3l-3 3l-3-3M6 18h.01" />
        <rect width="20" height="8" x="2" y="14" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 61. HardDriveUpload — HardDriveUploadLu */
export function HardDriveUploadIcon({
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
        <path d="M10 18h.01M12 2v8" />
        <rect width="20" height="8" x="2" y="14" rx="2" />
        <path d="M6 18h.01M15 5l-3-3l-3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 62. HatGlasses — HatGlassesLu */
export function HatGlassesIcon({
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
        <path d="M14 18a2 2 0 0 0-4 0m9-7l-2.11-6.657a2 2 0 0 0-2.752-1.148l-1.276.61A2 2 0 0 1 12 4H8.5a2 2 0 0 0-1.925 1.456L5 11m-3 0h20" />
        <circle cx="17" cy="18" r="3" />
        <circle cx="7" cy="18" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 63. Haze — HazeLu */
export function HazeIcon({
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
        <path d="m5.2 6.2l1.4 1.4M2 13h2m16 0h2m-4.6-5.4l1.4-1.4M22 17H2m20 4H2m14-8a4 4 0 0 0-8 0m4-8V2.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 64. Hd — HdLu */
export function HdIcon({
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
        <path d="M10 12H6m4 3V9m4 5.5a.5.5 0 0 0 .5.5h1a2.5 2.5 0 0 0 2.5-2.5v-1A2.5 2.5 0 0 0 15.5 9h-1a.5.5 0 0 0-.5.5zM6 15V9" />
        <rect width="20" height="14" x="2" y="5" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 65. HdmiPort — HdmiPortLu */
export function HdmiPortIcon({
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
        <path d="M22 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h.5a2 2 0 0 1 1.6.8l.3.4A2 2 0 0 0 7 16h10a2 2 0 0 0 1.6-.8l.3-.4a2 2 0 0 1 1.6-.8h.5a1 1 0 0 0 1-1zM8 12h8" />
      </motion.g>
    </IconSvg>
  );
}

/* 66. Heading1 — Heading1Lu */
export function Heading1Icon({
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
          d="M4 12h8m-8 6V6m8 12V6m5 6l3-2v8"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 67. Heading2 — Heading2Lu */
export function Heading2Icon({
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
          d="M4 12h8m-8 6V6m8 12V6m9 12h-4c0-4 4-3 4-6c0-1.5-2-2.5-4-1"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 68. Heading3 — Heading3Lu */
export function Heading3Icon({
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
          d="M4 12h8m-8 6V6m8 12V6m5.5 4.5c1.7-1 3.5 0 3.5 1.5a2 2 0 0 1-2 2m-2 3.5c2 1.5 4 .3 4-1.5a2 2 0 0 0-2-2"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 69. Heading5 — Heading5Lu */
export function Heading5Icon({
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
          d="M4 12h8m-8 6V6m8 12V6m5 7v-3h4m-4 7.7c.4.2.8.3 1.3.3c1.5 0 2.7-1.1 2.7-2.5S19.8 13 18.3 13H17"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 70. Heading6 — Heading6Lu */
export function Heading6Icon({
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
        <path d="M4 12h8m-8 6V6m8 12V6" />
        <circle cx="19" cy="16" r="2" />
        <path d="M20 10c-2 2-3 3.5-3 6" />
      </motion.g>
    </IconSvg>
  );
}

/* 71. HeadphoneOff — HeadphoneOffLu */
export function HeadphoneOffIcon({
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
        <path d="M21 14h-1.343M9.128 3.47A9 9 0 0 1 21 12v3.343M2 2l20 20m-1.586-1.586A2 2 0 0 1 19 21h-1a2 2 0 0 1-2-2v-3M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 2.636-6.364" />
      </motion.g>
    </IconSvg>
  );
}

/* 72. Headset — HeadsetLu */
export function HeadsetIcon({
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
        <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z" />
        <path d="M21 16v2a4 4 0 0 1-4 4h-5" />
      </motion.g>
    </IconSvg>
  );
}

/* 73. HeartCrack — HeartCrackLu */
export function HeartCrackIcon({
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
        <path d="M12.409 5.824c-.702.792-1.15 1.496-1.415 2.166l2.153 2.156a.5.5 0 0 1 0 .707l-2.293 2.293a.5.5 0 0 0 0 .707L12 15" />
        <path d="M13.508 20.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.677a.6.6 0 0 0 .818.001A5.5 5.5 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5z" />
      </motion.g>
    </IconSvg>
  );
}

/* 74. HeartHandshake — HeartHandshakeLu */
export function HeartHandshakeIcon({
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
        <path d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676a.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052a2.12 2.12 0 0 0-.004-3a2.124 2.124 0 1 0 3-3a2.124 2.124 0 0 0 3.004 0a2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0a2 2 0 0 1 0-2.828l2.823-2.762" />
      </motion.g>
    </IconSvg>
  );
}

/* 75. HeartMinus — HeartMinusLu */
export function HeartMinusIcon({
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
        <path d="m14.876 18.99l-1.368 1.323a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.676a.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5a5.2 5.2 0 0 1-.244 1.572M15 15h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 76. HeartPlus — HeartPlusLu */
export function HeartPlusIcon({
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
        <path d="m14.479 19.374l-.971.939a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.676a.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5a5.2 5.2 0 0 1-.219 1.49M15 15h6m-3-3v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 77. HeartPulse — HeartPulseLu */
export function HeartPulseIcon({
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
        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676a.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
        <path d="M3.22 13H9.5l.5-1l2 4.5l2-7l1.5 3.5h5.27" />
      </motion.g>
    </IconSvg>
  );
}

/* 78. HeartX — HeartXLu */
export function HeartXIcon({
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
        <path d="m15.5 12.5l5 5m0-5l-5 5m6.455-8.726a5.5 5.5 0 0 0-9.546-2.95a.6.6 0 0 1-.818 0A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.508 5.332a2 2 0 0 0 2.57.352" />
      </motion.g>
    </IconSvg>
  );
}

/* 79. Heater — HeaterLu */
export function HeaterIcon({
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
        <path d="M11 8c2-3-2-3 0-6m4.5 6c2-3-2-3 0-6M6 10h.01M6 14h.01M10 16v-4m4 4v-4m4 4v-4" />
        <path d="M20 6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3M5 20v2m14-2v2" />
      </motion.g>
    </IconSvg>
  );
}

/* 80. Helicopter — HelicopterLu */
export function HelicopterIcon({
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
        animate={active && !reduced ? { x: [0, 1.6, 0], y: [0, -1.8, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M11 17v4m3-18v8a2 2 0 0 0 2 2h5.865M17 17v4" />
        <path d="M18 17a4 4 0 0 0 4-4a8 6 0 0 0-8-6a6 5 0 0 0-6 5v3a2 2 0 0 0 2 2zM2 10v5M6 3h16M7 21h14M8 13H2" />
      </motion.g>
    </IconSvg>
  );
}

/* 81. Hexagon — HexagonLu */
export function HexagonIcon({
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
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16" />
      </motion.g>
    </IconSvg>
  );
}

/* 82. Highlighter — HighlighterLu */
export function HighlighterIcon({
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
        animate={active && !reduced ? { x: [0, 1.6, 0], y: [0, -1.6, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="m9 11l-6 6v3h9l3-3" />
        <path d="m22 12l-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 83. HockeyStick — HockeyStickLu */
export function HockeyStickIcon({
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
        style={pivot(10, 18)}
        animate={{ rotate: active && !reduced ? -12 : 0, y: active && !reduced ? -1 : 0 }}
        transition={easeOut}
      >
        <path d="M11 4v4c0 1.1-2.025 2-4.5 2S2 9.1 2 8V4m16.21-.894a2 2 0 0 1 3.579 1.789l-6.895 13.789A6 6 0 0 1 9.529 22H4.5a1 1 0 0 1 0-5h5.528a2 2 0 0 0 1.788-1.105zm.38 8.189l-3.578-1.789m5.778-2.611l-3.578-1.789M7 17v5" />
        <ellipse cx="6.5" cy="4" rx="4.5" ry="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 84. Hole — HoleLu */
export function HoleIcon({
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
        <path d="M2.57 14a10 6 0 0 1 18.86 0" />
        <ellipse cx="12" cy="12" rx="10" ry="6" />
      </motion.g>
    </IconSvg>
  );
}

/* 85. Hop — HopLu */
export function HopIcon({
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
        <path d="M10.82 16.12c1.69.6 3.91.79 5.18.85c.55.03 1-.42.97-.97c-.06-1.27-.26-3.5-.85-5.18M11.5 6.5c1.64 0 5-.38 6.71-1.07c.52-.2.55-.82.12-1.17A10 10 0 0 0 4.26 18.33c.35.43.96.4 1.17-.12c.69-1.71 1.07-5.07 1.07-6.71c1.34.45 3.1.9 4.88.62a.88.88 0 0 0 .73-.74c.3-2.14-.15-3.5-.61-4.88" />
        <path d="M15.62 16.95c.2.85.62 2.76.5 4.28a.77.77 0 0 1-.9.7a16.6 16.6 0 0 1-4.08-1.36" />
        <path d="M16.13 21.05c1.65.63 3.68.84 4.87.91a.9.9 0 0 0 .96-.96a17.7 17.7 0 0 0-.9-4.87" />
        <path d="M16.94 15.62c.86.2 2.77.62 4.29.5a.77.77 0 0 0 .7-.9a16.6 16.6 0 0 0-1.36-4.08" />
        <path d="M17.99 5.52a20.8 20.8 0 0 1 3.15 4.5a.8.8 0 0 1-.68 1.13c-2.33.2-5.3-.32-8.27-1.57M4.93 4.93L3 3a.7.7 0 0 1 0-1m6.58 10.18c1.24 2.98 1.77 5.95 1.57 8.28a.8.8 0 0 1-1.13.68a20.8 20.8 0 0 1-4.5-3.15" />
      </motion.g>
    </IconSvg>
  );
}

/* 86. HopOff — HopOffLu */
export function HopOffIcon({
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
        <path d="M10.82 16.12c1.69.6 3.91.79 5.18.85c.28.01.53-.09.7-.27" />
        <path d="M11.14 20.57c.52.24 2.44 1.12 4.08 1.37c.46.06.86-.25.9-.71c.12-1.52-.3-3.43-.5-4.28" />
        <path d="M16.13 21.05c1.65.63 3.68.84 4.87.91a.9.9 0 0 0 .7-.26M17.99 5.52a20.8 20.8 0 0 1 3.15 4.5a.8.8 0 0 1-.68 1.13c-1.17.1-2.5.02-3.9-.25" />
        <path d="M20.57 11.14c.24.52 1.12 2.44 1.37 4.08c.04.3-.08.59-.31.75M4.93 4.93a10 10 0 0 0-.67 13.4c.35.43.96.4 1.17-.12c.69-1.71 1.07-5.07 1.07-6.71c1.34.45 3.1.9 4.88.62a.85.85 0 0 0 .48-.24" />
        <path d="M5.52 17.99c1.05.95 2.91 2.42 4.5 3.15a.8.8 0 0 0 1.13-.68c.2-2.34-.33-5.3-1.57-8.28m-1.23-9.5a10 10 0 0 1 9.98 1.58c.43.35.4.96-.12 1.17c-1.5.6-4.3.98-6.07 1.05M2 2l20 20" />
      </motion.g>
    </IconSvg>
  );
}

/* 87. Hospital — HospitalLu */
export function HospitalIcon({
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
        <path d="M12 7v4m2 10v-3a2 2 0 0 0-4 0v3m4-12h-4" />
        <path d="M18 11h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2" />
        <path d="M18 21V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16" />
      </motion.g>
    </IconSvg>
  );
}

/* 88. HotAirBalloon — HotAirBalloonLu */
export function HotAirBalloonIcon({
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
        animate={active && !reduced ? { y: [0, -2.4, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M11.5 18C10 15 9 12 9 9a3 7 0 0 1 6 0c0 3-1 6-2.5 9" />
        <path d="M15 18c3-3 5-5 5-9A8 7 0 0 0 4 9c0 4 2 6 5 9m6 0H9v3a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1z" />
      </motion.g>
    </IconSvg>
  );
}

/* 89. HourglassCog — HourglassCogLu */
export function HourglassCogIcon({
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
        <path d="m14.305 19.53l.923-.382m0-2.296l-.923-.383m2.547-1.241l-.383-.923m.383 6.467l-.383.924M17 2v4.172a2 2 0 0 1-.586 1.414l-8.828 8.828A2 2 0 0 0 7 17.828V22m12.148-6.772l.383-.923m-.001 7.391l-.382-.924m1.624-3.92l.924-.383m-.924 2.679l.924.383M5 22h6.159M5 2h14" />
        <path d="M7 2v4.172a2 2 0 0 0 .586 1.414l5.188 5.188" />
        <circle cx="18" cy="18" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 90. HouseArrowLeft — HouseArrowLeftLu */
export function HouseArrowLeftIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12.343 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .709-1.527l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10.001v2.354M18 15l-3 3" />
        <path d="M21 18h-6l3 3m-9 0v-8a1 1 0 0 1 1-.999h4a1 1 0 0 1 .857.485" />
      </motion.g>
    </IconSvg>
  );
}

/* 91. HouseArrowRight — HouseArrowRightLu */
export function HouseArrowRightIcon({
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
        <path d="M12.353 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v2.344" />
        <path d="M14.87 12.508A1 1 0 0 0 14 12h-4a1 1 0 0 0-1 1v8m8.999 0l3-3h-6m6 0l-3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 92. HouseCog — HouseCogLu */
export function HouseCogIcon({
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
        <path d="M10.584 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .709-1.527l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10.001v.583" />
        <path d="M14 12h-4a1 1 0 0 0-1 1v8m5.305-1.47l.923-.382m.001-2.296l-.924-.383m2.547-1.241l-.383-.923m.383 6.468l-.383.924m2.679-6.469l.383-.923m-.001 7.392l-.382-.924m1.625-3.921l.922-.383m-.922 2.679l.922.383" />
        <circle cx="18" cy="18" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 93. HouseCrackGround — HouseCrackGroundLu */
export function HouseCrackGroundIcon({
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
        <path d="m12 16l-2.766 1.76a.5.5 0 0 0-.067.793l1.625 1.464a.5.5 0 0 1-.051.784L9 22m3.961-5.68l1.215-4.534a1 1 0 0 0-.709-1.228l-1.936-.52a1 1 0 0 0-1.227.71l-1.15 4.303m7.93 2.289a2 2 0 0 1-1.158-.032" />
        <path d="m18.213 17.033l1.851-6.914a1.6 1.6 0 0 0-.232-1.331L15.657 2.68a1.6 1.6 0 0 0-2.002-.538l-6.667 3.2a1.6 1.6 0 0 0-.865 1.036L3.816 15" />
        <path d="M2 15h6.838a1 1 0 0 1 .316.051l6.772 2.257a2 2 0 0 0 1.158.033L22 16" />
      </motion.g>
    </IconSvg>
  );
}

/* 94. HouseHeart — HouseHeartLu */
export function HouseHeartIcon({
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
        <path d="M8.62 13.8A2.25 2.25 0 1 1 12 10.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
        <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      </motion.g>
    </IconSvg>
  );
}

/* 95. HousePlug — HousePlugLu */
export function HousePlugIcon({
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
        <path d="M10 12V8.964M14 12V8.964M15 12a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2a1 1 0 0 1 1-1z" />
        <path d="M8.5 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-2" />
      </motion.g>
    </IconSvg>
  );
}

/* 96. HousePlusCenter — HousePlusCenterLu */
export function HousePlusCenterIcon({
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
        <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm9 0v6m-3-3h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 97. HouseWifi — HouseWifiLu */
export function HouseWifiIcon({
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
        <path d="M9.5 13.866a4 4 0 0 1 5 .01M12 17h.01" />
        <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <path d="M7 10.754a8 8 0 0 1 10 0" />
      </motion.g>
    </IconSvg>
  );
}

/* 98. Houses — HousesLu */
export function HousesIcon({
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
        <path d="m12.681 4.24l.834-.715a1.45 1.45 0 0 1 1.88 0l5.09 4.364A1.45 1.45 0 0 1 21 9v6.546a1.45 1.45 0 0 1-1 1.381m-4.515-5.038A1.45 1.45 0 0 1 16 13v6.546A1.454 1.454 0 0 1 14.546 21H4.364a1.454 1.454 0 0 1-1.454-1.454V13a1.45 1.45 0 0 1 .515-1.111l5.09-4.364a1.45 1.45 0 0 1 1.88 0z" />
        <path d="M7.41 20.546v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4" />
      </motion.g>
    </IconSvg>
  );
}

/* 99. IceCreamBowl — IceCreamBowlLu */
export function IceCreamBowlIcon({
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
        <path d="M12 17c5 0 8-2.69 8-6H4c0 3.31 3 6 8 6m-4 4h8m-4-3v3M5.14 11a3.5 3.5 0 1 1 6.71 0" />
        <path d="M12.14 11a3.5 3.5 0 1 1 6.71 0" />
        <path d="M15.5 6.5a3.5 3.5 0 1 0-7 0" />
      </motion.g>
    </IconSvg>
  );
}

/* 100. IceCreamCone — IceCreamConeLu */
export function IceCreamConeIcon({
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
        <path d="m7 11l4.08 10.35a1 1 0 0 0 1.84 0L17 11m0-4A5 5 0 0 0 7 7m10 0a2 2 0 0 1 0 4H7a2 2 0 0 1 0-4" />
      </motion.g>
    </IconSvg>
  );
}

export const ANIMATED_BATCH_3H_ITEMS: AnimatedBatch3HItem[] = [
  { id: "georgian-lari", label: "Georgian Lari", componentName: "GeorgianLariIcon", motionSpec: "Smooth stroke draw-on reveal", category: "Batch 3H", Icon: GeorgianLariIcon },
  { id: "germ", label: "Germ", componentName: "GermIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3H", Icon: GermIcon },
  { id: "germ-off", label: "Germ Off", componentName: "GermOffIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3H", Icon: GermOffIcon },
  { id: "ghost", label: "Ghost", componentName: "GhostIcon", motionSpec: "Ghost hovers up -2.4px", category: "Batch 3H", Icon: GhostIcon },
  { id: "git-branch-minus", label: "Git Branch Minus", componentName: "GitBranchMinusIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3H", Icon: GitBranchMinusIcon },
  { id: "git-branch-plus", label: "Git Branch Plus", componentName: "GitBranchPlusIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3H", Icon: GitBranchPlusIcon },
  { id: "git-commit-vertical", label: "Git Commit Vertical", componentName: "GitCommitVerticalIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3H", Icon: GitCommitVerticalIcon },
  { id: "git-compare-arrows", label: "Git Compare Arrows", componentName: "GitCompareArrowsIcon", motionSpec: "Compare arrows shift +1.8px", category: "Batch 3H", Icon: GitCompareArrowsIcon },
  { id: "git-fork", label: "Git Fork", componentName: "GitForkIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3H", Icon: GitForkIcon },
  { id: "git-graph", label: "Git Graph", componentName: "GitGraphIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3H", Icon: GitGraphIcon },
  { id: "git-merge-conflict", label: "Git Merge Conflict", componentName: "GitMergeConflictIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3H", Icon: GitMergeConflictIcon },
  { id: "git-pull-request-arrow", label: "Git Pull Request Arrow", componentName: "GitPullRequestArrowIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3H", Icon: GitPullRequestArrowIcon },
  { id: "git-pull-request-closed", label: "Git Pull Request Closed", componentName: "GitPullRequestClosedIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3H", Icon: GitPullRequestClosedIcon },
  { id: "git-pull-request-create", label: "Git Pull Request Create", componentName: "GitPullRequestCreateIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3H", Icon: GitPullRequestCreateIcon },
  { id: "git-pull-request-draft", label: "Git Pull Request Draft", componentName: "GitPullRequestDraftIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3H", Icon: GitPullRequestDraftIcon },
  { id: "glass-water", label: "Glass Water", componentName: "GlassWaterIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 3H", Icon: GlassWaterIcon },
  { id: "glasses", label: "Glasses", componentName: "GlassesIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 3H", Icon: GlassesIcon },
  { id: "globe-ban", label: "Globe Ban", componentName: "GlobeBanIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3H", Icon: GlobeBanIcon },
  { id: "globe-check", label: "Globe Check", componentName: "GlobeCheckIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3H", Icon: GlobeCheckIcon },
  { id: "globe-clock", label: "Globe Clock", componentName: "GlobeClockIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3H", Icon: GlobeClockIcon },
  { id: "globe-lock", label: "Globe Lock", componentName: "GlobeLockIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3H", Icon: GlobeLockIcon },
  { id: "globe-off", label: "Globe Off", componentName: "GlobeOffIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3H", Icon: GlobeOffIcon },
  { id: "globe-plus", label: "Globe Plus", componentName: "GlobePlusIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3H", Icon: GlobePlusIcon },
  { id: "globe-x", label: "Globe X", componentName: "GlobeXIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3H", Icon: GlobeXIcon },
  { id: "goal", label: "Goal", componentName: "GoalIcon", motionSpec: "Restrained pulse 1.07 around center", category: "Batch 3H", Icon: GoalIcon },
  { id: "golf-ball", label: "Golf Ball", componentName: "GolfBallIcon", motionSpec: "Restrained pulse 1.07 around center", category: "Batch 3H", Icon: GolfBallIcon },
  { id: "gpu", label: "Gpu", componentName: "GpuIcon", motionSpec: "Restrained pulse 1.07 around center", category: "Batch 3H", Icon: GpuIcon },
  { id: "grape", label: "Grape", componentName: "GrapeIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 3H", Icon: GrapeIcon },
  { id: "graph-hub", label: "Graph Hub", componentName: "GraphHubIcon", motionSpec: "Hub graph rotates 30° detent", category: "Batch 3H", Icon: GraphHubIcon },
  { id: "graph-path", label: "Graph Path", componentName: "GraphPathIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 3H", Icon: GraphPathIcon },
  { id: "graph-ring", label: "Graph Ring", componentName: "GraphRingIcon", motionSpec: "Ring graph turns 45° detent", category: "Batch 3H", Icon: GraphRingIcon },
  { id: "graph-star", label: "Graph Star", componentName: "GraphStarIcon", motionSpec: "Star graph rotates 36° detent", category: "Batch 3H", Icon: GraphStarIcon },
  { id: "grid2x2", label: "Grid 2x 2", componentName: "Grid2x2Icon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3H", Icon: Grid2x2Icon },
  { id: "grid2x2-check", label: "Grid 2x 2 Check", componentName: "Grid2x2CheckIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3H", Icon: Grid2x2CheckIcon },
  { id: "grid2x2-x", label: "Grid 2x 2 X", componentName: "Grid2x2XIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3H", Icon: Grid2x2XIcon },
  { id: "grid3x2", label: "Grid 3x 2", componentName: "Grid3x2Icon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 3H", Icon: Grid3x2Icon },
  { id: "grid3x3-off", label: "Grid 3x 3 Off", componentName: "Grid3x3OffIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3H", Icon: Grid3x3OffIcon },
  { id: "grid-lines", label: "Grid Lines", componentName: "GridLinesIcon", motionSpec: "Smooth stroke draw-on reveal", category: "Batch 3H", Icon: GridLinesIcon },
  { id: "grid-lines-horizontal", label: "Grid Lines Horizontal", componentName: "GridLinesHorizontalIcon", motionSpec: "Smooth stroke draw-on reveal", category: "Batch 3H", Icon: GridLinesHorizontalIcon },
  { id: "grid-lines-vertical", label: "Grid Lines Vertical", componentName: "GridLinesVerticalIcon", motionSpec: "Smooth stroke draw-on reveal", category: "Batch 3H", Icon: GridLinesVerticalIcon },
  { id: "grip", label: "Grip", componentName: "GripIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 3H", Icon: GripIcon },
  { id: "groceries", label: "Groceries", componentName: "GroceriesIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 3H", Icon: GroceriesIcon },
  { id: "group", label: "Group", componentName: "GroupIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 3H", Icon: GroupIcon },
  { id: "guitar", label: "Guitar", componentName: "GuitarIcon", motionSpec: "Guitar tilts -10°", category: "Batch 3H", Icon: GuitarIcon },
  { id: "guitar-electric", label: "Guitar Electric", componentName: "GuitarElectricIcon", motionSpec: "Electric guitar tilts -10°", category: "Batch 3H", Icon: GuitarElectricIcon },
  { id: "half-note", label: "Half Note", componentName: "HalfNoteIcon", motionSpec: "Restrained pulse 1.07 around center", category: "Batch 3H", Icon: HalfNoteIcon },
  { id: "ham", label: "Ham", componentName: "HamIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 3H", Icon: HamIcon },
  { id: "hamburger", label: "Hamburger", componentName: "HamburgerIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 3H", Icon: HamburgerIcon },
  { id: "hand", label: "Hand", componentName: "HandIcon", motionSpec: "Hand waves -12° from wrist", category: "Batch 3H", Icon: HandIcon },
  { id: "hand-coins", label: "Hand Coins", componentName: "HandCoinsIcon", motionSpec: "Hand tilts -8° gently", category: "Batch 3H", Icon: HandCoinsIcon },
  { id: "hand-fist", label: "Hand Fist", componentName: "HandFistIcon", motionSpec: "Fist pumps -10°", category: "Batch 3H", Icon: HandFistIcon },
  { id: "hand-grab", label: "Hand Grab", componentName: "HandGrabIcon", motionSpec: "Hand tilts -10°", category: "Batch 3H", Icon: HandGrabIcon },
  { id: "hand-heart", label: "Hand Heart", componentName: "HandHeartIcon", motionSpec: "Hand heart lifts gently", category: "Batch 3H", Icon: HandHeartIcon },
  { id: "hand-helping", label: "Hand Helping", componentName: "HandHelpingIcon", motionSpec: "Helping hand lifts gently", category: "Batch 3H", Icon: HandHelpingIcon },
  { id: "hand-platter", label: "Hand Platter", componentName: "HandPlatterIcon", motionSpec: "Platter hand tilts -8°", category: "Batch 3H", Icon: HandPlatterIcon },
  { id: "hand-truck", label: "Hand Truck", componentName: "HandTruckIcon", motionSpec: "Hand truck rolls +2px", category: "Batch 3H", Icon: HandTruckIcon },
  { id: "handbag", label: "Handbag", componentName: "HandbagIcon", motionSpec: "Handbag sways -10° from handle", category: "Batch 3H", Icon: HandbagIcon },
  { id: "handle-bottom-right", label: "Handle Bottom Right", componentName: "HandleBottomRightIcon", motionSpec: "Corner handle drags +1.6px", category: "Batch 3H", Icon: HandleBottomRightIcon },
  { id: "hands-folded", label: "Hands Folded", componentName: "HandsFoldedIcon", motionSpec: "Folded hands bow -8°", category: "Batch 3H", Icon: HandsFoldedIcon },
  { id: "hard-drive-download", label: "Hard Drive Download", componentName: "HardDriveDownloadIcon", motionSpec: "Drive download settles +2.2px", category: "Batch 3H", Icon: HardDriveDownloadIcon },
  { id: "hard-drive-upload", label: "Hard Drive Upload", componentName: "HardDriveUploadIcon", motionSpec: "Drive upload lifts -2.2px", category: "Batch 3H", Icon: HardDriveUploadIcon },
  { id: "hat-glasses", label: "Hat Glasses", componentName: "HatGlassesIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 3H", Icon: HatGlassesIcon },
  { id: "haze", label: "Haze", componentName: "HazeIcon", motionSpec: "Haze drifts right +2px", category: "Batch 3H", Icon: HazeIcon },
  { id: "hd", label: "Hd", componentName: "HdIcon", motionSpec: "Restrained pulse 1.07 around center", category: "Batch 3H", Icon: HdIcon },
  { id: "hdmi-port", label: "Hdmi Port", componentName: "HdmiPortIcon", motionSpec: "Restrained pulse 1.07 around center", category: "Batch 3H", Icon: HdmiPortIcon },
  { id: "heading1", label: "Heading 1", componentName: "Heading1Icon", motionSpec: "Smooth stroke draw-on reveal", category: "Batch 3H", Icon: Heading1Icon },
  { id: "heading2", label: "Heading 2", componentName: "Heading2Icon", motionSpec: "Smooth stroke draw-on reveal", category: "Batch 3H", Icon: Heading2Icon },
  { id: "heading3", label: "Heading 3", componentName: "Heading3Icon", motionSpec: "Smooth stroke draw-on reveal", category: "Batch 3H", Icon: Heading3Icon },
  { id: "heading5", label: "Heading 5", componentName: "Heading5Icon", motionSpec: "Smooth stroke draw-on reveal", category: "Batch 3H", Icon: Heading5Icon },
  { id: "heading6", label: "Heading 6", componentName: "Heading6Icon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 3H", Icon: Heading6Icon },
  { id: "headphone-off", label: "Headphone Off", componentName: "HeadphoneOffIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3H", Icon: HeadphoneOffIcon },
  { id: "headset", label: "Headset", componentName: "HeadsetIcon", motionSpec: "Restrained pulse 1.07 around center", category: "Batch 3H", Icon: HeadsetIcon },
  { id: "heart-crack", label: "Heart Crack", componentName: "HeartCrackIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3H", Icon: HeartCrackIcon },
  { id: "heart-handshake", label: "Heart Handshake", componentName: "HeartHandshakeIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3H", Icon: HeartHandshakeIcon },
  { id: "heart-minus", label: "Heart Minus", componentName: "HeartMinusIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3H", Icon: HeartMinusIcon },
  { id: "heart-plus", label: "Heart Plus", componentName: "HeartPlusIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3H", Icon: HeartPlusIcon },
  { id: "heart-pulse", label: "Heart Pulse", componentName: "HeartPulseIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3H", Icon: HeartPulseIcon },
  { id: "heart-x", label: "Heart X", componentName: "HeartXIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3H", Icon: HeartXIcon },
  { id: "heater", label: "Heater", componentName: "HeaterIcon", motionSpec: "Restrained pulse 1.07 around center", category: "Batch 3H", Icon: HeaterIcon },
  { id: "helicopter", label: "Helicopter", componentName: "HelicopterIcon", motionSpec: "Helicopter lifts up-right", category: "Batch 3H", Icon: HelicopterIcon },
  { id: "hexagon", label: "Hexagon", componentName: "HexagonIcon", motionSpec: "Hexagon rotates 30° detent", category: "Batch 3H", Icon: HexagonIcon },
  { id: "highlighter", label: "Highlighter", componentName: "HighlighterIcon", motionSpec: "Highlighter strokes up-right", category: "Batch 3H", Icon: HighlighterIcon },
  { id: "hockey-stick", label: "Hockey Stick", componentName: "HockeyStickIcon", motionSpec: "Hockey stick swings -12°", category: "Batch 3H", Icon: HockeyStickIcon },
  { id: "hole", label: "Hole", componentName: "HoleIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 3H", Icon: HoleIcon },
  { id: "hop", label: "Hop", componentName: "HopIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3H", Icon: HopIcon },
  { id: "hop-off", label: "Hop Off", componentName: "HopOffIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3H", Icon: HopOffIcon },
  { id: "hospital", label: "Hospital", componentName: "HospitalIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 3H", Icon: HospitalIcon },
  { id: "hot-air-balloon", label: "Hot Air Balloon", componentName: "HotAirBalloonIcon", motionSpec: "Balloon floats up -2.4px", category: "Batch 3H", Icon: HotAirBalloonIcon },
  { id: "hourglass-cog", label: "Hourglass Cog", componentName: "HourglassCogIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3H", Icon: HourglassCogIcon },
  { id: "house-arrow-left", label: "House Arrow Left", componentName: "HouseArrowLeftIcon", motionSpec: "House glides left -2.2px", category: "Batch 3H", Icon: HouseArrowLeftIcon },
  { id: "house-arrow-right", label: "House Arrow Right", componentName: "HouseArrowRightIcon", motionSpec: "House glides right +2.2px", category: "Batch 3H", Icon: HouseArrowRightIcon },
  { id: "house-cog", label: "House Cog", componentName: "HouseCogIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3H", Icon: HouseCogIcon },
  { id: "house-crack-ground", label: "House Crack Ground", componentName: "HouseCrackGroundIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3H", Icon: HouseCrackGroundIcon },
  { id: "house-heart", label: "House Heart", componentName: "HouseHeartIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 3H", Icon: HouseHeartIcon },
  { id: "house-plug", label: "House Plug", componentName: "HousePlugIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3H", Icon: HousePlugIcon },
  { id: "house-plus-center", label: "House Plus Center", componentName: "HousePlusCenterIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 3H", Icon: HousePlusCenterIcon },
  { id: "house-wifi", label: "House Wifi", componentName: "HouseWifiIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3H", Icon: HouseWifiIcon },
  { id: "houses", label: "Houses", componentName: "HousesIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 3H", Icon: HousesIcon },
  { id: "ice-cream-bowl", label: "Ice Cream Bowl", componentName: "IceCreamBowlIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 3H", Icon: IceCreamBowlIcon },
  { id: "ice-cream-cone", label: "Ice Cream Cone", componentName: "IceCreamConeIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 3H", Icon: IceCreamConeIcon },
];
