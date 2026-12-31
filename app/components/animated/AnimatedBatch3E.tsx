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

export interface AnimatedBatch3EItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 3E";
  Icon: (props: AnimatedIconProps) => ReactElement;
}

/* 1. CirclePersonArmsSpread — CirclePersonArmsSpreadLu */
export function CirclePersonArmsSpreadIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m15 17l-3-3m-4-4s2 1 4 1s4-1 4-1m-7 7l3-3v-3"/>
        <circle cx="12" cy="12" r="10"/>
        <circle cx="12" cy="7" r=".5" fill="currentColor"/>
      </motion.g>
    </IconSvg>
  );
}

/* 2. CirclePlay — CirclePlayLu */
export function CirclePlayIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"/>
        <circle cx="12" cy="12" r="10"/>
      </motion.g>
    </IconSvg>
  );
}

/* 3. CirclePlus — CirclePlusLu */
export function CirclePlusIcon({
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
        animate={active && !reduced ? { rotate: 90 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="12" r="10"/>
        <path d="M8 12h8m-4-4v8"/>
      </motion.g>
    </IconSvg>
  );
}

/* 4. CirclePoundSterling — CirclePoundSterlingLu */
export function CirclePoundSterlingIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <circle cx="12" cy="12" r="10"/>
        <path d="M10 16V9.5a1 1 0 0 1 5 0M8 12h4m-4 4h7"/>
      </motion.g>
    </IconSvg>
  );
}

/* 5. CirclePower — CirclePowerLu */
export function CirclePowerIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 7v4M7.998 9.003a5 5 0 1 0 8-.005"/>
      </motion.g>
    </IconSvg>
  );
}

/* 6. CircleSlash — CircleSlashLu */
export function CircleSlashIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.circle
        cx="12" cy="12" r="10"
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

/* 7. CircleSlash2 — CircleSlash2Lu */
export function CircleSlash2Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.circle
        cx="12" cy="12" r="10"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M22 2L2 22"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
    </IconSvg>
  );
}

/* 8. CircleSmall — CircleSmallLu */
export function CircleSmallIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <circle cx="12" cy="12" r="6"/>
      </motion.g>
    </IconSvg>
  );
}

/* 9. CircleSpeedLines — CircleSpeedLinesLu */
export function CircleSpeedLinesIcon({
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
        <path d="M6 12H2m5.338 5H4M7.338 7H3.5"/>
        <circle cx="16" cy="12" r="6"/>
      </motion.g>
    </IconSvg>
  );
}

/* 10. CircleStar — CircleStarLu */
export function CircleStarIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <circle cx="12" cy="12" r="10"/>
        <path d="M11.051 7.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.867l-1.156-1.152a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z"/>
      </motion.g>
    </IconSvg>
  );
}

/* 11. CircleStop — CircleStopLu */
export function CircleStopIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <circle cx="12" cy="12" r="10"/>
        <rect width="6" height="6" x="9" y="9" rx="1"/>
      </motion.g>
    </IconSvg>
  );
}

/* 12. CircleUser — CircleUserLu */
export function CircleUserIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <circle cx="12" cy="12" r="10"/>
        <circle cx="12" cy="10" r="3"/>
        <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"/>
      </motion.g>
    </IconSvg>
  );
}

/* 13. CircleUserRound — CircleUserRoundLu */
export function CircleUserRoundIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M17.925 20.056a6 6 0 0 0-11.851.001"/>
        <circle cx="12" cy="11" r="4"/>
        <circle cx="12" cy="12" r="10"/>
      </motion.g>
    </IconSvg>
  );
}

/* 14. CircleX — CircleXLu */
export function CircleXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.circle
        cx="12" cy="12" r="10"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="m15 9l-6 6m0-6l6 6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
    </IconSvg>
  );
}

/* 15. CircuitBoard — CircuitBoardLu */
export function CircuitBoardIcon({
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
        d="M11 9h4a2 2 0 0 0 2-2V3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
      <motion.circle
        cx="9" cy="9" r="2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.12 }}
      />
      <motion.path
        d="M7 21v-4a2 2 0 0 1 2-2h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.18 }}
      />
      <motion.circle
        cx="15" cy="15" r="2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.24 }}
      />
    </IconSvg>
  );
}

/* 16. Citrus — CitrusLu */
export function CitrusIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M21.66 17.67a1.08 1.08 0 0 1-.04 1.6A12 12 0 0 1 4.73 2.38a1.1 1.1 0 0 1 1.61-.04z"/>
        <path d="M19.65 15.66A8 8 0 0 1 8.35 4.34M14 10l-5.5 5.5"/>
        <path d="M14 17.85V10H6.15"/>
      </motion.g>
    </IconSvg>
  );
}

/* 17. Clapperboard — ClapperboardLu */
export function ClapperboardIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m12.296 3.464l3.02 3.956M20.2 6L3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3zM3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm3.18-5.724l3.1 3.899"/>
      </motion.g>
    </IconSvg>
  );
}

/* 18. ClefAlto — ClefAltoLu */
export function ClefAltoIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M10 4v16m4-15.236a3 3 0 1 1-.152 4.327A4 4 0 0 1 10 12a4 4 0 0 1 3.848 2.909A3 3 0 1 1 14 19.236M6 4v16"/>
      </motion.g>
    </IconSvg>
  );
}

