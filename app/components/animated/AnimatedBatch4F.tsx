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

export interface AnimatedBatch4FItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 4F";
  Icon: (props: AnimatedIconProps) => ReactElement;
}

/* 1. SwatchBook — SwatchBookLu */
export function SwatchBookIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z"/>
        <path d="M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7m0-4h.01"/>
        <path d="m11 8l2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8"/>
      </motion.g>
    </IconSvg>
  );
}

/* 2. SwissFranc — SwissFrancLu */
export function SwissFrancIcon({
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
        d="M10 10h7m-7 10V5a1 1 0 0 1 1-1h7M6 16h9"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 3. Sword — SwordLu */
export function SwordIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m11 19l-6-6m0 8l-2-2m5-3l-4 4m5.5-2.5L20.414 6.586A2 2 0 0 0 21 5.172V3h-2.172a2 2 0 0 0-1.414.586L6.5 14.5"/>
      </motion.g>
    </IconSvg>
  );
}

/* 4. Swords — SwordsLu */
export function SwordsIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m13 19l6-6m-4.5 4.5L3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5m-2.672-8.328l2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586M16 16l4 4m-1 1l2-2M5 14l4 4m-4 3l-2-2m4.5-2.5L4 20"/>
      </motion.g>
    </IconSvg>
  );
}

/* 5. Syringe — SyringeLu */
export function SyringeIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m18 2l4 4m-5 1l3-3m-1 5L8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5m-6 6l4 4m-8 4l-3 3M14 4l6 6"/>
      </motion.g>
    </IconSvg>
  );
}

