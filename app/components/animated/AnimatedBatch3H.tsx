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

export interface AnimatedBatch3HItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 3H";
  Icon: (props: AnimatedIconProps) => ReactElement;
}

/* 1. GeorgianLari — GeorgianLariIcon */
export function GeorgianLariIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M5 20h14" />
      <motion.path
        d="M19 13a7 7 0 1 0 -7 7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M10 10V3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M14 10V3"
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

/* 2. Germ — GermIcon */
export function GermIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  const delayedCiliaTransition = reduced
    ? INSTANT
    : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE };
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M9.33 7.035c-.51 1.478 -1.786 2.93 -3.09 3.794A5 5 0 0 0 9 20a12.1 12.1 0 0 0 11.902 -9.916A6 6 0 0 0 9.33 7.035" />
      <path d="M13 15h.01" />
      <path d="M9 16h.01" />
      <motion.circle
        cx="15"
        cy="9"
        r="2"
        initial={false}
        style={pivot(15, 9)}
        animate={active && !reduced ? { scale: [1, 1.2, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M11 2l.925 1.848"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M22 5l-1.804 1"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M16 21l-1 -2.472"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M2 19l2.746 -1.373"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M19 2l-1 1.804"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={delayedCiliaTransition}
      />
      <motion.path
        d="M22 16l-2.474 -2.13"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={delayedCiliaTransition}
      />
      <motion.path
        d="M9 20v2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={delayedCiliaTransition}
      />
      <motion.path
        d="M3 10l2 2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={delayedCiliaTransition}
      />
    </IconSvg>
  );
}

/* 3. GermOff — GermOffIcon */
export function GermOffIcon({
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
        <path d="M11 2l.925 1.848M13 15h.01m.414-7.232a2 2 0 1 1 2.808 2.808M16 21l-1-2.472m1.988-1.54A12 12 0 0 1 9 20a5 5 0 0 1-2.759-9.171a8.8 8.8 0 0 0 2.307-2.28M19 2l-1 1.804M2 19l2.746-1.373" />
        <path d="m22 16l-2.474-2.13a12 12 0 0 0 1.376-3.786a6 6 0 0 0-10.313-5.151M22 5l-1.804 1M3 10l2 2m4 4h.01M9 20v2" />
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

/* 4. Ghost — GhostIcon */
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
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M7.528 20.472a1.6 1.6 0 0 1 2.277 0l1.057 1.056a1.6 1.6 0 0 0 2.276 0l1.057-1.056a1.6 1.6 0 0 1 2.277 0l1.114 1.114a1.4 1.4 0 0 0 2.414-1V10a8 8 0 0 0-16 0v10.586a1.4 1.4 0 0 0 2.414 1z" />
        <motion.path
          d="M9 10v1"
          initial={false}
          style={pivot(9, 10.5)}
          animate={active && !reduced ? { scaleY: [1, 0.2, 1] } : { scaleY: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
          }
        />
        <motion.path
          d="M15 10v1"
          initial={false}
          style={pivot(15, 10.5)}
          animate={active && !reduced ? { scaleY: [1, 0.2, 1] } : { scaleY: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 5. GitBranchMinus — GitBranchMinusIcon */
export function GitBranchMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M15 6a9 9 0 0 0 -9 9V3" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <motion.path
        d="M21 18h-6"
        initial={false}
        style={pivot(18, 18)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], scaleX: [1, 1.14, 1] }
            : { pathLength: 1, scaleX: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.78, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 6. GitBranchPlus — GitBranchPlusIcon */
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
      <path d="M6 3v12m12-6a3 3 0 1 0 0-6a3 3 0 0 0 0 6M6 21a3 3 0 1 0 0-6a3 3 0 0 0 0 6" />
      <path d="M15 6a9 9 0 0 0 -9 9" />
      <motion.g
        initial={false}
        style={pivot(18, 18)}
        animate={active && !reduced ? { rotate: 90 } : { rotate: 0 }}
        transition={easeOut}
      >
        <path d="M18 15v6" />
        <path d="M21 18h-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 7. GitCommitVertical — GitCommitVerticalIcon */
export function GitCommitVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M12 3v6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.circle
        cx="12"
        cy="12"
        r="3"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.22, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: active ? baseSec * 0.08 : 0, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 15v6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 8. GitCompareArrows — GitCompareArrowsIcon */
export function GitCompareArrowsIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="5" cy="6" r="3" />
      <motion.path
        d="M12 6h5a2 2 0 0 1 2 2v7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="m15 9l-3-3l3-3"
        initial={false}
        animate={active && !reduced ? { x: [0, -2.2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <circle cx="19" cy="18" r="3" />
      <motion.path
        d="M12 18H7a2 2 0 0 1-2-2V9"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="m9 15l3 3l-3 3"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 9. GitFork — GitForkIcon */
export function GitForkIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="18" r="3" />
      <path d="M12 12v3" />
      <motion.path
        d="M18 9v2c0 .6 -.4 1 -1 1H7c-.6 0 -1 -.4 -1 -1V9"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.circle
        cx="6"
        cy="6"
        r="3"
        initial={false}
        style={pivot(6, 6)}
        animate={active && !reduced ? { scale: [1, 1.2, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: active ? baseSec * 0.08 : 0, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.circle
        cx="18"
        cy="6"
        r="3"
        initial={false}
        style={pivot(18, 6)}
        animate={active && !reduced ? { scale: [1, 1.2, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: active ? baseSec * 0.14 : 0, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 10. GitGraph — GitGraphIcon */
export function GitGraphIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="5" cy="6" r="3" />
      <motion.path
        d="M5 9v6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <circle cx="5" cy="18" r="3" />
      <motion.path
        d="M12 3v18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.07 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 15.7A9 9 0 0 0 19 9"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.circle
        cx="19"
        cy="6"
        r="3"
        initial={false}
        style={pivot(19, 6)}
        animate={active && !reduced ? { scale: [1, 1.18, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: active ? baseSec * 0.18 : 0, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 11. GitMergeConflict — GitMergeConflictIcon */
export function GitMergeConflictIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 6h4a2 2 0 0 1 2 2v7" />
      <path d="M6 12v9" />
      <circle cx="18" cy="18" r="3" />
      <motion.g
        initial={false}
        style={pivot(6, 6)}
        animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <motion.path
          d="M8.5 3.5l-5 5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={quick}
        />
        <motion.path
          d="M8.5 8.5l-5 -5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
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

/* 12. GitPullRequestArrow — GitPullRequestArrowIcon */
export function GitPullRequestArrowIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="5" cy="6" r="3" />
      <path d="M5 9v12" />
      <circle cx="19" cy="18" r="3" />
      <motion.path
        d="M12 6h5a2 2 0 0 1 2 2v7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="m15 9l-3-3l3-3"
        initial={false}
        animate={active && !reduced ? { x: [0, -2.2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 13. GitPullRequestClosed — GitPullRequestClosedIcon */
export function GitPullRequestClosedIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M18 11.62V15" />
      <path d="M6 9v12" />
      <circle cx="18" cy="18" r="3" />
      <circle cx="6" cy="6" r="3" />
      <motion.g
        initial={false}
        style={pivot(18, 6)}
        animate={active && !reduced ? { scale: [1, 1.1, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <motion.path
          d="M15.5 3.5l5 5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={quick}
        />
        <motion.path
          d="M15.5 8.5l5 -5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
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

/* 14. GitPullRequestCreate — GitPullRequestCreateIcon */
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
      <circle cx="6" cy="6" r="3" />
      <path d="M6 9v12" />
      <path d="M13 6h3a2 2 0 0 1 2 2v3" />
      <motion.g
        initial={false}
        style={pivot(18, 18)}
        animate={active && !reduced ? { rotate: 90 } : { rotate: 0 }}
        transition={easeOut}
      >
        <path d="M18 15v6" />
        <path d="M21 18h-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 15. GitPullRequestDraft — GitPullRequestDraftIcon */
export function GitPullRequestDraftIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="18" cy="18" r="3" />
      <circle cx="6" cy="6" r="3" />
      <path d="M6 9v12" />
      <motion.path
        d="M18 11v-1"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M18 6V5"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: active ? baseSec * 0.1 : 0, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 16. GlassWater — GlassWaterIcon */
export function GlassWaterIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79z" />
      <motion.path
        d="M6 12a5 5 0 0 1 6 0a5 5 0 0 0 6 0"
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { rotate: [0, -5.5, 4.5, 0], y: [0, -0.7, 0.3, 0] }
            : { rotate: 0, y: 0 }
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

/* 17. Glasses — GlassesIcon */
export function GlassesIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="6" cy="15" r="4" />
      <circle cx="18" cy="15" r="4" />
      <path d="M14 15a2 2 0 0 0 -2 -2a2 2 0 0 0 -2 2" />
      <motion.path
        d="M2.5 13L5 7c.7 -1.3 1.4 -2 3 -2"
        initial={false}
        style={pivot(2.5, 13)}
        animate={active && !reduced ? { rotate: [0, 12, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M21.5 13L19 7c-.7 -1.3 -1.5 -2 -3 -2"
        initial={false}
        style={pivot(21.5, 13)}
        animate={active && !reduced ? { rotate: [0, -12, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 18. GlobeBan — GlobeBanIcon */
export function GlobeBanIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 22a14.48 14.48 0 0 1 -4.008 -10C7.993 9.136 9 5.258 11 2.05A10 10 0 0 0 12 22" />
      <path d="M15.86 14a14.5 14.5 0 0 1 -3.859 8a10 10 0 0 0 9.949 -9" />
      <path d="M2 12h10.5" />
      <motion.circle
        cx="18"
        cy="6"
        r="4"
        initial={false}
        style={pivot(18, 6)}
        animate={active && !reduced ? { scale: [1, 1.1, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M15.172 3.172l5.656 5.656"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 19. GlobeCheck — GlobeCheckIcon */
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
      <path d="M2 12h20A10 10 0 1 1 12 2a14.5 14.5 0 0 0 0 20a14.5 14.5 0 0 0 4-10" />
      <motion.path
        d="m15 6l2 2l4-4"
        initial={false}
        style={pivot(18, 6)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], scale: [1, 1.1, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.78, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 20. GlobeClock — GlobeClockIcon */
export function GlobeClockIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M15.5 15.758A14.5 14.5 0 0 1 12.001 22A10 10 0 0 1 9.5 2.316" />
      <path d="M2 12h7.5" />
      <path d="M21.678 14.5a10 10 0 0 1-9.677 7.5a14.48 14.48 0 0 1-4.009-10a16 16 0 0 1 .307-3" />
      <circle cx="17" cy="7" r="5" />
      <motion.path
        d="M17 5.5v1.7l1 .625"
        initial={false}
        style={pivot(17, 7.2)}
        animate={active && !reduced ? { rotate: 45 } : { rotate: 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 21. GlobeLock — GlobeLockIcon */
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
      <path d="M15.686 15A14.5 14.5 0 0 1 12 22a14.5 14.5 0 0 1 0-20a10 10 0 1 0 9.542 13" />
      <path d="M2 12h8.5" />
      <rect width="8" height="5" x="14" y="6" rx="1" />
      <motion.path
        d="M20 6V4a2 2 0 1 0 -4 0v2"
        initial={false}
        animate={active && !reduced ? { y: -1.6 } : { y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 22. GlobeOff — GlobeOffIcon */
export function GlobeOffIcon({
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
        <path d="M10.114 4.462A14.5 14.5 0 0 1 12 2a10 10 0 0 1 9.313 13.643m-5.756-.087A14.5 14.5 0 0 1 12 22A10 10 0 0 1 4.929 4.929" />
        <path d="M15.892 10.234A14.5 14.5 0 0 0 12 2a10 10 0 0 0 -3.643 .687" />
        <path d="M17.656 12H22" />
        <path d="M19.071 19.071A10 10 0 0 1 12 22A14.5 14.5 0 0 1 8.44 8.45" />
        <path d="M2 12h10" />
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

/* 23. GlobePlus — GlobePlusIcon */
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
      <path d="M15.929 10.563A14.5 14.5 0 0 1 12 22a1 1 0 0 1 0 -20a15 15 0 0 1 .68 .768" />
      <path d="M21.92 10.734A10 10 0 0 1 12 22a14.5 14.5 0 0 1 0 -20a10 10 0 0 1 1.266 .08" />
      <path d="M22 12H2" />
      <motion.g
        initial={false}
        style={pivot(19, 5)}
        animate={active && !reduced ? { rotate: 90 } : { rotate: 0 }}
        transition={easeOut}
      >
        <path d="M19 2v6" />
        <path d="M22 5h-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 24. GlobeX — GlobeXIcon */
export function GlobeXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 12h20A10 10 0 1 1 12 2a14.5 14.5 0 0 0 0 20a14.5 14.5 0 0 0 4-10" />
      <motion.g
        initial={false}
        style={pivot(18.5, 5.5)}
        animate={active && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <motion.path
          d="M16 3l5 5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={quick}
        />
        <motion.path
          d="M21 3l-5 5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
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

/* 25. Goal — GoalIcon */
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
      <path d="M20.561 10.222a9 9 0 1 1-12.55-5.29" />
      <motion.path
        d="M8.002 9.997a5 5 0 1 0 8.9 2.02"
        initial={false}
        style={pivot(12, 13)}
        animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 13V2l8 4l-8 4"
        initial={false}
        style={pivot(12, 13)}
        animate={active && !reduced ? { rotate: [0, -7, 4, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.35, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 26. GolfBall — GolfBallIcon */
export function GolfBallIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M10 16h.01M13 13h.01m.99 4h.01M16 10h.01m.99 4h.01"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, -28, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 27. Gpu — GpuIcon */
export function GpuIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M2 17h18a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H2m0 16V3m5 14v3a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-3" />
      <motion.circle
        cx="16"
        cy="11"
        r="2"
        initial={false}
        style={pivot(16, 11)}
        animate={
          active && !reduced
            ? { pathLength: [0.35, 1], rotate: [0, 120] }
            : { pathLength: 1, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.12 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.circle
        cx="8"
        cy="11"
        r="2"
        initial={false}
        style={pivot(8, 11)}
        animate={
          active && !reduced
            ? { pathLength: [0.35, 1], rotate: [0, 120] }
            : { pathLength: 1, rotate: 0 }
        }
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 28. Grape — GrapeIcon */
export function GrapeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 5V2l-5.89 5.89" />
      <motion.g
        initial={false}
        style={pivot(16.5, 7.5)}
        animate={active && !reduced ? { rotate: [0, -8, 4, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.36, 0.72, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      >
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

/* 29. GraphHub — GraphHubIcon */
export function GraphHubIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.circle
        cx="12"
        cy="7"
        r="4"
        initial={false}
        style={pivot(12, 7)}
        animate={active && !reduced ? { scale: [1, 1.09, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <circle cx="4" cy="19" r="2" />
      <circle cx="12" cy="19" r="2" />
      <circle cx="20" cy="19" r="2" />
      <motion.path
        d="M8 7a4 4 0 0 0 -4 4v6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M12 11v6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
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
        d="M16 7a4 4 0 0 1 4 4v6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.2 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 30. GraphPath — GraphPathIcon */
export function GraphPathIcon({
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
        d="M5.163 15.372l2.674 -3.744"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M10.628 11.163l3.744 2.674"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.65,
                delay: active ? baseSec * 0.14 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M16.895 13.21l2.21 -4.42"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.65,
                delay: active ? baseSec * 0.28 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <circle cx="16" cy="15" r="2" />
      <motion.circle
        cx="20"
        cy="7"
        r="2"
        initial={false}
        style={pivot(20, 7)}
        animate={active && !reduced ? { scale: [1, 1.22, 1] } : { scale: 1 }}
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
      <circle cx="4" cy="17" r="2" />
      <circle cx="9" cy="10" r="2" />
    </IconSvg>
  );
}

/* 31. GraphRing — GraphRingIcon */
export function GraphRingIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M19.919 14.143a8 8 0 0 0 -4.971 -8.583"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M4.081 14.143A8 8 0 0 1 9.052 5.56"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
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
      <motion.path
        d="M17.006 19.241a8 8 0 0 1 -10.011 0"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.24 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <circle cx="12" cy="5.001" r="3" />
      <circle cx="19" cy="17" r="3" />
      <circle cx="5" cy="17" r="3" />
    </IconSvg>
  );
}

/* 32. GraphStar — GraphStarIcon */
export function GraphStarIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.circle
        cx="11"
        cy="12"
        r="3"
        initial={false}
        style={pivot(11, 12)}
        animate={active && !reduced ? { scale: [1, 1.15, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12.342 9.316l1.764 -3.527"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M13.982 12.332l4.03 .447"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.06 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M12.59 14.545l2.35 3.759"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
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
      <motion.path
        d="M5.414 17.586L8.88 14.12"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.18 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M9.025 9.742L5.317 5.505"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.24 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <circle cx="15" cy="4" r="2" />
      <circle cx="16" cy="20" r="2" />
      <circle cx="20" cy="13" r="2" />
      <circle cx="4" cy="19" r="2" />
      <circle cx="4" cy="4" r="2" />
    </IconSvg>
  );
}

/* 33. Grid2x2 — Grid2x2Icon */
export function Grid2x2Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M12 3v18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M3 12h18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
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

/* 34. Grid2x2Check — Grid2x2CheckIcon */
export function Grid2x2CheckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M12 3v17a1 1 0 0 1 -1 1H5a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v6a1 1 0 0 1 -1 1H3" />
      <motion.path
        d="M16 19l2 2l4 -4"
        initial={false}
        style={pivot(19, 19)}
        animate={
          active && !reduced
            ? { pathLength: [0.1, 1], scale: [0.92, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 35. Grid2x2X — Grid2x2XIcon */
export function Grid2x2XIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M12 3v17a1 1 0 0 1 -1 1H5a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v6a1 1 0 0 1 -1 1H3" />
      <motion.path
        d="M16.5 16.5l5 5"
        initial={false}
        style={pivot(19, 19)}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M16.5 21.5l5 -5"
        initial={false}
        style={pivot(19, 19)}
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

/* 36. Grid3x2 — Grid3x2Icon */
export function Grid3x2Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M9 3v18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M15 3v18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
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
        d="M3 12h18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.2 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 37. Grid3x3Off — Grid3x3OffIcon */
export function Grid3x3OffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ opacity: active && !reduced ? 0.72 : 1 }}
        transition={easeOut}
      >
        <path d="M15 9.344V3" />
        <path d="M20.414 20.414A2 2 0 0 1 19 21H5a2 2 0 0 1 -2 -2V5a2 2 0 0 1 .586 -1.414" />
        <path d="M20.656 15H21" />
        <path d="M21 9h-6.344" />
        <path d="M3 15h12v6" />
        <path d="M3 9h6v12" />
        <path d="M8.656 3H19a2 2 0 0 1 2 2v10.343" />
        <path d="M9 3v.344" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 38. GridLines — GridLinesIcon */
export function GridLinesIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M3 9h18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M3 15h18"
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
      <motion.path
        d="M9 3v18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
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
      <motion.path
        d="M15 3v18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.24 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 39. GridLinesHorizontal — GridLinesHorizontalIcon */
export function GridLinesHorizontalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M3 9h18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M3 15h18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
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

/* 40. GridLinesVertical — GridLinesVerticalIcon */
export function GridLinesVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M9 3v18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M15 3v18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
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

/* 41. Grip — GripIcon */
export function GripIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.circle
        cx="5"
        cy="5"
        r="1"
        initial={false}
        style={pivot(5, 5)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.circle
        cx="12"
        cy="5"
        r="1"
        initial={false}
        style={pivot(12, 5)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.65,
                delay: active ? baseSec * 0.06 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.circle
        cx="5"
        cy="12"
        r="1"
        initial={false}
        style={pivot(5, 12)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.65,
                delay: active ? baseSec * 0.06 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.circle
        cx="19"
        cy="5"
        r="1"
        initial={false}
        style={pivot(19, 5)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.65,
                delay: active ? baseSec * 0.12 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.circle
        cx="12"
        cy="12"
        r="1"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.65,
                delay: active ? baseSec * 0.12 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.circle
        cx="5"
        cy="19"
        r="1"
        initial={false}
        style={pivot(5, 19)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.65,
                delay: active ? baseSec * 0.12 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.circle
        cx="19"
        cy="12"
        r="1"
        initial={false}
        style={pivot(19, 12)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.65,
                delay: active ? baseSec * 0.18 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.circle
        cx="12"
        cy="19"
        r="1"
        initial={false}
        style={pivot(12, 19)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.65,
                delay: active ? baseSec * 0.18 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.circle
        cx="19"
        cy="19"
        r="1"
        initial={false}
        style={pivot(19, 19)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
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
      />
    </IconSvg>
  );
}

/* 42. Groceries — GroceriesIcon */
export function GroceriesIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 12.006A1 1 0 0 1 4.994 11H19a1 1 0 0 1 1 1v7a2 2 0 0 1 -2 2H6a2 2 0 0 1 -2 -2z" />
      <motion.path
        d="M10 15h4"
        initial={false}
        style={pivot(12, 15)}
        animate={active && !reduced ? { scaleX: 1.18 } : { scaleX: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M7 11a4 4 0 0 1 -4 -4V5a1 1 0 0 1 1 -1h2a4 4 0 0 1 3.584 2.222"
        initial={false}
        style={pivot(7, 11)}
        animate={active && !reduced ? { rotate: -7 } : { rotate: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M19.424 11.095a2.5 2.5 0 0 0 .471 -2.309a2 2 0 0 0 .424 -3.286a2 2 0 0 0 -2.143 -3.322a2 2 0 0 0 -.676 .502a2 2 0 0 0 -3.287 .424a2.5 2.5 0 0 0 -3.189 2.06A3 3 0 0 0 12 11l4 -4"
        initial={false}
        style={pivot(15.5, 11)}
        animate={active && !reduced ? { rotate: 7 } : { rotate: 0 }}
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

/* 43. Group — GroupIcon */
export function GroupIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M3 7V5c0 -1.1 .9 -2 2 -2h2"
        initial={false}
        animate={active && !reduced ? { x: 1.2, y: 1.2 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M17 3h2c1.1 0 2 .9 2 2v2"
        initial={false}
        animate={active && !reduced ? { x: -1.2, y: 1.2 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M21 17v2c0 1.1 -.9 2 -2 2h-2"
        initial={false}
        animate={active && !reduced ? { x: -1.2, y: -1.2 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M7 21H5c-1.1 0 -2 -.9 -2 -2v-2"
        initial={false}
        animate={active && !reduced ? { x: 1.2, y: -1.2 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="7"
        height="5"
        x="7"
        y="7"
        rx="1"
        initial={false}
        animate={active && !reduced ? { x: 0.7, y: 0.7 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="7"
        height="5"
        x="10"
        y="12"
        rx="1"
        initial={false}
        animate={active && !reduced ? { x: -0.7, y: -0.7 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 44. Guitar — GuitarIcon */
export function GuitarIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(7, 17)}
        animate={active && !reduced ? { rotate: -8 } : { rotate: 0 }}
        transition={easeOut}
      >
        <path d="M11.9 12.1l4.514 -4.514" />
        <path d="M20.1 2.3a1 1 0 0 0 -1.4 0l-1.114 1.114A2 2 0 0 0 17 4.828v1.344a2 2 0 0 1 -.586 1.414A2 2 0 0 1 17.828 7h1.344a2 2 0 0 0 1.414 -.586L21.7 5.3a1 1 0 0 0 0 -1.4z" />
        <path d="M8.23 9.85A3 3 0 0 1 11 8a5 5 0 0 1 5 5a3 3 0 0 1 -1.85 2.77l-.92 .38A2 2 0 0 0 12 18a4 4 0 0 1 -4 4a6 6 0 0 1 -6 -6a4 4 0 0 1 4 -4a2 2 0 0 0 1.85 -1.23z" />
        <motion.path
          d="M6 16l2 2"
          initial={false}
          animate={
            active && !reduced
              ? { x: [0, 0.8, -0.6, 0.4, 0], y: [0, -0.8, 0.6, -0.4, 0] }
              : { x: 0, y: 0 }
          }
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec,
                  times: [0, 0.25, 0.5, 0.75, 1],
                  ease: EASE_IN_OUT_CURVE,
                }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 45. GuitarElectric — GuitarElectricIcon */
export function GuitarElectricIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(7, 17)}
        animate={active && !reduced ? { rotate: -10 } : { rotate: 0 }}
        transition={easeOut}
      >
        <path d="M12.172 11.828l4.242 -4.242" />
        <path d="M16.414 7.586A2 2 0 0 0 17 6.172V5a2 2 0 0 1 1.177 -1.823L20.59 2.09a1 1 0 0 1 1.32 1.32l-1.088 2.412A2 2 0 0 1 19 7h-1a2 2 0 0 0 -1.586 .586" />
        <path d="M8.23 9.85a3 3 0 0 1 1.28 -1.454a1 1 0 0 1 1.496 .815a4 4 0 0 0 3.783 3.783a1 1 0 0 1 .815 1.496a3 3 0 0 1 -1.454 1.28l-.92 .38A2 2 0 0 0 12 18a4 4 0 0 1 -4 4a6 6 0 0 1 -6 -6a4 4 0 0 1 4 -4a2 2 0 0 0 1.85 -1.23z" />
        <motion.path
          d="M6 16l2 2"
          initial={false}
          animate={
            active && !reduced
              ? { x: [0, 0.8, -0.6, 0.4, 0], y: [0, -0.8, 0.6, -0.4, 0] }
              : { x: 0, y: 0 }
          }
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec,
                  times: [0, 0.25, 0.5, 0.75, 1],
                  ease: EASE_IN_OUT_CURVE,
                }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 46. HalfNote — HalfNoteIcon */
export function HalfNoteIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.circle
        cx="12"
        cy="18"
        r="4"
        initial={false}
        style={pivot(12, 18)}
        animate={active && !reduced ? { scale: [1, 1.1, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 18V2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 47. Ham — HamIcon */
export function HamIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(8, 16)}
        animate={active && !reduced ? { rotate: [0, -6, 2, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.4, 0.75, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      >
        <path d="M13.144 21.144A7.274 10.445 45 1 0 2.856 10.856" />
        <path d="M16.565 10.435L18.6 8.4a2.501 2.501 0 1 0 1.65 -4.65a2.5 2.5 0 1 0 -4.66 1.66l-2.024 2.025" />
        <motion.path
          d="M13.144 21.144A7.274 4.365 45 0 0 2.856 10.856a7.274 4.365 45 0 0 10.288 10.288"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={easeOut}
        />
        <motion.path
          d="M8.5 16.5l-1 -1"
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
      </motion.g>
    </IconSvg>
  );
}

/* 48. Hamburger — HamburgerIcon */
export function HamburgerIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M5 16a2 2 0 0 0 -2 2a3 3 0 0 0 3 3h12a3 3 0 0 0 3 -3a2 2 0 0 0 -2 -2" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: -1.1 } : { y: 0 }}
        transition={easeOut}
      >
        <path d="M12 16H4a2 2 0 1 1 0 -4h16a2 2 0 1 1 0 4h-4.25" />
        <path d="M6.67 12l6.13 4.6a2 2 0 0 0 2.8 -.4l3.15 -4.2" />
      </motion.g>
      <motion.path
        d="M5 12a2 2 0 0 1 -2 -2a9 7 0 0 1 18 0a2 2 0 0 1 -2 2"
        initial={false}
        animate={active && !reduced ? { y: -2.2 } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.06 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 49. Hand — HandIcon */
export function HandIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(13, 21)}
        animate={active && !reduced ? { rotate: [0, -14, 6, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.36, 0.72, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      >
        <path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2m0 4V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2m0 4.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" />
        <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
      </motion.g>
    </IconSvg>
  );
}

/* 50. HandCoins — HandCoinsIcon */
export function HandCoinsIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(5, 19)}
        animate={
          active && !reduced
            ? { y: [0, 1.1, 0], rotate: [0, 4, 0] }
            : { y: 0, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.1 : 0,
                times: [0, 0.5, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      >
        <path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17" />
        <path d="m7 21l1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9M2 16l6 6" />
      </motion.g>
      <motion.circle
        cx="16"
        cy="9"
        r="2.9"
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.circle
        cx="6"
        cy="5"
        r="3"
        initial={false}
        animate={active && !reduced ? { y: [0, 2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.12 : 0,
                times: [0, 0.45, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 51. HandFist — HandFistIcon */
export function HandFistIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12.035 17.012a3 3 0 0 0-3-3l-.311-.002a.72.72 0 0 1-.505-1.229l1.195-1.195A2 2 0 0 1 10.828 11H12a2 2 0 0 0 0-4H9.243a3 3 0 0 0-2.122.879l-2.707 2.707A4.83 4.83 0 0 0 3 14a8 8 0 0 0 8 8h2a8 8 0 0 0 8-8V7a2 2 0 1 0-4 0v2a2 2 0 1 0 4 0" />
      <motion.path
        d="M9 5a2 2 0 1 0-4 0v5"
        initial={false}
        animate={active && !reduced ? { y: [0, 1.3, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M9 7V4a2 2 0 1 1 4 0v3.268"
        initial={false}
        animate={active && !reduced ? { y: [0, 1.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.07 : 0,
                times: [0, 0.45, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M13.888 9.662A2 2 0 0 0 17 8V5a2 2 0 1 0-4 0"
        initial={false}
        animate={active && !reduced ? { y: [0, 1.3, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.14 : 0,
                times: [0, 0.45, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 52. HandGrab — HandGrabIcon */
export function HandGrabIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8a2 2 0 1 1 4 0" />
      <motion.path
        d="M6 14a2 2 0 0 0-2-2a2 2 0 0 0-2 2"
        initial={false}
        style={pivot(4, 14)}
        animate={active && !reduced ? { scaleY: [1, 0.72, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M10 9.9V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v5"
        initial={false}
        style={pivot(8, 14)}
        animate={active && !reduced ? { scaleY: [1, 0.8, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.05 : 0,
                times: [0, 0.46, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M14 10V8a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"
        initial={false}
        style={pivot(12, 10)}
        animate={active && !reduced ? { scaleY: [1, 0.78, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.1 : 0,
                times: [0, 0.46, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M18 11.5V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1.4"
        initial={false}
        style={pivot(16, 11.5)}
        animate={active && !reduced ? { scaleY: [1, 0.78, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.15 : 0,
                times: [0, 0.46, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 53. HandHeart — HandHeartIcon */
export function HandHeartIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />
      <path d="M2 15l6 6" />
      <path d="m7 20l1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91" />
      <motion.path
        d="M14.45 13.39l5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837a.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95"
        initial={false}
        style={pivot(16, 8.65)}
        animate={
          active && !reduced
            ? { scale: [1, 1.12, 1.03, 1.14, 1], y: [0, -1.1, -0.3, -1.2, 0] }
            : { scale: 1, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 1.45,
                times: [0, 0.24, 0.44, 0.68, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 54. HandHelping — HandHelpingIcon */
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
      <path d="M2 13l6 6" />
      <motion.g
        initial={false}
        style={pivot(5, 16)}
        animate={active && !reduced ? { rotate: -7, x: 0.6 } : { rotate: 0, x: 0 }}
        transition={easeOut}
      >
        <path d="M11 12h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 14" />
        <path d="M7 18l1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
      </motion.g>
    </IconSvg>
  );
}

/* 55. HandPlatter — HandPlatterIcon */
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
      <path d="M15.4 17.4l3.2-2.8a2 2 0 1 1 2.8 2.9l-3.6 3.3c-.7.8-1.7 1.2-2.8 1.2h-4c-1.1 0-2.1-.4-2.8-1.2l-1.302-1.464A1 1 0 0 0 6.151 19H5" />
      <path d="M2 14h12a2 2 0 0 1 0 4h-2" />
      <path d="M4 10h16" />
      <path d="M5 14v6a1 1 0 0 1-1 1H2" />
      <motion.g
        initial={false}
        style={pivot(12, 10)}
        animate={active && !reduced ? { y: -2.2, rotate: -5 } : { y: 0, rotate: 0 }}
        transition={easeOut}
      >
        <path d="M12 3V2" />
        <path d="M5 10a7 7 0 0 1 14 0" />
      </motion.g>
    </IconSvg>
  );
}

/* 56. HandTruck — HandTruckIcon */
export function HandTruckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="10" cy="20" r="2" />
      <motion.g
        initial={false}
        style={pivot(10, 20)}
        animate={active && !reduced ? { rotate: -12 } : { rotate: 0 }}
        transition={easeOut}
      >
        <path d="m15.614 7.108l-2.115-4.53a1 1 0 0 0-1.329-.484l-2.3 1.073a1 1 0 0 0-.484 1.33l4.783 10.247a1 1 0 0 0 1.329.483l5.925-2.765a1 1 0 0 0 .483-1.329l-2.245-4.81a1 1 0 0 0-1.329-.484l-6.831 3.188" />
        <path d="M2 3.268a2 2 0 0 1 2.812.886l7 15a2 2 0 0 0 2.659.967L20 17.54" />
      </motion.g>
    </IconSvg>
  );
}

/* 57. Handbag — HandbagIcon */
export function HandbagIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M8 11V6a4 4 0 0 1 8 0v5" />
      <motion.path
        d="M2.048 18.566A2 2 0 0 0 4 21h16a2 2 0 0 0 1.952-2.434l-2-9A2 2 0 0 0 18 8H6a2 2 0 0 0-1.952 1.566z"
        initial={false}
        style={pivot(12, 8)}
        animate={active && !reduced ? { rotate: [0, -9, 4.5, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 1.35,
                times: [0, 0.36, 0.72, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 58. HandleBottomRight — HandleBottomRightIcon */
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
      <motion.path
        d="M21 8L8 21"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.8, 0], y: [0, 1.8, 0] } : { x: 0, y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M21 15l-6 6"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.2, 0], y: [0, 2.2, 0] } : { x: 0, y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.08 : 0,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 59. HandsFolded — HandsFoldedIcon */
export function HandsFoldedIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M17.5 21.5l-4.328-4.328A4 4 0 0 1 12 14.343a4 4 0 0 1-1.172 2.829L6.5 21.5" />
      <path d="M2 17l5 5" />
      <path d="M22 17l-5 5" />
      <motion.g
        initial={false}
        style={pivot(12, 14)}
        animate={
          active && !reduced
            ? { y: [0, -1.3, 0], scaleY: [1, 1.04, 1] }
            : { y: 0, scaleY: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 14V4a2 2 0 0 0-4 0v3c0 1.5-1 3-1 4v1c0 1-.667 1.667-1 2l-3.5 3.5" />
        <path d="M12 4a2 2 0 0 1 4 0v3c0 1.5 1 3 1 4v1c0 1 .667 1.667 1 2l3.5 3.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 60. HardDriveDownload — HardDriveDownloadIcon */
export function HardDriveDownloadIcon({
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
          <rect x="0" y="-4" width="24" height="18" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <motion.g
          initial={false}
          animate={
            active && !reduced
              ? { y: [0, 2.4, 7.5, 9.5, -5.5, -2.5, 0], opacity: [1, 1, 0.72, 0, 0, 0.72, 1] }
              : { y: 0, opacity: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 1.9,
                  times: [0, 0.14, 0.36, 0.48, 0.54, 0.76, 1],
                  ease: EASE_IN_OUT_CURVE,
                }
          }
        >
          <path d="M12 2v8" />
          <path d="M15 7l-3 3l-3-3" />
        </motion.g>
      </g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 0, 1.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.9, times: [0, 0.36, 0.52, 0.84], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="20" height="8" x="2" y="14" rx="2" />
        <motion.path
          d="M6 18h.01"
          initial={false}
          animate={active && !reduced ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.75,
                  delay: active ? baseSec * 0.55 : 0,
                  ease: EASE_OUT_CURVE,
                }
          }
        />
        <motion.path
          d="M10 18h.01"
          initial={false}
          animate={active && !reduced ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.75,
                  delay: active ? baseSec * 0.7 : 0,
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 61. HardDriveUpload — HardDriveUploadIcon */
export function HardDriveUploadIcon({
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
          <rect x="0" y="-4" width="24" height="18" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <motion.g
          initial={false}
          animate={
            active && !reduced
              ? { y: [0, -2.4, -7.5, -9, 5, 2.2, 0], opacity: [1, 1, 0.72, 0, 0, 0.72, 1] }
              : { y: 0, opacity: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 1.9,
                  times: [0, 0.14, 0.36, 0.48, 0.54, 0.76, 1],
                  ease: EASE_IN_OUT_CURVE,
                }
          }
        >
          <path d="M12 2v8" />
          <path d="M15 5l-3-3l-3 3" />
        </motion.g>
      </g>
      <rect width="20" height="8" x="2" y="14" rx="2" />
      <motion.path
        d="M6 18h.01"
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.75,
                delay: active ? baseSec * 0.25 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M10 18h.01"
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.75,
                delay: active ? baseSec * 0.4 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 62. HatGlasses — HatGlassesIcon */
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
      <path d="M14 18a2 2 0 0 0-4 0" />
      <circle cx="17" cy="18" r="3" />
      <circle cx="7" cy="18" r="3" />
      <motion.g
        initial={false}
        style={pivot(12, 11)}
        animate={active && !reduced ? { y: 1.3, rotate: -7 } : { y: 0, rotate: 0 }}
        transition={easeOut}
      >
        <path d="M19 11l-2.11-6.657a2 2 0 0 0-2.752-1.148l-1.276.61A2 2 0 0 1 12 4H8.5a2 2 0 0 0-1.925 1.456L5 11" />
        <path d="M2 11h20" />
      </motion.g>
    </IconSvg>
  );
}

/* 63. Haze — HazeIcon */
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
      <path d="M16 13a4 4 0 0 0-8 0" />
      <motion.path
        d="M2 13h2"
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.45, 1] } : { opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M5.2 6.2l1.4 1.4"
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.45, 1] } : { opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.06 : 0,
                times: [0, 0.5, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M12 5V2.5"
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.45, 1] } : { opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.12 : 0,
                times: [0, 0.5, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M17.4 7.6l1.4-1.4"
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.45, 1] } : { opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.18 : 0,
                times: [0, 0.5, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M20 13h2"
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.45, 1] } : { opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.24 : 0,
                times: [0, 0.5, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M22 17H2"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.25, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M22 21H2"
        initial={false}
        animate={active && !reduced ? { x: [0, -2.2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.25, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 64. Hd — HdIcon */
export function HdIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <motion.path
        d="M6 15V9"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M10 12H6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.06 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M10 15V9"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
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
        d="M14 14.5a.5.5 0 0 0 .5.5h1a2.5 2.5 0 0 0 2.5-2.5v-1A2.5 2.5 0 0 0 15.5 9h-1a.5.5 0 0 0-.5.5z"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.85,
                delay: active ? baseSec * 0.16 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 65. HdmiPort — HdmiPortIcon */
export function HdmiPortIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M22 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h.5a2 2 0 0 1 1.6.8l.3.4A2 2 0 0 0 7 16h10a2 2 0 0 0 1.6-.8l.3-.4a2 2 0 0 1 1.6-.8h.5a1 1 0 0 0 1-1z" />
      <motion.path
        d="M8 12h8"
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], scaleX: [0.85, 1.08, 1] }
            : { pathLength: 1, scaleX: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.55, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 66. Heading1 — Heading1Icon */
export function Heading1Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 12h8" />
      <path d="M4 18V6" />
      <path d="M12 18V6" />
      <motion.path
        d="M17 12l3-2v8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1], y: [1.4, 0] } : { pathLength: 1, y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 67. Heading2 — Heading2Icon */
export function Heading2Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 12h8" />
      <path d="M4 18V6" />
      <path d="M12 18V6" />
      <motion.path
        d="M21 18h-4c0-4 4-3 4-6c0-1.5-2-2.5-4-1"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1], y: [1.4, 0] } : { pathLength: 1, y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 68. Heading3 — Heading3Icon */
export function Heading3Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M4 12h8" />
      <path d="M4 18V6" />
      <path d="M12 18V6" />
      <motion.path
        d="M17.5 10.5c1.7-1 3.5 0 3.5 1.5a2 2 0 0 1-2 2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M17 17.5c2 1.5 4 .3 4-1.5a2 2 0 0 0-2-2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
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

/* 69. Heading5 — Heading5Icon */
export function Heading5Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M4 12h8" />
      <path d="M4 18V6" />
      <path d="M12 18V6" />
      <motion.path
        d="M17 13v-3h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M17 17.7c.4.2.8.3 1.3.3c1.5 0 2.7-1.1 2.7-2.5S19.8 13 18.3 13H17"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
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

/* 70. Heading6 — Heading6Icon */
export function Heading6Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M4 12h8" />
      <path d="M4 18V6" />
      <path d="M12 18V6" />
      <motion.path
        d="M20 10c-2 2-3 3.5-3 6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.circle
        cx="19"
        cy="16"
        r="2"
        initial={false}
        style={pivot(19, 16)}
        animate={active && !reduced ? { scale: [0.78, 1.08, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.75,
                delay: active ? baseSec * 0.12 : 0,
                times: [0, 0.55, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 71. HeadphoneOff — HeadphoneOffIcon */
export function HeadphoneOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={active && !reduced ? { opacity: 0.78 } : { opacity: 1 }}
        transition={easeOut}
      >
        <path d="M21 14h-1.343" />
        <path d="M9.128 3.47A9 9 0 0 1 21 12v3.343" />
        <path d="M20.414 20.414A2 2 0 0 1 19 21h-1a2 2 0 0 1-2-2v-3" />
        <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 2.636-6.364" />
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

/* 72. Headset — HeadsetIcon */
export function HeadsetIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 11a9 9 0 1 1 18 0" />
      <motion.path
        d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
        initial={false}
        style={pivot(5.5, 14.5)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M21 11v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z"
        initial={false}
        style={pivot(18.5, 14.5)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M21 16v2a4 4 0 0 1-4 4h-5"
        initial={false}
        style={pivot(21, 16)}
        animate={active && !reduced ? { rotate: -10 } : { rotate: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 73. HeartCrack — HeartCrackIcon */
export function HeartCrackIcon({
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
        d="M13.508 20.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.677a.6.6 0 0 0 .818.001A5.5 5.5 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5z"
        initial={false}
        style={pivot(12, 13.5)}
        animate={active && !reduced ? { scale: [1, 0.96, 1.04, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.35, 0.7, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12.409 5.824c-.702.792-1.15 1.496-1.415 2.166l2.153 2.156a.5.5 0 0 1 0 .707l-2.293 2.293a.5.5 0 0 0 0 .707L12 15"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 74. HeartHandshake — HeartHandshakeIcon */
export function HeartHandshakeIcon({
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
        d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676a.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052a2.12 2.12 0 0 0-.004-3a2.124 2.124 0 1 0 3-3a2.124 2.124 0 0 0 3.004 0a2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0a2 2 0 0 1 0-2.828l2.823-2.762"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.22, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 75. HeartMinus — HeartMinusIcon */
export function HeartMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M14.876 18.99l-1.368 1.323a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.676a.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5a5.2 5.2 0 0 1-.244 1.572" />
      <motion.path
        d="M15 15h6"
        initial={false}
        style={pivot(18, 15)}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], scaleX: [0.85, 1.12, 1] }
            : { pathLength: 1, scaleX: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, times: [0, 0.55, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 76. HeartPlus — HeartPlusIcon */
export function HeartPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M14.479 19.374l-.971 .939a2 2 0 0 1 -3 .019L5 15c-1.5 -1.5 -3 -3.2 -3 -5.5a5.5 5.5 0 0 1 9.591 -3.676a.56 .56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5a5.2 5.2 0 0 1 -.219 1.49" />
      <motion.g
        initial={false}
        style={pivot(18, 15)}
        animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      >
        <motion.path
          d="M15 15h6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={quick}
        />
        <motion.path
          d="M18 12v6"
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

/* 77. HeartPulse — HeartPulseIcon */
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
      <motion.path
        d="M2 9.5a5.5 5.5 0 0 1 9.591 -3.676a.56 .56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29 -1.5 4 -3 5.5l-5.492 5.313a2 2 0 0 1 -3 .019L5 15c-1.5 -1.5 -3 -3.2 -3 -5.5"
        initial={false}
        style={pivot(12, 14)}
        animate={active && !reduced ? { scale: [1, 1.08, 1.02, 1.1, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.24, 0.48, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M3.22 13H9.5l.5 -1l2 4.5l2 -7l1.5 3.5h5.27"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 78. HeartX — HeartXIcon */
export function HeartXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21.955 8.774a5.5 5.5 0 0 0 -9.546 -2.95a.6 .6 0 0 1 -.818 0A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.508 5.332a2 2 0 0 0 2.57 .352" />
      <motion.g
        initial={false}
        style={pivot(18, 15)}
        animate={active && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <motion.path
          d="M15.5 12.5l5 5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={quick}
        />
        <motion.path
          d="M20.5 12.5l-5 5"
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

/* 79. Heater — HeaterIcon */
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
      <path d="M20 6a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V8a2 2 0 0 1 2 -2h3" />
      <path d="M5 20v2" />
      <path d="M19 20v2" />
      <path d="M6 10h.01" />
      <path d="M6 14h.01" />
      <path d="M10 16v-4" />
      <path d="M14 16v-4" />
      <path d="M18 16v-4" />
      <motion.path
        d="M11 8c2 -3 -2 -3 0 -6"
        initial={false}
        animate={
          active && !reduced
            ? { y: [0, -2, 0], pathLength: [0.3, 1, 1], opacity: [0.45, 1, 1] }
            : { y: 0, pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M15.5 8c2 -3 -2 -3 0 -6"
        initial={false}
        animate={
          active && !reduced
            ? { y: [0, -2, 0], pathLength: [0.3, 1, 1], opacity: [0.45, 1, 1] }
            : { y: 0, pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.14 : 0,
                times: [0, 0.5, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 80. Helicopter — HelicopterIcon */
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
        style={pivot(14, 13)}
        animate={active && !reduced ? { y: [0, -2.2, 0], rotate: [0, -3, 0] } : { y: 0, rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M11 17v4" />
        <path d="M14 3v8a2 2 0 0 0 2 2h5.865" />
        <path d="M17 17v4" />
        <path d="M18 17a4 4 0 0 0 4 -4a8 6 0 0 0 -8 -6a6 5 0 0 0 -6 5v3a2 2 0 0 0 2 2z" />
        <path d="M7 21h14" />
        <path d="M8 13H2" />
        <motion.path
          d="M6 3h16"
          initial={false}
          style={pivot(14, 3)}
          animate={active && !reduced ? { scaleX: [1, 0.16, 1, 0.16, 1] } : { scaleX: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec, times: [0, 0.25, 0.5, 0.75, 1], ease: EASE_IN_OUT_CURVE }
          }
        />
        <motion.path
          d="M2 10v5"
          initial={false}
          style={pivot(2, 12.5)}
          animate={active && !reduced ? { scaleY: [1, 0.25, 1, 0.25, 1] } : { scaleY: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec, times: [0, 0.25, 0.5, 0.75, 1], ease: EASE_IN_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 81. Hexagon — HexagonIcon */
export function HexagonIcon({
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
        d="M21 16V8a2 2 0 0 0 -1 -1.73l-7 -4a2 2 0 0 0 -2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7 -4A2 2 0 0 0 21 16"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 60 } : { rotate: 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 82. Highlighter — HighlighterIcon */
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
        style={pivot(5, 19)}
        animate={
          active && !reduced
            ? { x: [0, 2.5, 0], y: [0, 0.4, 0], rotate: [0, 5, 0] }
            : { x: 0, y: 0, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M9 11l-6 6v3h9l3 -3" />
        <path d="M22 12l-4.6 4.6a2 2 0 0 1 -2.8 0l-5.2 -5.2a2 2 0 0 1 0 -2.8L14 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 83. HockeyStick — HockeyStickIcon */
export function HockeyStickIcon({
  active = false,
  size = DEFAULT_SIZE,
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
            : { duration: baseSec * 0.78, delay: active ? baseSec * 0.22 : 0, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M11 4v4c0 1.1 -2.025 2 -4.5 2S2 9.1 2 8V4" />
        <ellipse cx="6.5" cy="4" rx="4.5" ry="2" />
      </motion.g>
      <motion.g
        initial={false}
        style={pivot(19, 5)}
        animate={active && !reduced ? { rotate: [0, -12, 6, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.35, 0.7, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M18.21 3.106a2 2 0 0 1 3.579 1.789l-6.895 13.789A6 6 0 0 1 9.529 22H4.5a1 1 0 0 1 0 -5h5.528a2 2 0 0 0 1.788 -1.105z" />
        <path d="M18.59 11.295l-3.578 -1.789" />
        <path d="M20.79 6.895l-3.578 -1.789" />
        <path d="M7 17v5" />
      </motion.g>
    </IconSvg>
  );
}

/* 84. Hole — HoleIcon */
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
      <motion.path
        d="M2.57 14a10 6 0 0 1 18.86 0"
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], y: -1.2, scaleX: 0.96 }
            : { pathLength: 1, y: 0, scaleX: 1 }
        }
        transition={easeOut}
      />
      <ellipse cx="12" cy="12" rx="10" ry="6" />
    </IconSvg>
  );
}

/* 85. Hop — HopIcon */
export function HopIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4.93 4.93L3 3a.7 .7 0 0 1 0 -1" />
      <motion.g
        initial={false}
        style={pivot(4.93, 4.93)}
        animate={active && !reduced ? { rotate: [0, -7, 4, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M10.82 16.12c1.69 .6 3.91 .79 5.18 .85c.55 .03 1 -.42 .97 -.97c-.06 -1.27 -.26 -3.5 -.85 -5.18" />
        <path d="M11.5 6.5c1.64 0 5 -.38 6.71 -1.07c.52 -.2 .55 -.82 .12 -1.17A10 10 0 0 0 4.26 18.33c.35 .43 .96 .4 1.17 -.12c.69 -1.71 1.07 -5.07 1.07 -6.71c1.34 .45 3.1 .9 4.88 .62a.88 .88 0 0 0 .73 -.74c.3 -2.14 -.15 -3.5 -.61 -4.88" />
        <path d="M15.62 16.95c.2 .85 .62 2.76 .5 4.28a.77 .77 0 0 1 -.9 .7a16.6 16.6 0 0 1 -4.08 -1.36" />
        <path d="M16.13 21.05c1.65 .63 3.68 .84 4.87 .91a.9 .9 0 0 0 .96 -.96a17.7 17.7 0 0 0 -.9 -4.87" />
        <path d="M16.94 15.62c.86 .2 2.77 .62 4.29 .5a.77 .77 0 0 0 .7 -.9a16.6 16.6 0 0 0 -1.36 -4.08" />
        <path d="M17.99 5.52a20.8 20.8 0 0 1 3.15 4.5a.8 .8 0 0 1 -.68 1.13c-2.33 .2 -5.3 -.32 -8.27 -1.57" />
        <path d="M9.58 12.18c1.24 2.98 1.77 5.95 1.57 8.28a.8 .8 0 0 1 -1.13 .68a20.8 20.8 0 0 1 -4.5 -3.15" />
      </motion.g>
    </IconSvg>
  );
}

/* 86. HopOff — HopOffIcon */
export function HopOffIcon({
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
        animate={active && !reduced ? { opacity: 0.72 } : { opacity: 1 }}
        transition={easeOut}
      >
        <path d="M10.82 16.12c1.69 .6 3.91 .79 5.18 .85c.28 .01 .53 -.09 .7 -.27" />
        <path d="M11.14 20.57c.52 .24 2.44 1.12 4.08 1.37c.46 .06 .86 -.25 .9 -.71c.12 -1.52 -.3 -3.43 -.5 -4.28" />
        <path d="M16.13 21.05c1.65 .63 3.68 .84 4.87 .91a.9 .9 0 0 0 .7 -.26" />
        <path d="M17.99 5.52a20.8 20.8 0 0 1 3.15 4.5a.8 .8 0 0 1 -.68 1.13c-1.17 .1 -2.5 .02 -3.9 -.25" />
        <path d="M20.57 11.14c.24 .52 1.12 2.44 1.37 4.08c.04 .3 -.08 .59 -.31 .75" />
        <path d="M4.93 4.93a10 10 0 0 0 -.67 13.4c.35 .43 .96 .4 1.17 -.12c.69 -1.71 1.07 -5.07 1.07 -6.71c1.34 .45 3.1 .9 4.88 .62a.85 .85 0 0 0 .48 -.24" />
        <path d="M5.52 17.99c1.05 .95 2.91 2.42 4.5 3.15a.8 .8 0 0 0 1.13 -.68c.2 -2.34 -.33 -5.3 -1.57 -8.28" />
        <path d="M8.35 2.68a10 10 0 0 1 9.98 1.58c.43 .35 .4 .96 -.12 1.17c-1.5 .6 -4.3 .98 -6.07 1.05" />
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

/* 87. Hospital — HospitalIcon */
export function HospitalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M18 11h2a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2h2" />
      <path d="M18 21V5a2 2 0 0 0 -2 -2H8a2 2 0 0 0 -2 2v16" />
      <motion.path
        d="M14 21v-3a2 2 0 0 0 -4 0v3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.g
        initial={false}
        style={pivot(12, 9)}
        animate={active && !reduced ? { scale: [1, 1.16, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      >
        <motion.path
          d="M12 7v4"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={quick}
        />
        <motion.path
          d="M14 9h-4"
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

/* 88. HotAirBalloon — HotAirBalloonIcon */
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <motion.g
          initial={false}
          style={pivot(12, 18)}
          animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
          }
        >
          <path d="M11.5 18C10 15 9 12 9 9a3 7 0 0 1 6 0c0 3 -1 6 -2.5 9" />
          <path d="M15 18c3 -3 5 -5 5 -9A8 7 0 0 0 4 9c0 4 2 6 5 9" />
        </motion.g>
        <motion.path
          d="M15 18H9v3a1 1 0 0 0 1 1h4a1 1 0 0 0 1 -1z"
          initial={false}
          style={pivot(12, 18)}
          animate={active && !reduced ? { rotate: [0, -5, 4, 0] } : { rotate: 0 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec, times: [0, 0.35, 0.7, 1], ease: EASE_IN_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 89. HourglassCog — HourglassCogIcon */
export function HourglassCogIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M17 2v4.172a2 2 0 0 1 -.586 1.414l-8.828 8.828A2 2 0 0 0 7 17.828V22" />
      <path d="M5 22h6.159" />
      <path d="M5 2h14" />
      <path d="M7 2v4.172a2 2 0 0 0 .586 1.414l5.188 5.188" />
      <motion.g
        initial={false}
        style={pivot(18, 18)}
        animate={active && !reduced ? { rotate: 45 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M14.305 19.53l.923 -.382" />
        <path d="M15.228 16.852l-.923 -.383" />
        <path d="M16.852 15.228l-.383 -.923" />
        <path d="M16.852 20.772l-.383 .924" />
        <path d="M19.148 15.228l.383 -.923" />
        <path d="M19.53 21.696l-.382 -.924" />
        <path d="M20.772 16.852l.924 -.383" />
        <path d="M20.772 19.148l.924 .383" />
        <circle cx="18" cy="18" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 90. HouseArrowLeft — HouseArrowLeftIcon */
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
      <path d="M12.343 21H5a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 .709 -1.527l7 -6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10.001v2.354" />
      <path d="M9 21v-8a1 1 0 0 1 1 -.999h4a1 1 0 0 1 .857 .485" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, -2.4, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M18 15l-3 3" />
        <path d="M21 18h-6l3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 91. HouseArrowRight — HouseArrowRightIcon */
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
      <path d="M12.353 21H5a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 .709 -1.528l7 -6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v2.344" />
      <path d="M14.87 12.508A1 1 0 0 0 14 12h-4a1 1 0 0 0 -1 1v8" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 2.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M17.999 21l3 -3h-6" />
        <path d="M20.999 18l-3 -3" />
      </motion.g>
    </IconSvg>
  );
}

/* 92. HouseCog — HouseCogIcon */
export function HouseCogIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10.584 21H5a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 .709 -1.527l7 -6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10.001v.583" />
      <path d="M14 12h-4a1 1 0 0 0 -1 1v8" />
      <motion.g
        initial={false}
        style={pivot(18, 18)}
        animate={active && !reduced ? { rotate: 45 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M14.305 19.53l.923 -.382" />
        <path d="M15.229 16.852l-.924 -.383" />
        <path d="M16.852 15.228l-.383 -.923" />
        <path d="M16.852 20.773l-.383 .924" />
        <path d="M19.148 15.228l.383 -.923" />
        <path d="M19.53 21.697l-.382 -.924" />
        <path d="M20.773 16.852l.922 -.383" />
        <path d="M20.773 19.148l.922 .383" />
        <circle cx="18" cy="18" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 93. HouseCrackGround — HouseCrackGroundIcon */
export function HouseCrackGroundIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M17.084 17.34a2 2 0 0 1 -1.158 -.032" />
      <path d="M2 15h6.838a1 1 0 0 1 .316 .051l6.772 2.257a2 2 0 0 0 1.158 .033L22 16" />
      <motion.path
        d="M12 16l-2.766 1.76a.5 .5 0 0 0 -.067 .793l1.625 1.464a.5 .5 0 0 1 -.051 .784L9 22"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.g
        initial={false}
        style={pivot(11, 16)}
        animate={
          active && !reduced
            ? { rotate: [0, 3.5, -2, 0], y: [0, 0.8, 0.3, 0] }
            : { rotate: 0, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.4, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12.961 16.32l1.215 -4.534a1 1 0 0 0 -.709 -1.228l-1.936 -.52a1 1 0 0 0 -1.227 .71l-1.15 4.303" />
        <path d="M18.213 17.033l1.851 -6.914a1.6 1.6 0 0 0 -.232 -1.331L15.657 2.68a1.6 1.6 0 0 0 -2.002 -.538l-6.667 3.2a1.6 1.6 0 0 0 -.865 1.036L3.816 15" />
      </motion.g>
    </IconSvg>
  );
}

/* 94. HouseHeart — HouseHeartIcon */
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
      <path d="M3 10a2 2 0 0 1 .709 -1.528l7 -6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1 -2 2H5a2 2 0 0 1 -2 -2z" />
      <motion.path
        d="M8.62 13.8A2.25 2.25 0 1 1 12 10.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998 .998 0 0 1 -1.507 0z"
        initial={false}
        style={pivot(12, 13.5)}
        animate={active && !reduced ? { scale: [1, 1.14, 1.03, 1.18, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.24, 0.48, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 95. HousePlug — HousePlugIcon */
export function HousePlugIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M8.5 21H5a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 .709 -1.528l7 -6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1 -2 2h-5a2 2 0 0 1 -2 -2v-2" />
      <motion.path
        d="M10 12V8.964"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M14 12V8.964"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M15 12a1 1 0 0 1 1 1v2a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2v-2a1 1 0 0 1 1 -1z"
        initial={false}
        style={pivot(12, 14.5)}
        animate={active && !reduced ? { scale: [1, 1.09, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 96. HousePlusCenter — HousePlusCenterIcon */
export function HousePlusCenterIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 10a2 2 0 0 1 .709 -1.528l7 -6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1 -2 2H5a2 2 0 0 1 -2 -2z" />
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

/* 97. HouseWifi — HouseWifiIcon */
export function HouseWifiIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 10a2 2 0 0 1 .709 -1.528l7 -6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1 -2 2H5a2 2 0 0 1 -2 -2z" />
      <motion.path
        d="M12 17h.01"
        initial={false}
        style={pivot(12, 17)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, times: [0, 0.5, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M9.5 13.866a4 4 0 0 1 5 .01"
        initial={false}
        animate={
          active && !reduced
            ? { opacity: [0.35, 1, 1], pathLength: [0.25, 1] }
            : { opacity: 1, pathLength: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M7 10.754a8 8 0 0 1 10 0"
        initial={false}
        animate={
          active && !reduced
            ? { opacity: [0.35, 1, 1], pathLength: [0.25, 1] }
            : { opacity: 1, pathLength: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.2 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 98. Houses — HousesIcon */
export function HousesIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M15.485 11.889A1.45 1.45 0 0 1 16 13v6.546A1.454 1.454 0 0 1 14.546 21H4.364a1.454 1.454 0 0 1 -1.454 -1.454V13a1.45 1.45 0 0 1 .515 -1.111l5.09 -4.364a1.45 1.45 0 0 1 1.88 0z" />
      <motion.path
        d="M12.681 4.24l.834 -.715a1.45 1.45 0 0 1 1.88 0l5.09 4.364A1.45 1.45 0 0 1 21 9v6.546a1.45 1.45 0 0 1 -1 1.381"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M7.41 20.546v-4a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v4"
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

/* 99. IceCreamBowl — IceCreamBowlIcon */
export function IceCreamBowlIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 17c5 0 8 -2.69 8 -6H4c0 3.31 3 6 8 6" />
      <path d="M8 21h8" />
      <path d="M12 18v3" />
      <motion.path
        d="M5.14 11a3.5 3.5 0 1 1 6.71 0"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12.14 11a3.5 3.5 0 1 1 6.71 0"
        initial={false}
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
        d="M15.5 6.5a3.5 3.5 0 1 0 -7 0"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.4, 0] } : { y: 0 }}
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
    </IconSvg>
  );
}

/* 100. IceCreamCone — IceCreamConeIcon */
export function IceCreamConeIcon({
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
        d="M7 11l4.08 10.35a1 1 0 0 0 1.84 0L17 11"
        initial={false}
        animate={active && !reduced ? { y: [0, 0.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.55, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.g
        initial={false}
        style={pivot(12, 11)}
        animate={active && !reduced ? { y: [0, -2.2, 0], scale: [1, 1.04, 1] } : { y: 0, scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M17 7A5 5 0 0 0 7 7" />
        <path d="M17 7a2 2 0 0 1 0 4H7a2 2 0 0 1 0 -4" />
      </motion.g>
    </IconSvg>
  );
}

export const ANIMATED_BATCH_3H_ITEMS: AnimatedBatch3HItem[] = [
  { id: "georgian-lari", label: "Georgian Lari", componentName: "GeorgianLariIcon", motionSpec: "Base anchored, arch & bars trace", category: "Batch 3H", Icon: GeorgianLariIcon },
  { id: "germ", label: "Germ", componentName: "GermIcon", motionSpec: "Nucleus pulse & staggered cilia wave", category: "Batch 3H", Icon: GermIcon },
  { id: "germ-off", label: "Germ Off", componentName: "GermOffIcon", motionSpec: "Host dims, diagonal slash draws", category: "Batch 3H", Icon: GermOffIcon },
  { id: "ghost", label: "Ghost", componentName: "GhostIcon", motionSpec: "Shroud levitates & eyes blink", category: "Batch 3H", Icon: GhostIcon },
  { id: "git-branch-minus", label: "Git Branch Minus", componentName: "GitBranchMinusIcon", motionSpec: "Host anchored, minus badge draws", category: "Batch 3H", Icon: GitBranchMinusIcon },
  { id: "git-branch-plus", label: "Git Branch Plus", componentName: "GitBranchPlusIcon", motionSpec: "Host anchored, plus detent 90°", category: "Batch 3H", Icon: GitBranchPlusIcon },
  { id: "git-commit-vertical", label: "Git Commit Vertical", componentName: "GitCommitVerticalIcon", motionSpec: "Commit node pulse & stems trace", category: "Batch 3H", Icon: GitCommitVerticalIcon },
  { id: "git-compare-arrows", label: "Git Compare Arrows", componentName: "GitCompareArrowsIcon", motionSpec: "Opposing arrowheads glide ±2.2px", category: "Batch 3H", Icon: GitCompareArrowsIcon },
  { id: "git-fork", label: "Git Fork", componentName: "GitForkIcon", motionSpec: "Fork bridge traces & nodes pulse", category: "Batch 3H", Icon: GitForkIcon },
  { id: "git-graph", label: "Git Graph", componentName: "GitGraphIcon", motionSpec: "Staggered lane trace & head pulse", category: "Batch 3H", Icon: GitGraphIcon },
  { id: "git-merge-conflict", label: "Git Merge Conflict", componentName: "GitMergeConflictIcon", motionSpec: "Host anchored, conflict X draws", category: "Batch 3H", Icon: GitMergeConflictIcon },
  { id: "git-pull-request-arrow", label: "Git Pull Request Arrow", componentName: "GitPullRequestArrowIcon", motionSpec: "Route traces & arrow glides left", category: "Batch 3H", Icon: GitPullRequestArrowIcon },
  { id: "git-pull-request-closed", label: "Git Pull Request Closed", componentName: "GitPullRequestClosedIcon", motionSpec: "Host anchored, closed X draws", category: "Batch 3H", Icon: GitPullRequestClosedIcon },
  { id: "git-pull-request-create", label: "Git Pull Request Create", componentName: "GitPullRequestCreateIcon", motionSpec: "Host anchored, plus detent 90°", category: "Batch 3H", Icon: GitPullRequestCreateIcon },
  { id: "git-pull-request-draft", label: "Git Pull Request Draft", componentName: "GitPullRequestDraftIcon", motionSpec: "Dashed draft segments stagger up", category: "Batch 3H", Icon: GitPullRequestDraftIcon },
  { id: "glass-water", label: "Glass Water", componentName: "GlassWaterIcon", motionSpec: "Glass grounded, water wave sloshes", category: "Batch 3H", Icon: GlassWaterIcon },
  { id: "glasses", label: "Glasses", componentName: "GlassesIcon", motionSpec: "Temple arms hinge on frame joints", category: "Batch 3H", Icon: GlassesIcon },
  { id: "globe-ban", label: "Globe Ban", componentName: "GlobeBanIcon", motionSpec: "Host anchored, ban badge draws", category: "Batch 3H", Icon: GlobeBanIcon },
  { id: "globe-check", label: "Globe Check", componentName: "GlobeCheckIcon", motionSpec: "Host anchored, check badge draws", category: "Batch 3H", Icon: GlobeCheckIcon },
  { id: "globe-clock", label: "Globe Clock", componentName: "GlobeClockIcon", motionSpec: "Clock hands sweep on dial axle", category: "Batch 3H", Icon: GlobeClockIcon },
  { id: "globe-lock", label: "Globe Lock", componentName: "GlobeLockIcon", motionSpec: "Shackle lifts cleanly from sockets", category: "Batch 3H", Icon: GlobeLockIcon },
  { id: "globe-off", label: "Globe Off", componentName: "GlobeOffIcon", motionSpec: "Host dims, diagonal slash draws", category: "Batch 3H", Icon: GlobeOffIcon },
  { id: "globe-plus", label: "Globe Plus", componentName: "GlobePlusIcon", motionSpec: "Host anchored, plus detent 90°", category: "Batch 3H", Icon: GlobePlusIcon },
  { id: "globe-x", label: "Globe X", componentName: "GlobeXIcon", motionSpec: "Host anchored, X badge draws", category: "Batch 3H", Icon: GlobeXIcon },
  { id: "goal", label: "Goal", componentName: "GoalIcon", motionSpec: "Bullseye pulse & flag sway", category: "Batch 3H", Icon: GoalIcon },
  { id: "golf-ball", label: "Golf Ball", componentName: "GolfBallIcon", motionSpec: "Dimples spin inside sphere", category: "Batch 3H", Icon: GolfBallIcon },
  { id: "gpu", label: "Gpu", componentName: "GpuIcon", motionSpec: "Dual fans sweep 120° staggered", category: "Batch 3H", Icon: GpuIcon },
  { id: "grape", label: "Grape", componentName: "GrapeIcon", motionSpec: "Cluster sways from vine stem", category: "Batch 3H", Icon: GrapeIcon },
  { id: "graph-hub", label: "Graph Hub", componentName: "GraphHubIcon", motionSpec: "Hub pulses; 3 branches trace", category: "Batch 3H", Icon: GraphHubIcon },
  { id: "graph-path", label: "Graph Path", componentName: "GraphPathIcon", motionSpec: "Route traces across 4 nodes", category: "Batch 3H", Icon: GraphPathIcon },
  { id: "graph-ring", label: "Graph Ring", componentName: "GraphRingIcon", motionSpec: "Ring arcs trace around nodes", category: "Batch 3H", Icon: GraphRingIcon },
  { id: "graph-star", label: "Graph Star", componentName: "GraphStarIcon", motionSpec: "Hub pulses; 5 spokes radiate", category: "Batch 3H", Icon: GraphStarIcon },
  { id: "grid2x2", label: "Grid 2x 2", componentName: "Grid2x2Icon", motionSpec: "Frame static; dividers draw", category: "Batch 3H", Icon: Grid2x2Icon },
  { id: "grid2x2-check", label: "Grid 2x 2 Check", componentName: "Grid2x2CheckIcon", motionSpec: "Grid static; check draws", category: "Batch 3H", Icon: Grid2x2CheckIcon },
  { id: "grid2x2-x", label: "Grid 2x 2 X", componentName: "Grid2x2XIcon", motionSpec: "Grid static; corner X draws", category: "Batch 3H", Icon: Grid2x2XIcon },
  { id: "grid3x2", label: "Grid 3x 2", componentName: "Grid3x2Icon", motionSpec: "Frame static; 3 rules draw", category: "Batch 3H", Icon: Grid3x2Icon },
  { id: "grid3x3-off", label: "Grid 3x 3 Off", componentName: "Grid3x3OffIcon", motionSpec: "Grid dims; slash draws", category: "Batch 3H", Icon: Grid3x3OffIcon },
  { id: "grid-lines", label: "Grid Lines", componentName: "GridLinesIcon", motionSpec: "Grid rules draw in sequence", category: "Batch 3H", Icon: GridLinesIcon },
  { id: "grid-lines-horizontal", label: "Grid Lines Horizontal", componentName: "GridLinesHorizontalIcon", motionSpec: "Horizontal rules draw staggered", category: "Batch 3H", Icon: GridLinesHorizontalIcon },
  { id: "grid-lines-vertical", label: "Grid Lines Vertical", componentName: "GridLinesVerticalIcon", motionSpec: "Vertical rules draw staggered", category: "Batch 3H", Icon: GridLinesVerticalIcon },
  { id: "grip", label: "Grip", componentName: "GripIcon", motionSpec: "3x3 grip dots ripple diagonally", category: "Batch 3H", Icon: GripIcon },
  { id: "groceries", label: "Groceries", componentName: "GroceriesIcon", motionSpec: "Bag grounded; produce tilts", category: "Batch 3H", Icon: GroceriesIcon },
  { id: "group", label: "Group", componentName: "GroupIcon", motionSpec: "Brackets tighten; blocks align", category: "Batch 3H", Icon: GroupIcon },
  { id: "guitar", label: "Guitar", componentName: "GuitarIcon", motionSpec: "Body tilts -8°; bridge strums", category: "Batch 3H", Icon: GuitarIcon },
  { id: "guitar-electric", label: "Guitar Electric", componentName: "GuitarElectricIcon", motionSpec: "Body tilts -10°; pickup strums", category: "Batch 3H", Icon: GuitarElectricIcon },
  { id: "half-note", label: "Half Note", componentName: "HalfNoteIcon", motionSpec: "Notehead pulses; stem draws", category: "Batch 3H", Icon: HalfNoteIcon },
  { id: "ham", label: "Ham", componentName: "HamIcon", motionSpec: "Roast rocks; cut face draws", category: "Batch 3H", Icon: HamIcon },
  { id: "hamburger", label: "Hamburger", componentName: "HamburgerIcon", motionSpec: "Bottom bun grounded; layers lift", category: "Batch 3H", Icon: HamburgerIcon },
  { id: "hand", label: "Hand", componentName: "HandIcon", motionSpec: "Waves smoothly from wrist", category: "Batch 3H", Icon: HandIcon },
  { id: "hand-coins", label: "Hand Coins", componentName: "HandCoinsIcon", motionSpec: "Coins drop into catching hand", category: "Batch 3H", Icon: HandCoinsIcon },
  { id: "hand-fist", label: "Hand Fist", componentName: "HandFistIcon", motionSpec: "Palm anchored, knuckles clench", category: "Batch 3H", Icon: HandFistIcon },
  { id: "hand-grab", label: "Hand Grab", componentName: "HandGrabIcon", motionSpec: "Palm anchored, fingers curl", category: "Batch 3H", Icon: HandGrabIcon },
  { id: "hand-heart", label: "Hand Heart", componentName: "HandHeartIcon", motionSpec: "Hand grounded, heart pulses", category: "Batch 3H", Icon: HandHeartIcon },
  { id: "hand-helping", label: "Hand Helping", componentName: "HandHelpingIcon", motionSpec: "Cuff anchored, hand reaches", category: "Batch 3H", Icon: HandHelpingIcon },
  { id: "hand-platter", label: "Hand Platter", componentName: "HandPlatterIcon", motionSpec: "Hand & tray fixed, dome lifts", category: "Batch 3H", Icon: HandPlatterIcon },
  { id: "hand-truck", label: "Hand Truck", componentName: "HandTruckIcon", motionSpec: "Wheel fixed, dolly tips back", category: "Batch 3H", Icon: HandTruckIcon },
  { id: "handbag", label: "Handbag", componentName: "HandbagIcon", motionSpec: "Handle fixed, bag sways", category: "Batch 3H", Icon: HandbagIcon },
  { id: "handle-bottom-right", label: "Handle Bottom Right", componentName: "HandleBottomRightIcon", motionSpec: "Grip lines pull bottom-right", category: "Batch 3H", Icon: HandleBottomRightIcon },
  { id: "hands-folded", label: "Hands Folded", componentName: "HandsFoldedIcon", motionSpec: "Cuffs grounded, fingers bow", category: "Batch 3H", Icon: HandsFoldedIcon },
  { id: "hard-drive-download", label: "Hard Drive Download", componentName: "HardDriveDownloadIcon", motionSpec: "Arrow enters bay, LEDs blink", category: "Batch 3H", Icon: HardDriveDownloadIcon },
  { id: "hard-drive-upload", label: "Hard Drive Upload", componentName: "HardDriveUploadIcon", motionSpec: "Arrow launches, LEDs blink", category: "Batch 3H", Icon: HardDriveUploadIcon },
  { id: "hat-glasses", label: "Hat Glasses", componentName: "HatGlassesIcon", motionSpec: "Glasses fixed, hat tips down", category: "Batch 3H", Icon: HatGlassesIcon },
  { id: "haze", label: "Haze", componentName: "HazeIcon", motionSpec: "Sun anchored, haze bands drift", category: "Batch 3H", Icon: HazeIcon },
  { id: "hd", label: "Hd", componentName: "HdIcon", motionSpec: "Frame fixed, HD strokes trace", category: "Batch 3H", Icon: HdIcon },
  { id: "hdmi-port", label: "Hdmi Port", componentName: "HdmiPortIcon", motionSpec: "Shell fixed, pin blade seats", category: "Batch 3H", Icon: HdmiPortIcon },
  { id: "heading1", label: "Heading 1", componentName: "Heading1Icon", motionSpec: "H anchored, numeral 1 draws", category: "Batch 3H", Icon: Heading1Icon },
  { id: "heading2", label: "Heading 2", componentName: "Heading2Icon", motionSpec: "H anchored, numeral 2 draws", category: "Batch 3H", Icon: Heading2Icon },
  { id: "heading3", label: "Heading 3", componentName: "Heading3Icon", motionSpec: "H anchored, numeral 3 draws", category: "Batch 3H", Icon: Heading3Icon },
  { id: "heading5", label: "Heading 5", componentName: "Heading5Icon", motionSpec: "H anchored, numeral 5 draws", category: "Batch 3H", Icon: Heading5Icon },
  { id: "heading6", label: "Heading 6", componentName: "Heading6Icon", motionSpec: "H anchored, numeral 6 draws", category: "Batch 3H", Icon: Heading6Icon },
  { id: "headphone-off", label: "Headphone Off", componentName: "HeadphoneOffIcon", motionSpec: "Host dims, mute slash draws", category: "Batch 3H", Icon: HeadphoneOffIcon },
  { id: "headset", label: "Headset", componentName: "HeadsetIcon", motionSpec: "Band fixed, boom mic swings", category: "Batch 3H", Icon: HeadsetIcon },
  { id: "heart-crack", label: "Heart Crack", componentName: "HeartCrackIcon", motionSpec: "Heart shudders, crack draws", category: "Batch 3H", Icon: HeartCrackIcon },
  { id: "heart-handshake", label: "Heart Handshake", componentName: "HeartHandshakeIcon", motionSpec: "Continuous stroke trace", category: "Batch 3H", Icon: HeartHandshakeIcon },
  { id: "heart-minus", label: "Heart Minus", componentName: "HeartMinusIcon", motionSpec: "Heart fixed, minus badge draws", category: "Batch 3H", Icon: HeartMinusIcon },
  { id: "heart-plus", label: "Heart Plus", componentName: "HeartPlusIcon", motionSpec: "Anchored heart, drawing plus badge", category: "Batch 3H", Icon: HeartPlusIcon },
  { id: "heart-pulse", label: "Heart Pulse", componentName: "HeartPulseIcon", motionSpec: "Lub-dub beat & ECG trace", category: "Batch 3H", Icon: HeartPulseIcon },
  { id: "heart-x", label: "Heart X", componentName: "HeartXIcon", motionSpec: "Anchored heart, sequential cross draw", category: "Batch 3H", Icon: HeartXIcon },
  { id: "heater", label: "Heater", componentName: "HeaterIcon", motionSpec: "Grounded unit, staggered rising heat", category: "Batch 3H", Icon: HeaterIcon },
  { id: "helicopter", label: "Helicopter", componentName: "HelicopterIcon", motionSpec: "Spinning rotors & pitched hover", category: "Batch 3H", Icon: HelicopterIcon },
  { id: "hexagon", label: "Hexagon", componentName: "HexagonIcon", motionSpec: "60° symmetry detent around center", category: "Batch 3H", Icon: HexagonIcon },
  { id: "highlighter", label: "Highlighter", componentName: "HighlighterIcon", motionSpec: "Angled stroke sweep across page", category: "Batch 3H", Icon: HighlighterIcon },
  { id: "hockey-stick", label: "Hockey Stick", componentName: "HockeyStickIcon", motionSpec: "Grip-pivoted slap shot & puck hop", category: "Batch 3H", Icon: HockeyStickIcon },
  { id: "hole", label: "Hole", componentName: "HoleIcon", motionSpec: "Anchored rim, receding inner depth", category: "Batch 3H", Icon: HoleIcon },
  { id: "hop", label: "Hop", componentName: "HopIcon", motionSpec: "Anchored stem, gentle cone sway", category: "Batch 3H", Icon: HopIcon },
  { id: "hop-off", label: "Hop Off", componentName: "HopOffIcon", motionSpec: "Dimmed hop & diagonal slash draw", category: "Batch 3H", Icon: HopOffIcon },
  { id: "hospital", label: "Hospital", componentName: "HospitalIcon", motionSpec: "Grounded building, cross pulse & door", category: "Batch 3H", Icon: HospitalIcon },
  { id: "hot-air-balloon", label: "Hot Air Balloon", componentName: "HotAirBalloonIcon", motionSpec: "Buoyant climb, inflation & basket sway", category: "Batch 3H", Icon: HotAirBalloonIcon },
  { id: "hourglass-cog", label: "Hourglass Cog", componentName: "HourglassCogIcon", motionSpec: "Anchored hourglass, 45° cog detent", category: "Batch 3H", Icon: HourglassCogIcon },
  { id: "house-arrow-left", label: "House Arrow Left", componentName: "HouseArrowLeftIcon", motionSpec: "Anchored house, inward arrow glide", category: "Batch 3H", Icon: HouseArrowLeftIcon },
  { id: "house-arrow-right", label: "House Arrow Right", componentName: "HouseArrowRightIcon", motionSpec: "Anchored house, outward arrow glide", category: "Batch 3H", Icon: HouseArrowRightIcon },
  { id: "house-cog", label: "House Cog", componentName: "HouseCogIcon", motionSpec: "Anchored house, 45° cog detent", category: "Batch 3H", Icon: HouseCogIcon },
  { id: "house-crack-ground", label: "House Crack Ground", componentName: "HouseCrackGroundIcon", motionSpec: "Crack trace & seismic house tilt", category: "Batch 3H", Icon: HouseCrackGroundIcon },
  { id: "house-heart", label: "House Heart", componentName: "HouseHeartIcon", motionSpec: "Grounded house, interior heartbeat", category: "Batch 3H", Icon: HouseHeartIcon },
  { id: "house-plug", label: "House Plug", componentName: "HousePlugIcon", motionSpec: "Grounded house, prong extend & plug pulse", category: "Batch 3H", Icon: HousePlugIcon },
  { id: "house-plus-center", label: "House Plus Center", componentName: "HousePlusCenterIcon", motionSpec: "Grounded house, 90° center plus turn", category: "Batch 3H", Icon: HousePlusCenterIcon },
  { id: "house-wifi", label: "House Wifi", componentName: "HouseWifiIcon", motionSpec: "Grounded house, staggered wifi waves", category: "Batch 3H", Icon: HouseWifiIcon },
  { id: "houses", label: "Houses", componentName: "HousesIcon", motionSpec: "Grounded front house, sequential trace", category: "Batch 3H", Icon: HousesIcon },
  { id: "ice-cream-bowl", label: "Ice Cream Bowl", componentName: "IceCreamBowlIcon", motionSpec: "Grounded bowl, staggered scoop settle", category: "Batch 3H", Icon: IceCreamBowlIcon },
  { id: "ice-cream-cone", label: "Ice Cream Cone", componentName: "IceCreamConeIcon", motionSpec: "Scoop lift & cone catch settle", category: "Batch 3H", Icon: IceCreamConeIcon },
];