/* 19. ClefBass — ClefBassLu */
export function ClefBassIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M19 11h.01M19 6h.01M5 8c0-4 4-4 4-4c6 0 6 6 6 6c0 7-10 11-10 11"/>
        <circle cx="7" cy="8" r="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 20. ClefTreble — ClefTrebleLu */
export function ClefTrebleIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M10.586 21.414a2 2 0 0 0 3.378-1.791L11.036 4.377a2 2 0 1 1 3.378 1.037C12.414 7.414 7 8 7 13a5 5 0 0 0 5 5a5 4 0 0 0 5-4a3 3 0 0 0-3-3a3 2 0 0 0-3 2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 21. ClipboardClock — ClipboardClockLu */
export function ClipboardClockIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M16 4h2a2 2 0 0 1 2 2v2.512M17 15.5v1.7l1 .625M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.516"/>
        <circle cx="17" cy="17" r="5"/>
        <rect width="8" height="4" x="8" y="2" rx="1"/>
      </motion.g>
    </IconSvg>
  );
}

/* 22. ClipboardList — ClipboardListLu */
export function ClipboardListIcon({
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
        width="8" height="4" x="8" y="2" rx="1" ry="1"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2m4 7h4m-4 5h4m-8-5h.01M8 16h.01"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
    </IconSvg>
  );
}

/* 23. ClipboardMinus — ClipboardMinusLu */
export function ClipboardMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <rect width="8" height="4" x="8" y="2" rx="1" ry="1"/>
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2m1 10h6"/>
      </motion.g>
    </IconSvg>
  );
}

/* 24. ClipboardPaste — ClipboardPasteLu */
export function ClipboardPasteIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 14h8M16 4h2a2 2 0 0 1 2 2v2.37M17 17l3-3l-3-3"/>
        <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.37"/>
        <rect width="8" height="4" x="8" y="2" rx="1"/>
      </motion.g>
    </IconSvg>
  );
}

/* 25. ClipboardPen — ClipboardPenLu */
export function ClipboardPenIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M16 4h2a2 2 0 0 1 2 2v2m1.34 7.664a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506zM8 22H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
        <rect width="8" height="4" x="8" y="2" rx="1"/>
      </motion.g>
    </IconSvg>
  );
}

/* 26. ClipboardPenLine — ClipboardPenLineLu */
export function ClipboardPenLineIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <rect width="8" height="4" x="8" y="2" rx="1"/>
        <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.5M16 4h2a2 2 0 0 1 1.73 1M8 18h1"/>
        <path d="M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>
      </motion.g>
    </IconSvg>
  );
}

/* 27. ClipboardPlus — ClipboardPlusLu */
export function ClipboardPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <rect width="8" height="4" x="8" y="2" rx="1" ry="1"/>
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2m1 10h6m-3 3v-6"/>
      </motion.g>
    </IconSvg>
  );
}

/* 28. ClipboardType — ClipboardTypeLu */
export function ClipboardTypeIcon({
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
        width="8" height="4" x="8" y="2" rx="1" ry="1"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
      <motion.path
        d="M9 12v-1h6v1m-4 5h2m-1-6v6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.12 }}
      />
    </IconSvg>
  );
}

