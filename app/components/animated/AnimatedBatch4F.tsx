"use client";

import { motion, useReducedMotion } from "framer-motion";
import { type ReactElement } from "react";
import {
  pivot,
  useMotionTokens,
  INSTANT,
  DEFAULT_DURATION_MS,
  type AnimatedIconProps,
  IconSvg,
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

/* 1. SwatchBook — SwatchBookIcon */
export function SwatchBookIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2H7"
        style={pivot(7, 17)}
        initial={false}
        animate={active ? { rotate: [0, 5, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M11 8l2.3 -2.3a2.4 2.4 0 0 1 3.404 .004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8"
        style={pivot(7, 17)}
        initial={false}
        animate={active ? { rotate: [0, 10, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
      <path d="M11 17a4 4 0 0 1 -8 0V5a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2Z" />
      <path d="M7 17h.01" />
    </svg>
  );
}

/* 2. SwissFranc — SwissFrancIcon */
export function SwissFrancIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.path d="M10 20V5a1 1 0 0 1 1 -1h7" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M10 10h7" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M6 16h9" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.16, ease: [0.22, 1, 0.36, 1] }} />
    </svg>
  );
}

/* 3. Sword — SwordIcon */
export function SwordIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.g
        style={pivot(6, 18)}
        initial={false}
        animate={active ? { rotate: [0, -16, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M11 19l-6 -6" />
        <path d="M5 21l-2 -2" />
        <path d="M8 16l-4 4" />
        <path d="M9.5 17.5L20.414 6.586A2 2 0 0 0 21 5.172V3h-2.172a2 2 0 0 0 -1.414 .586L6.5 14.5" />
      </motion.g>
    </svg>
  );
}

/* 4. Swords — SwordsIcon */
export function SwordsIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.g
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { rotate: [0, -10, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M14.5 17.5L3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414 .586L17.5 14.5" />
        <path d="M13 19l6 -6" />
        <path d="M16 16l4 4" />
        <path d="M19 21l2 -2" />
      </motion.g>
      <motion.g
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { rotate: [0, 10, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M14.828 6.172l2.586 -2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1 -.586 1.414l-2.586 2.586" />
        <path d="M5 14l4 4" />
        <path d="M5 21l-2 -2" />
        <path d="M7.5 16.5L4 20" />
      </motion.g>
    </svg>
  );
}

/* 5. Syringe — SyringeIcon */
export function SyringeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 9L8.7 19.3c-1 1 -2.5 1 -3.4 0l-.6 -.6c-1 -1 -1 -2.5 0 -3.4L15 5" />
      <path d="M9 11l4 4" />
      <path d="M5 19l-3 3" />
      <path d="M14 4l6 6" />
      <motion.g
        initial={false}
        animate={active ? { x: [0, -1.5, 0], y: [0, 1.5, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M18 2l4 4" />
        <path d="M17 7l3 -3" />
      </motion.g>
    </svg>
  );
}

/* 6. Table2 — Table2Icon */
export function Table2Icon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path d="M3 9h18" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M9 3v18" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }} />
    </svg>
  );
}

/* 7. TableCellsMerge — TableCellsMergeIcon */
export function TableCellsMergeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path d="M3 9h18" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M3 15h18" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M12 9V3" initial={false} animate={active ? { opacity: [1, 0.3, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.45, 0, 0.55, 1] }} />
      <motion.path d="M12 21v-6" initial={false} animate={active ? { opacity: [1, 0.3, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.08, ease: [0.45, 0, 0.55, 1] }} />
    </svg>
  );
}

/* 8. TableCellsSplit — TableCellsSplitIcon */
export function TableCellsSplitIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M3 9h18" />
      <path d="M3 15h18" />
      <motion.path
        d="M12 15V9"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.78, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 9. TableDictionary — TableDictionaryIcon */
export function TableDictionaryIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path d="M9 3v18" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M3 9h18" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M3 15h18" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.14, ease: [0.22, 1, 0.36, 1] }} />
    </svg>
  );
}

/* 10. Table — TableIcon */
export function TableIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path d="M12 3v18" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M3 9h18" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M3 15h18" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.14, ease: [0.22, 1, 0.36, 1] }} />
    </svg>
  );
}

/* 11. TableOfContents — TableOfContentsIcon */
export function TableOfContentsIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.path d="M16 5H3" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.7, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M16 12H3" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M16 19H3" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.16, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M21 5h.01" initial={false} animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { duration: base * 0.6, ease: [0.45, 0, 0.55, 1] }} />
      <motion.path d="M21 12h.01" initial={false} animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.08, ease: [0.45, 0, 0.55, 1] }} />
      <motion.path d="M21 19h.01" initial={false} animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.16, ease: [0.45, 0, 0.55, 1] }} />
    </svg>
  );
}

/* 12. TableProperties — TablePropertiesIcon */
export function TablePropertiesIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path d="M15 3v18" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M21 9H3" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M21 15H3" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.14, ease: [0.22, 1, 0.36, 1] }} />
    </svg>
  );
}

/* 13. TableRowsSplit — TableRowsSplitIcon */
export function TableRowsSplitIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.g
        initial={false}
        animate={active ? { y: [0, -1, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M3 2v2a2 2 45 0 0 2 2h14a2 2 135 0 0 2 -2V2" />
        <path d="M9 2v4" />
        <path d="M15 2v4" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active ? { y: [0, 1, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M3 22v-6a2 2 135 0 1 2 -2h14a2 2 45 0 1 2 2v6" />
        <path d="M3 19h18" />
        <path d="M9 22v-8" />
        <path d="M15 22v-8" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M2 10h2" />
        <path d="M8 10h2" />
        <path d="M14 10h2" />
        <path d="M20 10h2" />
      </motion.g>
    </svg>
  );
}

/* 14. TableTennis — TableTennisIcon */
export function TableTennisIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.g
        style={pivot(4, 20)}
        initial={false}
        animate={active ? { rotate: [0, -10, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M20.925 15.271A9 9 0 0 0 6.636 4.636L4.775 6.497a6 6 0 0 0 0 8.486l.267 .267a.5 .5 0 0 1 0 .707l-2.416 2.416a1 1 0 1 0 3.001 3l2.42 -2.422a.5 .5 0 0 1 .708 0l.267 .267a6 6 0 0 0 6.03 1.487" />
        <path d="M3.79 7.79L14 18" />
      </motion.g>
      <motion.circle
        cx="18"
        cy="18"
        r="4"
        style={pivot(18, 18)}
        initial={false}
        animate={active ? { y: [0, -2, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.78, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 15. Tablet — TabletIcon */
export function TabletIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
      <motion.path
        d="M12 18h.01"
        style={pivot(12, 18)}
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.45, 0, 0.55, 1] }}
      />
    </svg>
  );
}

/* 16. TabletSmartphone — TabletSmartphoneIcon */
export function TabletSmartphoneIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 4a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v16a2 2 0 0 1 -2 2h-4.4" />
      <motion.g
        initial={false}
        animate={active ? { x: [0, -0.8, 0], y: [0, 0.8, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.82, ease: [0.22, 1, 0.36, 1] }}
      >
        <rect width="8" height="14" x="3" y="8" rx="2" />
        <path d="M7 18h.01" />
      </motion.g>
    </svg>
  );
}

/* 17. TagPlus — TagPlusIcon */
export function TagPlusIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.5 6.5l-3.914 -3.914A2 2 0 0 0 11.172 2H4a2 2 0 0 0 -2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l1.79 -1.79" />
      <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
      <motion.g
        style={pivot(19, 13)}
        initial={false}
        animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.path d="M16 13h6" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.7, ease: [0.22, 1, 0.36, 1] }} />
        <motion.path d="M19 10v6" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }} />
      </motion.g>
    </svg>
  );
}

/* 18. TagX — TagXIcon */
export function TagXIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.5 6.5l-3.914 -3.914A2 2 0 0 0 11.172 2H4a2 2 0 0 0 -2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.43 2.43 0 0 0 3.42 0l1.79 -1.79" />
      <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
      <motion.g
        style={pivot(19, 13)}
        initial={false}
        animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.path d="M16.5 10.5l5 5" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.7, ease: [0.22, 1, 0.36, 1] }} />
        <motion.path d="M21.5 10.5l-5 5" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }} />
      </motion.g>
    </svg>
  );
}

/* 19. Tags — TagsIcon */
export function TagsIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191 .193"
        initial={false}
        animate={active ? { x: [0, -1, 0], y: [0, 1, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
      <path d="M13.172 2a2 2 0 0 1 1.414 .586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1 -3.408 0l-6.71 -6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1 -1z" />
      <circle cx="10.5" cy="6.5" r=".5" fill="currentColor" />
    </svg>
  );
}

/* 20. Tally1 — Tally1Icon */
export function Tally1Icon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.path d="M4 4v16" initial={false} animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.78, ease: [0.22, 1, 0.36, 1] }} />
    </svg>
  );
}

/* 21. Tally2 — Tally2Icon */
export function Tally2Icon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.path d="M4 4v16" initial={false} animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M9 4v16" initial={false} animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }} />
    </svg>
  );
}

/* 22. Tally3 — Tally3Icon */
export function Tally3Icon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.path d="M4 4v16" initial={false} animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.68, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M9 4v16" initial={false} animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.68, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M14 4v16" initial={false} animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.68, delay: base * 0.16, ease: [0.22, 1, 0.36, 1] }} />
    </svg>
  );
}

/* 23. Tally4 — Tally4Icon */
export function Tally4Icon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.path d="M4 4v16" initial={false} animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M9 4v16" initial={false} animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.07, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M14 4v16" initial={false} animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.14, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M19 4v16" initial={false} animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.21, ease: [0.22, 1, 0.36, 1] }} />
    </svg>
  );
}

/* 24. Tangent — TangentIcon */
export function TangentIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 22s-4 -9 -1.5 -11.5S22 12 22 12" />
      <circle cx="17" cy="4" r="2" />
      <circle cx="4" cy="17" r="2" />
      <motion.path
        d="M15.59 5.41L5.41 15.59"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 25. Target — TargetIcon */