/* 6. Table2 — Table2Lu */
export function Table2Icon({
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
        d="M3 9h18M9 3v18"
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

/* 7. TableCellsMerge — TableCellsMergeLu */
export function TableCellsMergeIcon({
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
        d="M12 21v-6m0-6V3M3 15h18M3 9h18"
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

/* 8. TableCellsSplit — TableCellsSplitLu */
export function TableCellsSplitIcon({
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
        d="M12 15V9m-9 6h18M3 9h18"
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

/* 9. TableDictionary — TableDictionaryLu */
export function TableDictionaryIcon({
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
        d="M3 15h18M3 9h18M9 3v18"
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

/* 10. Table — TableLu */
export function TableIcon({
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
        d="M12 3v18"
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
      <motion.path
        d="M3 9h18M3 15h18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.12 }}
      />
    </IconSvg>
  );
}

/* 11. TableOfContents — TableOfContentsLu */
export function TableOfContentsIcon({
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
        d="M16 5H3m13 7H3m13 7H3M21 5h.01M21 12h.01M21 19h.01"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 12. TableProperties — TablePropertiesLu */
export function TablePropertiesIcon({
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
        d="M15 3v18"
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
      <motion.path
        d="M21 9H3m18 6H3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.12 }}
      />
    </IconSvg>
  );
}

/* 13. TableRowsSplit — TableRowsSplitLu */
export function TableRowsSplitIcon({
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
        d="M14 10h2m-1 12v-8m0-12v4M2 10h2m16 0h2M3 19h18M3 22v-6a2 2 135 0 1 2-2h14a2 2 45 0 1 2 2v6M3 2v2a2 2 45 0 0 2 2h14a2 2 135 0 0 2-2V2M8 10h2M9 22v-8M9 2v4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 14. TableTennis — TableTennisLu */
export function TableTennisIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M20.925 15.271A9 9 0 0 0 6.636 4.636L4.775 6.497a6 6 0 0 0 0 8.486l.267.267a.5.5 0 0 1 0 .707l-2.416 2.416a1 1 0 1 0 3.001 3l2.42-2.422a.5.5 0 0 1 .708 0l.267.267a6 6 0 0 0 6.03 1.487M3.79 7.79L14 18"/>
        <circle cx="18" cy="18" r="4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 15. Tablet — TabletLu */
export function TabletIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <rect width="16" height="20" x="4" y="2" rx="2" ry="2"/>
        <path d="M12 18h.01"/>
      </motion.g>
    </IconSvg>
  );
}

/* 16. TabletSmartphone — TabletSmartphoneLu */
export function TabletSmartphoneIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M5 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-4.4M7 18h.01"/>
        <rect width="8" height="14" x="3" y="8" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 17. TagPlus — TagPlusLu */
export function TagPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M16 13h6m-5.5-6.5l-3.914-3.914A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l1.79-1.79M19 10v6"/>
        <circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>
      </motion.g>
    </IconSvg>
  );
}

/* 18. TagX — TagXLu */
export function TagXIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m16.5 6.5l-3.914-3.914A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.43 2.43 0 0 0 3.42 0l1.79-1.79m0-9l5 5m0-5l-5 5"/>
        <circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>
      </motion.g>
    </IconSvg>
  );
}

/* 19. Tags — TagsLu */
export function TagsIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1zM2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193"/>
        <circle cx="10.5" cy="6.5" r=".5" fill="currentColor"/>
      </motion.g>
    </IconSvg>
  );
}

/* 20. Tally1 — Tally1Lu */
export function Tally1Icon({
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
        d="M4 4v16"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 21. Tally2 — Tally2Lu */
export function Tally2Icon({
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
        d="M4 4v16M9 4v16"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 22. Tally3 — Tally3Lu */
export function Tally3Icon({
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
        d="M4 4v16M9 4v16m5-16v16"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 23. Tally4 — Tally4Lu */
export function Tally4Icon({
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
        d="M4 4v16M9 4v16m5-16v16m5-16v16"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 24. Tangent — TangentLu */
export function TangentIcon({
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
        cx="17" cy="4" r="2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M15.59 5.41L5.41 15.59"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
      <motion.circle
        cx="4" cy="17" r="2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.12 }}
      />
      <motion.path
        d="M12 22s-4-9-1.5-11.5S22 12 22 12"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.18 }}
      />
    </IconSvg>
  );
}

/* 25. Target — TargetLu */
export function TargetIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <circle cx="12" cy="12" r="6"/>
        <circle cx="12" cy="12" r="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 26. Telescope — TelescopeLu */
export function TelescopeIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m10.065 12.493l-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44m-2.875 6.493l4.332-.924M16 21l-3.105-6.21"/>
        <path d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455zM6.158 8.633l1.114 4.456M8 21l3.105-6.21"/>
        <circle cx="12" cy="13" r="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 27. TennisBall — TennisBallLu */
export function TennisBallIcon({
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
        <path d="M2 12A10 10 0 0 0 12 2m10 10a10 10 0 0 0-10 10"/>
      </motion.g>
    </IconSvg>
  );
}

/* 28. Tent — TentLu */
export function TentIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M3.5 21L14 3m6.5 18L10 3m5.5 18L12 15l-3.5 6M2 21h20"/>
      </motion.g>
    </IconSvg>
  );
}

/* 29. TentTree — TentTreeLu */
export function TentTreeIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <circle cx="4" cy="4" r="2"/>
        <path d="m14 5l3-3l3 3m-6 5l3-3l3 3m-3 4V2m0 12H7l-5 8h20Zm-9 0v8m1-8l5 8"/>
      </motion.g>
    </IconSvg>
  );
}

/* 30. TestTube — TestTubeLu */
export function TestTubeIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5V2m-1 0h7m-1 14h-5"/>
      </motion.g>
    </IconSvg>
  );
}

/* 31. TestTubes — TestTubesLu */
export function TestTubesIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M9 2v17.5A2.5 2.5 0 0 1 6.5 22A2.5 2.5 0 0 1 4 19.5V2m16 0v17.5a2.5 2.5 0 0 1-2.5 2.5a2.5 2.5 0 0 1-2.5-2.5V2M3 2h7m4 0h7M9 16H4m16 0h-5"/>
      </motion.g>
    </IconSvg>
  );
}

/* 32. TextAlignEnd — TextAlignEndLu */
export function TextAlignEndIcon({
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
        d="M21 5H3m18 7H9m12 7H7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 33. TextAlignJustifyCenter — TextAlignJustifyCenterLu */
export function TextAlignJustifyCenterIcon({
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
        d="M3 5h18M3 12h18M7 19h10"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 34. TextAlignJustifyEnd — TextAlignJustifyEndLu */
export function TextAlignJustifyEndIcon({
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
        d="M3 5h18M3 12h18m-10 7h10"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 35. TextAlignJustify — TextAlignJustifyLu */
export function TextAlignJustifyIcon({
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
        d="M3 5h18M3 12h18M3 19h18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 36. TextAlignJustifyStart — TextAlignJustifyStartLu */
export function TextAlignJustifyStartIcon({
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
        d="M3 5h18M3 12h18M3 19h10"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 37. TextCursorInput — TextCursorInputLu */
export function TextCursorInputIcon({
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
        d="M12 20h-1a2 2 0 0 1-2-2a2 2 0 0 1-2 2H6m7-12h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7m-8 0H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1m1-4h1a2 2 0 0 1 2 2a2 2 0 0 1 2-2h1M9 6v12"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 38. TextInitial — TextInitialLu */
export function TextInitialIcon({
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
        d="M15 5h6m-6 7h6M3 19h18M3 12l3.553-7.724a.5.5 0 0 1 .894 0L11 12m-7.08-2h6.16"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 39. TextPen — TextPenLu */
export function TextPenIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 12H3m18-7H3m18.377 9.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506zM8 19H3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 40. TextQuote — TextQuoteLu */
export function TextQuoteIcon({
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
        d="M17 5H3m18 7H8m13 7H8m-5-7v7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 41. TextSearch — TextSearchLu */
export function TextSearchIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M21 5H3m7 7H3m7 7H3"/>
        <circle cx="17" cy="15" r="3"/>
        <path d="m21 19l-1.9-1.9"/>
      </motion.g>
    </IconSvg>
  );
}

/* 42. TextWrap — TextWrapLu */
export function TextWrapIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m16 16l-3 3l3 3"/>
        <path d="M3 12h14.5a1 1 0 0 1 0 7H13M3 19h6M3 5h18"/>
      </motion.g>
    </IconSvg>
  );
}

/* 43. Theater — TheaterLu */
export function TheaterIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M2 10s3-3 3-8m17 8s-3-3-3-8"/>
        <path d="M10 2c0 4.4-3.6 8-8 8m12-8c0 4.4 3.6 8 8 8M2 10s2 2 2 5m18-5s-2 2-2 5M8 15h8M2 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1m4 0v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1"/>
      </motion.g>
    </IconSvg>
  );
}

/* 44. ThermometerSun — ThermometerSunLu */
export function ThermometerSunIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 2v2m0 4a4 4 0 0 0-1.645 7.647M2 12h2m16 2.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0zM4.93 4.93l1.41 1.41m0 11.32l-1.41 1.41"/>
      </motion.g>
    </IconSvg>
  );
}

/* 45. TicTacToe — TicTacToeLu */
export function TicTacToeIcon({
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
        d="M12 2v20m9-6l-5 5m5 0l-5-5m6-4H2m6-9L3 8m5 0L3 3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
      <motion.circle
        cx="18.5" cy="5.5" r="2.5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
      <motion.circle
        cx="5.5" cy="18.5" r="2.5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.12 }}
      />
    </IconSvg>
  );
}

/* 46. TicketCheck — TicketCheckLu */
export function TicketCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/>
        <path d="m9 12l2 2l4-4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 47. Ticket — TicketLu */
export function TicketIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Zm11-4v2m0 10v2m0-8v2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 48. TicketMinus — TicketMinusLu */
export function TicketMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Zm7 3h6"/>
      </motion.g>
    </IconSvg>
  );
}

/* 49. TicketPercent — TicketPercentLu */
export function TicketPercentIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M2 9a3 3 0 1 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 1 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Zm7 0h.01M15 9l-6 6m6 0h.01"/>
      </motion.g>
    </IconSvg>
  );
}

/* 50. TicketPlus — TicketPlusLu */
export function TicketPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Zm7 3h6m-3-3v6"/>
      </motion.g>
    </IconSvg>
  );
}

/* 51. TicketX — TicketXLu */
export function TicketXIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Zm7.5 5.5l5-5m-5 0l5 5"/>
      </motion.g>
    </IconSvg>
  );
}

/* 52. Tickets — TicketsLu */
export function TicketsIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m3.173 8.18l11-5a2 2 0 0 1 2.647.993L18.56 8M6 10V8m0 6v1m0 4v2"/>
        <rect width="20" height="13" x="2" y="8" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 53. TicketsPlane — TicketsPlaneLu */
export function TicketsPlaneIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M10.5 17h1.227a2 2 0 0 0 1.345-.52L18 12m-6 1.5l3.794.506M3.173 8.18l11-5a2 2 0 0 1 2.647.993L18.56 8M6 10V8m0 6v1m0 4v2"/>
        <rect width="20" height="13" x="2" y="8" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 54. Timeline — TimelineLu */
export function TimelineIcon({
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
        d="M4 12h.01M4 16h.01M4 20h.01M4 4h.01M4 8h.01m5.404 5.414a2 2 0 0 0 1.414.586H19a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 12zm0 8a2 2 0 0 0 1.414.586H19a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 20zm0-16A2 2 0 0 0 10.828 6H19a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 4z"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 55. TimerOff — TimerOffLu */
export function TimerOffIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M10 2h4m-9.4 9a8 8 0 0 0 1.7 8.7a8 8 0 0 0 8.7 1.7m-7.6-14a8 8 0 0 1 10.3 1a8 8 0 0 1 .9 10.2M2 2l20 20M12 12v-2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 56. TimerReset — TimerResetLu */
export function TimerResetIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M10 2h4m-2 12v-4m-8 3a8 8 0 0 1 8-7a8 8 0 1 1-5.3 14L4 17.6"/>
        <path d="M9 17H4v5"/>
      </motion.g>
    </IconSvg>
  );
}

/* 57. Toilet — ToiletLu */
export function ToiletIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M7 12h13a1 1 0 0 1 1 1a5 5 0 0 1-5 5h-.598a.5.5 0 0 0-.424.765l1.544 2.47a.5.5 0 0 1-.424.765H5.402a.5.5 0 0 1-.424-.765L7 18"/>
        <path d="M8 18a5 5 0 0 1-5-5V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8"/>
      </motion.g>
    </IconSvg>
  );
}