/* 29. Clock1 — Clock1Lu */
export function Clock1Icon({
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
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l2-4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 30. Clock10 — Clock10Lu */
export function Clock10Icon({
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
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l-4-2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 31. Clock11 — Clock11Lu */
export function Clock11Icon({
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
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l-2-4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 32. Clock12 — Clock12Lu */
export function Clock12Icon({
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
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6"/>
      </motion.g>
    </IconSvg>
  );
}

/* 33. Clock2 — Clock2Lu */
export function Clock2Icon({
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
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l4-2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 34. Clock3 — Clock3Lu */
export function Clock3Icon({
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
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6h4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 35. Clock4 — Clock4Lu */
export function Clock4Icon({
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
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l4 2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 36. Clock6 — Clock6Lu */
export function Clock6Icon({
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
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v10"/>
      </motion.g>
    </IconSvg>
  );
}

/* 37. Clock7 — Clock7Lu */
export function Clock7Icon({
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
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l-2 4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 38. Clock8 — Clock8Lu */
export function Clock8Icon({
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
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l-4 2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 39. Clock9 — Clock9Lu */
export function Clock9Icon({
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
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6H8"/>
      </motion.g>
    </IconSvg>
  );
}

/* 40. ClockArrowDown — ClockArrowDownLu */
export function ClockArrowDownIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 6v6l2.422 1.211M18 21l-3-3m6 0l-3 3v-6"/>
        <path d="M21.83 13.849a10 10 0 1 0-8.565 8.073"/>
      </motion.g>
    </IconSvg>
  );
}

/* 41. ClockArrowLeft — ClockArrowLeftLu */
export function ClockArrowLeftIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 6v6l2.229 1.114"/>
        <path d="M13.265 21.92a10 10 0 1 1 8.565-8.073M15 18h6"/>
        <path d="m18 15l-3 3l3 3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 42. ClockArrowRight — ClockArrowRightLu */
export function ClockArrowRightIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12 6v6l2.422 1.211"/>
        <path d="M13.85 21.83a10 10 0 1 1 8.07-8.566"/>
        <path d="m18 15l3 3l-3 3m3-3h-6"/>
      </motion.g>
    </IconSvg>
  );
}

/* 43. ClockCheck — ClockCheckLu */
export function ClockCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M21.95 13a10 10 0 1 0-8.685 8.92"/>
        <path d="M12 6v6l4 2m0 5l2 2l4-4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 44. ClockExclamationPoint — ClockExclamationPointLu */
export function ClockExclamationPointIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 6v6l4 2m4-2v5m0 4h.01"/>
        <path d="M21.25 8.2A10 10 0 1 0 16 21.16"/>
      </motion.g>
    </IconSvg>
  );
}

/* 45. ClockFading — ClockFadingLu */
export function ClockFadingIcon({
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
        d="M12 2a10 10 0 0 1 7.38 16.75M12 6v6l4 2M2.5 8.875a10 10 0 0 0-.5 3M2.83 16a10 10 0 0 0 2.43 3.4M4.636 5.235a10 10 0 0 1 .891-.857M8.644 21.42a10 10 0 0 0 7.631-.38"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 46. ClockPlus — ClockPlusLu */
export function ClockPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 6v6l3.644 1.822M16 19h6m-3-3v6"/>
        <path d="M21.92 13.267a10 10 0 1 0-8.653 8.653"/>
      </motion.g>
    </IconSvg>
  );
}

/* 47. ClockX — ClockXLu */
export function ClockXIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 6v6l3.034 1.517"/>
        <path d="M13 21.95A10 10 0 1 1 21.95 13M17 17l5 5m0-5l-5 5"/>
      </motion.g>
    </IconSvg>
  );
}

/* 48. ClosedCaption — ClosedCaptionLu */
export function ClosedCaptionIcon({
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
        d="M10 9.17a3 3 0 1 0 0 5.66m7-5.66a3 3 0 1 0 0 5.66"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
      <motion.rect
        width="20" height="14" x="2" y="5" rx="2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
    </IconSvg>
  );
}

/* 49. CloudCheck — CloudCheckLu */
export function CloudCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m17 15l-5.5 5.5L9 18"/>
        <path d="M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327"/>
      </motion.g>
    </IconSvg>
  );
}

/* 50. CloudCog — CloudCogLu */
export function CloudCogIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m10.852 19.772l-.383.924m2.679-6.468l.383-.923m-.383 6.467a3 3 0 1 0-2.296-5.544l-.383-.923"/>
        <path d="m13.53 20.696l-.382-.924a3 3 0 1 1-2.296-5.544m3.92 1.624l.923-.383m-.923 2.679l.923.383"/>
        <path d="M4.2 15.1a7 7 0 1 1 9.93-9.858A7 7 0 0 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.2m-10.772-.348l-.923-.383m.923 2.679l-.923.383"/>
      </motion.g>
    </IconSvg>
  );
}

/* 51. CloudDownload — CloudDownloadLu */
export function CloudDownloadIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12 21v-8m-7 3.748A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742M9 18l3 3l3-3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 52. CloudDrizzle — CloudDrizzleLu */
export function CloudDrizzleIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242M8 19v1m0-6v1m8 4v1m0-6v1m-4 6v1m0-6v1"/>
      </motion.g>
    </IconSvg>
  );
}

/* 53. CloudExclamationPoint — CloudExclamationPointLu */
export function CloudExclamationPointIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 12v4m0 4h.01m-3.882-3.051A7 7 0 1 1 15.71 8h1.79a1 1 0 0 1 0 9h-1.642"/>
      </motion.g>
    </IconSvg>
  );
}

/* 54. CloudFog — CloudFogLu */
export function CloudFogIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242M16 17H7m10 4H9"/>
      </motion.g>
    </IconSvg>
  );
}

/* 55. CloudHail — CloudHailLu */
export function CloudHailIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242M16 14v2m-8-2v2m8 4h.01M8 20h.01M12 16v2m0 4h.01"/>
      </motion.g>
    </IconSvg>
  );
}

/* 56. CloudMoon — CloudMoonLu */
export function CloudMoonIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6zm5.376-1.488a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"/>
      </motion.g>
    </IconSvg>
  );
}

/* 57. CloudMoonRain — CloudMoonRainLu */
export function CloudMoonRainIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M11 20v2m7.376-7.488a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36M3 20a5 5 0 1 1 8.9-4H13a3 3 0 0 1 2 5.24M7 19v2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 58. CloudOff — CloudOffLu */
export function CloudOffIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057m-2.926 2.753A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78M2 2l20 20"/>
      </motion.g>
    </IconSvg>
  );
}

/* 59. CloudRainWind — CloudRainWindLu */
export function CloudRainWindIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242M9.2 22l3-7M9 13l-3 7m11-7l-3 7"/>
      </motion.g>
    </IconSvg>
  );
}

/* 60. CloudSnow — CloudSnowLu */
export function CloudSnowIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242M8 15h.01M8 19h.01M12 17h.01M12 21h.01M16 15h.01M16 19h.01"/>
      </motion.g>
    </IconSvg>
  );
}

/* 61. CloudSun — CloudSunLu */
export function CloudSunIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 2v2m-7.07.93l1.41 1.41M20 12h2m-2.93-7.07l-1.41 1.41m-1.713 6.31a4 4 0 0 0-5.925-4.128M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6"/>
      </motion.g>
    </IconSvg>
  );
}