export function TargetIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <motion.circle cx="12" cy="12" r="6" style={pivot(12, 12)} initial={false} animate={active ? { scale: [1, 1.09, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }} />
      <motion.circle cx="12" cy="12" r="2" style={pivot(12, 12)} initial={false} animate={active ? { scale: [1, 1.25, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }} />
    </svg>
  );
}

/* 26. Telescope — TelescopeIcon */
export function TelescopeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 21l-3.105 -6.21" />
      <path d="M8 21l3.105 -6.21" />
      <motion.g
        style={pivot(12, 13)}
        initial={false}
        animate={active ? { rotate: [0, -9, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M10.065 12.493l-6.18 1.318a.934 .934 0 0 1 -1.108 -.702l-.537 -2.15a1.07 1.07 0 0 1 .691 -1.265l13.504 -4.44" />
        <path d="M13.56 11.747l4.332 -.924" />
        <path d="M16.485 5.94a2 2 0 0 1 1.455 -2.425l1.09 -.272a1 1 0 0 1 1.212 .727l1.515 6.06a1 1 0 0 1 -.727 1.213l-1.09 .272a2 2 0 0 1 -2.425 -1.455z" />
        <path d="M6.158 8.633l1.114 4.456" />
      </motion.g>
      <circle cx="12" cy="13" r="2" />
    </svg>
  );
}

/* 27. TennisBall — TennisBallIcon */
export function TennisBallIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.g
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { rotate: [0, 30, 0], y: [0, -1, 0] } : { rotate: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.45, 0, 0.55, 1] }}
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12A10 10 0 0 0 12 2" />
        <path d="M22 12a10 10 0 0 0 -10 10" />
      </motion.g>
    </svg>
  );
}

/* 28. Tent — TentIcon */
export function TentIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 21h20" />
      <path d="M3.5 21L14 3" />
      <path d="M20.5 21L10 3" />
      <motion.path
        d="M15.5 21L12 15l-3.5 6"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 29. TentTree — TentTreeIcon */
export function TentTreeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.circle
        cx="4"
        cy="4"
        r="2"
        style={pivot(4, 4)}
        initial={false}
        animate={active ? { scale: [1, 1.15, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.g
        style={pivot(17, 14)}
        initial={false}
        animate={active ? { rotate: [0, 6, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M14 5l3 -3l3 3" />
        <path d="M14 10l3 -3l3 3" />
        <path d="M17 14V2" />
      </motion.g>
      <path d="M17 14H7l-5 8h20Z" />
      <path d="M8 14v8" />
      <path d="M9 14l5 8" />
    </svg>
  );
}

/* 30. TestTube — TestTubeIcon */
export function TestTubeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.g
        style={pivot(12, 20)}
        initial={false}
        animate={active ? { rotate: [0, -10, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M14.5 2v17.5c0 1.4 -1.1 2.5 -2.5 2.5s-2.5 -1.1 -2.5 -2.5V2" />
        <path d="M8.5 2h7" />
        <motion.path
          d="M14.5 16h-5"
          initial={false}
          animate={active ? { y: [0, -1.2, 0] } : { y: 0 }}
          transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.g>
    </svg>
  );
}

/* 31. TestTubes — TestTubesIcon */
export function TestTubesIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 2v17.5A2.5 2.5 0 0 1 6.5 22A2.5 2.5 0 0 1 4 19.5V2" />
      <path d="M20 2v17.5a2.5 2.5 0 0 1 -2.5 2.5a2.5 2.5 0 0 1 -2.5 -2.5V2" />
      <path d="M3 2h7" />
      <path d="M14 2h7" />
      <motion.path d="M9 16H4" initial={false} animate={active ? { y: [0, -1.6, 0] } : { y: 0 }} transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M20 16h-5" initial={false} animate={active ? { y: [0, -1.6, 0] } : { y: 0 }} transition={reduced ? INSTANT : { duration: base * 0.8, delay: base * 0.12, ease: [0.22, 1, 0.36, 1] }} />
    </svg>
  );
}

/* 32. TextAlignEnd — TextAlignEndIcon */
export function TextAlignEndIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.path d="M21 5H3" style={pivot(21, 5)} initial={false} animate={active ? { scaleX: [1, 0.85, 1] } : { scaleX: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M21 12H9" style={pivot(21, 12)} initial={false} animate={active ? { scaleX: [1, 0.82, 1] } : { scaleX: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M21 19H7" style={pivot(21, 19)} initial={false} animate={active ? { scaleX: [1, 0.82, 1] } : { scaleX: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.16, ease: [0.22, 1, 0.36, 1] }} />
    </svg>
  );
}

/* 33. TextAlignJustifyCenter — TextAlignJustifyCenterIcon */
export function TextAlignJustifyCenterIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.path d="M3 5h18" style={pivot(12, 5)} initial={false} animate={active ? { scaleX: [1, 0.9, 1] } : { scaleX: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M3 12h18" style={pivot(12, 12)} initial={false} animate={active ? { scaleX: [1, 0.9, 1] } : { scaleX: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M7 19h10" style={pivot(12, 19)} initial={false} animate={active ? { scaleX: [1, 0.8, 1] } : { scaleX: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.16, ease: [0.22, 1, 0.36, 1] }} />
    </svg>
  );
}

/* 34. TextAlignJustifyEnd — TextAlignJustifyEndIcon */
export function TextAlignJustifyEndIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.path d="M3 5h18" style={pivot(21, 5)} initial={false} animate={active ? { scaleX: [1, 0.88, 1] } : { scaleX: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M3 12h18" style={pivot(21, 12)} initial={false} animate={active ? { scaleX: [1, 0.88, 1] } : { scaleX: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M11 19h10" style={pivot(21, 19)} initial={false} animate={active ? { scaleX: [1, 0.8, 1] } : { scaleX: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.16, ease: [0.22, 1, 0.36, 1] }} />
    </svg>
  );
}

/* 35. TextAlignJustify — TextAlignJustifyIcon */
export function TextAlignJustifyIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.path d="M3 5h18" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M3 12h18" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M3 19h18" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.16, ease: [0.22, 1, 0.36, 1] }} />
    </svg>
  );
}

/* 36. TextAlignJustifyStart — TextAlignJustifyStartIcon */
export function TextAlignJustifyStartIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.path d="M3 5h18" style={pivot(3, 5)} initial={false} animate={active ? { scaleX: [1, 0.88, 1] } : { scaleX: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M3 12h18" style={pivot(3, 12)} initial={false} animate={active ? { scaleX: [1, 0.88, 1] } : { scaleX: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M3 19h10" style={pivot(3, 19)} initial={false} animate={active ? { scaleX: [1, 0.8, 1] } : { scaleX: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.16, ease: [0.22, 1, 0.36, 1] }} />
    </svg>
  );
}

/* 37. TextCursorInput — TextCursorInputIcon */
export function TextCursorInputIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-7" />
      <path d="M5 16H4a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2h1" />
      <motion.g
        initial={false}
        animate={active ? { opacity: [1, 0.2, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M9 6v12" />
        <path d="M6 4h1a2 2 0 0 1 2 2a2 2 0 0 1 2 -2h1" />
        <path d="M12 20h-1a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2H6" />
      </motion.g>
    </svg>
  );
}

/* 38. TextInitial — TextInitialIcon */
export function TextInitialIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 12l3.553 -7.724a.5 .5 0 0 1 .894 0L11 12" />
      <path d="M3.92 10h6.16" />
      <motion.path d="M15 5h6" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M15 12h6" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M3 19h18" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.78, delay: base * 0.14, ease: [0.22, 1, 0.36, 1] }} />
    </svg>
  );
}

/* 39. TextPen — TextPenIcon */
export function TextPenIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 5H3" />
      <path d="M12 12H3" />
      <path d="M8 19H3" />
      <motion.path
        d="M21.377 14.626a1 1 0 1 0 -3.004 -3.004l-5.01 5.012a2 2 0 0 0 -.506 .854l-.837 2.87a.5 .5 0 0 0 .62 .62l2.87 -.837a2 2 0 0 0 .854 -.506z"
        style={pivot(12.02, 20.98)}
        initial={false}
        animate={active ? { rotate: [0, -8, 0], x: [0, 0.7, 0], y: [0, -0.7, 0] } : { rotate: 0, x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 40. TextQuote — TextQuoteIcon */
export function TextQuoteIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M17 5H3" />
      <motion.path d="M3 12v7" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.78, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M21 12H8" initial={false} animate={active ? { x: [0, 1, 0] } : { x: 0 }} transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.06, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M21 19H8" initial={false} animate={active ? { x: [0, 1, 0] } : { x: 0 }} transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.14, ease: [0.22, 1, 0.36, 1] }} />
    </svg>
  );
}

/* 41. TextSearch — TextSearchIcon */
export function TextSearchIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 5H3" />
      <path d="M10 12H3" />
      <path d="M10 19H3" />
      <motion.g
        style={pivot(17, 15)}
        initial={false}
        animate={active ? { x: [0, -1, 0], y: [0, -0.8, 0], rotate: [0, -8, 0] } : { x: 0, y: 0, rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <circle cx="17" cy="15" r="3" />
        <path d="M21 19l-1.9 -1.9" />
      </motion.g>
    </svg>
  );
}

/* 42. TextWrap — TextWrapIcon */
export function TextWrapIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 5h18" />
      <path d="M3 19h6" />
      <motion.path d="M3 12h14.5a1 1 0 0 1 0 7H13" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M16 16l-3 3l3 3" initial={false} animate={active ? { x: [0, -1, 0] } : { x: 0 }} transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.14, ease: [0.22, 1, 0.36, 1] }} />
    </svg>
  );
}