/* 58. ToolCase — ToolCaseLu */
export function ToolCaseIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M10 15h4m.5-10.942l.571-1.429a1 1 0 0 1 1.3-.558l5 2a1 1 0 0 1 .549.534a.88.88 0 0 1 .01.765l-2.332 5.83"/>
        <path d="M15.634 11a2 2 0 0 0-.186-.34l-1.17-1.757l1.31-1.656a2 2 0 0 0-2.109-3.165l-2.032.57l-1.17-1.758a2 2 0 0 0-3.664 1.028l-.086 2.11l-2.032.568a2 2 0 0 0-.155 3.8l1.617.6M4 12.006A1 1 0 0 1 4.994 11H19a1 1 0 0 1 1 1v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/>
      </motion.g>
    </IconSvg>
  );
}

/* 59. Toolbox — ToolboxLu */
export function ToolboxIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M16 12v4m0-10V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2m9 0a2 2 0 0 1 1.414.586l3 3A2 2 0 0 1 22 11v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 .586-1.414l3-3A2 2 0 0 1 7 6zM2 14h20M8 12v4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 60. Toothbrush — ToothbrushLu */
export function ToothbrushIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M15 11c-2 2-4 2-6 4l-7 7"/>
        <path d="m22 4l-7.414 7.414l-2-2A2 2 0 0 1 14 6c0-.512.196-1.024.586-1.414A2 2 0 0 1 16 4a2 2 0 0 1 3.262-1.552l2.152 2.138"/>
      </motion.g>
    </IconSvg>
  );
}