/* 62. CloudSunRain — CloudSunRainLu */
export function CloudSunRainIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 2v2m-7.07.93l1.41 1.41M20 12h2m-2.93-7.07l-1.41 1.41m-1.713 6.31a4 4 0 0 0-5.925-4.128M3 20a5 5 0 1 1 8.9-4H13a3 3 0 0 1 2 5.24M11 20v2m-4-3v2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 63. CloudUpload — CloudUploadLu */
export function CloudUploadIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12 13v8m-7-4.25A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742"/>
        <path d="m9 16l3-3l3 3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 64. Cloudy — CloudyLu */
export function CloudyIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M17.5 12a1 1 0 1 1 0 9H9.006a7 7 0 1 1 6.702-9z"/>
        <path d="M21.832 9A3 3 0 0 0 19 7h-2.207a5.5 5.5 0 0 0-10.72.61"/>
      </motion.g>
    </IconSvg>
  );
}

/* 65. Clover — CloverLu */
export function CloverIcon({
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
        animate={active && !reduced ? { rotate: 22 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M16.17 7.83L2 22m2.02-10a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 1 1-4.17-3.81A1 1 0 1 1 4 12m3.83-4.17l8.34 8.34"/>
      </motion.g>
    </IconSvg>
  );
}

/* 66. Club — ClubLu */
export function ClubIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M17.28 9.05a5.5 5.5 0 1 0-10.56 0A5.5 5.5 0 1 0 12 17.66a5.5 5.5 0 1 0 5.28-8.6ZM12 17.66V22"/>
      </motion.g>
    </IconSvg>
  );
}

/* 67. Coffee — CoffeeLu */
export function CoffeeIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M10 2v2m4-2v2m2 4a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1M6 2v2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 68. Cog — CogLu */
export function CogIcon({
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
        <path d="M11 10.27L7 3.34m4 10.39l-4 6.93M12 22v-2m0-18v2m2 8h8m-5 8.66l-1-1.73m1-15.59l-1 1.73M2 12h2m16.66 5l-1.73-1m1.73-9l-1.73 1M3.34 17l1.73-1M3.34 7l1.73 1"/>
        <circle cx="12" cy="12" r="2"/>
        <circle cx="12" cy="12" r="8"/>
      </motion.g>
    </IconSvg>
  );
}

/* 69. Columns2PlusLeft — Columns2PlusLeftLu */
export function Columns2PlusLeftIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 3v18M3 5.536V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-.535M5 15V9m3 3H2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 70. Columns3 — Columns3Lu */
export function Columns3Icon({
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
        d="M9 3v18m6-18v18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
    </IconSvg>
  );
}

/* 71. Columns3Cog — Columns3CogLu */
export function Columns3CogIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M10.6 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.6m-6.695 8.93l.923-.382M15 3v7.6m.229 6.252l-.924-.383m2.547-1.241l-.383-.923m.383 6.467l-.383.924m2.679-6.468l.383-.923m-.001 7.391l-.382-.924m1.625-3.92l.922-.383m-.922 2.679l.922.383M9 3v18"/>
        <circle cx="18" cy="18" r="3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 72. Columns4 — Columns4Lu */
export function Columns4Icon({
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
        d="M7.5 3v18M12 3v18m4.5-18v18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
    </IconSvg>
  );
}

/* 73. Combine — CombineLu */
export function CombineIcon({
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
        d="M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1m5-7a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1M7 15l3 3m-3 3l3-3H5a2 2 0 0 1-2-2v-2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
      <motion.rect
        width="7" height="7" x="14" y="14" rx="1"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
      <motion.rect
        width="7" height="7" x="3" y="3" rx="1"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.12 }}
      />
    </IconSvg>
  );
}

/* 74. Component — ComponentLu */
export function ComponentIcon({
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
        <path d="M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0zm-13.239 0a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0zm6.619 6.619a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0zm0-13.238a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"/>
      </motion.g>
    </IconSvg>
  );
}

/* 75. Computer — ComputerLu */
export function ComputerIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 18h6M6 18h.01M8 6h1"/>
        <rect width="20" height="8" x="2" y="14" rx="2"/>
        <rect width="16" height="12" x="4" y="2" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 76. ConciergeBell — ConciergeBellLu */
export function ConciergeBellIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        animate={active && !reduced ? { rotate: [0, 12, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }}
      >
        <path d="M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Zm17-4a8 8 0 1 0-16 0m8-12v4m-2-4h4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 77. Construction — ConstructionLu */
export function ConstructionIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <rect width="20" height="8" x="2" y="6" rx="1"/>
        <path d="M17 14v7M7 14v7M17 3v3M7 3v3m3 8L2.3 6.3M14 6l7.7 7.7M8 6l8 8"/>
      </motion.g>
    </IconSvg>
  );
}

/* 78. ContactRound — ContactRoundLu */
export function ContactRoundIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M16 2v2m1.915 17a6 6 0 1 0-12 0M8 2v2"/>
        <circle cx="12" cy="11" r="4"/>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 79. Container — ContainerLu */
export function ContainerIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z"/>
        <path d="M10 21.9V14L2.1 9.1M10 14l11.9-6.9M14 19.8v-8.1m4 5.8V9.4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 80. Contrast — ContrastLu */
export function ContrastIcon({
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
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 18a6 6 0 0 0 0-12z"/>
      </motion.g>
    </IconSvg>
  );
}