/* 43. Theater — TheaterIcon */
export function TheaterIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 15h8" />
      <path d="M2 22v-1a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v1" />
      <path d="M14 22v-1a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v1" />
      <motion.g initial={false} animate={active ? { x: [0, -1.2, 0] } : { x: 0 }} transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}>
        <path d="M2 10s3 -3 3 -8" />
        <path d="M10 2c0 4.4 -3.6 8 -8 8" />
        <path d="M2 10s2 2 2 5" />
      </motion.g>
      <motion.g initial={false} animate={active ? { x: [0, 1.2, 0] } : { x: 0 }} transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}>
        <path d="M22 10s-3 -3 -3 -8" />
        <path d="M14 2c0 4.4 3.6 8 8 8" />
        <path d="M22 10s-2 2 -2 5" />
      </motion.g>
    </svg>
  );
}

/* 44. ThermometerSun — ThermometerSunIcon */
export function ThermometerSunIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 14.54a4 4 0 1 1 -4 0V4a2 2 0 0 1 4 0z" />
      <path d="M12 8a4 4 0 0 0 -1.645 7.647" />
      <motion.g
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { opacity: [1, 0.45, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M12 2v2" />
        <path d="M2 12h2" />
        <path d="M4.93 4.93l1.41 1.41" />
        <path d="M6.34 17.66l-1.41 1.41" />
      </motion.g>
    </svg>
  );
}

/* 45. TicTacToe — TicTacToeIcon */
export function TicTacToeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2v20" />
      <path d="M22 12H2" />
      <motion.circle cx="18.5" cy="5.5" r="2.5" style={pivot(18.5, 5.5)} initial={false} animate={active ? { scale: [1, 1.15, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }} />
      <motion.circle cx="5.5" cy="18.5" r="2.5" style={pivot(5.5, 18.5)} initial={false} animate={active ? { scale: [1, 1.15, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M8 3L3 8" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M8 8L3 3" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.06, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M21 16l-5 5" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M21 21l-5 -5" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.16, ease: [0.22, 1, 0.36, 1] }} />
    </svg>
  );
}

/* 46. TicketCheck — TicketCheckIcon */
export function TicketCheckIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2 -2v-2a3 3 0 0 1 0 -6V7a2 2 0 0 0 -2 -2H4a2 2 0 0 0 -2 2Z" />
      <motion.path d="M9 12l2 2l4 -4" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }} />
    </svg>
  );
}

/* 47. Ticket — TicketIcon */
export function TicketIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2 -2v-2a3 3 0 0 1 0 -6V7a2 2 0 0 0 -2 -2H4a2 2 0 0 0 -2 2Z" />
      <motion.path d="M13 5v2" initial={false} animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.45, 0, 0.55, 1] }} />
      <motion.path d="M13 11v2" initial={false} animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.08, ease: [0.45, 0, 0.55, 1] }} />
      <motion.path d="M13 17v2" initial={false} animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.16, ease: [0.45, 0, 0.55, 1] }} />
    </svg>
  );
}

/* 48. TicketMinus — TicketMinusIcon */
export function TicketMinusIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2 -2v-2a3 3 0 0 1 0 -6V7a2 2 0 0 0 -2 -2H4a2 2 0 0 0 -2 2Z" />
      <motion.path d="M9 12h6" initial={false} animate={active ? { pathLength: [0.25, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }} />
    </svg>
  );
}

/* 49. TicketPercent — TicketPercentIcon */
export function TicketPercentIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 9a3 3 0 1 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2 -2v-2a3 3 0 1 1 0 -6V7a2 2 0 0 0 -2 -2H4a2 2 0 0 0 -2 2Z" />
      <motion.path d="M15 9l-6 6" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.78, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M9 9h.01" initial={false} animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.45, 0, 0.55, 1] }} />
      <motion.path d="M15 15h.01" initial={false} animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.1, ease: [0.45, 0, 0.55, 1] }} />
    </svg>
  );
}

/* 50. TicketPlus — TicketPlusIcon */
export function TicketPlusIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const base = duration / 1000;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2 -2v-2a3 3 0 0 1 0 -6V7a2 2 0 0 0 -2 -2H4a2 2 0 0 0 -2 2Z" />
      <motion.g style={pivot(12, 12)} initial={false} animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}>
        <motion.path d="M9 12h6" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.7, ease: [0.22, 1, 0.36, 1] }} />
        <motion.path d="M12 9v6" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }} />
      </motion.g>
    </svg>
  );
}

/* 51. TicketX — TicketXIcon */
export function TicketXIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2 -2v-2a3 3 0 0 1 0 -6V7a2 2 0 0 0 -2 -2H4a2 2 0 0 0 -2 2Z" />
      <motion.path initial={false} d="M9.5 14.5l5 -5" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.72 }} />
      <motion.path initial={false} d="M9.5 9.5l5 5" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.72, delay: baseSec * 0.14 }} />
    </svg>
  );
}

/* 52. Tickets — TicketsIcon */
export function TicketsIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M3.173 8.18l11 -5a2 2 0 0 1 2.647 .993L18.56 8" style={pivot(3.17, 8.18)} animate={active ? { rotate: [0, -5, 0], y: [0, -1, 0] } : { rotate: 0, y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.95 }} />
      <rect width="20" height="13" x="2" y="8" rx="2" />
      <motion.path initial={false} d="M6 10V8" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.5 }} />
      <motion.path initial={false} d="M6 14v1" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.5, delay: baseSec * 0.1 }} />
      <motion.path initial={false} d="M6 19v2" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.5, delay: baseSec * 0.2 }} />
    </svg>
  );
}

/* 53. TicketsPlane — TicketsPlaneIcon */
export function TicketsPlaneIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M3.173 8.18l11 -5a2 2 0 0 1 2.647 .993L18.56 8" style={pivot(3.17, 8.18)} animate={active ? { rotate: [0, -4, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.95 }} />
      <rect width="20" height="13" x="2" y="8" rx="2" />
      <path d="M6 10V8" />
      <path d="M6 14v1" />
      <path d="M6 19v2" />
      <motion.g initial={false} animate={active ? { x: [0, 1.5, 0], y: [0, -1.1, 0] } : { x: 0, y: 0 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.9 }}>
        <path d="M10.5 17h1.227a2 2 0 0 0 1.345 -.52L18 12" />
        <path d="M12 13.5l3.794 .506" />
      </motion.g>
    </svg>
  );
}

/* 54. Timeline — TimelineIcon */
export function TimelineIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M4 4h.01" />
      <path d="M4 8h.01" />
      <path d="M4 12h.01" />
      <path d="M4 16h.01" />
      <path d="M4 20h.01" />
      <motion.path initial={false} d="M9.414 5.414A2 2 0 0 0 10.828 6H19a1 1 0 0 0 1 -1V3a1 1 0 0 0 -1 -1h-8.172a2 2 0 0 0 -1.414 .586L8 4z" animate={active ? { x: [0, 1.5, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.72 }} />
      <motion.path initial={false} d="M9.414 13.414a2 2 0 0 0 1.414 .586H19a1 1 0 0 0 1 -1v-2a1 1 0 0 0 -1 -1h-8.172a2 2 0 0 0 -1.414 .586L8 12z" animate={active ? { x: [0, 1.5, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.72, delay: baseSec * 0.1 }} />
      <motion.path initial={false} d="M9.414 21.414a2 2 0 0 0 1.414 .586H19a1 1 0 0 0 1 -1v-2a1 1 0 0 0 -1 -1h-8.172a2 2 0 0 0 -1.414 .586L8 20z" animate={active ? { x: [0, 1.5, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.72, delay: baseSec * 0.2 }} />
    </svg>
  );
}

/* 55. TimerOff — TimerOffIcon */
export function TimerOffIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M10 2h4" />
      <path d="M4.6 11a8 8 0 0 0 1.7 8.7a8 8 0 0 0 8.7 1.7" />
      <path d="M7.4 7.4a8 8 0 0 1 10.3 1a8 8 0 0 1 .9 10.2" />
      <path d="M12 12v-2" />
      <motion.path initial={false} d="M2 2l20 20" animate={active ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 56. TimerReset — TimerResetIcon */
export function TimerResetIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M10 2h4" animate={active ? { y: [0, 1.1, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.5 }} />
      <motion.path initial={false} d="M12 14v-4" style={pivot(12, 14)} animate={active ? { rotate: [0, -35, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }} />
      <motion.path initial={false} d="M4 13a8 8 0 0 1 8 -7a8 8 0 1 1 -5.3 14L4 17.6" animate={active ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.95 }} />
      <motion.path initial={false} d="M9 17H4v5" style={pivot(4, 17)} animate={active ? { scale: [1, 1.08, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.6, delay: baseSec * 0.25 }} />
    </svg>
  );
}

/* 57. Toilet — ToiletIcon */
export function ToiletIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M7 12h13a1 1 0 0 1 1 1a5 5 0 0 1 -5 5h-.598a.5 .5 0 0 0 -.424 .765l1.544 2.47a.5 .5 0 0 1 -.424 .765H5.402a.5 .5 0 0 1 -.424 -.765L7 18" animate={active ? { y: [0, 0.8, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }} />
      <path d="M8 18a5 5 0 0 1 -5 -5V4a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8" />
    </svg>
  );
}