/* 61. ToothbrushSparkles — ToothbrushSparklesLu */
export function ToothbrushSparklesIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M10 3H8m6.586 8.414L22 4m-7 7a8 8 0 0 1-.429.4M2 22l7-7c1.857-1.857 3.714-1.99 5.571-3.6l-1.985-1.986A2 2 0 0 1 14 6a2 2 0 0 1 2-2a2 2 0 0 1 3.262-1.552l2.152 2.138M20 15v4m2-2h-4M4 5v4m2-2H2m7-5v2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 62. Tornado — TornadoLu */
export function TornadoIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M21 4H3m15 4H6m13 4H9m7 4h-6m1 4H9"/>
      </motion.g>
    </IconSvg>
  );
}

/* 63. Torus — TorusLu */
export function TorusIcon({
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
        <ellipse cx="12" cy="11" rx="3" ry="2"/>
        <ellipse cx="12" cy="12.5" rx="10" ry="8.5"/>
      </motion.g>
    </IconSvg>
  );
}

/* 64. Touchpad — TouchpadLu */
export function TouchpadIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <rect width="20" height="16" x="2" y="4" rx="2"/>
        <path d="M2 14h20m-10 6v-6"/>
      </motion.g>
    </IconSvg>
  );
}

/* 65. TowelRack — TowelRackLu */
export function TowelRackIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M22 7h-2M6.5 3h11A2.5 2.5 0 0 1 20 5.5V20a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V5.5a1 1 0 0 0-5 0V17a1 1 0 0 0 1 1h4M9 7H2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 66. TowerControl — TowerControlLu */
export function TowerControlIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M18.2 12.27L20 6H4l1.8 6.27a1 1 0 0 0 .95.73h10.5a1 1 0 0 0 .96-.73ZM8 13v9m8 0v-9M9 6l1 7m5-7l-1 7m-2-7V2m1 0h-2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 67. ToyBrick — ToyBrickLu */
export function ToyBrickIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <rect width="18" height="12" x="3" y="8" rx="1"/>
        <path d="M10 8V5c0-.6-.4-1-1-1H6a1 1 0 0 0-1 1v3m14 0V5c0-.6-.4-1-1-1h-3a1 1 0 0 0-1 1v3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 68. Tractor — TractorLu */
export function TractorIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m10 11l11 .9a1 1 0 0 1 .8 1.1l-.665 4.158a1 1 0 0 1-.988.842H20m-4 0h-5"/>
        <path d="M18 5a1 1 0 0 0-1 1v5.573M3 4h8.129a1 1 0 0 1 .99.863L13 11.246M4 11V4m3 11h.01M8 10.1V4"/>
        <circle cx="18" cy="18" r="2"/>
        <circle cx="7" cy="15" r="5"/>
      </motion.g>
    </IconSvg>
  );
}

/* 69. TrafficCone — TrafficConeLu */
export function TrafficConeIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M16.05 10.966a5 2.5 0 0 1-8.1 0m8.973 3.083l4.48 2.04a1 1 0 0 1 .001 1.831l-8.574 3.9a2 2 0 0 1-1.66 0l-8.574-3.91a1 1 0 0 1 0-1.83l4.484-2.04"/>
        <path d="M16.949 14.14a5 2.5 0 1 1-9.9 0L10.063 3.5a2 2 0 0 1 3.874 0z"/>
        <path d="M9.194 6.57a5 2.5 0 0 0 5.61 0"/>
      </motion.g>
    </IconSvg>
  );
}

/* 70. Trailer — TrailerLu */
export function TrailerIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M10 11.341V10m4 3v-3m4 7V8a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2"/>
        <path d="M22 15v1a1 1 0 0 1-1 1H10m-4-5.659V10"/>
        <circle cx="8" cy="17" r="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 71. TrainFrontTunnel — TrainFrontTunnelLu */
export function TrainFrontTunnelIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M2 22V12a10 10 0 1 1 20 0v10"/>
        <path d="M15 6.8v1.4a3 2.8 0 1 1-6 0V6.8m1 8.2h.01M14 15h.01"/>
        <path d="M10 19a4 4 0 0 1-4-4v-3a6 6 0 1 1 12 0v3a4 4 0 0 1-4 4Zm-1 0l-2 3m8-3l2 3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 72. TrainHighSpeed — TrainHighSpeedLu */
export function TrainHighSpeedIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M2 21h20M2 3c4 0 11 0 18 7c2 2 4 7-2 7H2"/>
        <path d="M2 9h3a1 1 0 0 1 0 4H2m7-9c0 4 3 7 11 7"/>
      </motion.g>
    </IconSvg>
  );
}

/* 73. TrainTrack — TrainTrackLu */
export function TrainTrackIcon({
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
        d="M2 17L17 2M2 14l8 8M5 11l8 8M8 8l8 8M11 5l8 8M14 2l8 8M7 22L22 7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 74. TramFront — TramFrontLu */
export function TramFrontIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <rect width="16" height="16" x="4" y="3" rx="2"/>
        <path d="M4 11h16m-8-8v8m-4 8l-2 3m12 0l-2-3m-8-4h.01M16 15h.01"/>
      </motion.g>
    </IconSvg>
  );
}