/* 81. Cookie — CookieLu */
export function CookieIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M11 17h.01m.486-15c.324-.016.558.292.529.615a4 4 0 0 0 4.235 4.368a.713.713 0 0 1 .758.757a4 4 0 0 0 4.366 4.237c.323-.03.63.204.614.527a10 10 0 0 1-2.915 6.566A1 1 0 1 1 4.93 4.918A10 10 0 0 1 11.496 2M12 12h.01M16 16h.01M16 3h.01M21 4h.01M21 8h.01M7 14h.01M9 8h.01"/>
      </motion.g>
    </IconSvg>
  );
}

/* 82. CookingPot — CookingPotLu */
export function CookingPotIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M2 12h20m-2 0v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8m0-4l16-4M8.86 6.78l-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8"/>
      </motion.g>
    </IconSvg>
  );
}

/* 83. CopyMinus — CopyMinusLu */
export function CopyMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 15h6"/>
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2"/>
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 84. CopyPlus — CopyPlusLu */
export function CopyPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M15 12v6m-3-3h6"/>
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2"/>
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 85. CopySlash — CopySlashLu */
export function CopySlashIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m12 18l6-6"/>
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2"/>
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 86. CopyX — CopyXLu */
export function CopyXIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2"/>
        <rect width="14" height="14" x="8" y="8" rx="2"/>
        <path d="m12.5 12.5l5 5m-5 0l5-5"/>
      </motion.g>
    </IconSvg>
  );
}

/* 87. Copyleft — CopyleftLu */
export function CopyleftIcon({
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
        animate={active && !reduced ? { rotate: -30 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="12" r="10"/>
        <path d="M9.17 14.83a4 4 0 1 0 0-5.66"/>
      </motion.g>
    </IconSvg>
  );
}

/* 88. CornerDownLeft — CornerDownLeftLu */
export function CornerDownLeftIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M20 4v7a4 4 0 0 1-4 4H4"/>
        <path d="m9 10l-5 5l5 5"/>
      </motion.g>
    </IconSvg>
  );
}

/* 89. CornerLeftDown — CornerLeftDownLu */
export function CornerLeftDownIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m14 15l-5 5l-5-5"/>
        <path d="M20 4h-7a4 4 0 0 0-4 4v12"/>
      </motion.g>
    </IconSvg>
  );
}

/* 90. CornerRightDown — CornerRightDownLu */
export function CornerRightDownIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m10 15l5 5l5-5"/>
        <path d="M4 4h7a4 4 0 0 1 4 4v12"/>
      </motion.g>
    </IconSvg>
  );
}

/* 91. CornerRightUp — CornerRightUpLu */
export function CornerRightUpIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m10 9l5-5l5 5"/>
        <path d="M4 20h7a4 4 0 0 0 4-4V4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 92. CornerUpRight — CornerUpRightLu */
export function CornerUpRightIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="m15 14l5-5l-5-5"/>
        <path d="M4 20v-7a4 4 0 0 1 4-4h12"/>
      </motion.g>
    </IconSvg>
  );
}

/* 93. CpuAi — CpuAiLu */
export function CpuAiIcon({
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
        d="M12 20v2m0-20v2m4 5v6m1 5v2m0-20v2M2 12h2m-2 5h2M2 7h2m16 5h2m-2 5h2M20 7h2M7 20v2M7 2v2m1 9h4m-4 2v-4a2 2 0 0 1 4 0v4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
      <motion.rect
        width="16" height="16" x="4" y="4" rx="2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
    </IconSvg>
  );
}

/* 94. CreativeCommons — CreativeCommonsLu */
export function CreativeCommonsIcon({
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
        animate={active && !reduced ? { rotate: 20 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="12" r="10"/>
        <path d="M10 9.3a2.8 2.8 0 0 0-3.5 1a3.1 3.1 0 0 0 0 3.4a2.7 2.7 0 0 0 3.5 1m7-5.4a2.8 2.8 0 0 0-3.5 1a3.1 3.1 0 0 0 0 3.4a2.7 2.7 0 0 0 3.5 1"/>
      </motion.g>
    </IconSvg>
  );
}

/* 95. CreditCardCheck — CreditCardCheckLu */
export function CreditCardCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12.5 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4M2 10h20M6 14h2m8 3l2 2l4-4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 96. CreditCardMinus — CreditCardMinusLu */
export function CreditCardMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M22 13V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8.536M22 10H2m4 4h2m8 3h6"/>
      </motion.g>
    </IconSvg>
  );
}

/* 97. CreditCardReader — CreditCardReaderLu */
export function CreditCardReaderIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M15 16v1m1.963-9.266A1 1 0 0 0 15.999 7H8.003a1 1 0 0 0-.964.734L4.073 18.467A2 2 0 0 0 6 21h12a2 2 0 0 0 1.927-2.532z"/>
        <path d="M2.678 8.5A2 2 0 0 1 2 7V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2a2 2 0 0 1-.676 1.499M9 21l2-14"/>
      </motion.g>
    </IconSvg>
  );
}

/* 98. CreditCardX — CreditCardXLu */
export function CreditCardXIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12.5 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3.5M2 10h20M6 14h2m8.5.5l5 5m0-5l-5 5"/>
      </motion.g>
    </IconSvg>
  );
}