/* 58. ToolCase — ToolCaseIcon */
export function ToolCaseIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M14.5 4.058l.571 -1.429a1 1 0 0 1 1.3 -.558l5 2a1 1 0 0 1 .549 .534a.88 .88 0 0 1 .01 .765l-2.332 5.83" style={pivot(17, 11)} animate={active ? { rotate: [0, 8, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
      <motion.path initial={false} d="M15.634 11a2 2 0 0 0 -.186 -.34l-1.17 -1.757l1.31 -1.656a2 2 0 0 0 -2.109 -3.165l-2.032 .57l-1.17 -1.758a2 2 0 0 0 -3.664 1.028l-.086 2.11l-2.032 .568a2 2 0 0 0 -.155 3.8l1.617 .6" style={pivot(10, 7)} animate={active ? { rotate: [0, 30, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
      <path d="M4 12.006A1 1 0 0 1 4.994 11H19a1 1 0 0 1 1 1v7a2 2 0 0 1 -2 2H6a2 2 0 0 1 -2 -2z" />
      <path d="M10 15h4" />
    </svg>
  );
}

/* 59. Toolbox — ToolboxIcon */
export function ToolboxIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M16 6V4a2 2 0 0 0 -2 -2h-4a2 2 0 0 0 -2 2v2" animate={active ? { y: [0, -1.6, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }} />
      <path d="M17 6a2 2 0 0 1 1.414 .586l3 3A2 2 0 0 1 22 11v8a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 .586 -1.414l3 -3A2 2 0 0 1 7 6z" />
      <path d="M2 14h20" />
      <motion.path initial={false} d="M8 12v4" animate={active ? { y: [0, 1, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.65 }} />
      <motion.path initial={false} d="M16 12v4" animate={active ? { y: [0, 1, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.65 }} />
    </svg>
  );
}

/* 60. Toothbrush — ToothbrushIcon */
export function ToothbrushIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} animate={active ? { x: [0, 1.4, -1.2, 0], y: [0, -1.4, 1.2, 0] } : { x: 0, y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }}>
        <path d="M15 11c-2 2 -4 2 -6 4l-7 7" />
        <path d="M22 4l-7.414 7.414l-2 -2A2 2 0 0 1 14 6c0 -.512 .196 -1.024 .586 -1.414A2 2 0 0 1 16 4a2 2 0 0 1 3.262 -1.552l2.152 2.138" />
      </motion.g>
    </svg>
  );
}

/* 61. ToothbrushSparkles — ToothbrushSparklesIcon */
export function ToothbrushSparklesIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M14.586 11.414L22 4" />
      <path d="M15 11a8 8 0 0 1 -.429 .4" />
      <path d="M2 22l7 -7c1.857 -1.857 3.714 -1.99 5.571 -3.6l-1.985 -1.986A2 2 0 0 1 14 6a2 2 0 0 1 2 -2a2 2 0 0 1 3.262 -1.552l2.152 2.138" />
      <motion.g initial={false} style={pivot(9, 3)} animate={active ? { scale: [1, 1.25, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.65 }}>
        <path d="M10 3H8" />
        <path d="M9 2v2" />
      </motion.g>
      <motion.g initial={false} style={pivot(4, 7)} animate={active ? { scale: [1, 1.25, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.65, delay: baseSec * 0.12 }}>
        <path d="M4 5v4" />
        <path d="M6 7H2" />
      </motion.g>
      <motion.g initial={false} style={pivot(20, 17)} animate={active ? { scale: [1, 1.25, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.65, delay: baseSec * 0.24 }}>
        <path d="M20 15v4" />
        <path d="M22 17h-4" />
      </motion.g>
    </svg>
  );
}

/* 62. Tornado — TornadoIcon */
export function TornadoIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M21 4H3" animate={active ? { x: [0, -1.2, 0.8, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
      <motion.path initial={false} d="M18 8H6" animate={active ? { x: [0, 1.4, -0.9, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec, delay: baseSec * 0.06 }} />
      <motion.path initial={false} d="M19 12H9" animate={active ? { x: [0, -1.6, 1.1, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec, delay: baseSec * 0.12 }} />
      <motion.path initial={false} d="M16 16h-6" animate={active ? { x: [0, 1.6, -1.1, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec, delay: baseSec * 0.18 }} />
      <motion.path initial={false} d="M11 20H9" animate={active ? { x: [0, -1.8, 1.2, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec, delay: baseSec * 0.24 }} />
    </svg>
  );
}

/* 63. Torus — TorusIcon */
export function TorusIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.ellipse initial={false} cx="12" cy="11" rx="3" ry="2" style={pivot(12, 11)} animate={active ? { scale: [1, 1.14, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
      <motion.ellipse initial={false} cx="12" cy="12.5" rx="10" ry="8.5" style={pivot(12, 12.5)} animate={active ? { scale: [1, 1.04, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 64. Touchpad — TouchpadIcon */
export function TouchpadIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <motion.path initial={false} d="M2 14h20" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.72 }} />
      <motion.path initial={false} d="M12 20v-6" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.6, delay: baseSec * 0.16 }} />
    </svg>
  );
}

/* 65. TowelRack — TowelRackIcon */
export function TowelRackIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M22 7h-2" />
      <path d="M9 7H2" />
      <motion.path initial={false} d="M6.5 3h11A2.5 2.5 0 0 1 20 5.5V20a1 1 0 0 1 -1 1h-9a1 1 0 0 1 -1 -1V5.5a1 1 0 0 0 -5 0V17a1 1 0 0 0 1 1h4" style={pivot(12, 3)} animate={active ? { rotate: [0, 4, -3, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
    </svg>
  );
}

/* 66. TowerControl — TowerControlIcon */
export function TowerControlIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M18.2 12.27L20 6H4l1.8 6.27a1 1 0 0 0 .95 .73h10.5a1 1 0 0 0 .96 -.73Z" />
      <path d="M8 13v9" />
      <path d="M16 22v-9" />
      <path d="M9 6l1 7" />
      <path d="M15 6l-1 7" />
      <motion.path initial={false} d="M12 6V2" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.65 }} />
      <motion.path initial={false} d="M13 2h-2" style={pivot(12, 2)} animate={active ? { scale: [1, 1.35, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.65, delay: baseSec * 0.14 }} />
    </svg>
  );
}

/* 67. ToyBrick — ToyBrickIcon */
export function ToyBrickIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <rect width="18" height="12" x="3" y="8" rx="1" />
      <motion.path initial={false} d="M10 8V5c0 -.6 -.4 -1 -1 -1H6a1 1 0 0 0 -1 1v3" animate={active ? { y: [0, 1.1, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.6 }} />
      <motion.path initial={false} d="M19 8V5c0 -.6 -.4 -1 -1 -1h-3a1 1 0 0 0 -1 1v3" animate={active ? { y: [0, 1.1, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.6, delay: baseSec * 0.12 }} />
    </svg>
  );
}

/* 68. Tractor — TractorIcon */
export function TractorIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} animate={active ? { x: [0, 1.4, 0], y: [0, -0.6, 0] } : { x: 0, y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }}>
        <path d="M10 11l11 .9a1 1 0 0 1 .8 1.1l-.665 4.158a1 1 0 0 1 -.988 .842H20" />
        <path d="M16 18h-5" />
        <path d="M18 5a1 1 0 0 0 -1 1v5.573" />
        <path d="M3 4h8.129a1 1 0 0 1 .99 .863L13 11.246" />
        <path d="M4 11V4" />
        <path d="M8 10.1V4" />
      </motion.g>
      <motion.circle initial={false} cx="18" cy="18" r="2" animate={active ? { x: [0, 1.4, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
      <motion.circle initial={false} cx="7" cy="15" r="5" animate={active ? { x: [0, 1.4, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
      <motion.path initial={false} d="M7 15h.01" animate={active ? { x: [0, 1.4, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 69. TrafficCone — TrafficConeIcon */
export function TrafficConeIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M16.923 14.049l4.48 2.04a1 1 0 0 1 .001 1.831l-8.574 3.9a2 2 0 0 1 -1.66 0l-8.574 -3.91a1 1 0 0 1 0 -1.83l4.484 -2.04" />
      <path d="M16.949 14.14a5 2.5 0 1 1 -9.9 0L10.063 3.5a2 2 0 0 1 3.874 0z" />
      <motion.path initial={false} d="M16.05 10.966a5 2.5 0 0 1 -8.1 0" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.7 }} />
      <motion.path initial={false} d="M9.194 6.57a5 2.5 0 0 0 5.61 0" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.7, delay: baseSec * 0.14 }} />
    </svg>
  );
}

/* 70. Trailer — TrailerIcon */
export function TrailerIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} animate={active ? { x: [0, 1.8, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }}>
        <path d="M10 11.341V10" />
        <path d="M14 13v-3" />
        <path d="M18 17V8a2 2 0 0 0 -2 -2H4a2 2 0 0 0 -2 2v7a2 2 0 0 0 2 2h2" />
        <path d="M22 15v1a1 1 0 0 1 -1 1H10" />
        <path d="M6 11.341V10" />
        <circle cx="8" cy="17" r="2" />
      </motion.g>
    </svg>
  );
}

/* 71. TrainFrontTunnel — TrainFrontTunnelIcon */
export function TrainFrontTunnelIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M2 22V12a10 10 0 1 1 20 0v10" />
      <path d="M15 6.8v1.4a3 2.8 0 1 1 -6 0V6.8" />
      <motion.g initial={false} style={pivot(12, 16)} animate={active ? { y: [0, 0.8, 0], scale: [1, 1.05, 1] } : { y: 0, scale: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }}>
        <path d="M10 19a4 4 0 0 1 -4 -4v-3a6 6 0 1 1 12 0v3a4 4 0 0 1 -4 4Z" />
        <path d="M10 15h.01" />
        <path d="M14 15h.01" />
        <path d="M9 19l-2 3" />
        <path d="M15 19l2 3" />
      </motion.g>
    </svg>
  );
}

/* 72. TrainHighSpeed — TrainHighSpeedIcon */
export function TrainHighSpeedIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M2 21h20" />
      <motion.g initial={false} animate={active ? { x: [0, 2.1, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }}>
        <path d="M2 3c4 0 11 0 18 7c2 2 4 7 -2 7H2" />
        <path d="M2 9h3a1 1 0 0 1 0 4H2" />
        <path d="M9 4c0 4 3 7 11 7" />
      </motion.g>
    </svg>
  );
}

/* 73. TrainTrack — TrainTrackIcon */
export function TrainTrackIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M2 17L17 2" />
      <path d="M7 22L22 7" />
      <motion.path initial={false} d="M2 14l8 8" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.45 }} />
      <motion.path initial={false} d="M5 11l8 8" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.45, delay: baseSec * 0.08 }} />
      <motion.path initial={false} d="M8 8l8 8" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.45, delay: baseSec * 0.16 }} />
      <motion.path initial={false} d="M11 5l8 8" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.45, delay: baseSec * 0.24 }} />
      <motion.path initial={false} d="M14 2l8 8" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.45, delay: baseSec * 0.32 }} />
    </svg>
  );
}

