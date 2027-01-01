"use client";

import { motion, useReducedMotion } from "framer-motion";
import { type ReactElement } from "react";
import {
  pivot,
  INSTANT,
  DEFAULT_DURATION_MS,
  type AnimatedIconProps,
  IconSvg,
  useMotionTokens,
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

/* 1. SquareLetterF — SquareLetterFIcon */
export function SquareLetterFIcon({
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
      <motion.path
        d="M9 16V8.5a.5 .5 0 0 1 .5 -.5H15"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M9 12h4"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 2. SquareLetterG — SquareLetterGIcon */
export function SquareLetterGIcon({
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
      <motion.path
        d="M12.5 12H15v2.268a.88 .88 0 0 1 -.263 .65A4 4 0 1 1 12 8h2.5"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 3. SquareLetterH — SquareLetterHIcon */
export function SquareLetterHIcon({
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
      <motion.path
        d="M9 16V8"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M15 16V8"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M9 12h6"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.14, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 4. SquareLetterI — SquareLetterIIcon */
export function SquareLetterIIcon({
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
      <motion.path
        d="M12 16V8"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 5. SquareLetterJ — SquareLetterJIcon */
export function SquareLetterJIcon({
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
      <motion.path
        d="M14 8v5.5a1 1 0 0 1 -5 0V13"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 6. SquareLetterK — SquareLetterKIcon */
export function SquareLetterKIcon({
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
      <motion.path
        d="M9 16V8"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M15 8l-6 6"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M11 12l4 4"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.14, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 7. SquareLetterL — SquareLetterLIcon */
export function SquareLetterLIcon({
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
      <motion.path
        d="M9 8v7.5a.5 .5 0 0 0 .5 .5H15"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 8. SquareLetterN — SquareLetterNIcon */
export function SquareLetterNIcon({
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
      <motion.path
        d="M9 16V8.576a.496 .496 0 0 1 .937 -.243l4.126 7.43A.496 .496 0 0 0 15 15.52V8"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 9. SquareLetterO — SquareLetterOIcon */
export function SquareLetterOIcon({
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
      <motion.circle
        cx="12"
        cy="12"
        r="4"
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 10. SquareLetterP — SquareLetterPIcon */
export function SquareLetterPIcon({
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
      <motion.path
        d="M9 12h4a2 2 0 0 0 0 -4H9.5a.5 .5 0 0 0 -.5 .5V16"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 11. SquareLetterPOff — SquareLetterPOffIcon */
export function SquareLetterPOffIcon({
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
      <path d="M12 12h1a2 2 0 0 0 0 -4H9.5a.5 .5 0 0 0 -.5 .5V9" />
      <path d="M15.343 21H5a2 2 0 0 1 -2 -2V8.657" />
      <path d="M3.586 3.586A2 2 0 0 1 5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -.586 1.414" />
      <path d="M9 14.657V16" />
      <motion.path
        d="M22 22L2 2"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 12. SquareLetterQ — SquareLetterQIcon */
export function SquareLetterQIcon({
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
      <motion.circle
        cx="12"
        cy="12"
        r="4"
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M16 16l-2.5 -2.5"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 13. SquareLetterR — SquareLetterRIcon */
export function SquareLetterRIcon({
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
      <motion.path
        d="M9 12h4a2 2 0 0 0 0 -4H9.5a.5 .5 0 0 0 -.5 .5V16"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M11 12l4 4"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.12, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 14. SquareLetterS — SquareLetterSIcon */
export function SquareLetterSIcon({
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
      <motion.path
        d="M14.5 8H11a2 2 0 1 0 0 4h2a2 2 0 1 1 0 4H9"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 15. SquareLetterU — SquareLetterUIcon */
export function SquareLetterUIcon({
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
      <motion.path
        d="M15 8v5a3 3 0 1 1 -6 0V8"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 16. SquareLetterV — SquareLetterVIcon */
export function SquareLetterVIcon({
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
      <motion.path
        d="M9 8l2.525 7.66a.5 .5 0 0 0 .95 0L15 8"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 17. SquareLetterW — SquareLetterWIcon */
export function SquareLetterWIcon({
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
      <motion.path
        d="M16 8l-1.591 7.598a.497 .497 0 0 1 -.97 .038l-.96 -3.276a.5 .5 0 0 0 -.959 0l-.96 3.276a.496 .496 0 0 1 -.969 -.038L8 8"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 18. SquareLetterX — SquareLetterXIcon */
export function SquareLetterXIcon({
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
      <motion.path
        d="M9 16l6 -8"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M9 8l6 8"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.09, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 19. SquareLetterY — SquareLetterYIcon */
export function SquareLetterYIcon({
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
      <motion.path
        d="M9 8l3 4l3 -4"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M12 12v4"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 20. SquareLetterZ — SquareLetterZIcon */
export function SquareLetterZIcon({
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
      <motion.path
        d="M9 8h5.501a.5 .5 0 0 1 .37 .836L9.13 15.164A.5 .5 0 0 0 9.5 16H15"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 21. SquareLibrary — SquareLibraryIcon */
export function SquareLibraryIcon({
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
      <motion.path
        d="M7 7v10"
        initial={false}
        animate={active ? { y: [0, -1.2, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M11 7v10"
        initial={false}
        animate={active ? { y: [0, -1.2, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M15 7l2 10"
        style={pivot(17, 17)}
        initial={false}
        animate={active ? { rotate: [0, 6, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, delay: base * 0.12, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 22. SquareMenu — SquareMenuIcon */
export function SquareMenuIcon({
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
      <motion.path
        d="M7 8h10"
        initial={false}
        animate={active ? { x: [0, 1.4, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M7 12h10"
        initial={false}
        animate={active ? { x: [0, 1.4, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M7 16h10"
        initial={false}
        animate={active ? { x: [0, 1.4, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.16, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 23. SquareMinus — SquareMinusIcon */
export function SquareMinusIcon({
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
      <motion.path
        d="M8 12h8"
        initial={false}
        animate={active ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 24. SquareMousePointer — SquareMousePointerIcon */
export function SquareMousePointerIcon({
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
      <path d="M21 11V5a2 2 0 0 0 -2 -2H5a2 2 0 0 0 -2 2v14a2 2 0 0 0 2 2h6" />
      <motion.path
        d="M12.034 12.681a.498 .498 0 0 1 .647 -.647l9 3.5a.5 .5 0 0 1 -.033 .943l-3.444 1.068a1 1 0 0 0 -.66 .66l-1.067 3.443a.5 .5 0 0 1 -.943 .033z"
        style={pivot(12.03, 12.03)}
        initial={false}
        animate={active ? { x: [0, -1, 0], y: [0, -1, 0], scale: [1, 0.94, 1] } : { x: 0, y: 0, scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.78, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 25. SquareOff — SquareOffIcon */
export function SquareOffIcon({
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
      <path d="M20.4 20.4a2 2 0 0 1 -1.4 .6H5a2 2 0 0 1 -2 -2V5a2 2 0 0 1 .59 -1.41" />
      <path d="M21 15.3V5a2 2 0 0 0 -2 -2H8.7" />
      <motion.path
        d="M22 22L2 2"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 26. SquarePaddingBottom — SquarePaddingBottomIcon */
export function SquarePaddingBottomIcon({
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
      <motion.path
        d="M8 17h8"
        initial={false}
        animate={active ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 27. SquarePaddingHorizontal — SquarePaddingHorizontalIcon */
export function SquarePaddingHorizontalIcon({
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
      <motion.path
        d="M7 16V8"
        initial={false}
        animate={active ? { x: [0, 1.5, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M17 16V8"
        initial={false}
        animate={active ? { x: [0, -1.5, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 28. SquarePadding — SquarePaddingIcon */
export function SquarePaddingIcon({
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
      <motion.path
        d="M14 7h-4"
        initial={false}
        animate={active ? { y: [0, 1.4, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M14 17h-4"
        initial={false}
        animate={active ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M7 14v-4"
        initial={false}
        animate={active ? { x: [0, 1.4, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M17 14v-4"
        initial={false}
        animate={active ? { x: [0, -1.4, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 29. SquarePaddingRight — SquarePaddingRightIcon */
export function SquarePaddingRightIcon({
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
      <motion.path
        d="M17 16V8"
        initial={false}
        animate={active ? { x: [0, -1.6, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 30. SquarePaddingTop — SquarePaddingTopIcon */
export function SquarePaddingTopIcon({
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
      <motion.path
        d="M8 7h8"
        initial={false}
        animate={active ? { y: [0, 1.6, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 31. SquarePaddingVertical — SquarePaddingVerticalIcon */
export function SquarePaddingVerticalIcon({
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
      <motion.path
        d="M8 7h8"
        initial={false}
        animate={active ? { y: [0, 1.5, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M8 17h8"
        initial={false}
        animate={active ? { y: [0, -1.5, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 32. SquarePause — SquarePauseIcon */
export function SquarePauseIcon({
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
      <motion.path
        d="M10 15V9"
        style={pivot(10, 12)}
        initial={false}
        animate={active ? { scaleY: [1, 0.8, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M14 15V9"
        style={pivot(14, 12)}
        initial={false}
        animate={active ? { scaleY: [1, 0.8, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 33. SquarePen — SquarePenIcon */
export function SquarePenIcon({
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
      <path d="M12 3H5a2 2 0 0 0 -2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2 -2v-7" />
      <motion.path
        d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1 -.853 .505l-2.873 .84a.5 .5 0 0 1 -.62 -.62l.84 -2.873a2 2 0 0 1 .506 -.852z"
        style={pivot(8.02, 15.98)}
        initial={false}
        animate={active ? { rotate: [0, -8, 0], x: [0, 0.7, 0], y: [0, -0.7, 0] } : { rotate: 0, x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 34. SquarePercent — SquarePercentIcon */
export function SquarePercentIcon({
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
      <motion.path
        d="M15 9l-6 6"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.78, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M9 9h.01"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M15 15h.01"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.1, ease: [0.45, 0, 0.55, 1] }}
      />
    </svg>
  );
}

/* 35. SquarePilcrow — SquarePilcrowIcon */
export function SquarePilcrowIcon({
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
      <motion.path
        d="M12 12H9.5a2.5 2.5 0 0 1 0 -5H17"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M12 7v10"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M16 7v10"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.14, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 36. SquarePlay — SquarePlayIcon */
export function SquarePlayIcon({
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
      <motion.path
        d="M9 9.003a1 1 0 0 1 1.517 -.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"
        style={pivot(12.26, 12)}
        initial={false}
        animate={active ? { x: [0, 1.4, 0], scale: [1, 1.06, 1] } : { x: 0, y: 0, scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.78, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 37. SquarePlusCorner — SquarePlusCornerIcon */
export function SquarePlusCornerIcon({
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
      <path d="M12.354 21H5a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v7.354" />
      <motion.g
        style={pivot(18, 18)}
        initial={false}
        animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.path
          d="M15 18h6"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M18 15v6"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.g>
    </svg>
  );
}

/* 38. SquarePlus — SquarePlusIcon */
export function SquarePlusIcon({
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
      <motion.g
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { scale: [1, 1.1, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.path
          d="M8 12h8"
          initial={false}
          animate={active ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M12 8v8"
          initial={false}
          animate={active ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.g>
    </svg>
  );
}

/* 39. SquarePower — SquarePowerIcon */
export function SquarePowerIcon({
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
      <motion.path
        d="M12 7v4"
        initial={false}
        animate={active ? { y: [0, -1.2, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M7.998 9.003a5 5 0 1 0 8 -.005"
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, delay: base * 0.06, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 40. SquareRadical — SquareRadicalIcon */
export function SquareRadicalIcon({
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
      <motion.path
        d="M7 12h2l2 5l2 -10h4"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 41. SquareRoundCorner — SquareRoundCornerIcon */
export function SquareRoundCornerIcon({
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
      <path d="M21 15v4a2 2 0 0 1 -2 2H5a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2h4" />
      <motion.path
        d="M21 11a8 8 0 0 0 -8 -8"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 42. SquareSigma — SquareSigmaIcon */
export function SquareSigmaIcon({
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
      <motion.path
        d="M15 9a1 1 0 0 0 -.999 -1H9.499a.5 .5 0 0 0 -.416 .777l1.774 2.67a1 1 0 0 1 0 1.107l-1.774 2.67a.5 .5 0 0 0 .416 .776h4.602a.9 .9 0 0 0 .9 -.9"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 43. SquareSlash — SquareSlashIcon */
export function SquareSlashIcon({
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
      <motion.path
        d="M9 15l6 -6"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 44. SquareSparkles — SquareSparklesIcon */
export function SquareSparklesIcon({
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
      <path d="M21 13v6a2 2 0 0 1 -2 2H5a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2h6" />
      <motion.g
        style={pivot(9, 15)}
        initial={false}
        animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M11 15H7" />
        <path d="M9 13v4" />
      </motion.g>
      <motion.path
        d="M15.41 2.49a.6 .6 0 0 1 1.18 0l.63 3.334a1.2 1.2 0 0 0 .956 .955l3.334 .631a.6 .6 0 0 1 0 1.18l-3.334 .63a1.2 1.2 0 0 0 -.955 .956l-.631 3.334a.6 .6 0 0 1 -1.18 0l-.63 -3.334a1.2 1.2 0 0 0 -.956 -.955L10.49 8.59a.6 .6 0 0 1 0 -1.18l3.334 -.63a1.2 1.2 0 0 0 .955 -.956z"
        style={pivot(16, 8)}
        initial={false}
        animate={active ? { scale: [1, 1.12, 1], rotate: [0, 8, 0] } : { scale: 1, rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 45. SquareSquare — SquareSquareIcon */
export function SquareSquareIcon({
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
      <motion.rect
        width="8"
        height="8"
        x="8"
        y="8"
        rx="1"
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { scale: [1, 1.14, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.82, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 46. SquareStack — SquareStackIcon */
export function SquareStackIcon({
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
      <rect width="8" height="8" x="14" y="14" rx="2" />
      <motion.path
        d="M10 16c-1.1 0 -2 -.9 -2 -2v-4c0 -1.1 .9 -2 2 -2h4c1.1 0 2 .9 2 2"
        initial={false}
        animate={active ? { x: [0, -0.9, 0], y: [0, -0.9, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M4 10c-1.1 0 -2 -.9 -2 -2V4c0 -1.1 .9 -2 2 -2h4c1.1 0 2 .9 2 2"
        initial={false}
        animate={active ? { x: [0, -1.5, 0], y: [0, -1.5, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 47. SquareStar — SquareStarIcon */
export function SquareStarIcon({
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
      <motion.path
        d="M11.035 7.69a1 1 0 0 1 1.909 .024l.737 1.452a1 1 0 0 0 .737 .535l1.634 .256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0 -.282 .866l.259 1.613a1 1 0 0 1 -1.541 1.134l-1.465 -.75a1 1 0 0 0 -.912 0l-1.465 .75a1 1 0 0 1 -1.539 -1.133l.258 -1.613a1 1 0 0 0 -.282 -.866l-1.156 -1.153a1 1 0 0 1 .572 -1.822l1.633 -.256a1 1 0 0 0 .737 -.535z"
        style={pivot(11.99, 12.12)}
        initial={false}
        animate={active ? { scale: [1, 1.12, 1], rotate: [0, 6, 0] } : { scale: 1, rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 48. SquareTerminal — SquareTerminalIcon */
export function SquareTerminalIcon({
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
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <motion.path
        d="M7 11l2 -2l-2 -2"
        initial={false}
        animate={active ? { x: [0, 1.2, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M11 13h4"
        initial={false}
        animate={active ? { opacity: [1, 0.2, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.45, 0, 0.55, 1] }}
      />
    </svg>
  );
}

/* 49. SquareTextAlignBottomCenter — SquareTextAlignBottomCenterIcon */
export function SquareTextAlignBottomCenterIcon({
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
      <motion.path
        d="M8 13h8"
        style={pivot(12, 13)}
        initial={false}
        animate={active ? { scaleX: [1, 0.82, 1] } : { scaleX: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M10 17h4"
        style={pivot(12, 17)}
        initial={false}
        animate={active ? { scaleX: [1, 0.82, 1] } : { scaleX: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 50. SquareTextAlignBottomLeft — SquareTextAlignBottomLeftIcon */
export function SquareTextAlignBottomLeftIcon({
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
      <motion.path
        d="M7 13h8"
        style={pivot(7, 13)}
        initial={false}
        animate={active ? { scaleX: [1, 0.82, 1] } : { scaleX: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M7 17h3"
        style={pivot(7, 17)}
        initial={false}
        animate={active ? { scaleX: [1, 0.82, 1] } : { scaleX: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 51. SquareTextAlignBottomRight — SquareTextAlignBottomRightIcon */
export function SquareTextAlignBottomRightIcon({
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
      <motion.path
        d="M9 13h8"
        style={pivot(17, 13)}
        initial={false}
        animate={active ? { scaleX: [1, 0.82, 1] } : { scaleX: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M13 17h4"
        style={pivot(17, 17)}
        initial={false}
        animate={active ? { scaleX: [1, 0.82, 1] } : { scaleX: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 52. SquareTextAlignMiddleCenter — SquareTextAlignMiddleCenterIcon */
export function SquareTextAlignMiddleCenterIcon({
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
      <motion.path
        d="M8 10h8"
        style={pivot(12, 10)}
        initial={false}
        animate={active ? { scaleX: [1, 0.82, 1] } : { scaleX: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M10 14h4"
        style={pivot(12, 14)}
        initial={false}
        animate={active ? { scaleX: [1, 0.82, 1] } : { scaleX: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 53. SquareTextAlignMiddleLeft — SquareTextAlignMiddleLeftIcon */
export function SquareTextAlignMiddleLeftIcon({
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
      <motion.path
        d="M7 10h8"
        style={pivot(7, 10)}
        initial={false}
        animate={active ? { scaleX: [1, 0.82, 1] } : { scaleX: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M7 14h3"
        style={pivot(7, 14)}
        initial={false}
        animate={active ? { scaleX: [1, 0.82, 1] } : { scaleX: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 54. SquareTextAlignMiddleRight — SquareTextAlignMiddleRightIcon */
export function SquareTextAlignMiddleRightIcon({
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
      <motion.path
        d="M9 10h8"
        style={pivot(17, 10)}
        initial={false}
        animate={active ? { scaleX: [1, 0.82, 1] } : { scaleX: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M13 14h4"
        style={pivot(17, 14)}
        initial={false}
        animate={active ? { scaleX: [1, 0.82, 1] } : { scaleX: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 55. SquareTextAlignTopCenter — SquareTextAlignTopCenterIcon */
export function SquareTextAlignTopCenterIcon({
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
      <motion.path
        d="M8 7h8"
        style={pivot(12, 7)}
        initial={false}
        animate={active ? { scaleX: [1, 0.82, 1] } : { scaleX: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M10 11h4"
        style={pivot(12, 11)}
        initial={false}
        animate={active ? { scaleX: [1, 0.82, 1] } : { scaleX: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 56. SquareTextAlignTopRight — SquareTextAlignTopRightIcon */
export function SquareTextAlignTopRightIcon({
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
      <motion.path
        d="M9 7h8"
        style={pivot(17, 7)}
        initial={false}
        animate={active ? { scaleX: [1, 0.82, 1] } : { scaleX: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M13 11h4"
        style={pivot(17, 11)}
        initial={false}
        animate={active ? { scaleX: [1, 0.82, 1] } : { scaleX: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 57. SquareUser — SquareUserIcon */
export function SquareUserIcon({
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
      <path d="M7 21v-2a2 2 0 0 1 2 -2h6a2 2 0 0 1 2 2v2" />
      <motion.circle
        cx="12"
        cy="10"
        r="3"
        style={pivot(12, 10)}
        initial={false}
        animate={active ? { y: [0, -1, 0], scale: [1, 1.06, 1] } : { y: 0, scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 58. SquareUserRound — SquareUserRoundIcon */
export function SquareUserRoundIcon({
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
      <path d="M18 21a6 6 0 0 0 -12 0" />
      <motion.circle
        cx="12"
        cy="11"
        r="4"
        style={pivot(12, 11)}
        initial={false}
        animate={active ? { y: [0, -1, 0], scale: [1, 1.06, 1] } : { y: 0, scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 59. SquareX — SquareXIcon */
export function SquareXIcon({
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
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <motion.path
        d="M15 9l-6 6"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M9 9l6 6"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.09, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 60. SquaresExclude — SquaresExcludeIcon */
export function SquaresExcludeIcon({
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
        d="M4 16a2 2 0 0 1 -2 -2V4a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v3a1 1 0 0 1 -1 1h-5a2 2 0 0 0 -2 2v2"
        initial={false}
        animate={active ? { x: [0, -1, 0], y: [0, -1, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M16 12v2a2 2 0 0 1 -2 2H9a1 1 0 0 0 -1 1v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2V10a2 2 0 0 0 -2 -2"
        initial={false}
        animate={active ? { x: [0, 1, 0], y: [0, 1, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 61. SquaresIntersect — SquaresIntersectIcon */
export function SquaresIntersectIcon({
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
      <path d="M10 22a2 2 0 0 1 -2 -2" />
      <path d="M14 2a2 2 0 0 1 2 2" />
      <path d="M16 22h-2" />
      <path d="M2 10V8" />
      <path d="M2 4a2 2 0 0 1 2 -2" />
      <path d="M20 8a2 2 0 0 1 2 2" />
      <path d="M22 14v2" />
      <path d="M22 20a2 2 0 0 1 -2 2" />
      <path d="M4 16a2 2 0 0 1 -2 -2" />
      <path d="M8 2h2" />
      <motion.path
        d="M8 10a2 2 0 0 1 2 -2h5a1 1 0 0 1 1 1v5a2 2 0 0 1 -2 2H9a1 1 0 0 1 -1 -1z"
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 62. SquaresSubtract — SquaresSubtractIcon */
export function SquaresSubtractIcon({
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
      <path d="M10 22a2 2 0 0 1 -2 -2" />
      <path d="M16 22h-2" />
      <path d="M20 8a2 2 0 0 1 2 2" />
      <path d="M22 14v2" />
      <path d="M22 20a2 2 0 0 1 -2 2" />
      <motion.path
        d="M16 4a2 2 0 0 0 -2 -2H4a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h3a1 1 0 0 0 1 -1v-5a2 2 0 0 1 2 -2h5a1 1 0 0 0 1 -1z"
        style={pivot(9, 9)}
        initial={false}
        animate={active ? { x: [0, -1, 0], y: [0, -1, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 63. SquircleDashed — SquircleDashedIcon */
export function SquircleDashedIcon({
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
        animate={active ? { rotate: [0, 45, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.95, ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M13.77 3.043a34 34 0 0 0 -3.54 0" />
        <path d="M13.771 20.956a33 33 0 0 1 -3.541 .001" />
        <path d="M20.18 17.74c-.51 1.15 -1.29 1.93 -2.439 2.44" />
        <path d="M20.18 6.259c-.51 -1.148 -1.291 -1.929 -2.44 -2.438" />
        <path d="M20.957 10.23a33 33 0 0 1 0 3.54" />
        <path d="M3.043 10.23a34 34 0 0 0 .001 3.541" />
        <path d="M6.26 20.179c-1.15 -.508 -1.93 -1.29 -2.44 -2.438" />
        <path d="M6.26 3.82c-1.149 .51 -1.93 1.291 -2.44 2.44" />
      </motion.g>
    </svg>
  );
}

/* 64. Squircle — SquircleIcon */
export function SquircleIcon({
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
        d="M12 3c7.2 0 9 1.8 9 9s-1.8 9 -9 9s-9 -1.8 -9 -9s1.8 -9 9 -9"
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 65. Squirrel — SquirrelIcon */
export function SquirrelIcon({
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
        animate={active ? { y: [0, -1.4, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M15.236 22a3 3 0 0 0 -2.2 -5" />
        <path d="M16 20a3 3 0 0 1 3 -3h1a2 2 0 0 0 2 -2v-2a4 4 0 0 0 -4 -4V4" />
        <path d="M18 13h.01" />
        <path d="M18 6a4 4 0 0 0 -4 4a7 7 0 0 0 -7 7c0 -5 4 -5 4 -10.5a4.5 4.5 0 1 0 -9 0a2.5 2.5 0 0 0 5 0C7 10 3 11 3 17c0 2.8 2.2 5 5 5h10" />
      </motion.g>
    </svg>
  );
}

/* 66. StairsArrowDownLeft — StairsArrowDownLeftIcon */
export function StairsArrowDownLeftIcon({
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
      <path d="M2 21h4a1 1 0 0 0 1 -1v-3a1 1 0 0 1 1 -1h3a1 1 0 0 0 1 -1v-3a1 1 0 0 1 1 -1h3a1 1 0 0 0 1 -1V7a1 1 0 0 1 1 -1h4" />
      <motion.g
        initial={false}
        animate={active ? { x: [0, -1.4, 0], y: [0, 1.4, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M3 9l6 -6" />
        <path d="M7 9H3V5" />
      </motion.g>
    </svg>
  );
}

/* 67. StairsArrowUpRight — StairsArrowUpRightIcon */
export function StairsArrowUpRightIcon({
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
      <path d="M2 21h4a1 1 0 0 0 1 -1v-3a1 1 0 0 1 1 -1h3a1 1 0 0 0 1 -1v-3a1 1 0 0 1 1 -1h3a1 1 0 0 0 1 -1V7a1 1 0 0 1 1 -1h4" />
      <motion.g
        initial={false}
        animate={active ? { x: [0, 1.4, 0], y: [0, -1.4, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M5 3h4v4" />
        <path d="M9 3L3 9" />
      </motion.g>
    </svg>
  );
}

/* 68. Stamp — StampIcon */
export function StampIcon({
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
      <path d="M5 22h14" />
      <motion.g
        initial={false}
        animate={active ? { y: [0, 1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.78, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0 -6 0c0 2 1 2 1 3.5V13" />
        <path d="M20 15.5a2.5 2.5 0 0 0 -2.5 -2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1 -1z" />
      </motion.g>
    </svg>
  );
}

/* 69. StarHalf — StarHalfIcon */
export function StarHalfIcon({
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
        d="M12 18.338a2.1 2.1 0 0 0 -.987 .244L6.396 21.01a.53 .53 0 0 1 -.77 -.56l.881 -5.139a2.12 2.12 0 0 0 -.611 -1.879L2.16 9.795a.53 .53 0 0 1 .294 -.906l5.165 -.755a2.12 2.12 0 0 0 1.597 -1.16l2.309 -4.679A.53 .53 0 0 1 12 2"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 70. StarMinus — StarMinusIcon */
export function StarMinusIcon({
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
      <path d="M17.688 14a2.1 2.1 0 0 1 .416 -.568l3.736 -3.638a.53 .53 0 0 0 -.294 -.905l-5.166 -.755a2.1 2.1 0 0 1 -1.595 -1.16l-2.31 -4.68a.53 .53 0 0 0 -.95 .001L9.216 6.974a2.1 2.1 0 0 1 -1.597 1.16l-5.165 .755a.53 .53 0 0 0 -.294 .906l3.736 3.637a2.1 2.1 0 0 1 .611 1.879l-.88 5.139a.53 .53 0 0 0 .769 .56l4.617 -2.428l.027 -.014" />
      <motion.path
        d="M15 18h6"
        initial={false}
        animate={active ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 71. StarOff — StarOffIcon */
export function StarOffIcon({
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
      <path d="M10.344 4.688l1.181 -2.393a.53 .53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166 .756a.53 .53 0 0 1 .294 .904l-3.237 3.152" />
      <path d="M17.945 17.945l.43 2.505a.53 .53 0 0 1 -.771 .56l-4.618 -2.428a2.12 2.12 0 0 0 -1.973 0L6.396 21.01a.53 .53 0 0 1 -.77 -.56l.881 -5.139a2.12 2.12 0 0 0 -.611 -1.879L2.16 9.795a.53 .53 0 0 1 .294 -.906l5.165 -.755a8 8 0 0 0 .4 -.099" />
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 72. StarPlus — StarPlusIcon */
export function StarPlusIcon({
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
      <path d="M11.013 18.582L6.396 21.01a.53 .53 0 0 1 -.77 -.56l.881 -5.139a2.12 2.12 0 0 0 -.611 -1.879L2.16 9.795a.53 .53 0 0 1 .294 -.906l5.165 -.755a2.12 2.12 0 0 0 1.597 -1.16l2.309 -4.679a.53 .53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166 .756a.53 .53 0 0 1 .294 .904L20 11.5" />
      <motion.g
        style={pivot(18, 18)}
        initial={false}
        animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.path
          d="M15 18h6"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M18 15v6"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.g>
    </svg>
  );
}

/* 73. StarX — StarXIcon */
export function StarXIcon({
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
      <path d="M20.063 11.525l1.777 -1.731a.53 .53 0 0 0 -.294 -.905l-5.166 -.755a2.1 2.1 0 0 1 -1.595 -1.16l-2.31 -4.68a.53 .53 0 0 0 -.95 .001L9.216 6.974a2.1 2.1 0 0 1 -1.597 1.16l-5.165 .755a.53 .53 0 0 0 -.294 .906l3.736 3.637a2.1 2.1 0 0 1 .611 1.879l-.88 5.139a.53 .53 0 0 0 .769 .56l4.617 -2.428a2.1 2.1 0 0 1 .987 -.243a2 2 0 0 1 .132 .004" />
      <motion.g
        style={pivot(18, 18)}
        initial={false}
        animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.path
          d="M15.5 15.5l5 5"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M20.5 15.5l-5 5"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.g>
    </svg>
  );
}

/* 74. SteeringWheel — SteeringWheelIcon */
export function SteeringWheelIcon({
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
        animate={active ? { rotate: [0, -24, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.45, 0, 0.55, 1] }}
      >
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="2" />
        <path d="M10.07 11.483L2.341 9.412" />
        <path d="M12 22v-8" />
        <path d="M13.933 11.483l7.728 -2.071" />
      </motion.g>
    </svg>
  );
}

/* 75. StepBack — StepBackIcon */
export function StepBackIcon({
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
      <path d="M21 20V4" />
      <motion.path
        d="M13.971 4.285A2 2 0 0 1 17 6v12a2 2 0 0 1 -3.029 1.715l-9.997 -5.998a2 2 0 0 1 -.003 -3.432z"
        initial={false}
        animate={active ? { x: [0, -2, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.78, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 76. Stethoscope — StethoscopeIcon */
export function StethoscopeIcon({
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
      <path d="M11 2v2" />
      <path d="M5 2v2" />
      <path d="M5 3H4a2 2 0 0 0 -2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0 -2 -2h-1" />
      <path d="M8 15a6 6 0 0 0 12 0v-3" />
      <motion.circle
        cx="20"
        cy="10"
        r="2"
        style={pivot(20, 10)}
        initial={false}
        animate={active ? { scale: [1, 1.18, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 77. Sticker — StickerIcon */
export function StickerIcon({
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
      <path d="M21 9a2.4 2.4 0 0 0 -.706 -1.706l-3.588 -3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0 -2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2 -2z" />
      <path d="M8 13h.01" />
      <path d="M16 13h.01" />
      <motion.path
        d="M15 3v5a1 1 0 0 0 1 1h5"
        style={pivot(18, 6)}
        initial={false}
        animate={active ? { x: [0, -0.7, 0], y: [0, 0.7, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M10 16s.8 1 2 1c1.3 0 2 -1 2 -1"
        style={pivot(12, 16)}
        initial={false}
        animate={active ? { scaleY: [1, 1.35, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 78. StickyNoteCheck — StickyNoteCheckIcon */
export function StickyNoteCheckIcon({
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
      <path d="M21 13V9a2.4 2.4 0 0 0 -.706 -1.706l-3.588 -3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0 -2 2v14a2 2 0 0 0 2 2h6.5" />
      <path d="M15 3v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M15 19l2 2l4 -4"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 79. StickyNote — StickyNoteIcon */
export function StickyNoteIcon({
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
      <path d="M21 9a2.4 2.4 0 0 0 -.706 -1.706l-3.588 -3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0 -2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2 -2z" />
      <motion.path
        d="M15 3v5a1 1 0 0 0 1 1h5"
        style={pivot(18, 6)}
        initial={false}
        animate={active ? { x: [0, -0.8, 0], y: [0, 0.8, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 80. StickyNoteMinus — StickyNoteMinusIcon */
export function StickyNoteMinusIcon({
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
      <path d="M21 14V9a2.4 2.4 0 0 0 -.706 -1.706l-3.588 -3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0 -2 2v14a2 2 0 0 0 2 2h7.35" />
      <path d="M15 3v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M21 18h-6"
        initial={false}
        animate={active ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 81. StickyNoteOff — StickyNoteOffIcon */
export function StickyNoteOffIcon({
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
      <path d="M15 3v5a1 1 0 0 0 1 1h5" />
      <path d="M3.586 3.586A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.414 -.586" />
      <path d="M8.656 3H15a2.4 2.4 0 0 1 1.706 .706l3.588 3.588A2.4 2.4 0 0 1 21 9v6.344" />
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 82. StickyNotePlus — StickyNotePlusIcon */
export function StickyNotePlusIcon({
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
      <path d="M15 3v5a1 1 0 0 0 1 1h5" />
      <path d="M21 12.356V9a2.4 2.4 0 0 0 -.706 -1.706l-3.588 -3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0 -2 2v14a2 2 0 0 0 2 2h7.355" />
      <motion.g
        style={pivot(18, 18)}
        initial={false}
        animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.path
          d="M21 18h-6"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M18 15v6"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.g>
    </svg>
  );
}

/* 83. StickyNotes — StickyNotesIcon */
export function StickyNotesIcon({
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
        animate={active ? { x: [0, 1.2, 0], y: [0, -1.2, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M8 4a2 2 0 0 1 2 -2h6a2.4 2.4 0 0 1 1.706 .706l3.588 3.588A2.4 2.4 0 0 1 22 8v6a2 2 0 0 1 -2 2" />
        <path d="M16 2v5a1 1 0 0 0 1 1h5" />
      </motion.g>
      <path d="M10 8a2.4 2.4 0 0 1 1.706 .706l3.588 3.588A2.4 2.4 0 0 1 16 14v6a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V10a2 2 0 0 1 2 -2z" />
      <path d="M10 8v5a1 1 0 0 0 1 1h5" />
    </svg>
  );
}

/* 84. Stone — StoneIcon */
export function StoneIcon({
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
      <path d="M11.264 2.205A4 4 0 0 0 6.42 4.211l-4 8a4 4 0 0 0 1.359 5.117l6 4a4 4 0 0 0 4.438 0l6 -4a4 4 0 0 0 1.576 -4.592l-2 -6a4 4 0 0 0 -2.53 -2.53z" />
      <motion.path
        d="M11.99 22L14 12l7.822 3.184"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M14 12L8.47 2.302"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 85. StretchHorizontal — StretchHorizontalIcon */
export function StretchHorizontalIcon({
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
      <motion.rect
        width="20"
        height="6"
        x="2"
        y="4"
        rx="2"
        style={pivot(12, 7)}
        initial={false}
        animate={active ? { scaleX: [1, 1.07, 1], y: [0, -0.7, 0] } : { scaleX: 1, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.82, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.rect
        width="20"
        height="6"
        x="2"
        y="14"
        rx="2"
        style={pivot(12, 17)}
        initial={false}
        animate={active ? { scaleX: [1, 1.07, 1], y: [0, 0.7, 0] } : { scaleX: 1, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.82, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 86. StretchVertical — StretchVerticalIcon */
export function StretchVerticalIcon({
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
      <motion.rect
        width="6"
        height="20"
        x="4"
        y="2"
        rx="2"
        style={pivot(7, 12)}
        initial={false}
        animate={active ? { scaleY: [1, 1.07, 1], x: [0, -0.7, 0] } : { scaleY: 1, x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.82, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.rect
        width="6"
        height="20"
        x="14"
        y="2"
        rx="2"
        style={pivot(17, 12)}
        initial={false}
        animate={active ? { scaleY: [1, 1.07, 1], x: [0, 0.7, 0] } : { scaleY: 1, x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.82, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 87. Strikethrough — StrikethroughIcon */
export function StrikethroughIcon({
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
      <path d="M16 4H9a3 3 0 0 0 -2.83 4" />
      <path d="M14 12a4 4 0 0 1 0 8H6" />
      <motion.path
        d="M4 12h16"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.82, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 88. StrokeLineCapButt — StrokeLineCapButtIcon */
export function StrokeLineCapButtIcon({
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
      <path d="M2 4h18a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2H2" />
      <motion.path d="M2 12h2" initial={false} animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.45, 0, 0.55, 1] }} />
      <motion.path d="M8 12h2" initial={false} animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.06, ease: [0.45, 0, 0.55, 1] }} />
      <motion.path d="M14 12h2" initial={false} animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.12, ease: [0.45, 0, 0.55, 1] }} />
      <motion.path d="M20 12h2" initial={false} animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.18, ease: [0.45, 0, 0.55, 1] }} />
    </svg>
  );
}

/* 89. StrokeLineCapRound — StrokeLineCapRoundIcon */
export function StrokeLineCapRoundIcon({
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
      <path d="M2 4h12a8 8 0 0 1 0 16H2" />
      <motion.path d="M2 12h2" initial={false} animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.45, 0, 0.55, 1] }} />
      <motion.path d="M8 12h2" initial={false} animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.08, ease: [0.45, 0, 0.55, 1] }} />
      <motion.path d="M13.99 12H14" initial={false} animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.16, ease: [0.45, 0, 0.55, 1] }} />
    </svg>
  );
}

/* 90. StrokeLineJoinBevel — StrokeLineJoinBevelIcon */
export function StrokeLineJoinBevelIcon({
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
      <path d="M11 21v-2.002" />
      <path d="M5 13H3" />
      <path d="M9 13h1a1 1 0 0 1 1 1v1" />
      <motion.path
        d="M3 3h8.002a2.4 2.4 0 0 1 1.704 .706l7.588 7.588A2.4 2.4 0 0 1 21 12.998V21"
        initial={false}
        animate={active ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.88, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 91. StrokeLineJoinMiter — StrokeLineJoinMiterIcon */
export function StrokeLineJoinMiterIcon({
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
      <path d="M11 21v-2.002" />
      <path d="M5 13H3" />
      <path d="M9 13h1a1 1 0 0 1 1 1v1" />
      <motion.path
        d="M3 3h16a2 2 0 0 1 2 2v16"
        initial={false}
        animate={active ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.88, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 92. StrokeLineJoinRound — StrokeLineJoinRoundIcon */
export function StrokeLineJoinRoundIcon({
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
      <path d="M11 21v-2.002" />
      <path d="M5 13H3" />
      <path d="M9 13h1a1 1 0 0 1 1 1v1" />
      <motion.path
        d="M3 3h8a10 10 0 0 1 10 10v8"
        initial={false}
        animate={active ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.88, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 93. StrokeWidth — StrokeWidthIcon */
export function StrokeWidthIcon({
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
      <path d="M3.25 3h17.5" />
      <motion.rect
        width="18"
        height="4"
        x="3"
        y="7"
        rx="1"
        style={pivot(12, 9)}
        initial={false}
        animate={active ? { scaleY: [1, 1.2, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.rect
        width="18"
        height="6"
        x="3"
        y="15"
        rx="1"
        style={pivot(12, 18)}
        initial={false}
        animate={active ? { scaleY: [1, 1.15, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 94. Subscript — SubscriptIcon */
export function SubscriptIcon({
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
      <path d="M4 5l8 8" />
      <path d="M12 5l-8 8" />
      <motion.path
        d="M20 19h-4c0 -1.5 .44 -2 1.5 -2.5S20 15.33 20 14c0 -.47 -.17 -.93 -.48 -1.29a2.11 2.11 0 0 0 -2.62 -.44c-.42 .24 -.74 .62 -.9 1.07"
        style={pivot(18, 15.64)}
        initial={false}
        animate={active ? { y: [0, 1.2, 0], scale: [1, 1.08, 1] } : { y: 0, scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 95. Summary — SummaryIcon */
export function SummaryIcon({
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
      <path d="M3 4v13a2 2 0 0 0 2 2h16" />
      <path d="M15 4H7" />
      <motion.path d="M7 9h12" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path d="M7 14h7" initial={false} animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: base * 0.72, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }} />
      <motion.path
        d="M18 16l3 3l-3 3"
        initial={false}
        animate={active ? { x: [0, 1.4, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.12, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 96. SunDim — SunDimIcon */
export function SunDimIcon({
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
        cx="12"
        cy="12"
        r="4"
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.g
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { rotate: [0, 45, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.95, ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M12 4h.01" />
        <path d="M20 12h.01" />
        <path d="M12 20h.01" />
        <path d="M4 12h.01" />
        <path d="M17.657 6.343h.01" />
        <path d="M17.657 17.657h.01" />
        <path d="M6.343 17.657h.01" />
        <path d="M6.343 6.343h.01" />
      </motion.g>
    </svg>
  );
}

/* 97. SunSnow — SunSnowIcon */
export function SunSnowIcon({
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
        animate={active ? { opacity: [1, 0.55, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M10 21v-1" />
        <path d="M10 4V3" />
        <path d="M10 9a3 3 0 0 0 0 6" />
        <path d="M2 12h1" />
        <path d="M3.64 18.36l.7 -.7" />
        <path d="M4.34 6.34l-.7 -.7" />
      </motion.g>
      <motion.g
        style={pivot(15, 12)}
        initial={false}
        animate={active ? { rotate: [0, 12, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M14 20l1.25 -2.5L18 18" />
        <path d="M14 4l1.25 2.5L18 6" />
        <path d="M17 21l-3 -6l1.5 -3H22" />
        <path d="M17 3l-3 6l1.5 3" />
        <path d="M20 10l-1.5 2l1.5 2" />
      </motion.g>
    </svg>
  );
}

/* 98. Sunrise — SunriseIcon */
export function SunriseIcon({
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
      <path d="M22 21H2" />
      <path d="M2 17h2" />
      <path d="M20 17h2" />
      <motion.g
        initial={false}
        animate={active ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M12 3v6" />
        <path d="M9 6l3 -3l3 3" />
        <path d="M16 17a4 4 0 0 0 -8 0" />
        <path d="M19.07 9.93l-1.41 1.41" />
        <path d="M4.93 9.93l1.41 1.41" />
      </motion.g>
    </svg>
  );
}

/* 99. Sunset — SunsetIcon */
export function SunsetIcon({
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
      <path d="M22 21H2" />
      <path d="M2 17h2" />
      <path d="M20 17h2" />
      <motion.g
        initial={false}
        animate={active ? { y: [0, 1.4, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M12 9V3" />
        <path d="M15 6l-3 3l-3 -3" />
        <path d="M16 17a4 4 0 0 0 -8 0" />
        <path d="M19.07 9.93l-1.41 1.41" />
        <path d="M4.93 9.93l1.41 1.41" />
      </motion.g>
    </svg>
  );
}

/* 100. Superscript — SuperscriptIcon */
export function SuperscriptIcon({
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
      <path d="M4 19l8 -8" />
      <path d="M12 19l-8 -8" />
      <motion.path
        d="M20 12h-4c0 -1.5 .442 -2 1.5 -2.5S20 8.334 20 7.002c0 -.472 -.17 -.93 -.484 -1.29a2.105 2.105 0 0 0 -2.617 -.436c-.42 .239 -.738 .614 -.899 1.06"
        style={pivot(18, 8.64)}
        initial={false}
        animate={active ? { y: [0, -1.2, 0], scale: [1, 1.08, 1] } : { y: 0, scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

export const ANIMATED_BATCH_4E_ITEMS: AnimatedBatch4EItem[] = [
  { id: "square-letter-f", label: "Square Letter F", componentName: "SquareLetterFIcon", motionSpec: "Letter F strokes pathLength [0.2,1] staggered 0.09×base · frame anchored", category: "Batch 4E", Icon: SquareLetterFIcon },
  { id: "square-letter-g", label: "Square Letter G", componentName: "SquareLetterGIcon", motionSpec: "Letter G pathLength [0.2,1] · frame anchored", category: "Batch 4E", Icon: SquareLetterGIcon },
  { id: "square-letter-h", label: "Square Letter H", componentName: "SquareLetterHIcon", motionSpec: "H stems & crossbar pathLength [0.2,1] staggered · frame anchored", category: "Batch 4E", Icon: SquareLetterHIcon },
  { id: "square-letter-i", label: "Square Letter I", componentName: "SquareLetterIIcon", motionSpec: "Letter I pathLength [0.2,1] · frame anchored", category: "Batch 4E", Icon: SquareLetterIIcon },
  { id: "square-letter-j", label: "Square Letter J", componentName: "SquareLetterJIcon", motionSpec: "Letter J pathLength [0.2,1] · frame anchored", category: "Batch 4E", Icon: SquareLetterJIcon },
  { id: "square-letter-k", label: "Square Letter K", componentName: "SquareLetterKIcon", motionSpec: "K strokes pathLength [0.2,1] staggered · frame anchored", category: "Batch 4E", Icon: SquareLetterKIcon },
  { id: "square-letter-l", label: "Square Letter L", componentName: "SquareLetterLIcon", motionSpec: "Letter L pathLength [0.2,1] · frame anchored", category: "Batch 4E", Icon: SquareLetterLIcon },
  { id: "square-letter-n", label: "Square Letter N", componentName: "SquareLetterNIcon", motionSpec: "Letter N pathLength [0.2,1] · frame anchored", category: "Batch 4E", Icon: SquareLetterNIcon },
  { id: "square-letter-o", label: "Square Letter O", componentName: "SquareLetterOIcon", motionSpec: "Letter O scale [1,1.12,1] at (12,12) · frame anchored", category: "Batch 4E", Icon: SquareLetterOIcon },
  { id: "square-letter-p", label: "Square Letter P", componentName: "SquareLetterPIcon", motionSpec: "Letter P pathLength [0.2,1] · frame anchored", category: "Batch 4E", Icon: SquareLetterPIcon },
  { id: "square-letter-p-off", label: "Square Letter P Off", componentName: "SquareLetterPOffIcon", motionSpec: "Slash pathLength [0.2,1] · frame & P anchored", category: "Batch 4E", Icon: SquareLetterPOffIcon },
  { id: "square-letter-q", label: "Square Letter Q", componentName: "SquareLetterQIcon", motionSpec: "Ring scale [1,1.08,1] · tail pathLength [0.2,1] · frame anchored", category: "Batch 4E", Icon: SquareLetterQIcon },
  { id: "square-letter-r", label: "Square Letter R", componentName: "SquareLetterRIcon", motionSpec: "R strokes pathLength [0.2,1] staggered 0.1×base · frame anchored", category: "Batch 4E", Icon: SquareLetterRIcon },
  { id: "square-letter-s", label: "Square Letter S", componentName: "SquareLetterSIcon", motionSpec: "Letter S pathLength [0.2,1] · frame anchored", category: "Batch 4E", Icon: SquareLetterSIcon },
  { id: "square-letter-u", label: "Square Letter U", componentName: "SquareLetterUIcon", motionSpec: "Letter U pathLength [0.2,1] · frame anchored", category: "Batch 4E", Icon: SquareLetterUIcon },
  { id: "square-letter-v", label: "Square Letter V", componentName: "SquareLetterVIcon", motionSpec: "Letter V pathLength [0.2,1] · frame anchored", category: "Batch 4E", Icon: SquareLetterVIcon },
  { id: "square-letter-w", label: "Square Letter W", componentName: "SquareLetterWIcon", motionSpec: "Letter W pathLength [0.2,1] · frame anchored", category: "Batch 4E", Icon: SquareLetterWIcon },
  { id: "square-letter-x", label: "Square Letter X", componentName: "SquareLetterXIcon", motionSpec: "X diagonals pathLength [0.2,1] staggered 0.09×base · frame anchored", category: "Batch 4E", Icon: SquareLetterXIcon },
  { id: "square-letter-y", label: "Square Letter Y", componentName: "SquareLetterYIcon", motionSpec: "Y strokes pathLength [0.2,1] staggered 0.09×base · frame anchored", category: "Batch 4E", Icon: SquareLetterYIcon },
  { id: "square-letter-z", label: "Square Letter Z", componentName: "SquareLetterZIcon", motionSpec: "Letter Z pathLength [0.2,1] · frame anchored", category: "Batch 4E", Icon: SquareLetterZIcon },
  { id: "square-library", label: "Square Library", componentName: "SquareLibraryIcon", motionSpec: "Books y [0,-1.2,0] staggered · right spine rotate [0,6,0] at (17,17)", category: "Batch 4E", Icon: SquareLibraryIcon },
  { id: "square-menu", label: "Square Menu", componentName: "SquareMenuIcon", motionSpec: "Bars x [0,1.4,0] staggered 0.08×base · frame anchored", category: "Batch 4E", Icon: SquareMenuIcon },
  { id: "square-minus", label: "Square Minus", componentName: "SquareMinusIcon", motionSpec: "Minus bar pathLength [0.25,1] · frame anchored", category: "Batch 4E", Icon: SquareMinusIcon },
  { id: "square-mouse-pointer", label: "Square Mouse Pointer", componentName: "SquareMousePointerIcon", motionSpec: "Pointer x/y [0,-1,0] scale [1,0.94,1] at (12.03,12.03) · frame anchored", category: "Batch 4E", Icon: SquareMousePointerIcon },
  { id: "square-off", label: "Square Off", componentName: "SquareOffIcon", motionSpec: "Slash pathLength [0.2,1] · frame anchored", category: "Batch 4E", Icon: SquareOffIcon },
  { id: "square-padding-bottom", label: "Square Padding Bottom", componentName: "SquarePaddingBottomIcon", motionSpec: "Bottom guide y [0,-1.6,0] · frame anchored", category: "Batch 4E", Icon: SquarePaddingBottomIcon },
  { id: "square-padding-horizontal", label: "Square Padding Horizontal", componentName: "SquarePaddingHorizontalIcon", motionSpec: "Left x [0,1.5,0] · right x [0,-1.5,0] · frame anchored", category: "Batch 4E", Icon: SquarePaddingHorizontalIcon },
  { id: "square-padding", label: "Square Padding", componentName: "SquarePaddingIcon", motionSpec: "Four inset guides move ±1.4px inward · frame anchored", category: "Batch 4E", Icon: SquarePaddingIcon },
  { id: "square-padding-right", label: "Square Padding Right", componentName: "SquarePaddingRightIcon", motionSpec: "Right guide x [0,-1.6,0] · frame anchored", category: "Batch 4E", Icon: SquarePaddingRightIcon },
  { id: "square-padding-top", label: "Square Padding Top", componentName: "SquarePaddingTopIcon", motionSpec: "Top guide y [0,1.6,0] · frame anchored", category: "Batch 4E", Icon: SquarePaddingTopIcon },
  { id: "square-padding-vertical", label: "Square Padding Vertical", componentName: "SquarePaddingVerticalIcon", motionSpec: "Top y [0,1.5,0] · bottom y [0,-1.5,0] · frame anchored", category: "Batch 4E", Icon: SquarePaddingVerticalIcon },
  { id: "square-pause", label: "Square Pause", componentName: "SquarePauseIcon", motionSpec: "Pause bars scaleY [1,0.8,1] staggered 0.08×base · frame anchored", category: "Batch 4E", Icon: SquarePauseIcon },
  { id: "square-pen", label: "Square Pen", componentName: "SquarePenIcon", motionSpec: "Pen rotate [0,-8,0] x/y ±0.7 at nib (8.02,15.98) · frame anchored", category: "Batch 4E", Icon: SquarePenIcon },
  { id: "square-percent", label: "Square Percent", componentName: "SquarePercentIcon", motionSpec: "Slash pathLength [0.2,1] · dots opacity pulse · frame anchored", category: "Batch 4E", Icon: SquarePercentIcon },
  { id: "square-pilcrow", label: "Square Pilcrow", componentName: "SquarePilcrowIcon", motionSpec: "Pilcrow strokes pathLength [0.2,1] staggered · frame anchored", category: "Batch 4E", Icon: SquarePilcrowIcon },
  { id: "square-play", label: "Square Play", componentName: "SquarePlayIcon", motionSpec: "Triangle x [0,1.4,0] scale [1,1.06,1] at (12.26,12) · frame anchored", category: "Batch 4E", Icon: SquarePlayIcon },
  { id: "square-plus-corner", label: "Square Plus Corner", componentName: "SquarePlusCornerIcon", motionSpec: "Plus pathLength [0.2,1] upright at (18,18) · frame anchored", category: "Batch 4E", Icon: SquarePlusCornerIcon },
  { id: "square-plus", label: "Square Plus", componentName: "SquarePlusIcon", motionSpec: "Plus pathLength [0.25,1] upright at (12,12) · frame anchored", category: "Batch 4E", Icon: SquarePlusIcon },
  { id: "square-power", label: "Square Power", componentName: "SquarePowerIcon", motionSpec: "Stem y [0,-1.2,0] · arc scale [1,1.08,1] at (12,12) · frame anchored", category: "Batch 4E", Icon: SquarePowerIcon },
  { id: "square-radical", label: "Square Radical", componentName: "SquareRadicalIcon", motionSpec: "Radical pathLength [0.15,1] · frame anchored", category: "Batch 4E", Icon: SquareRadicalIcon },
  { id: "square-round-corner", label: "Square Round Corner", componentName: "SquareRoundCornerIcon", motionSpec: "Corner arc pathLength [0.2,1] · frame anchored", category: "Batch 4E", Icon: SquareRoundCornerIcon },
  { id: "square-sigma", label: "Square Sigma", componentName: "SquareSigmaIcon", motionSpec: "Sigma pathLength [0.15,1] · frame anchored", category: "Batch 4E", Icon: SquareSigmaIcon },
  { id: "square-slash", label: "Square Slash", componentName: "SquareSlashIcon", motionSpec: "Slash pathLength [0.2,1] · frame anchored", category: "Batch 4E", Icon: SquareSlashIcon },
  { id: "square-sparkles", label: "Square Sparkles", componentName: "SquareSparklesIcon", motionSpec: "Sparkle scale [1,1.12,1] rotate [0,8,0] at (16,8) · inner cross pulses", category: "Batch 4E", Icon: SquareSparklesIcon },
  { id: "square-square", label: "Square Square", componentName: "SquareSquareIcon", motionSpec: "Inner rect scale [1,1.14,1] at (12,12) · outer rect anchored", category: "Batch 4E", Icon: SquareSquareIcon },
  { id: "square-stack", label: "Square Stack", componentName: "SquareStackIcon", motionSpec: "Back layers x/y [0,-1,0] & [0,-1.6,0] staggered · front anchored", category: "Batch 4E", Icon: SquareStackIcon },
  { id: "square-star", label: "Square Star", componentName: "SquareStarIcon", motionSpec: "Star scale [1,1.12,1] rotate [0,6,0] at (12,12.12) · frame anchored", category: "Batch 4E", Icon: SquareStarIcon },
  { id: "square-terminal", label: "Square Terminal", componentName: "SquareTerminalIcon", motionSpec: "Chevron x [0,1.2,0] · cursor opacity [1,0.2,1] · frame anchored", category: "Batch 4E", Icon: SquareTerminalIcon },
  { id: "square-text-align-bottom-center", label: "Square Text Align Bottom Center", componentName: "SquareTextAlignBottomCenterIcon", motionSpec: "Lines scaleX [1,0.82,1] at x=12 staggered · frame anchored", category: "Batch 4E", Icon: SquareTextAlignBottomCenterIcon },
  { id: "square-text-align-bottom-left", label: "Square Text Align Bottom Left", componentName: "SquareTextAlignBottomLeftIcon", motionSpec: "Lines scaleX [1,0.82,1] at x=7 staggered · frame anchored", category: "Batch 4E", Icon: SquareTextAlignBottomLeftIcon },
  { id: "square-text-align-bottom-right", label: "Square Text Align Bottom Right", componentName: "SquareTextAlignBottomRightIcon", motionSpec: "Lines scaleX [1,0.82,1] at x=17 staggered · frame anchored", category: "Batch 4E", Icon: SquareTextAlignBottomRightIcon },
  { id: "square-text-align-middle-center", label: "Square Text Align Middle Center", componentName: "SquareTextAlignMiddleCenterIcon", motionSpec: "Lines scaleX [1,0.82,1] at x=12 staggered · frame anchored", category: "Batch 4E", Icon: SquareTextAlignMiddleCenterIcon },
  { id: "square-text-align-middle-left", label: "Square Text Align Middle Left", componentName: "SquareTextAlignMiddleLeftIcon", motionSpec: "Lines scaleX [1,0.82,1] at x=7 staggered · frame anchored", category: "Batch 4E", Icon: SquareTextAlignMiddleLeftIcon },
  { id: "square-text-align-middle-right", label: "Square Text Align Middle Right", componentName: "SquareTextAlignMiddleRightIcon", motionSpec: "Lines scaleX [1,0.82,1] at x=17 staggered · frame anchored", category: "Batch 4E", Icon: SquareTextAlignMiddleRightIcon },
  { id: "square-text-align-top-center", label: "Square Text Align Top Center", componentName: "SquareTextAlignTopCenterIcon", motionSpec: "Lines scaleX [1,0.82,1] at x=12 staggered · frame anchored", category: "Batch 4E", Icon: SquareTextAlignTopCenterIcon },
  { id: "square-text-align-top-right", label: "Square Text Align Top Right", componentName: "SquareTextAlignTopRightIcon", motionSpec: "Lines scaleX [1,0.82,1] at x=17 staggered · frame anchored", category: "Batch 4E", Icon: SquareTextAlignTopRightIcon },
  { id: "square-user", label: "Square User", componentName: "SquareUserIcon", motionSpec: "Head y [0,-1,0] scale [1,1.06,1] at (12,10) · frame & shoulders anchored", category: "Batch 4E", Icon: SquareUserIcon },
  { id: "square-user-round", label: "Square User Round", componentName: "SquareUserRoundIcon", motionSpec: "Head y [0,-1,0] scale [1,1.06,1] at (12,11) · frame & shoulders anchored", category: "Batch 4E", Icon: SquareUserRoundIcon },
  { id: "square-x", label: "Square X", componentName: "SquareXIcon", motionSpec: "X diagonals pathLength [0.2,1] staggered 0.09×base · frame anchored", category: "Batch 4E", Icon: SquareXIcon },
  { id: "squares-exclude", label: "Squares Exclude", componentName: "SquaresExcludeIcon", motionSpec: "Top-left x/y [0,-1,0] · bottom-right x/y [0,1,0]", category: "Batch 4E", Icon: SquaresExcludeIcon },
  { id: "squares-intersect", label: "Squares Intersect", componentName: "SquaresIntersectIcon", motionSpec: "Intersection scale [1,1.12,1] at (12,12) · dashed borders anchored", category: "Batch 4E", Icon: SquaresIntersectIcon },
  { id: "squares-subtract", label: "Squares Subtract", componentName: "SquaresSubtractIcon", motionSpec: "Main square x/y [0,-1,0] · dashed corners anchored", category: "Batch 4E", Icon: SquaresSubtractIcon },
  { id: "squircle-dashed", label: "Squircle Dashed", componentName: "SquircleDashedIcon", motionSpec: "Dashed squircle rotate [0,45,0] at (12,12)", category: "Batch 4E", Icon: SquircleDashedIcon },
  { id: "squircle", label: "Squircle", componentName: "SquircleIcon", motionSpec: "Squircle scale [1,1.08,1] at (12,12)", category: "Batch 4E", Icon: SquircleIcon },
  { id: "squirrel", label: "Squirrel", componentName: "SquirrelIcon", motionSpec: "Body y [0,-1.4,0] · tail curve scale [1,1.06,1] at (10,14)", category: "Batch 4E", Icon: SquirrelIcon },
  { id: "stairs-arrow-down-left", label: "Stairs Arrow Down Left", componentName: "StairsArrowDownLeftIcon", motionSpec: "Arrow x [0,-1.4,0] y [0,1.4,0] · stairs anchored", category: "Batch 4E", Icon: StairsArrowDownLeftIcon },
  { id: "stairs-arrow-up-right", label: "Stairs Arrow Up Right", componentName: "StairsArrowUpRightIcon", motionSpec: "Arrow x [0,1.4,0] y [0,-1.4,0] · stairs anchored", category: "Batch 4E", Icon: StairsArrowUpRightIcon },
  { id: "stamp", label: "Stamp", componentName: "StampIcon", motionSpec: "Stamp y [0,1.8,0] · baseline anchored", category: "Batch 4E", Icon: StampIcon },
  { id: "star-half", label: "Star Half", componentName: "StarHalfIcon", motionSpec: "Half star pathLength [0.2,1]", category: "Batch 4E", Icon: StarHalfIcon },
  { id: "star-minus", label: "Star Minus", componentName: "StarMinusIcon", motionSpec: "Minus pathLength [0.25,1] · star anchored", category: "Batch 4E", Icon: StarMinusIcon },
  { id: "star-off", label: "Star Off", componentName: "StarOffIcon", motionSpec: "Slash pathLength [0.2,1] · star anchored", category: "Batch 4E", Icon: StarOffIcon },
  { id: "star-plus", label: "Star Plus", componentName: "StarPlusIcon", motionSpec: "Plus pathLength [0.2,1] upright at (18,18) · star anchored", category: "Batch 4E", Icon: StarPlusIcon },
  { id: "star-x", label: "Star X", componentName: "StarXIcon", motionSpec: "X strokes pathLength [0.2,1] upright at (18,18) · star anchored", category: "Batch 4E", Icon: StarXIcon },
  { id: "steering-wheel", label: "Steering Wheel", componentName: "SteeringWheelIcon", motionSpec: "Wheel rotate [0,-24,0] at (12,12)", category: "Batch 4E", Icon: SteeringWheelIcon },
  { id: "step-back", label: "Step Back", componentName: "StepBackIcon", motionSpec: "Triangle x [0,-2,0] · bar anchored", category: "Batch 4E", Icon: StepBackIcon },
  { id: "stethoscope", label: "Stethoscope", componentName: "StethoscopeIcon", motionSpec: "Chestpiece scale [1,1.18,1] at (20,10) · tubing anchored", category: "Batch 4E", Icon: StethoscopeIcon },
  { id: "sticker", label: "Sticker", componentName: "StickerIcon", motionSpec: "Fold x/y [0,-0.8,0]/[0,0.8,0] · smile scaleY [1,1.25,1]", category: "Batch 4E", Icon: StickerIcon },
  { id: "sticky-note-check", label: "Sticky Note Check", componentName: "StickyNoteCheckIcon", motionSpec: "Check pathLength [0.2,1] · note & fold anchored", category: "Batch 4E", Icon: StickyNoteCheckIcon },
  { id: "sticky-note", label: "Sticky Note", componentName: "StickyNoteIcon", motionSpec: "Corner fold x/y [0,-0.8,0]/[0,0.8,0] · note anchored", category: "Batch 4E", Icon: StickyNoteIcon },
  { id: "sticky-note-minus", label: "Sticky Note Minus", componentName: "StickyNoteMinusIcon", motionSpec: "Minus pathLength [0.25,1] · note & fold anchored", category: "Batch 4E", Icon: StickyNoteMinusIcon },
  { id: "sticky-note-off", label: "Sticky Note Off", componentName: "StickyNoteOffIcon", motionSpec: "Slash pathLength [0.2,1] · note anchored", category: "Batch 4E", Icon: StickyNoteOffIcon },
  { id: "sticky-note-plus", label: "Sticky Note Plus", componentName: "StickyNotePlusIcon", motionSpec: "Plus pathLength [0.2,1] upright at (18,18) · note anchored", category: "Batch 4E", Icon: StickyNotePlusIcon },
  { id: "sticky-notes", label: "Sticky Notes", componentName: "StickyNotesIcon", motionSpec: "Back note x/y [0,1.2,0]/[0,-1.2,0] · front note anchored", category: "Batch 4E", Icon: StickyNotesIcon },
  { id: "stone", label: "Stone", componentName: "StoneIcon", motionSpec: "Facet lines pathLength [0.2,1] staggered · outline anchored", category: "Batch 4E", Icon: StoneIcon },
  { id: "stretch-horizontal", label: "Stretch Horizontal", componentName: "StretchHorizontalIcon", motionSpec: "Bars scaleX [1,1.08,1] at x=12 staggered", category: "Batch 4E", Icon: StretchHorizontalIcon },
  { id: "stretch-vertical", label: "Stretch Vertical", componentName: "StretchVerticalIcon", motionSpec: "Bars scaleY [1,1.07,1] x ±0.7 staggered", category: "Batch 4E", Icon: StretchVerticalIcon },
  { id: "strikethrough", label: "Strikethrough", componentName: "StrikethroughIcon", motionSpec: "Strike pathLength [0.15,1] · letter anchored", category: "Batch 4E", Icon: StrikethroughIcon },
  { id: "stroke-line-cap-butt", label: "Stroke Line Cap Butt", componentName: "StrokeLineCapButtIcon", motionSpec: "Centerline dashes opacity pulse staggered · cap anchored", category: "Batch 4E", Icon: StrokeLineCapButtIcon },
  { id: "stroke-line-cap-round", label: "Stroke Line Cap Round", componentName: "StrokeLineCapRoundIcon", motionSpec: "Centerline dashes opacity pulse staggered · cap anchored", category: "Batch 4E", Icon: StrokeLineCapRoundIcon },
  { id: "stroke-line-join-bevel", label: "Stroke Line Join Bevel", componentName: "StrokeLineJoinBevelIcon", motionSpec: "Outer bevel pathLength [0.25,1] · inner guides anchored", category: "Batch 4E", Icon: StrokeLineJoinBevelIcon },
  { id: "stroke-line-join-miter", label: "Stroke Line Join Miter", componentName: "StrokeLineJoinMiterIcon", motionSpec: "Outer miter pathLength [0.25,1] · inner guides anchored", category: "Batch 4E", Icon: StrokeLineJoinMiterIcon },
  { id: "stroke-line-join-round", label: "Stroke Line Join Round", componentName: "StrokeLineJoinRoundIcon", motionSpec: "Outer round pathLength [0.25,1] · inner guides anchored", category: "Batch 4E", Icon: StrokeLineJoinRoundIcon },
  { id: "stroke-width", label: "Stroke Width", componentName: "StrokeWidthIcon", motionSpec: "Bars scaleY [1,1.18,1] staggered · top rule anchored", category: "Batch 4E", Icon: StrokeWidthIcon },
  { id: "subscript", label: "Subscript", componentName: "SubscriptIcon", motionSpec: "Subscript y [0,1.2,0] scale [1,1.08,1] at (18,15.64) · X anchored", category: "Batch 4E", Icon: SubscriptIcon },
  { id: "summary", label: "Summary", componentName: "SummaryIcon", motionSpec: "Lines draw staggered · arrow x [0,1.4,0] · frame anchored", category: "Batch 4E", Icon: SummaryIcon },
  { id: "sun-dim", label: "Sun Dim", componentName: "SunDimIcon", motionSpec: "Dot rays rotate [0,45,0] at (12,12) · core scale [1,1.06,1]", category: "Batch 4E", Icon: SunDimIcon },
  { id: "sun-snow", label: "Sun Snow", componentName: "SunSnowIcon", motionSpec: "Snowflake rotate [0,18,0] · sun rays opacity pulse", category: "Batch 4E", Icon: SunSnowIcon },
  { id: "sunrise", label: "Sunrise", componentName: "SunriseIcon", motionSpec: "Sun & arrow y [0,-1.6,0] · horizon anchored", category: "Batch 4E", Icon: SunriseIcon },
  { id: "sunset", label: "Sunset", componentName: "SunsetIcon", motionSpec: "Sun & arrow y [0,1.4,0] · horizon anchored", category: "Batch 4E", Icon: SunsetIcon },
  { id: "superscript", label: "Superscript", componentName: "SuperscriptIcon", motionSpec: "Superscript y [0,-1.2,0] scale [1,1.08,1] at (18,8.64) · X anchored", category: "Batch 4E", Icon: SuperscriptIcon },
];