/* 75. Transgender — TransgenderLu */
export function TransgenderIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 16v6m2-2h-4m8-18h4v4M2 2l7.17 7.17M2 5.355V2h3.357M22 2l-7.17 7.17M8 5L5 8"/>
        <circle cx="12" cy="12" r="4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 76. TrashLeaf — TrashLeafLu */
export function TrashLeafIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M10 11v3.123M12 22c0-1.333.84-2.382 2.31-2.667c1.1-.213 2.236-.889 2.69-1.333m-3-7h.01"/>
        <path d="M17 22a4 4 0 0 1-.847-7.91c2.723-.587 3.621-.885 4.568-1.996a.253.253 0 0 1 .426.053c.46 1.067.853 2.459.853 4.353c0 3-2.239 5.5-5 5.5m2-16v2.483M3 6h18M8 22H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 77. TrashOff — TrashOffLu */
export function TrashOffIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M10 11v6m4 0v-3m2-8V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-1.576.768M19 6v7.344M2 2l20 20M21 6h-9.344M3 6h3M5 6v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-1"/>
      </motion.g>
    </IconSvg>
  );
}

/* 78. TreePalm — TreePalmLu */
export function TreePalmIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1l1 1h4m3-.86A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1l-1 1h-3"/>
        <path d="M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25l.7-.7l.71-.71l2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35"/>
        <path d="M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14"/>
      </motion.g>
    </IconSvg>
  );
}

/* 79. TreePine — TreePineLu */
export function TreePineIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m17 14l3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7zm-5 8v-3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 80. Trees — TreesLu */
export function TreesIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0m-3 6v6m6-3v3"/>
        <path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"/>
      </motion.g>
    </IconSvg>
  );
}

/* 81. TrendingUpDown — TrendingUpDownLu */
export function TrendingUpDownIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M14.828 14.828L21 21m0-5v5h-5m5-18l-9 9l-4-4l-6 6"/>
        <path d="M21 8V3h-5"/>
      </motion.g>
    </IconSvg>
  );
}

/* 82. TriangleDashed — TriangleDashedLu */
export function TriangleDashedIcon({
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
        d="M10.17 4.193a2 2 0 0 1 3.666.013M14 21h2m-.126-13.257l1 1.732m1.975 3.477l1 1.732m1.975 3.496a2 2 0 0 1-1.835 2.824M4.024 21a2 2 0 0 1-1.839-2.839m2.951-5.209l-1 1.732M8 21h2M8.102 7.743l-1 1.732"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 83. TriangleExclamationPoint — TriangleExclamationPointLu */
export function TriangleExclamationPointIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m21.73 18l-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3M12 9v4m0 4h.01"/>
      </motion.g>
    </IconSvg>
  );
}

/* 84. Triangle — TriangleLu */
export function TriangleIcon({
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
        d="M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 85. Trophy — TrophyLu */
export function TrophyIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M10 14.66V17a1 1 0 0 1-1 1a2 2 0 0 0-2 2v2m7-7.34V17a1 1 0 0 0 1 1a2 2 0 0 1 2 2v2m.916-12H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3M4 22h16"/>
        <path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/>
        <path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 86. Trowel — TrowelLu */
export function TrowelIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M11.612 6.64A1.414 1.414 0 0 0 11 9l6 6a1.414 1.414 0 0 0 2.36-.612l2.602-9.113a1 1 0 0 0-1.237-1.237zM5.627 19.373a1 1 0 0 1-3-3l2.746-2.746a1 1 0 0 1 3 3z"/>
        <path d="M8.379 13.621L9 13a1.414 1.414 0 0 1 2 0a1.414 1.414 0 0 0 2 0l3-3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 87. TruckElectric — TruckElectricLu */
export function TruckElectricIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M14 19V7a2 2 0 0 0-2-2H9m6 14H9m10 0h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62L18.3 9.38a1 1 0 0 0-.78-.38H14M2 13v5a1 1 0 0 0 1 1h2M4 3L2.15 5.15a.495.495 0 0 0 .35.86h2.15a.47.47 0 0 1 .35.86L3 9.02"/>
        <circle cx="17" cy="19" r="2"/>
        <circle cx="7" cy="19" r="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 88. TubeLotion — TubeLotionLu */
export function TubeLotionIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M15 18v3a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-3m8-16a2 2 0 0 1 1.6 3.2A8 8 0 0 0 17 10v6a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-6a8 8 0 0 0-1.6-4.8A2 2 0 0 1 7 2z"/>
        <path d="M7 10a6.47 6.47 0 0 1 5 0a6.47 6.47 0 0 0 5 0"/>
      </motion.g>
    </IconSvg>
  );
}