/* 74. TramFront — TramFrontIcon */
export function TramFrontIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M8 19l-2 3" />
      <path d="M18 22l-2 -3" />
      <motion.g initial={false} animate={active ? { y: [0, -1.2, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }}>
        <rect width="16" height="16" x="4" y="3" rx="2" />
        <path d="M4 11h16" />
        <path d="M12 3v8" />
        <path d="M8 15h.01" />
        <path d="M16 15h.01" />
      </motion.g>
    </svg>
  );
}

/* 75. Transgender — TransgenderIcon */
export function TransgenderIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.circle initial={false} cx="12" cy="12" r="4" style={pivot(12, 12)} animate={active ? { scale: [1, 1.09, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.8 }} />
      <motion.path initial={false} d="M12 16v6" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.7 }} />
      <motion.path initial={false} d="M14 20h-4" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.7, delay: baseSec * 0.1 }} />
      <motion.path initial={false} d="M22 2l-7.17 7.17" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.7, delay: baseSec * 0.08 }} />
      <path d="M18 2h4v4" />
      <motion.path initial={false} d="M2 2l7.17 7.17" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.7, delay: baseSec * 0.16 }} />
      <path d="M2 5.355V2h3.357" />
      <path d="M8 5L5 8" />
    </svg>
  );
}

/* 76. TrashLeaf — TrashLeafIcon */
export function TrashLeafIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} style={pivot(3, 6)} animate={active ? { rotate: [0, -14, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }}>
        <path d="M3 6h18" />
        <path d="M8 6V4a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v2" />
      </motion.g>
      <path d="M19 6v2.483" />
      <path d="M8 22H7a2 2 0 0 1 -2 -2V6" />
      <path d="M10 11v3.123" />
      <path d="M14 11h.01" />
      <motion.g initial={false} style={pivot(19.08, 17.05)} animate={active ? { scale: [1, 1.09, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85, delay: baseSec * 0.1 }}>
        <path d="M17 22a4 4 0 0 1 -.847 -7.91c2.723 -.587 3.621 -.885 4.568 -1.996a.253 .253 0 0 1 .426 .053c.46 1.067 .853 2.459 .853 4.353c0 3 -2.239 5.5 -5 5.5" />
        <path d="M12 22c0 -1.333 .84 -2.382 2.31 -2.667c1.1 -.213 2.236 -.889 2.69 -1.333" />
      </motion.g>
    </svg>
  );
}

/* 77. TrashOff — TrashOffIcon */
export function TrashOffIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M10 11v6" />
      <path d="M14 17v-3" />
      <path d="M16 6V4a2 2 0 0 0 -2 -2h-4a2 2 0 0 0 -1.576 .768" />
      <path d="M19 6v7.344" />
      <path d="M21 6h-9.344" />
      <path d="M3 6h3" />
      <path d="M5 6v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-1" />
      <motion.path initial={false} d="M2 2l20 20" animate={active ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 78. TreePalm — TreePalmIcon */
export function TreePalmIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M11 15.5c.5 2.5 -.17 4.5 -1 6.5h4c2 -5.5 -.5 -12 -1 -14" />
      <motion.g initial={false} style={pivot(13, 8)} animate={active ? { rotate: [0, 5, -3, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }}>
        <path d="M13 8c0 -2.76 -2.46 -5 -5.5 -5S2 5.24 2 8h2l1 -1l1 1h4" />
        <path d="M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1 -1l-1 1h-3" />
        <path d="M5.89 9.71c-2.15 2.15 -2.3 5.47 -.35 7.43l4.24 -4.25l.7 -.7l.71 -.71l2.12 -2.12c-1.95 -1.96 -5.27 -1.8 -7.42 .35" />
      </motion.g>
    </svg>
  );
}

/* 79. TreePine — TreePineIcon */
export function TreePineIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M12 22v-3" />
      <motion.path initial={false} d="M17 14l3 3.3a1 1 0 0 1 -.7 1.7H4.7a1 1 0 0 1 -.7 -1.7L7 14h-.3a1 1 0 0 1 -.7 -1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1 -.8 1.7H15l3 3.3a1 1 0 0 1 -.7 1.7z" style={pivot(12, 19)} animate={active ? { rotate: [0, 4, -3, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
    </svg>
  );
}

/* 80. Trees — TreesIcon */
export function TreesIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M7 16v6" />
      <path d="M13 19v3" />
      <motion.path initial={false} d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1 -1 -5.8V10a3 3 0 0 1 6 0" style={pivot(7, 16)} animate={active ? { rotate: [0, 4, -2, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
      <motion.path initial={false} d="M12 19h8.3a1 1 0 0 0 .7 -1.7L18 14h.3a1 1 0 0 0 .7 -1.7L16 9h.2a1 1 0 0 0 .8 -1.7L13 3l-1.4 1.5" style={pivot(16, 19)} animate={active ? { rotate: [0, -3.5, 2, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec, delay: baseSec * 0.1 }} />
    </svg>
  );
}

/* 81. TrendingUpDown — TrendingUpDownIcon */
export function TrendingUpDownIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M21 3l-9 9l-4 -4l-6 6" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }} />
      <motion.path initial={false} d="M21 8V3h-5" style={pivot(21, 3)} animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55, delay: baseSec * 0.25 }} />
      <motion.path initial={false} d="M14.828 14.828L21 21" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.72, delay: baseSec * 0.16 }} />
      <motion.path initial={false} d="M21 16v5h-5" style={pivot(21, 21)} animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55, delay: baseSec * 0.34 }} />
    </svg>
  );
}

/* 82. TriangleDashed — TriangleDashedIcon */
export function TriangleDashedIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  const segs = [
    "M10.17 4.193a2 2 0 0 1 3.666 .013",
    "M15.874 7.743l1 1.732",
    "M18.849 12.952l1 1.732",
    "M21.824 18.18a2 2 0 0 1 -1.835 2.824",
    "M14 21h2",
    "M8 21h2",
    "M4.024 21a2 2 0 0 1 -1.839 -2.839",
    "M5.136 12.952l-1 1.732",
    "M8.102 7.743l-1 1.732"
  ];
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      {segs.map((d, i) => (
        <motion.path key={i} initial={false} d={d} animate={active ? { opacity: [1, 0.35, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.65, delay: baseSec * i * 0.045 }} />
      ))}
    </svg>
  );
}

/* 83. TriangleExclamationPoint — TriangleExclamationPointIcon */
export function TriangleExclamationPointIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M21.73 18l-8 -14a2 2 0 0 0 -3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73 -3" />
      <motion.path initial={false} d="M12 9v4" animate={active ? { pathLength: [0.2, 1], y: [0, 0.6, 0] } : { pathLength: 1, y: 0 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.72 }} />
      <motion.path initial={false} d="M12 17h.01" style={pivot(12, 17)} animate={active ? { scale: [1, 1.35, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55, delay: baseSec * 0.16 }} />
    </svg>
  );
}

/* 84. Triangle — TriangleIcon */
export function TriangleIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M13.73 4a2 2 0 0 0 -3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73 -3Z" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
    </svg>
  );
}

/* 85. Trophy — TrophyIcon */
export function TrophyIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M4 22h16" />
      <path d="M10 14.66V17a1 1 0 0 1 -1 1a2 2 0 0 0 -2 2v2" />
      <path d="M14 14.66V17a1 1 0 0 0 1 1a2 2 0 0 1 2 2v2" />
      <motion.g initial={false} style={pivot(12, 14)} animate={active ? { y: [0, -1.2, 0], scale: [1, 1.05, 1] } : { y: 0, scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.9 }}>
        <path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0 -1 -1H7a1 1 0 0 0 -1 1z" />
        <path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1 -1h3" />
        <path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0 -1 -1h-3" />
      </motion.g>
    </svg>
  );
}

/* 86. Trowel — TrowelIcon */
export function TrowelIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} style={pivot(5.5, 16.5)} animate={active ? { rotate: [0, 10, -5, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }}>
        <path d="M11.612 6.64A1.414 1.414 0 0 0 11 9l6 6a1.414 1.414 0 0 0 2.36 -.612l2.602 -9.113a1 1 0 0 0 -1.237 -1.237z" />
        <path d="M5.627 19.373a1 1 0 0 1 -3 -3l2.746 -2.746a1 1 0 0 1 3 3z" />
        <path d="M8.379 13.621L9 13a1.414 1.414 0 0 1 2 0a1.414 1.414 0 0 0 2 0l3 -3" />
      </motion.g>
    </svg>
  );
}

/* 87. TruckElectric — TruckElectricIcon */
export function TruckElectricIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} animate={active ? { x: [0, 1.6, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }}>
        <path d="M14 19V7a2 2 0 0 0 -2 -2H9" />
        <path d="M15 19H9" />
        <path d="M19 19h2a1 1 0 0 0 1 -1v-3.65a1 1 0 0 0 -.22 -.62L18.3 9.38a1 1 0 0 0 -.78 -.38H14" />
        <path d="M2 13v5a1 1 0 0 0 1 1h2" />
        <circle cx="17" cy="19" r="2" />
        <circle cx="7" cy="19" r="2" />
      </motion.g>
      <motion.path initial={false} d="M4 3L2.15 5.15a.495 .495 0 0 0 .35 .86h2.15a.47 .47 0 0 1 .35 .86L3 9.02" animate={active ? { pathLength: [0.2, 1], opacity: [1, 0.7, 1] } : { pathLength: 1, opacity: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }} />
    </svg>
  );
}

/* 88. TubeLotion — TubeLotionIcon */
export function TubeLotionIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M15 18v3a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-3" />
      <motion.g initial={false} style={pivot(12, 18)} animate={active ? { scaleX: [1, 0.92, 1], scaleY: [1, 1.03, 1] } : { scaleX: 1, scaleY: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }}>
        <path d="M17 2a2 2 0 0 1 1.6 3.2A8 8 0 0 0 17 10v6a2 2 0 0 1 -2 2H9a2 2 0 0 1 -2 -2v-6a8 8 0 0 0 -1.6 -4.8A2 2 0 0 1 7 2z" />
        <motion.path initial={false} d="M7 10a6.47 6.47 0 0 1 5 0a6.47 6.47 0 0 0 5 0" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.75 }} />
      </motion.g>
    </svg>
  );
}