/* 99. Croissant — CroissantLu */
export function CroissantIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M10.2 18H4.774a1.5 1.5 0 0 1-1.352-.97a11 11 0 0 1 .132-6.487M18 10.2V4.774a1.5 1.5 0 0 0-.97-1.352a11 11 0 0 0-6.486.132"/>
        <path d="M18 5a4 3 0 0 1 4 3a2 2 0 0 1-2 2a10 10 0 0 0-5.139 1.42M5 18a3 4 0 0 0 3 4a2 2 0 0 0 2-2a10 10 0 0 1 1.42-5.14"/>
        <path d="M8.709 2.554a10 10 0 0 0-6.155 6.155a1.5 1.5 0 0 0 .676 1.626l9.807 5.42a2 2 0 0 0 2.718-2.718l-5.42-9.807a1.5 1.5 0 0 0-1.626-.676"/>
      </motion.g>
    </IconSvg>
  );
}

/* 100. Cross — CrossLu */
export function CrossIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z"/>
      </motion.g>
    </IconSvg>
  );
}

export const ANIMATED_BATCH_3E_ITEMS: AnimatedBatch3EItem[] = [
  { id: "circle-person-arms-spread", label: "Circle Person Arms Spread", componentName: "CirclePersonArmsSpreadIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CirclePersonArmsSpreadIcon },
  { id: "circle-play", label: "Circle Play", componentName: "CirclePlayIcon", motionSpec: "Nudges forward +2.2px and settles", category: "Batch 3E", Icon: CirclePlayIcon },
  { id: "circle-plus", label: "Circle Plus", componentName: "CirclePlusIcon", motionSpec: "Turns 90° detent inside circle", category: "Batch 3E", Icon: CirclePlusIcon },
  { id: "circle-pound-sterling", label: "Circle Pound Sterling", componentName: "CirclePoundSterlingIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3E", Icon: CirclePoundSterlingIcon },
  { id: "circle-power", label: "Circle Power", componentName: "CirclePowerIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3E", Icon: CirclePowerIcon },
  { id: "circle-slash", label: "Circle Slash", componentName: "CircleSlashIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3E", Icon: CircleSlashIcon },
  { id: "circle-slash-2", label: "Circle Slash 2", componentName: "CircleSlash2Icon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3E", Icon: CircleSlash2Icon },
  { id: "circle-small", label: "Circle Small", componentName: "CircleSmallIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3E", Icon: CircleSmallIcon },
  { id: "circle-speed-lines", label: "Circle Speed Lines", componentName: "CircleSpeedLinesIcon", motionSpec: "Rotates 24° detent around center", category: "Batch 3E", Icon: CircleSpeedLinesIcon },
  { id: "circle-star", label: "Circle Star", componentName: "CircleStarIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3E", Icon: CircleStarIcon },
  { id: "circle-stop", label: "Circle Stop", componentName: "CircleStopIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3E", Icon: CircleStopIcon },
  { id: "circle-user", label: "Circle User", componentName: "CircleUserIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CircleUserIcon },
  { id: "circle-user-round", label: "Circle User Round", componentName: "CircleUserRoundIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CircleUserRoundIcon },
  { id: "circle-x", label: "Circle X", componentName: "CircleXIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3E", Icon: CircleXIcon },
  { id: "circuit-board", label: "Circuit Board", componentName: "CircuitBoardIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3E", Icon: CircuitBoardIcon },
  { id: "citrus", label: "Citrus", componentName: "CitrusIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 3E", Icon: CitrusIcon },
  { id: "clapperboard", label: "Clapperboard", componentName: "ClapperboardIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 3E", Icon: ClapperboardIcon },
  { id: "clef-alto", label: "Clef Alto", componentName: "ClefAltoIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 3E", Icon: ClefAltoIcon },
  { id: "clef-bass", label: "Clef Bass", componentName: "ClefBassIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 3E", Icon: ClefBassIcon },
  { id: "clef-treble", label: "Clef Treble", componentName: "ClefTrebleIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 3E", Icon: ClefTrebleIcon },
  { id: "clipboard-clock", label: "Clipboard Clock", componentName: "ClipboardClockIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: ClipboardClockIcon },
  { id: "clipboard-list", label: "Clipboard List", componentName: "ClipboardListIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3E", Icon: ClipboardListIcon },
  { id: "clipboard-minus", label: "Clipboard Minus", componentName: "ClipboardMinusIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: ClipboardMinusIcon },
  { id: "clipboard-paste", label: "Clipboard Paste", componentName: "ClipboardPasteIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: ClipboardPasteIcon },
  { id: "clipboard-pen", label: "Clipboard Pen", componentName: "ClipboardPenIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: ClipboardPenIcon },
  { id: "clipboard-pen-line", label: "Clipboard Pen Line", componentName: "ClipboardPenLineIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: ClipboardPenLineIcon },
  { id: "clipboard-plus", label: "Clipboard Plus", componentName: "ClipboardPlusIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: ClipboardPlusIcon },
  { id: "clipboard-type", label: "Clipboard Type", componentName: "ClipboardTypeIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3E", Icon: ClipboardTypeIcon },
  { id: "clock-1", label: "Clock 1", componentName: "Clock1Icon", motionSpec: "Ticks 30° detent around dial", category: "Batch 3E", Icon: Clock1Icon },
  { id: "clock-10", label: "Clock 10", componentName: "Clock10Icon", motionSpec: "Ticks 30° detent around dial", category: "Batch 3E", Icon: Clock10Icon },
  { id: "clock-11", label: "Clock 11", componentName: "Clock11Icon", motionSpec: "Ticks 30° detent around dial", category: "Batch 3E", Icon: Clock11Icon },
  { id: "clock-12", label: "Clock 12", componentName: "Clock12Icon", motionSpec: "Ticks 30° detent around dial", category: "Batch 3E", Icon: Clock12Icon },
  { id: "clock-2", label: "Clock 2", componentName: "Clock2Icon", motionSpec: "Ticks 30° detent around dial", category: "Batch 3E", Icon: Clock2Icon },
  { id: "clock-3", label: "Clock 3", componentName: "Clock3Icon", motionSpec: "Ticks 30° detent around dial", category: "Batch 3E", Icon: Clock3Icon },
  { id: "clock-4", label: "Clock 4", componentName: "Clock4Icon", motionSpec: "Ticks 30° detent around dial", category: "Batch 3E", Icon: Clock4Icon },
  { id: "clock-6", label: "Clock 6", componentName: "Clock6Icon", motionSpec: "Ticks 30° detent around dial", category: "Batch 3E", Icon: Clock6Icon },
  { id: "clock-7", label: "Clock 7", componentName: "Clock7Icon", motionSpec: "Ticks 30° detent around dial", category: "Batch 3E", Icon: Clock7Icon },
  { id: "clock-8", label: "Clock 8", componentName: "Clock8Icon", motionSpec: "Ticks 30° detent around dial", category: "Batch 3E", Icon: Clock8Icon },
  { id: "clock-9", label: "Clock 9", componentName: "Clock9Icon", motionSpec: "Ticks 30° detent around dial", category: "Batch 3E", Icon: Clock9Icon },
  { id: "clock-arrow-down", label: "Clock Arrow Down", componentName: "ClockArrowDownIcon", motionSpec: "Glides downward +2.2px and settles", category: "Batch 3E", Icon: ClockArrowDownIcon },
  { id: "clock-arrow-left", label: "Clock Arrow Left", componentName: "ClockArrowLeftIcon", motionSpec: "Glides left -2.2px and settles", category: "Batch 3E", Icon: ClockArrowLeftIcon },
  { id: "clock-arrow-right", label: "Clock Arrow Right", componentName: "ClockArrowRightIcon", motionSpec: "Glides right +2.2px and settles", category: "Batch 3E", Icon: ClockArrowRightIcon },
  { id: "clock-check", label: "Clock Check", componentName: "ClockCheckIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3E", Icon: ClockCheckIcon },
  { id: "clock-exclamation-point", label: "Clock Exclamation Point", componentName: "ClockExclamationPointIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3E", Icon: ClockExclamationPointIcon },
  { id: "clock-fading", label: "Clock Fading", componentName: "ClockFadingIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3E", Icon: ClockFadingIcon },
  { id: "clock-plus", label: "Clock Plus", componentName: "ClockPlusIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3E", Icon: ClockPlusIcon },
  { id: "clock-x", label: "Clock X", componentName: "ClockXIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3E", Icon: ClockXIcon },
  { id: "closed-caption", label: "Closed Caption", componentName: "ClosedCaptionIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3E", Icon: ClosedCaptionIcon },
  { id: "cloud-check", label: "Cloud Check", componentName: "CloudCheckIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CloudCheckIcon },
  { id: "cloud-cog", label: "Cloud Cog", componentName: "CloudCogIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CloudCogIcon },
  { id: "cloud-download", label: "Cloud Download", componentName: "CloudDownloadIcon", motionSpec: "Glides downward +2.4px and settles", category: "Batch 3E", Icon: CloudDownloadIcon },
  { id: "cloud-drizzle", label: "Cloud Drizzle", componentName: "CloudDrizzleIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CloudDrizzleIcon },
  { id: "cloud-exclamation-point", label: "Cloud Exclamation Point", componentName: "CloudExclamationPointIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CloudExclamationPointIcon },
  { id: "cloud-fog", label: "Cloud Fog", componentName: "CloudFogIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CloudFogIcon },
  { id: "cloud-hail", label: "Cloud Hail", componentName: "CloudHailIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CloudHailIcon },
  { id: "cloud-moon", label: "Cloud Moon", componentName: "CloudMoonIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CloudMoonIcon },
  { id: "cloud-moon-rain", label: "Cloud Moon Rain", componentName: "CloudMoonRainIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CloudMoonRainIcon },
  { id: "cloud-off", label: "Cloud Off", componentName: "CloudOffIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CloudOffIcon },
  { id: "cloud-rain-wind", label: "Cloud Rain Wind", componentName: "CloudRainWindIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CloudRainWindIcon },
  { id: "cloud-snow", label: "Cloud Snow", componentName: "CloudSnowIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CloudSnowIcon },
  { id: "cloud-sun", label: "Cloud Sun", componentName: "CloudSunIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CloudSunIcon },
  { id: "cloud-sun-rain", label: "Cloud Sun Rain", componentName: "CloudSunRainIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CloudSunRainIcon },
  { id: "cloud-upload", label: "Cloud Upload", componentName: "CloudUploadIcon", motionSpec: "Glides upward -2.4px and settles", category: "Batch 3E", Icon: CloudUploadIcon },
  { id: "cloudy", label: "Cloudy", componentName: "CloudyIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CloudyIcon },
  { id: "clover", label: "Clover", componentName: "CloverIcon", motionSpec: "Turns 22° detent around center", category: "Batch 3E", Icon: CloverIcon },
  { id: "club", label: "Club", componentName: "ClubIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 3E", Icon: ClubIcon },
  { id: "coffee", label: "Coffee", componentName: "CoffeeIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 3E", Icon: CoffeeIcon },
  { id: "cog", label: "Cog", componentName: "CogIcon", motionSpec: "Turns one 45° detent around center", category: "Batch 3E", Icon: CogIcon },
  { id: "columns-2-plus-left", label: "Columns 2 Plus Left", componentName: "Columns2PlusLeftIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3E", Icon: Columns2PlusLeftIcon },
  { id: "columns-3", label: "Columns 3", componentName: "Columns3Icon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3E", Icon: Columns3Icon },
  { id: "columns-3-cog", label: "Columns 3 Cog", componentName: "Columns3CogIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3E", Icon: Columns3CogIcon },
  { id: "columns-4", label: "Columns 4", componentName: "Columns4Icon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3E", Icon: Columns4Icon },
  { id: "combine", label: "Combine", componentName: "CombineIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3E", Icon: CombineIcon },
  { id: "component", label: "Component", componentName: "ComponentIcon", motionSpec: "Rotates 45° detent around center", category: "Batch 3E", Icon: ComponentIcon },
  { id: "computer", label: "Computer", componentName: "ComputerIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: ComputerIcon },
  { id: "concierge-bell", label: "Concierge Bell", componentName: "ConciergeBellIcon", motionSpec: "Tilts +12° softly and settles", category: "Batch 3E", Icon: ConciergeBellIcon },
  { id: "construction", label: "Construction", componentName: "ConstructionIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: ConstructionIcon },
  { id: "contact-round", label: "Contact Round", componentName: "ContactRoundIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3E", Icon: ContactRoundIcon },
  { id: "container", label: "Container", componentName: "ContainerIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: ContainerIcon },
  { id: "contrast", label: "Contrast", componentName: "ContrastIcon", motionSpec: "Rotates 45° detent around center", category: "Batch 3E", Icon: ContrastIcon },
  { id: "cookie", label: "Cookie", componentName: "CookieIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 3E", Icon: CookieIcon },
  { id: "cooking-pot", label: "Cooking Pot", componentName: "CookingPotIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 3E", Icon: CookingPotIcon },
  { id: "copy-minus", label: "Copy Minus", componentName: "CopyMinusIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CopyMinusIcon },
  { id: "copy-plus", label: "Copy Plus", componentName: "CopyPlusIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CopyPlusIcon },
  { id: "copy-slash", label: "Copy Slash", componentName: "CopySlashIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CopySlashIcon },
  { id: "copy-x", label: "Copy X", componentName: "CopyXIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CopyXIcon },
  { id: "copyleft", label: "Copyleft", componentName: "CopyleftIcon", motionSpec: "Turns -30° detent around center", category: "Batch 3E", Icon: CopyleftIcon },
  { id: "corner-down-left", label: "Corner Down Left", componentName: "CornerDownLeftIcon", motionSpec: "Glides left -2.2px along turn", category: "Batch 3E", Icon: CornerDownLeftIcon },
  { id: "corner-left-down", label: "Corner Left Down", componentName: "CornerLeftDownIcon", motionSpec: "Dips downward +2.2px along turn", category: "Batch 3E", Icon: CornerLeftDownIcon },
  { id: "corner-right-down", label: "Corner Right Down", componentName: "CornerRightDownIcon", motionSpec: "Dips downward +2.2px along turn", category: "Batch 3E", Icon: CornerRightDownIcon },
  { id: "corner-right-up", label: "Corner Right Up", componentName: "CornerRightUpIcon", motionSpec: "Lifts upward -2.2px along turn", category: "Batch 3E", Icon: CornerRightUpIcon },
  { id: "corner-up-right", label: "Corner Up Right", componentName: "CornerUpRightIcon", motionSpec: "Glides right +2.2px along turn", category: "Batch 3E", Icon: CornerUpRightIcon },
  { id: "cpu-ai", label: "Cpu Ai", componentName: "CpuAiIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3E", Icon: CpuAiIcon },
  { id: "creative-commons", label: "Creative Commons", componentName: "CreativeCommonsIcon", motionSpec: "Rotates 20° detent around center", category: "Batch 3E", Icon: CreativeCommonsIcon },
  { id: "credit-card-check", label: "Credit Card Check", componentName: "CreditCardCheckIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CreditCardCheckIcon },
  { id: "credit-card-minus", label: "Credit Card Minus", componentName: "CreditCardMinusIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CreditCardMinusIcon },
  { id: "credit-card-reader", label: "Credit Card Reader", componentName: "CreditCardReaderIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CreditCardReaderIcon },
  { id: "credit-card-x", label: "Credit Card X", componentName: "CreditCardXIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3E", Icon: CreditCardXIcon },
  { id: "croissant", label: "Croissant", componentName: "CroissantIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 3E", Icon: CroissantIcon },
  { id: "cross", label: "Cross", componentName: "CrossIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3E", Icon: CrossIcon },
];