/* 89. TurkishLira — TurkishLiraLu */
export function TurkishLiraIcon({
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
        d="m14 10l-8 4m8-9L6 9m12 3a8 8 0 0 1-7.003 7.937c-.547.07-.997-.385-.997-.937V4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 90. Turntable — TurntableLu */
export function TurntableIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M10 12.01h.01M18 8v4a8 8 0 0 1-1.07 4"/>
        <circle cx="10" cy="12" r="4"/>
        <rect width="20" height="16" x="2" y="4" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 91. Turtle — TurtleLu */
export function TurtleIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m12 10l2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a8 8 0 1 0-16 0v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3l2-4zM4.82 7.9L8 10m7.18-2.1L12 10"/>
        <path d="M16.93 10H20a2 2 0 0 1 0 4H2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 92. TvMinimal — TvMinimalLu */
export function TvMinimalIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M7 21h10"/>
        <rect width="20" height="14" x="2" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 93. TvMinimalPlay — TvMinimalPlayLu */
export function TvMinimalPlayIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56zM7 21h10"/>
        <rect width="20" height="14" x="2" y="3" rx="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 94. TypeOutline — TypeOutlineLu */
export function TypeOutlineIcon({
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
        d="M14 16.5a.5.5 0 0 0 .5.5h.5a2 2 0 0 1 0 4H9a2 2 0 0 1 0-4h.5a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5V8a2 2 0 0 1-4 0V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3a2 2 0 0 1-4 0v-.5a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5Z"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 95. UmbrellaOff — UmbrellaOffLu */
export function UmbrellaOffIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 13v7a2 2 0 0 0 4 0M12 2v2m6.656 9h2.336a1 1 0 0 0 .97-1.274a10.284 10.284 0 0 0-12.07-7.51M2 2l20 20"/>
        <path d="M5.961 5.957a10.28 10.28 0 0 0-3.922 5.769A1 1 0 0 0 3 13h10"/>
      </motion.g>
    </IconSvg>
  );
}

/* 96. Underline — UnderlineLu */
export function UnderlineIcon({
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
        d="M6 4v6a6 6 0 0 0 12 0V4M4 20h16"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 97. UndoDot — UndoDotLu */
export function UndoDotIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M21 17a9 9 0 0 0-15-6.7L3 13"/>
        <path d="M3 7v6h6"/>
        <circle cx="12" cy="17" r="1"/>
      </motion.g>
    </IconSvg>
  );
}

/* 98. Undo — UndoLu */
export function UndoIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M3 7v6h6"/>
        <path d="M21 17a9 9 0 0 0-9-9a9 9 0 0 0-6 2.3L3 13"/>
      </motion.g>
    </IconSvg>
  );
}

/* 99. University — UniversityLu */
export function UniversityIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M14 21v-3a2 2 0 0 0-4 0v3m8-9h.01M18 16h.01"/>
        <path d="M22 7a1 1 0 0 0-1-1h-2a2 2 0 0 1-1.143-.359L13.143 2.36a2 2 0 0 0-2.286-.001L6.143 5.64A2 2 0 0 1 5 6H3a1 1 0 0 0-1 1v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2zM6 12h.01M6 16h.01"/>
        <circle cx="12" cy="10" r="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 100. Unplug — UnplugLu */