/* 89. TurkishLira — TurkishLiraIcon */
export function TurkishLiraIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M18 12a8 8 0 0 1 -7.003 7.937c-.547 .07 -.997 -.385 -.997 -.937V4" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }} />
      <motion.path initial={false} d="M14 5L6 9" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55, delay: baseSec * 0.14 }} />
      <motion.path initial={false} d="M14 10l-8 4" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55, delay: baseSec * 0.24 }} />
    </svg>
  );
}

/* 90. Turntable — TurntableIcon */
export function TurntableIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <motion.circle initial={false} cx="10" cy="12" r="4" style={pivot(10, 12)} animate={active ? { scale: [1, 1.07, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
      <path d="M10 12.01h.01" />
      <motion.path initial={false} d="M18 8v4a8 8 0 0 1 -1.07 4" style={pivot(18, 8)} animate={active ? { rotate: [0, 11, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
    </svg>
  );
}

/* 91. Turtle — TurtleIcon */
export function TurtleIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} animate={active ? { x: [0, 1.6, 0], y: [0, -0.6, 0] } : { x: 0, y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }}>
        <path d="M12 10l2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1 -1v-3a8 8 0 1 0 -16 0v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1 -1v-3l2 -4z" />
        <path d="M4.82 7.9L8 10" />
        <path d="M15.18 7.9L12 10" />
        <path d="M16.93 10H20a2 2 0 0 1 0 4H2" />
      </motion.g>
    </svg>
  );
}

/* 92. TvMinimal — TvMinimalIcon */
export function TvMinimalIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M7 21h10" />
      <motion.rect initial={false} width="20" height="14" x="2" y="3" rx="2" animate={active ? { y: [0, -1.1, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }} />
    </svg>
  );
}

/* 93. TvMinimalPlay — TvMinimalPlayIcon */
export function TvMinimalPlayIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M7 21h10" />
      <motion.path initial={false} d="M15.033 9.44a.647 .647 0 0 1 0 1.12l-4.065 2.352a.645 .645 0 0 1 -.968 -.56V7.648a.645 .645 0 0 1 .967 -.56z" style={pivot(12.52, 10)} animate={active ? { scale: [1, 1.14, 1], x: [0, 0.8, 0] } : { scale: 1, x: 0 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.8 }} />
    </svg>
  );
}

/* 94. TypeOutline — TypeOutlineIcon */
export function TypeOutlineIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M14 16.5a.5 .5 0 0 0 .5 .5h.5a2 2 0 0 1 0 4H9a2 2 0 0 1 0 -4h.5a.5 .5 0 0 0 .5 -.5v-9a.5 .5 0 0 0 -.5 -.5h-3a.5 .5 0 0 0 -.5 .5V8a2 2 0 0 1 -4 0V5a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2v3a2 2 0 0 1 -4 0v-.5a.5 .5 0 0 0 -.5 -.5h-3a.5 .5 0 0 0 -.5 .5Z" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
    </svg>
  );
}

/* 95. UmbrellaOff — UmbrellaOffIcon */
export function UmbrellaOffIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M12 13v7a2 2 0 0 0 4 0" />
      <path d="M12 2v2" />
      <path d="M18.656 13h2.336a1 1 0 0 0 .97 -1.274a10.284 10.284 0 0 0 -12.07 -7.51" />
      <path d="M5.961 5.957a10.28 10.28 0 0 0 -3.922 5.769A1 1 0 0 0 3 13h10" />
      <motion.path initial={false} d="M2 2l20 20" animate={active ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 96. Underline — UnderlineIcon */
export function UnderlineIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M6 4v6a6 6 0 0 0 12 0V4" />
      <motion.path initial={false} d="M4 20h16" animate={active ? { pathLength: [0.12, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }} />
    </svg>
  );
}

/* 97. UndoDot — UndoDotIcon */
export function UndoDotIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M21 17a9 9 0 0 0 -15 -6.7L3 13" animate={active ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
      <motion.path initial={false} d="M3 7v6h6" style={pivot(3, 13)} animate={active ? { scale: [1, 1.09, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55, delay: baseSec * 0.24 }} />
      <motion.circle initial={false} cx="12" cy="17" r="1" style={pivot(12, 17)} animate={active ? { scale: [1, 1.35, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.6 }} />
    </svg>
  );
}

/* 98. Undo — UndoIcon */
export function UndoIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M21 17a9 9 0 0 0 -9 -9a9 9 0 0 0 -6 2.3L3 13" animate={active ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
      <motion.path initial={false} d="M3 7v6h6" style={pivot(3, 13)} animate={active ? { scale: [1, 1.09, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55, delay: baseSec * 0.24 }} />
    </svg>
  );
}

/* 99. University — UniversityIcon */
export function UniversityIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M22 7a1 1 0 0 0 -1 -1h-2a2 2 0 0 1 -1.143 -.359L13.143 2.36a2 2 0 0 0 -2.286 -.001L6.143 5.64A2 2 0 0 1 5 6H3a1 1 0 0 0 -1 1v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2 -2z" />
      <path d="M6 12h.01" />
      <path d="M6 16h.01" />
      <path d="M18 12h.01" />
      <path d="M18 16h.01" />
      <motion.circle initial={false} cx="12" cy="10" r="2" style={pivot(12, 10)} animate={active ? { scale: [1, 1.14, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.72 }} />
      <motion.path initial={false} d="M14 21v-3a2 2 0 0 0 -4 0v3" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85, delay: baseSec * 0.1 }} />
    </svg>
  );
}

/* 100. Unplug — UnplugIcon */
export function UnplugIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} animate={active ? { x: [0, -1.2, 0], y: [0, 1.2, 0] } : { x: 0, y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }}>
        <path d="M2 22l3 -3" />
        <path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6 -6l-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z" />
        <path d="M7.5 13.5L10 11" />
        <path d="M10.5 16.5L13 14" />
      </motion.g>
      <motion.g initial={false} animate={active ? { x: [0, 1.2, 0], y: [0, -1.2, 0] } : { x: 0, y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }}>
        <path d="M19 5l3 -3" />
        <path d="M12 6l6 6l2.3 -2.3a2.4 2.4 0 0 0 0 -3.4l-2.6 -2.6a2.4 2.4 0 0 0 -3.4 0Z" />
      </motion.g>
    </svg>
  );
}

export const ANIMATED_BATCH_4F_ITEMS: AnimatedBatch4FItem[] = [
  { id: "swatch-book", label: "Swatch Book", componentName: "SwatchBookIcon", motionSpec: "Middle card rotate [0,10,0] · back card rotate [0,5,0] at (7,17)", category: "Batch 4F", Icon: SwatchBookIcon },
  { id: "swiss-franc", label: "Swiss Franc", componentName: "SwissFrancIcon", motionSpec: "Stem & bars pathLength [0.2,1] staggered", category: "Batch 4F", Icon: SwissFrancIcon },
  { id: "sword", label: "Sword", componentName: "SwordIcon", motionSpec: "Sword rotate [0,-16,0] at hilt (6,18)", category: "Batch 4F", Icon: SwordIcon },
  { id: "swords", label: "Swords", componentName: "SwordsIcon", motionSpec: "Blades counter-rotate ±10° at (12,12)", category: "Batch 4F", Icon: SwordsIcon },
  { id: "syringe", label: "Syringe", componentName: "SyringeIcon", motionSpec: "Plunger x/y [0,-1.5,0]/[0,1.5,0] · barrel anchored", category: "Batch 4F", Icon: SyringeIcon },
  { id: "table-2", label: "Table 2", componentName: "Table2Icon", motionSpec: "Row & col pathLength [0.2,1] staggered · frame anchored", category: "Batch 4F", Icon: Table2Icon },
  { id: "table-cells-merge", label: "Table Cells Merge", componentName: "TableCellsMergeIcon", motionSpec: "Rows draw staggered · dividers opacity pulse · frame anchored", category: "Batch 4F", Icon: TableCellsMergeIcon },
  { id: "table-cells-split", label: "Table Cells Split", componentName: "TableCellsSplitIcon", motionSpec: "Center split pathLength [0.15,1] · frame & rows anchored", category: "Batch 4F", Icon: TableCellsSplitIcon },
  { id: "table-dictionary", label: "Table Dictionary", componentName: "TableDictionaryIcon", motionSpec: "Col & rows pathLength [0.2,1] staggered · frame anchored", category: "Batch 4F", Icon: TableDictionaryIcon },
  { id: "table", label: "Table", componentName: "TableIcon", motionSpec: "Col & rows pathLength [0.2,1] staggered · frame anchored", category: "Batch 4F", Icon: TableIcon },
  { id: "table-of-contents", label: "Table Of Contents", componentName: "TableOfContentsIcon", motionSpec: "Lines pathLength [0.2,1] staggered · dots opacity pulse", category: "Batch 4F", Icon: TableOfContentsIcon },
  { id: "table-properties", label: "Table Properties", componentName: "TablePropertiesIcon", motionSpec: "Col & rows pathLength [0.2,1] staggered · frame anchored", category: "Batch 4F", Icon: TablePropertiesIcon },
  { id: "table-rows-split", label: "Table Rows Split", componentName: "TableRowsSplitIcon", motionSpec: "Top y [0,-1,0] · bottom y [0,1,0] · middle dashes pulse", category: "Batch 4F", Icon: TableRowsSplitIcon },
  { id: "table-tennis", label: "Table Tennis", componentName: "TableTennisIcon", motionSpec: "Paddle rotate [0,-10,0] at (4,20) · ball y [0,-2,0]", category: "Batch 4F", Icon: TableTennisIcon },
  { id: "tablet", label: "Tablet", componentName: "TabletIcon", motionSpec: "Home dot scale/opacity pulse at (12,18) · frame anchored", category: "Batch 4F", Icon: TabletIcon },
  { id: "tablet-smartphone", label: "Tablet Smartphone", componentName: "TabletSmartphoneIcon", motionSpec: "Phone x/y [0,-0.8,0]/[0,0.8,0] · dot pulses · tablet anchored", category: "Batch 4F", Icon: TabletSmartphoneIcon },
  { id: "tag-plus", label: "Tag Plus", componentName: "TagPlusIcon", motionSpec: "Plus pathLength [0.2,1] upright at (19,13) · tag anchored", category: "Batch 4F", Icon: TagPlusIcon },
  { id: "tag-x", label: "Tag X", componentName: "TagXIcon", motionSpec: "X strokes pathLength [0.2,1] upright at (19,13) · tag anchored", category: "Batch 4F", Icon: TagXIcon },
  { id: "tags", label: "Tags", componentName: "TagsIcon", motionSpec: "Back tag x/y [0,-1,0]/[0,1,0] · front tag anchored", category: "Batch 4F", Icon: TagsIcon },
  { id: "tally-1", label: "Tally 1", componentName: "Tally1Icon", motionSpec: "Tally pathLength [0.15,1]", category: "Batch 4F", Icon: Tally1Icon },
  { id: "tally-2", label: "Tally 2", componentName: "Tally2Icon", motionSpec: "Tally marks pathLength [0.15,1] staggered 0.1×base", category: "Batch 4F", Icon: Tally2Icon },
  { id: "tally-3", label: "Tally 3", componentName: "Tally3Icon", motionSpec: "Tally marks pathLength [0.15,1] staggered 0.08×base", category: "Batch 4F", Icon: Tally3Icon },
  { id: "tally-4", label: "Tally 4", componentName: "Tally4Icon", motionSpec: "Tally marks pathLength [0.15,1] staggered 0.07×base", category: "Batch 4F", Icon: Tally4Icon },
  { id: "tangent", label: "Tangent", componentName: "TangentIcon", motionSpec: "Tangent line pathLength [0.2,1] · curve & nodes anchored", category: "Batch 4F", Icon: TangentIcon },
  { id: "target", label: "Target", componentName: "TargetIcon", motionSpec: "Inner rings scale [1,1.15,1] staggered · outer ring anchored", category: "Batch 4F", Icon: TargetIcon },
  { id: "telescope", label: "Telescope", componentName: "TelescopeIcon", motionSpec: "Barrel rotate [0,-9,0] at mount (12,13) · tripod anchored", category: "Batch 4F", Icon: TelescopeIcon },
  { id: "tennis-ball", label: "Tennis Ball", componentName: "TennisBallIcon", motionSpec: "Ball rotate [0,30,0] y [0,-1,0] at (12,12)", category: "Batch 4F", Icon: TennisBallIcon },
  { id: "tent", label: "Tent", componentName: "TentIcon", motionSpec: "Flap pathLength [0.2,1] · poles settle · ground anchored", category: "Batch 4F", Icon: TentIcon },
  { id: "tent-tree", label: "Tent Tree", componentName: "TentTreeIcon", motionSpec: "Tree rotate [0,6,0] at (17,14) · sun scale [1,1.15,1] · tent anchored", category: "Batch 4F", Icon: TentTreeIcon },
  { id: "test-tube", label: "Test Tube", componentName: "TestTubeIcon", motionSpec: "Tube rotate [0,-10,0] at (12,20) · meniscus shifts subtly", category: "Batch 4F", Icon: TestTubeIcon },
  { id: "test-tubes", label: "Test Tubes", componentName: "TestTubesIcon", motionSpec: "Meniscus lines y [0,-1.6,0] staggered · tubes anchored", category: "Batch 4F", Icon: TestTubesIcon },
  { id: "text-align-end", label: "Text Align End", componentName: "TextAlignEndIcon", motionSpec: "Lines scaleX [1,0.82,1] at x=21 staggered", category: "Batch 4F", Icon: TextAlignEndIcon },
  { id: "text-align-justify-center", label: "Text Align Justify Center", componentName: "TextAlignJustifyCenterIcon", motionSpec: "Lines scaleX [1,0.88,1] at x=12 staggered", category: "Batch 4F", Icon: TextAlignJustifyCenterIcon },
  { id: "text-align-justify-end", label: "Text Align Justify End", componentName: "TextAlignJustifyEndIcon", motionSpec: "Lines scaleX [1,0.86,1] at x=21 staggered", category: "Batch 4F", Icon: TextAlignJustifyEndIcon },
  { id: "text-align-justify", label: "Text Align Justify", componentName: "TextAlignJustifyIcon", motionSpec: "Lines pathLength [0.2,1] staggered 0.08×base", category: "Batch 4F", Icon: TextAlignJustifyIcon },
  { id: "text-align-justify-start", label: "Text Align Justify Start", componentName: "TextAlignJustifyStartIcon", motionSpec: "Lines scaleX [1,0.86,1] at x=3 staggered", category: "Batch 4F", Icon: TextAlignJustifyStartIcon },
  { id: "text-cursor-input", label: "Text Cursor Input", componentName: "TextCursorInputIcon", motionSpec: "Cursor opacity [1,0.2,1] · input brackets anchored", category: "Batch 4F", Icon: TextCursorInputIcon },
  { id: "text-initial", label: "Text Initial", componentName: "TextInitialIcon", motionSpec: "Lines pathLength [0.2,1] staggered · A anchored", category: "Batch 4F", Icon: TextInitialIcon },
  { id: "text-pen", label: "Text Pen", componentName: "TextPenIcon", motionSpec: "Pen rotate [0,-8,0] x/y ±0.7 at (12.02,20.98) · lines anchored", category: "Batch 4F", Icon: TextPenIcon },
  { id: "text-quote", label: "Text Quote", componentName: "TextQuoteIcon", motionSpec: "Quote bar pathLength [0.2,1] · lines x [0,1,0] staggered", category: "Batch 4F", Icon: TextQuoteIcon },
  { id: "text-search", label: "Text Search", componentName: "TextSearchIcon", motionSpec: "Lens x/y [0,-1,0]/[0,-0.8,0] rotate [0,-8,0] at (17,15) · lines anchored", category: "Batch 4F", Icon: TextSearchIcon },
  { id: "text-wrap", label: "Text Wrap", componentName: "TextWrapIcon", motionSpec: "Wrap pathLength [0.2,1] · arrowhead x [0,-1.2,0] · lines anchored", category: "Batch 4F", Icon: TextWrapIcon },
  { id: "theater", label: "Theater", componentName: "TheaterIcon", motionSpec: "Left curtain x [0,-1.2,0] · right curtain x [0,1.2,0] · seats anchored", category: "Batch 4F", Icon: TheaterIcon },
  { id: "thermometer-sun", label: "Thermometer Sun", componentName: "ThermometerSunIcon", motionSpec: "Sun rays opacity/scale pulse at (12,12) · thermometer anchored", category: "Batch 4F", Icon: ThermometerSunIcon },
  { id: "tic-tac-toe", label: "Tic Tac Toe", componentName: "TicTacToeIcon", motionSpec: "X marks pathLength [0.2,1] · O marks scale [1,1.15,1] · grid anchored", category: "Batch 4F", Icon: TicTacToeIcon },
  { id: "ticket-check", label: "Ticket Check", componentName: "TicketCheckIcon", motionSpec: "Check pathLength [0.2,1] · ticket anchored", category: "Batch 4F", Icon: TicketCheckIcon },
  { id: "ticket", label: "Ticket", componentName: "TicketIcon", motionSpec: "Perforation dashes opacity pulse staggered · ticket anchored", category: "Batch 4F", Icon: TicketIcon },
  { id: "ticket-minus", label: "Ticket Minus", componentName: "TicketMinusIcon", motionSpec: "Minus pathLength [0.25,1] · ticket anchored", category: "Batch 4F", Icon: TicketMinusIcon },
  { id: "ticket-percent", label: "Ticket Percent", componentName: "TicketPercentIcon", motionSpec: "Slash pathLength [0.2,1] · dots opacity pulse · ticket anchored", category: "Batch 4F", Icon: TicketPercentIcon },
  { id: "ticket-plus", label: "Ticket Plus", componentName: "TicketPlusIcon", motionSpec: "Plus pathLength [0.2,1] upright at (12,12) · ticket anchored", category: "Batch 4F", Icon: TicketPlusIcon },
  { id: "ticket-x", label: "Ticket X", componentName: "TicketXIcon", motionSpec: "Anchored ticket frame; sequential upright X pathLength draw", category: "Batch 4F", Icon: TicketXIcon },
  { id: "tickets", label: "Tickets", componentName: "TicketsIcon", motionSpec: "Rear stub lifts -1.4px / -4° around bottom-left; front stub stays grounded", category: "Batch 4F", Icon: TicketsIcon },
  { id: "tickets-plane", label: "Tickets Plane", componentName: "TicketsPlaneIcon", motionSpec: "Plane glides +1.5px/-1.1px inside ticket; rear stub tilts -4°", category: "Batch 4F", Icon: TicketsPlaneIcon },
  { id: "timeline", label: "Timeline", componentName: "TimelineIcon", motionSpec: "Top-to-bottom causal stagger across 3 timeline rows (+1.6px slide)", category: "Batch 4F", Icon: TimelineIcon },
  { id: "timer-off", label: "Timer Off", componentName: "TimerOffIcon", motionSpec: "Static split timer body; slash pathLength draws 0.18->1", category: "Batch 4F", Icon: TimerOffIcon },
  { id: "timer-reset", label: "Timer Reset", componentName: "TimerResetIcon", motionSpec: "Arc pathLength traces into locked arrow; top button depresses +1px", category: "Batch 4F", Icon: TimerResetIcon },
  { id: "toilet", label: "Toilet", componentName: "ToiletIcon", motionSpec: "Bowl settles +0.8px and restores cleanly under the fixed tank", category: "Batch 4F", Icon: ToiletIcon },
  { id: "tool-case", label: "Tool Case", componentName: "ToolCaseIcon", motionSpec: "Gear rotates 45° around (10,7); wrench rocks 8° around (16,11)", category: "Batch 4F", Icon: ToolCaseIcon },
  { id: "toolbox", label: "Toolbox", componentName: "ToolboxIcon", motionSpec: "Handle lifts -1.8px; twin latches dip +1px", category: "Batch 4F", Icon: ToolboxIcon },
  { id: "toothbrush", label: "Toothbrush", componentName: "ToothbrushIcon", motionSpec: "Diagonal scrub gesture (+1.5px/-1.5px back to rest)", category: "Batch 4F", Icon: ToothbrushIcon },
  { id: "toothbrush-sparkles", label: "Toothbrush Sparkles", componentName: "ToothbrushSparklesIcon", motionSpec: "Staggered upright scale pop on 3 sparkle crosses at exact (cx, cy)", category: "Batch 4F", Icon: ToothbrushSparklesIcon },
  { id: "tornado", label: "Tornado", componentName: "TornadoIcon", motionSpec: "Five horizontal bands oscillate in opposing alternating phases", category: "Batch 4F", Icon: TornadoIcon },
  { id: "torus", label: "Torus", componentName: "TorusIcon", motionSpec: "Inner ellipse scales 1->1.14->1 around (12,11); outer ring pulses subtly", category: "Batch 4F", Icon: TorusIcon },
  { id: "touchpad", label: "Touchpad", componentName: "TouchpadIcon", motionSpec: "Static pad bezel; horizontal rail and vertical divider draw sequentially", category: "Batch 4F", Icon: TouchpadIcon },
  { id: "towel-rack", label: "Towel Rack", componentName: "TowelRackIcon", motionSpec: "Rail anchors; towel swings softly around top rail pivot (12, 3)", category: "Batch 4F", Icon: TowelRackIcon },
  { id: "tower-control", label: "Tower Control", componentName: "TowerControlIcon", motionSpec: "Antenna mast draws upward with cap pulse at (12, 2)", category: "Batch 4F", Icon: TowerControlIcon },
  { id: "toy-brick", label: "Toy Brick", componentName: "ToyBrickIcon", motionSpec: "Base anchors; left and right studs depress +1.2px in sequence", category: "Batch 4F", Icon: ToyBrickIcon },
  { id: "tractor", label: "Tractor", componentName: "TractorIcon", motionSpec: "Chassis chugs +1.4px forward and lifts -0.6px above rest", category: "Batch 4F", Icon: TractorIcon },
  { id: "traffic-cone", label: "Traffic Cone", componentName: "TrafficConeIcon", motionSpec: "Static cone base; reflective bands draw bottom-to-top", category: "Batch 4F", Icon: TrafficConeIcon },
  { id: "trailer", label: "Trailer", componentName: "TrailerIcon", motionSpec: "Whole trailer rolls +1.8px right and settles back to rest", category: "Batch 4F", Icon: TrailerIcon },
  { id: "train-front-tunnel", label: "Train Front Tunnel", componentName: "TrainFrontTunnelIcon", motionSpec: "Arch grounded; train front scales 1->1.06->1 and dips +0.8px toward viewer", category: "Batch 4F", Icon: TrainFrontTunnelIcon },
  { id: "train-high-speed", label: "Train High Speed", componentName: "TrainHighSpeedIcon", motionSpec: "Track stays fixed; train body translates +2.2px forward along rail", category: "Batch 4F", Icon: TrainHighSpeedIcon },
  { id: "train-track", label: "Train Track", componentName: "TrainTrackIcon", motionSpec: "Rails grounded; 5 sleepers draw sequentially bottom-left to top-right", category: "Batch 4F", Icon: TrainTrackIcon },
  { id: "tram-front", label: "Tram Front", componentName: "TramFrontIcon", motionSpec: "Rails grounded at bottom; tram cabin settles -1.2px and back", category: "Batch 4F", Icon: TramFrontIcon },
  { id: "transgender", label: "Transgender", componentName: "TransgenderIcon", motionSpec: "Center ring scale 1->1.09->1; 3 outer arm groups draw pathLength", category: "Batch 4F", Icon: TransgenderIcon },
  { id: "trash-leaf", label: "Trash Leaf", componentName: "TrashLeafIcon", motionSpec: "Lid hinges -14° around (3, 6); leaf scales 1->1.08->1 around (19, 17)", category: "Batch 4F", Icon: TrashLeafIcon },
  { id: "trash-off", label: "Trash Off", componentName: "TrashOffIcon", motionSpec: "Static split trash bin; diagonal slash pathLength draws 0.18->1", category: "Batch 4F", Icon: TrashOffIcon },
  { id: "tree-palm", label: "Tree Palm", componentName: "TreePalmIcon", motionSpec: "Trunk anchored; palm canopy rocks softly around crown pivot (13, 8)", category: "Batch 4F", Icon: TreePalmIcon },
  { id: "tree-pine", label: "Tree Pine", componentName: "TreePineIcon", motionSpec: "Rooted trunk; pine canopy rocks ±4° around pivot (12, 19)", category: "Batch 4F", Icon: TreePineIcon },
  { id: "trees", label: "Trees", componentName: "TreesIcon", motionSpec: "Rooted trunks; opposing staggered gentle sway on left and right crowns", category: "Batch 4F", Icon: TreesIcon },
  { id: "trending-up-down", label: "Trending Up Down", componentName: "TrendingUpDownIcon", motionSpec: "Upward trend traces first, downward leg follows with locked heads", category: "Batch 4F", Icon: TrendingUpDownIcon },
  { id: "triangle-dashed", label: "Triangle Dashed", componentName: "TriangleDashedIcon", motionSpec: "Clockwise opacity ripple across 9 normalized dashed segments", category: "Batch 4F", Icon: TriangleDashedIcon },
  { id: "triangle-exclamation-point", label: "Triangle Exclamation Point", componentName: "TriangleExclamationPointIcon", motionSpec: "Anchored triangle; stem pathLength draws and shifts +0.6px, dot scales 1->1.3->1", category: "Batch 4F", Icon: TriangleExclamationPointIcon },
  { id: "triangle", label: "Triangle", componentName: "TriangleIcon", motionSpec: "Continuous perimeter pathLength trace 0.2->1", category: "Batch 4F", Icon: TriangleIcon },
  { id: "trophy", label: "Trophy", componentName: "TrophyIcon", motionSpec: "Base rail grounded at y=22; cup + handles rise -1.4px and tilt subtly", category: "Batch 4F", Icon: TrophyIcon },
  { id: "trowel", label: "Trowel", componentName: "TrowelIcon", motionSpec: "Handle pivot (5.5, 16.5) swings +10°/-6° and returns to rest", category: "Batch 4F", Icon: TrowelIcon },
  { id: "truck-electric", label: "Truck Electric", componentName: "TruckElectricIcon", motionSpec: "Truck glides +1.6px right; lightning bolt traces pathLength 0.2->1", category: "Batch 4F", Icon: TruckElectricIcon },
  { id: "tube-lotion", label: "Tube Lotion", componentName: "TubeLotionIcon", motionSpec: "Anchored cap; tube scaleX 1->0.94->1 around (12, 18); wave traces", category: "Batch 4F", Icon: TubeLotionIcon },
  { id: "turkish-lira", label: "Turkish Lira", componentName: "TurkishLiraIcon", motionSpec: "Sequential pathLength draw across stem and 2 diagonal bars", category: "Batch 4F", Icon: TurkishLiraIcon },
  { id: "turntable", label: "Turntable", componentName: "TurntableIcon", motionSpec: "Tonearm swings 10° around pivot (18, 8); platter pulses softly at (10, 12)", category: "Batch 4F", Icon: TurntableIcon },
  { id: "turtle", label: "Turtle", componentName: "TurtleIcon", motionSpec: "Whole silhouette advances +1.6px with subtle -0.6px shell bob", category: "Batch 4F", Icon: TurtleIcon },
  { id: "tv-minimal", label: "Tv Minimal", componentName: "TvMinimalIcon", motionSpec: "Stand fixed at y=21; display frame rises -1.1px and settles", category: "Batch 4F", Icon: TvMinimalIcon },
  { id: "tv-minimal-play", label: "Tv Minimal Play", componentName: "TvMinimalPlayIcon", motionSpec: "Anchored TV frame; play glyph nudges +0.8px right and scales 1.12", category: "Batch 4F", Icon: TvMinimalPlayIcon },
  { id: "type-outline", label: "Type Outline", componentName: "TypeOutlineIcon", motionSpec: "Single outline pathLength trace 0.2->1", category: "Batch 4F", Icon: TypeOutlineIcon },
  { id: "umbrella-off", label: "Umbrella Off", componentName: "UmbrellaOffIcon", motionSpec: "Static split umbrella; slash pathLength draws 0.18->1", category: "Batch 4F", Icon: UmbrellaOffIcon },
  { id: "underline", label: "Underline", componentName: "UnderlineIcon", motionSpec: "Static U glyph; underline draws pathLength 0.15->1", category: "Batch 4F", Icon: UnderlineIcon },
  { id: "undo-dot", label: "Undo Dot", componentName: "UndoDotIcon", motionSpec: "Arc pathLength traces into locked arrow; center dot pops subtly", category: "Batch 4F", Icon: UndoDotIcon },
  { id: "undo", label: "Undo", componentName: "UndoIcon", motionSpec: "Arc pathLength traces 0.18->1 with locked arrow pulse", category: "Batch 4F", Icon: UndoIcon },
  { id: "university", label: "University", componentName: "UniversityIcon", motionSpec: "Anchored facade; arch door draws pathLength and roof clock pulses", category: "Batch 4F", Icon: UniversityIcon },
  { id: "unplug", label: "Unplug", componentName: "UnplugIcon", motionSpec: "Lower plug retreats (-1.1px, +1.1px); upper socket retreats (+1.1px, -1.1px)", category: "Batch 4F", Icon: UnplugIcon },
];