export function UnplugIcon({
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
        d="m19 5l3-3M2 22l3-3m1.3 1.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6l-2.3 2.3a2.4 2.4 0 0 0 0 3.4Zm1.2-6.8L10 11m.5 5.5L13 14m-1-8l6 6l2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

export const ANIMATED_BATCH_4F_ITEMS: AnimatedBatch4FItem[] = [
  { id: "swatch-book", label: "Swatch Book", componentName: "SwatchBookIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 4F", Icon: SwatchBookIcon },
  { id: "swiss-franc", label: "Swiss Franc", componentName: "SwissFrancIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: SwissFrancIcon },
  { id: "sword", label: "Sword", componentName: "SwordIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 4F", Icon: SwordIcon },
  { id: "swords", label: "Swords", componentName: "SwordsIcon", motionSpec: "Tilts +12° softly and settles", category: "Batch 4F", Icon: SwordsIcon },
  { id: "syringe", label: "Syringe", componentName: "SyringeIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 4F", Icon: SyringeIcon },
  { id: "table-2", label: "Table 2", componentName: "Table2Icon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: Table2Icon },
  { id: "table-cells-merge", label: "Table Cells Merge", componentName: "TableCellsMergeIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: TableCellsMergeIcon },
  { id: "table-cells-split", label: "Table Cells Split", componentName: "TableCellsSplitIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: TableCellsSplitIcon },
  { id: "table-dictionary", label: "Table Dictionary", componentName: "TableDictionaryIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: TableDictionaryIcon },
  { id: "table", label: "Table", componentName: "TableIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: TableIcon },
  { id: "table-of-contents", label: "Table Of Contents", componentName: "TableOfContentsIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: TableOfContentsIcon },
  { id: "table-properties", label: "Table Properties", componentName: "TablePropertiesIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: TablePropertiesIcon },
  { id: "table-rows-split", label: "Table Rows Split", componentName: "TableRowsSplitIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: TableRowsSplitIcon },
  { id: "table-tennis", label: "Table Tennis", componentName: "TableTennisIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 4F", Icon: TableTennisIcon },
  { id: "tablet", label: "Tablet", componentName: "TabletIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TabletIcon },
  { id: "tablet-smartphone", label: "Tablet Smartphone", componentName: "TabletSmartphoneIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TabletSmartphoneIcon },
  { id: "tag-plus", label: "Tag Plus", componentName: "TagPlusIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TagPlusIcon },
  { id: "tag-x", label: "Tag X", componentName: "TagXIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TagXIcon },
  { id: "tags", label: "Tags", componentName: "TagsIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TagsIcon },
  { id: "tally-1", label: "Tally 1", componentName: "Tally1Icon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: Tally1Icon },
  { id: "tally-2", label: "Tally 2", componentName: "Tally2Icon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: Tally2Icon },
  { id: "tally-3", label: "Tally 3", componentName: "Tally3Icon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: Tally3Icon },
  { id: "tally-4", label: "Tally 4", componentName: "Tally4Icon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: Tally4Icon },
  { id: "tangent", label: "Tangent", componentName: "TangentIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: TangentIcon },
  { id: "target", label: "Target", componentName: "TargetIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4F", Icon: TargetIcon },
  { id: "telescope", label: "Telescope", componentName: "TelescopeIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 4F", Icon: TelescopeIcon },
  { id: "tennis-ball", label: "Tennis Ball", componentName: "TennisBallIcon", motionSpec: "Turns 30° detent around center", category: "Batch 4F", Icon: TennisBallIcon },
  { id: "tent", label: "Tent", componentName: "TentIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TentIcon },
  { id: "tent-tree", label: "Tent Tree", componentName: "TentTreeIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TentTreeIcon },
  { id: "test-tube", label: "Test Tube", componentName: "TestTubeIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 4F", Icon: TestTubeIcon },
  { id: "test-tubes", label: "Test Tubes", componentName: "TestTubesIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 4F", Icon: TestTubesIcon },
  { id: "text-align-end", label: "Text Align End", componentName: "TextAlignEndIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: TextAlignEndIcon },
  { id: "text-align-justify-center", label: "Text Align Justify Center", componentName: "TextAlignJustifyCenterIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: TextAlignJustifyCenterIcon },
  { id: "text-align-justify-end", label: "Text Align Justify End", componentName: "TextAlignJustifyEndIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: TextAlignJustifyEndIcon },
  { id: "text-align-justify", label: "Text Align Justify", componentName: "TextAlignJustifyIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: TextAlignJustifyIcon },
  { id: "text-align-justify-start", label: "Text Align Justify Start", componentName: "TextAlignJustifyStartIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: TextAlignJustifyStartIcon },
  { id: "text-cursor-input", label: "Text Cursor Input", componentName: "TextCursorInputIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: TextCursorInputIcon },
  { id: "text-initial", label: "Text Initial", componentName: "TextInitialIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: TextInitialIcon },
  { id: "text-pen", label: "Text Pen", componentName: "TextPenIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4F", Icon: TextPenIcon },
  { id: "text-quote", label: "Text Quote", componentName: "TextQuoteIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: TextQuoteIcon },
  { id: "text-search", label: "Text Search", componentName: "TextSearchIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4F", Icon: TextSearchIcon },
  { id: "text-wrap", label: "Text Wrap", componentName: "TextWrapIcon", motionSpec: "Flows +1.8px along wrap", category: "Batch 4F", Icon: TextWrapIcon },
  { id: "theater", label: "Theater", componentName: "TheaterIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TheaterIcon },
  { id: "thermometer-sun", label: "Thermometer Sun", componentName: "ThermometerSunIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4F", Icon: ThermometerSunIcon },
  { id: "tic-tac-toe", label: "Tic Tac Toe", componentName: "TicTacToeIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: TicTacToeIcon },
  { id: "ticket-check", label: "Ticket Check", componentName: "TicketCheckIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TicketCheckIcon },
  { id: "ticket", label: "Ticket", componentName: "TicketIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TicketIcon },
  { id: "ticket-minus", label: "Ticket Minus", componentName: "TicketMinusIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TicketMinusIcon },
  { id: "ticket-percent", label: "Ticket Percent", componentName: "TicketPercentIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TicketPercentIcon },
  { id: "ticket-plus", label: "Ticket Plus", componentName: "TicketPlusIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TicketPlusIcon },
  { id: "ticket-x", label: "Ticket X", componentName: "TicketXIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TicketXIcon },
  { id: "tickets", label: "Tickets", componentName: "TicketsIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TicketsIcon },
  { id: "tickets-plane", label: "Tickets Plane", componentName: "TicketsPlaneIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TicketsPlaneIcon },
  { id: "timeline", label: "Timeline", componentName: "TimelineIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: TimelineIcon },
  { id: "timer-off", label: "Timer Off", componentName: "TimerOffIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4F", Icon: TimerOffIcon },
  { id: "timer-reset", label: "Timer Reset", componentName: "TimerResetIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4F", Icon: TimerResetIcon },
  { id: "toilet", label: "Toilet", componentName: "ToiletIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: ToiletIcon },
  { id: "tool-case", label: "Tool Case", componentName: "ToolCaseIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: ToolCaseIcon },
  { id: "toolbox", label: "Toolbox", componentName: "ToolboxIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: ToolboxIcon },
  { id: "toothbrush", label: "Toothbrush", componentName: "ToothbrushIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 4F", Icon: ToothbrushIcon },
  { id: "toothbrush-sparkles", label: "Toothbrush Sparkles", componentName: "ToothbrushSparklesIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4F", Icon: ToothbrushSparklesIcon },
  { id: "tornado", label: "Tornado", componentName: "TornadoIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4F", Icon: TornadoIcon },
  { id: "torus", label: "Torus", componentName: "TorusIcon", motionSpec: "Rotates 20° detent around center", category: "Batch 4F", Icon: TorusIcon },
  { id: "touchpad", label: "Touchpad", componentName: "TouchpadIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4F", Icon: TouchpadIcon },
  { id: "towel-rack", label: "Towel Rack", componentName: "TowelRackIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TowelRackIcon },
  { id: "tower-control", label: "Tower Control", componentName: "TowerControlIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TowerControlIcon },
  { id: "toy-brick", label: "Toy Brick", componentName: "ToyBrickIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 4F", Icon: ToyBrickIcon },
  { id: "tractor", label: "Tractor", componentName: "TractorIcon", motionSpec: "Drives forward +2px and settles", category: "Batch 4F", Icon: TractorIcon },
  { id: "traffic-cone", label: "Traffic Cone", componentName: "TrafficConeIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TrafficConeIcon },
  { id: "trailer", label: "Trailer", componentName: "TrailerIcon", motionSpec: "Glides forward +2px and settles", category: "Batch 4F", Icon: TrailerIcon },
  { id: "train-front-tunnel", label: "Train Front Tunnel", componentName: "TrainFrontTunnelIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TrainFrontTunnelIcon },
  { id: "train-high-speed", label: "Train High Speed", componentName: "TrainHighSpeedIcon", motionSpec: "Glides forward +2.2px and settles", category: "Batch 4F", Icon: TrainHighSpeedIcon },
  { id: "train-track", label: "Train Track", componentName: "TrainTrackIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: TrainTrackIcon },
  { id: "tram-front", label: "Tram Front", componentName: "TramFrontIcon", motionSpec: "Lifts -1.8px and settles", category: "Batch 4F", Icon: TramFrontIcon },
  { id: "transgender", label: "Transgender", componentName: "TransgenderIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4F", Icon: TransgenderIcon },
  { id: "trash-leaf", label: "Trash Leaf", componentName: "TrashLeafIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4F", Icon: TrashLeafIcon },
  { id: "trash-off", label: "Trash Off", componentName: "TrashOffIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4F", Icon: TrashOffIcon },
  { id: "tree-palm", label: "Tree Palm", componentName: "TreePalmIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TreePalmIcon },
  { id: "tree-pine", label: "Tree Pine", componentName: "TreePineIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TreePineIcon },
  { id: "trees", label: "Trees", componentName: "TreesIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TreesIcon },
  { id: "trending-up-down", label: "Trending Up Down", componentName: "TrendingUpDownIcon", motionSpec: "Advances +2px along trend", category: "Batch 4F", Icon: TrendingUpDownIcon },
  { id: "triangle-dashed", label: "Triangle Dashed", componentName: "TriangleDashedIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: TriangleDashedIcon },
  { id: "triangle-exclamation-point", label: "Triangle Exclamation Point", componentName: "TriangleExclamationPointIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4F", Icon: TriangleExclamationPointIcon },
  { id: "triangle", label: "Triangle", componentName: "TriangleIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: TriangleIcon },
  { id: "trophy", label: "Trophy", componentName: "TrophyIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 4F", Icon: TrophyIcon },
  { id: "trowel", label: "Trowel", componentName: "TrowelIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 4F", Icon: TrowelIcon },
  { id: "truck-electric", label: "Truck Electric", componentName: "TruckElectricIcon", motionSpec: "Drives forward +2.2px and settles", category: "Batch 4F", Icon: TruckElectricIcon },
  { id: "tube-lotion", label: "Tube Lotion", componentName: "TubeLotionIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 4F", Icon: TubeLotionIcon },
  { id: "turkish-lira", label: "Turkish Lira", componentName: "TurkishLiraIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: TurkishLiraIcon },
  { id: "turntable", label: "Turntable", componentName: "TurntableIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4F", Icon: TurntableIcon },
  { id: "turtle", label: "Turtle", componentName: "TurtleIcon", motionSpec: "Glides forward +1.8px calmly", category: "Batch 4F", Icon: TurtleIcon },
  { id: "tv-minimal", label: "Tv Minimal", componentName: "TvMinimalIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TvMinimalIcon },
  { id: "tv-minimal-play", label: "Tv Minimal Play", componentName: "TvMinimalPlayIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: TvMinimalPlayIcon },
  { id: "type-outline", label: "Type Outline", componentName: "TypeOutlineIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: TypeOutlineIcon },
  { id: "umbrella-off", label: "Umbrella Off", componentName: "UmbrellaOffIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 4F", Icon: UmbrellaOffIcon },
  { id: "underline", label: "Underline", componentName: "UnderlineIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: UnderlineIcon },
  { id: "undo-dot", label: "Undo Dot", componentName: "UndoDotIcon", motionSpec: "Pulls back -2px left and settles", category: "Batch 4F", Icon: UndoDotIcon },
  { id: "undo", label: "Undo", componentName: "UndoIcon", motionSpec: "Pulls back -2px left and settles", category: "Batch 4F", Icon: UndoIcon },
  { id: "university", label: "University", componentName: "UniversityIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 4F", Icon: UniversityIcon },
  { id: "unplug", label: "Unplug", componentName: "UnplugIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 4F", Icon: UnplugIcon },
];
