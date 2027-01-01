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

export interface AnimatedBatch4DItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 4D";
  Icon: (props: AnimatedIconProps) => ReactElement;
}

/* 1. Shirt — ShirtIcon */
export function ShirtIcon({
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
        d="M20.38 3.46L16 2a4 4 0 0 1 -8 0L3.62 3.46a2 2 0 0 0 -1.34 2.23l.58 3.47a1 1 0 0 0 .99 .84H6v10c0 1.1 .9 2 2 2h8a2 2 0 0 0 2 -2V10h2.15a1 1 0 0 0 .99 -.84l.58 -3.47a2 2 0 0 0 -1.34 -2.23"
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { y: [0, -1.2, 0], scale: [1, 1.04, 1] } : { y: 0, scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 2. ShoppingBasket — ShoppingBasketIcon */
export function ShoppingBasketIcon({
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
        animate={active ? { y: [0, -1.2, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M19 11l-4 -7" />
        <path d="M5 11l4 -7" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active ? { y: [0, 0.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M2 11h20" />
        <path d="M3.5 11l1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2 -1.6l1.7 -7.4" />
        <path d="M4.5 15.5h15" />
        <path d="M9 11l1 9" />
        <path d="M15 11l-1 9" />
      </motion.g>
    </svg>
  );
}

/* 3. ShoppingCartMinus — ShoppingCartMinusIcon */
export function ShoppingCartMinusIcon({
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
        animate={active ? { x: [0, 1.2, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M2.05 2.05l1.099 -.028a1 1 0 0 1 1.008 .815l2.69 14.347A1 1 0 0 0 7.83 18H18" />
        <path d="M4.564 5H12" />
        <path d="M6.25 14h12.712a2 2 0 0 0 1.991 -1.57l.514 -3.113" />
        <circle cx="18" cy="20" r="2" />
        <circle cx="8" cy="20" r="2" />
      </motion.g>
      <motion.path
        d="M16 5h6"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 4. ShoppingCartPlus — ShoppingCartPlusIcon */
export function ShoppingCartPlusIcon({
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
        animate={active ? { x: [0, 1.2, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M2.05 2.05l1.099 -.028a1 1 0 0 1 1.008 .815l2.69 14.347A1 1 0 0 0 7.83 18H18" />
        <path d="M4.564 5H12" />
        <path d="M6.25 14h12.712a2 2 0 0 0 1.991 -1.57l.172 -1.041" />
        <circle cx="18" cy="20" r="2" />
        <circle cx="8" cy="20" r="2" />
      </motion.g>
      <motion.g
        style={pivot(19, 5)}
        initial={false}
        animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.path
          d="M16 5h6"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M19 2v6"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.g>
    </svg>
  );
}

/* 5. Shovel — ShovelIcon */
export function ShovelIcon({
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
        animate={active ? { x: [0, -1.2, 0], y: [0, 1.2, 0], rotate: [0, -8, 0] } : { x: 0, y: 0, rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M21.56 4.56a1.5 1.5 0 0 1 0 2.122l-.47 .47a3 3 0 0 1 -4.212 -.03a3 3 0 0 1 0 -4.243l.44 -.44a1.5 1.5 0 0 1 2.121 0z" />
        <path d="M3 22a1 1 0 0 1 -1 -1v-3.586a1 1 0 0 1 .293 -.707l3.355 -3.355a1.205 1.205 0 0 1 1.704 0l3.296 3.296a1.205 1.205 0 0 1 0 1.704l-3.355 3.355a1 1 0 0 1 -.707 .293z" />
        <path d="M9 15l7.879 -7.878" />
      </motion.g>
    </svg>
  );
}

/* 6. Shredder — ShredderIcon */
export function ShredderIcon({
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
        animate={active ? { y: [0, 1.2, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M4 13V4a2 2 0 0 1 2 -2h8a2.4 2.4 0 0 1 1.706 .706l3.588 3.588A2.4 2.4 0 0 1 20 8v5" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      </motion.g>
      <path d="M2 13h20" />
      <motion.path
        d="M6 20v-3"
        initial={false}
        animate={active ? { y: [0, 1.6, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M10 22v-5"
        initial={false}
        animate={active ? { y: [0, 1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.08, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M14 19v-2"
        initial={false}
        animate={active ? { y: [0, 1.6, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.14, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M18 20v-3"
        initial={false}
        animate={active ? { y: [0, 1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.2, ease: [0.45, 0, 0.55, 1] }}
      />
    </svg>
  );
}

/* 7. Shrimp — ShrimpIcon */
export function ShrimpIcon({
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
        style={pivot(11, 12)}
        initial={false}
        animate={active ? { rotate: [0, -6, 4, 0], y: [0, -0.8, 0] } : { rotate: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 1.0, times: [0, 0.35, 0.72, 1], ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M10 2a3.28 3.28 0 0 0 3.227 1.798l6.17 -.561A1 1 0 1 1 19.614 8H8.5a6.44 6.44 0 0 0 -5.63 9.75A6.5 6.5 0 0 0 8.5 21c1.38 0 2 -.5 2.5 -1" />
        <path d="M10 8a8.5 8.5 0 0 0 0 8" />
        <path d="M11 22c-.5 -.5 -1.12 -1 -2.5 -1a1 1 0 0 1 0 -5H12a7 7 0 0 0 7 -7V8" />
        <path d="M13 12h.01" />
        <path d="M8 16c-2 0 -4.5 -4 -4 -6" />
      </motion.g>
    </svg>
  );
}

/* 8. ShrimpOff — ShrimpOffIcon */
export function ShrimpOffIcon({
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
      <path d="M10 2a3.28 3.28 0 0 0 3.227 1.798l6.17 -.561A1 1 0 1 1 19.614 8H13.5" />
      <path d="M11 20c-.5 .5 -1.12 1 -2.5 1a1 1 0 0 1 0 -5H12a7 7 0 0 0 3.283 -.817" />
      <path d="M11 22c-.5 -.5 -1.12 -1 -2.5 -1a6.5 6.5 0 0 1 -5.63 -3.25a6.44 6.44 0 0 1 5.236 -9.744" />
      <path d="M18.04 12.54A7 7 0 0 0 19 9V8" />
      <path d="M8 16c-2 0 -4.5 -4 -4 -6" />
      <path d="M9.43 9.33A8.5 8.5 0 0 0 10 16" />
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 9. Shrub — ShrubIcon */
export function ShrubIcon({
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
      <path d="M12 22v-5.172a2 2 0 0 0 -.586 -1.414L9.5 13.5" />
      <path d="M14.5 14.5L12 17" />
      <motion.path
        d="M17 8.8A6 6 0 0 1 13.8 20H10A6.5 6.5 0 0 1 7 8a5 5 0 0 1 10 0z"
        style={pivot(12, 20)}
        initial={false}
        animate={active ? { rotate: [0, -4.5, 3, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 1.05, times: [0, 0.35, 0.72, 1], ease: [0.45, 0, 0.55, 1] }}
      />
    </svg>
  );
}

/* 10. Shuttlecock — ShuttlecockIcon */
export function ShuttlecockIcon({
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
        animate={active ? { x: [0, 1.5, 0], y: [0, -1.6, 0], rotate: [0, 5, 0] } : { x: 0, y: 0, rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M12 18l-6 -6l-2.796 2.796a1 1 0 0 0 6 6z" />
        <path d="M19 10l2.316 .772a1 1 0 0 1 .684 .949v2.535a1 1 0 0 1 -.713 .958L12 18" />
        <path d="M3.204 14.796l6 6" />
        <path d="M6 12l2.786 -9.287A1 1 0 0 1 9.744 2h2.535a1 1 0 0 1 .949 .684L14 5" />
        <path d="M8 14l6 -9h4a1 1 0 0 1 1 1v4l-9 6" />
      </motion.g>
    </svg>
  );
}

/* 11. Sigma — SigmaIcon */
export function SigmaIcon({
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
        d="M18 7V5a1 1 0 0 0 -1 -1H6.5a.5 .5 0 0 0 -.4 .8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5 .5 0 0 0 .4 .8H17a1 1 0 0 0 1 -1v-2"
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { pathLength: [0.15, 1], scale: [1, 1.04, 1] } : { pathLength: 1, scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.95, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 12. SignalLow — SignalLowIcon */
export function SignalLowIcon({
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
        d="M2 20h.01"
        style={pivot(2, 20)}
        initial={false}
        animate={active ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.55, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M7 20v-4"
        style={pivot(7, 20)}
        initial={false}
        animate={active ? { scaleY: [0.25, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 13. Signal — SignalIcon */
export function SignalIcon({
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
        d="M2 20h.01"
        style={pivot(2, 20)}
        initial={false}
        animate={active ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.5, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M7 20v-4"
        style={pivot(7, 20)}
        initial={false}
        animate={active ? { scaleY: [0.2, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.06, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M12 20v-8"
        style={pivot(12, 20)}
        initial={false}
        animate={active ? { scaleY: [0.2, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.12, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M17 20V8"
        style={pivot(17, 20)}
        initial={false}
        animate={active ? { scaleY: [0.2, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.18, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M22 4v16"
        style={pivot(22, 20)}
        initial={false}
        animate={active ? { scaleY: [0.2, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.24, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 14. SignalMedium — SignalMediumIcon */
export function SignalMediumIcon({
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
        d="M2 20h.01"
        style={pivot(2, 20)}
        initial={false}
        animate={active ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.55, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M7 20v-4"
        style={pivot(7, 20)}
        initial={false}
        animate={active ? { scaleY: [0.2, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M12 20v-8"
        style={pivot(12, 20)}
        initial={false}
        animate={active ? { scaleY: [0.2, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.16, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 15. SignalZero — SignalZeroIcon */
export function SignalZeroIcon({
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
        d="M2 20h.01"
        style={pivot(2, 20)}
        initial={false}
        animate={active ? { scale: [1, 1.4, 1], opacity: [1, 0.35, 1] } : { scale: 1, opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.45, 0, 0.55, 1] }}
      />
    </svg>
  );
}

/* 16. Signature — SignatureIcon */
export function SignatureIcon({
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
      <path d="M3 21h18" />
      <motion.path
        d="M21 17l-2.156 -1.868A.5 .5 0 0 0 18 15.5v.5a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1c0 -2.545 -3.991 -3.97 -8.5 -4a1 1 0 0 0 0 5c4.153 0 4.745 -11.295 5.708 -13.5a2.5 2.5 0 1 1 3.31 3.284"
        initial={false}
        animate={active ? { pathLength: [0.08, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 1.15, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 17. SignpostBig — SignpostBigIcon */
export function SignpostBigIcon({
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
      <path d="M10 22V4a2 2 0 1 1 4 0v18" />
      <path d="M8 22h8" />
      <motion.path
        d="M10 9H4L2 7l2 -2h6"
        initial={false}
        animate={active ? { x: [0, -1.2, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M14 5h6l2 2l-2 2h-6"
        initial={false}
        animate={active ? { x: [0, 1.2, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 18. Siren — SirenIcon */
export function SirenIcon({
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
      <path d="M7 18v-6a5 5 0 1 1 10 0v6" />
      <path d="M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1 -1v-1a2 2 0 0 0 -2 -2H7a2 2 0 0 0 -2 2z" />
      <path d="M12 12v6" />
      <motion.g
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1], scale: [1, 1.06, 1] } : { opacity: 1, scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M21 12h1" />
        <path d="M18.5 4.5L18 5" />
        <path d="M2 12h1" />
        <path d="M12 2v1" />
        <path d="M4.929 4.929l.707 .707" />
      </motion.g>
    </svg>
  );
}

/* 19. SirenOff — SirenOffIcon */
export function SirenOffIcon({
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
      <path d="M12 12v6" />
      <path d="M12 2v1" />
      <path d="M12.707 7.05a5 5 0 0 1 4.243 4.243" />
      <path d="M17 17v1H7a2 2 0 0 0 -2 2v1a1 1 0 0 0 1 1h12a1 1 0 0 0 1 -1v-1a2 2 0 0 0 -2 -2" />
      <path d="M18.5 4.5L18 5" />
      <path d="M2 12h1" />
      <path d="M21 12h1" />
      <path d="M7 18v-6a5 5 0 0 1 1.464 -3.536" />
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 20. Skull — SkullIcon */
export function SkullIcon({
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
        style={pivot(12, 13)}
        initial={false}
        animate={active ? { rotate: [0, -5, 4, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.95, times: [0, 0.35, 0.72, 1], ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M15 22a1 1 0 0 0 1 -1v-1a2 2 0 0 0 1.56 -3.25a8 8 0 1 0 -11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z" />
        <path d="M12.5 17l-.5 -1l-.5 1z" />
        <motion.circle
          cx="9"
          cy="12"
          r="1"
          style={pivot(9, 12)}
          initial={false}
          animate={active ? { scaleY: [1, 0.3, 1] } : { scaleY: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.45, 0, 0.55, 1] }}
        />
        <motion.circle
          cx="15"
          cy="12"
          r="1"
          style={pivot(15, 12)}
          initial={false}
          animate={active ? { scaleY: [1, 0.3, 1] } : { scaleY: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.45, 0, 0.55, 1] }}
        />
      </motion.g>
    </svg>
  );
}

/* 21. Slash — SlashIcon */
export function SlashIcon({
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
        d="M22 2L2 22"
        initial={false}
        animate={active ? { pathLength: [0.08, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 22. Slice — SliceIcon */
export function SliceIcon({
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
        d="M11 16.586V19a1 1 0 0 1 -1 1H2L18.37 3.63a1 1 0 1 1 3 3l-9.663 9.663a1 1 0 0 1 -1.414 0L8 14"
        style={pivot(16, 8)}
        initial={false}
        animate={active ? { rotate: [0, -10, 3, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, times: [0, 0.4, 0.75, 1], ease: [0.45, 0, 0.55, 1] }}
      />
    </svg>
  );
}

/* 23. SmartphoneCharging — SmartphoneChargingIcon */
export function SmartphoneChargingIcon({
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
      <rect width="12" height="20" x="6" y="2" rx="2" ry="2" />
      <motion.path
        d="M12.667 8L10 12h4l-2.667 4"
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { pathLength: [0.15, 1], scale: [1, 1.12, 1] } : { pathLength: 1, scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 24. Smartphone — SmartphoneIcon */
export function SmartphoneIcon({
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
        animate={active ? { rotate: [0, -4, 4, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, times: [0, 0.35, 0.7, 1], ease: [0.45, 0, 0.55, 1] }}
      >
        <rect width="12" height="20" x="6" y="2" rx="2" ry="2" />
        <motion.path
          d="M12 18h.01"
          style={pivot(12, 18)}
          initial={false}
          animate={active ? { scale: [1, 1.35, 1] } : { scale: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.g>
    </svg>
  );
}

/* 25. SmartphoneNfc — SmartphoneNfcIcon */
export function SmartphoneNfcIcon({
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
      <rect width="7" height="12" x="2" y="6" rx="2" />
      <motion.path
        d="M13 8.32a7.43 7.43 0 0 1 0 7.36"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1], x: [0, 0.7, 0] } : { opacity: 1, x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.7, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M16.46 6.21a11.76 11.76 0 0 1 0 11.58"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1], x: [0, 0.7, 0] } : { opacity: 1, x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.1, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M19.91 4.1a15.91 15.91 0 0 1 .01 15.8"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1], x: [0, 0.7, 0] } : { opacity: 1, x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.2, ease: [0.45, 0, 0.55, 1] }}
      />
    </svg>
  );
}

/* 26. SmartphoneUserRound — SmartphoneUserRoundIcon */
export function SmartphoneUserRoundIcon({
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
      <path d="M9 22H6a2 2 0 0 1 -2 -2V4a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v4" />
      <path d="M10 18h.01" />
      <motion.circle
        cx="17"
        cy="15"
        r="3"
        style={pivot(17, 15)}
        initial={false}
        animate={active ? { y: [0, -1, 0], scale: [1, 1.08, 1] } : { y: 0, scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M21 22a4 4 0 0 0 -8 0"
        initial={false}
        animate={active ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 27. SoapDispenserDroplet — SoapDispenserDropletIcon */
export function SoapDispenserDropletIcon({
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
      <path d="M9.607 21H6a2 2 0 0 1 -2 -2v-7a2 2 0 0 1 2 -2h7V7a1 1 0 0 0 -1 -1H9a1 1 0 0 0 -1 1v3" />
      <motion.g
        initial={false}
        animate={active ? { y: [0, 1.4, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M10.5 2v4" />
        <path d="M14 2H7a2 2 0 0 0 -2 2" />
      </motion.g>
      <motion.path
        d="M19.29 14.76A6.67 6.67 0 0 1 17 11a6.6 6.6 0 0 1 -2.29 3.76c-1.15 .92 -1.71 2.04 -1.71 3.19c0 2.22 1.8 4.05 4 4.05s4 -1.83 4 -4.05c0 -1.16 -.57 -2.26 -1.71 -3.19"
        style={pivot(17, 16.5)}
        initial={false}
        animate={active ? { y: [0, 1, 0], scale: [1, 1.07, 1] } : { y: 0, scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 28. Sofa — SofaIcon */
export function SofaIcon({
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
      <path d="M4 18v2" />
      <path d="M20 18v2" />
      <motion.g
        initial={false}
        animate={active ? { y: [0, 0.9, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M20 9V6a2 2 0 0 0 -2 -2H6a2 2 0 0 0 -2 2v3" />
        <path d="M12 4v9" />
      </motion.g>
      <path d="M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2 -2v-5a2 2 0 0 0 -4 0v1.5a.5 .5 0 0 1 -.5 .5h-11a.5 .5 0 0 1 -.5 -.5V11a2 2 0 0 0 -4 0z" />
    </svg>
  );
}

/* 29. SolarPanel — SolarPanelIcon */
export function SolarPanelIcon({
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
      <path d="M6.245 15.04A2 2 0 0 1 8 14h12a1 1 0 0 1 .864 1.505l-3.11 5.457A2 2 0 0 1 16 22H4a1 1 0 0 1 -.863 -1.506z" />
      <path d="M14.28 14l-4.56 8" />
      <path d="M21 22l-1.558 -4H4.558" />
      <motion.g
        style={pivot(5, 4)}
        initial={false}
        animate={active ? { opacity: [1, 0.35, 1], scale: [1, 1.08, 1] } : { opacity: 1, scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.45, 0, 0.55, 1] }}
      >
        <path d="M7 2a4 4 0 0 1 -4 4" />
        <path d="M11 2h2" />
        <path d="M3 10v2" />
        <path d="M8.66 7.66l1.41 1.41" />
      </motion.g>
    </svg>
  );
}

/* 30. Soup — SoupIcon */
export function SoupIcon({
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
      <path d="M4 12a1 1 0 0 0 -.99 1.133A9 9 0 0 0 12 21a9 9 0 0 0 8.99 -7.867A1 1 0 0 0 20 12z" />
      <path d="M19.5 12L22 6" />
      <path d="M7 21h10" />
      <motion.path
        d="M6.252 3c.268 .1 .794 .53 .745 1.36c-.06 .83 -.923 1.2 -.993 2.02c-.05 .78 .338 1.24 .735 1.62"
        initial={false}
        animate={active ? { y: [0, -1.4, 0], opacity: [1, 0.45, 1] } : { y: 0, opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M11.248 3c.273 .1 .808 .53 .747 1.36c-.05 .83 -.938 1.2 -.989 2.02c-.06 .78 .333 1.24 .727 1.62"
        initial={false}
        animate={active ? { y: [0, -1.4, 0], opacity: [1, 0.45, 1] } : { y: 0, opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, delay: base * 0.12, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M16.252 3c.268 .1 .794 .53 .745 1.36c-.06 .83 -.923 1.2 -.993 2.02c-.05 .78 .338 1.24 .725 1.62"
        initial={false}
        animate={active ? { y: [0, -1.4, 0], opacity: [1, 0.45, 1] } : { y: 0, opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, delay: base * 0.24, ease: [0.45, 0, 0.55, 1] }}
      />
    </svg>
  );
}

/* 31. Space — SpaceIcon */
export function SpaceIcon({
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
        d="M22 17v1c0 .5 -.5 1 -1 1H3c-.5 0 -1 -.5 -1 -1v-1"
        style={pivot(12, 18)}
        initial={false}
        animate={active ? { scaleX: [1, 0.9, 1], y: [0, 0.8, 0] } : { scaleX: 1, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 32. Spade — SpadeIcon */
export function SpadeIcon({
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
      <path d="M12 18v4" />
      <motion.path
        d="M2 14.499a5.5 5.5 0 0 0 9.591 3.675a.6 .6 0 0 1 .818 .001A5.5 5.5 0 0 0 22 14.5c0 -2.29 -1.5 -4 -3 -5.5l-5.492 -5.312a2 2 0 0 0 -3 -.02L5 8.999c-1.5 1.5 -3 3.2 -3 5.5"
        style={pivot(12, 11)}
        initial={false}
        animate={active ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 33. Speech — SpeechIcon */
export function SpeechIcon({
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
      <path d="M8.8 20v-4.1l1.9 .2a2.3 2.3 0 0 0 2.164 -2.1V8.3A5.37 5.37 0 0 0 2 8.25c0 2.8 .656 3.054 1 4.55a5.8 5.8 0 0 1 .029 2.758L2 20" />
      <motion.path
        d="M17 15a3.5 3.5 0 0 0 -.025 -4.975"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1], x: [0, 0.8, 0] } : { opacity: 1, x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.7, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M19.8 17.8a7.5 7.5 0 0 0 .003 -10.603"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1], x: [0, 0.8, 0] } : { opacity: 1, x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.14, ease: [0.45, 0, 0.55, 1] }}
      />
    </svg>
  );
}

/* 34. SpellCheck2 — SpellCheck2Icon */
export function SpellCheck2Icon({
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
      <path d="M6 16l6 -12l6 12" />
      <path d="M8 12h8" />
      <motion.path
        d="M4 21c1.1 0 1.1 -1 2.3 -1s1.1 1 2.3 1c1.1 0 1.1 -1 2.3 -1c1.1 0 1.1 1 2.3 1c1.1 0 1.1 -1 2.3 -1c1.1 0 1.1 1 2.3 1c1.1 0 1.1 -1 2.3 -1"
        initial={false}
        animate={active ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 35. SpellCheck — SpellCheckIcon */
export function SpellCheckIcon({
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
      <path d="M4 16l6 -12l5.115 10.23" />
      <path d="M6 12h8" />
      <motion.path
        d="M20 15l-5.5 5.5L12 18"
        initial={false}
        animate={active ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 36. Spline — SplineIcon */
export function SplineIcon({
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
        d="M5 17A12 12 0 0 1 17 5"
        initial={false}
        animate={active ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        cx="5"
        cy="19"
        r="2"
        style={pivot(5, 19)}
        initial={false}
        animate={active ? { scale: [1, 1.2, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        cx="19"
        cy="5"
        r="2"
        style={pivot(19, 5)}
        initial={false}
        animate={active ? { scale: [1, 1.2, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.14, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 37. SplinePointer — SplinePointerIcon */
export function SplinePointerIcon({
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
        d="M5 17A12 12 0 0 1 17 5"
        initial={false}
        animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
      <circle cx="19" cy="5" r="2" />
      <circle cx="5" cy="19" r="2" />
      <motion.path
        d="M12.034 12.681a.498 .498 0 0 1 .647 -.647l9 3.5a.5 .5 0 0 1 -.033 .943l-3.444 1.068a1 1 0 0 0 -.66 .66l-1.067 3.443a.5 .5 0 0 1 -.943 .033z"
        initial={false}
        animate={active ? { x: [0, -1.2, 0], y: [0, -1.2, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 38. Spool — SpoolIcon */
export function SpoolIcon({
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
        d="M17 13.44L4.442 17.082A2 2 0 0 0 4.982 21H19a2 2 0 0 0 .558 -3.921l-1.115 -.32A2 2 0 0 1 17 14.837V7.66"
        initial={false}
        animate={active ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M7 10.56l12.558 -3.642A2 2 0 0 0 19.018 3H5a2 2 0 0 0 -.558 3.921l1.115 .32A2 2 0 0 1 7 9.163v7.178"
        initial={false}
        animate={active ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 39. SportShoe — SportShoeIcon */
export function SportShoeIcon({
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
        animate={active ? { x: [0, 1.4, 0], rotate: [0, -6, 0] } : { x: 0, rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M15 10.42l4.8 -5.07" />
        <path d="M19 18h3" />
        <path d="M9.5 22L21.414 9.415A2 2 0 0 0 21.2 6.4l-5.61 -4.208A1 1 0 0 0 14 3v2a2 2 0 0 1 -1.394 1.906L8.677 8.053A1 1 0 0 0 8 9c-.155 6.393 -2.082 9 -4 9a2 2 0 0 0 0 4h14" />
      </motion.g>
    </svg>
  );
}

/* 40. SprayCan — SprayCanIcon */
export function SprayCanIcon({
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
      <path d="M12 19l8 -3" />
      <path d="M14 6h-2" />
      <path d="M18 8.172V5a1 1 0 0 0 -1 -1h-2a1 1 0 0 0 -1 1v3.172" />
      <path d="M20 11l-8 3" />
      <path d="M20 20a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2v-9a3 3 0 0 1 3 -3h2a3 3 0 0 1 3 3z" />
      <motion.g
        initial={false}
        animate={active ? { x: [0, -1.2, 0], opacity: [1, 0.35, 1] } : { x: 0, opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M8 4h.01" />
        <path d="M8 8h.01" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active ? { x: [0, -1.6, 0], opacity: [1, 0.25, 1] } : { x: 0, opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, delay: base * 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M4 2h.01" />
        <path d="M4 6h.01" />
        <path d="M4 10h.01" />
      </motion.g>
    </svg>
  );
}

/* 41. Sprout — SproutIcon */
export function SproutIcon({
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
      <path d="M5 21h14" />
      <motion.path
        d="M14 9.536V7a4 4 0 0 1 4 -4h1.5a.5 .5 0 0 1 .5 .5V5a4 4 0 0 1 -4 4a4 4 0 0 0 -4 4c0 2 1 3 1 5a5 5 0 0 1 -1 3"
        style={pivot(12, 21)}
        initial={false}
        animate={active ? { rotate: [0, 5, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M4 9a5 5 0 0 1 8 4a5 5 0 0 1 -8 -4"
        style={pivot(12, 13)}
        initial={false}
        animate={active ? { rotate: [0, -7, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.9, delay: base * 0.08, ease: [0.45, 0, 0.55, 1] }}
      />
    </svg>
  );
}

/* 42. SquareActivity — SquareActivityIcon */
export function SquareActivityIcon({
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
        d="M17 12h-2l-2 5l-2 -10l-2 5H7"
        initial={false}
        animate={active ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.95, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 43. SquareArrowDownEnter — SquareArrowDownEnterIcon */
export function SquareArrowDownEnterIcon({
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
      <path d="M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2H5a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2h3" />
      <motion.g
        initial={false}
        animate={active ? { y: [0, 1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M12 3v10" />
        <path d="M8 9l4 4l4 -4" />
      </motion.g>
    </svg>
  );
}

/* 44. SquareArrowDownExit — SquareArrowDownExitIcon */
export function SquareArrowDownExitIcon({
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
      <path d="M17.67 21H19a2 2 0 0 0 2 -2V5a2 2 0 0 0 -2 -2H5a2 2 0 0 0 -2 2v14a2 2 0 0 0 2 2h1.33" />
      <motion.g
        initial={false}
        animate={active ? { y: [0, 1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M12 11v10" />
        <path d="M8 17l4 4l4 -4" />
      </motion.g>
    </svg>
  );
}

/* 45. SquareArrowDownLeftExit — SquareArrowDownLeftExitIcon */
export function SquareArrowDownLeftExitIcon({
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
      <path d="M13 21h6a2 2 0 0 0 2 -2V5a2 2 0 0 0 -2 -2H5a2 2 0 0 0 -2 2v6" />
      <motion.g
        initial={false}
        animate={active ? { x: [0, -1.6, 0], y: [0, 1.6, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M3 21l9 -9" />
        <path d="M9 21H3v-6" />
      </motion.g>
    </svg>
  );
}

/* 46. SquareArrowDownLeft — SquareArrowDownLeftIcon */
export function SquareArrowDownLeftIcon({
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
        initial={false}
        animate={active ? { x: [0, -1.3, 0], y: [0, 1.3, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M15 15H9l6 -6" />
        <path d="M9 15V9" />
      </motion.g>
    </svg>
  );
}

/* 47. SquareArrowDown — SquareArrowDownIcon */
export function SquareArrowDownIcon({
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
        initial={false}
        animate={active ? { y: [0, 1.6, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M12 8v8" />
        <path d="M8 12l4 4l4 -4" />
      </motion.g>
    </svg>
  );
}

/* 48. SquareArrowDownRightEnter — SquareArrowDownRightEnterIcon */
export function SquareArrowDownRightEnterIcon({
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
      <path d="M8.67 3H19a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2H5a2 2 0 0 1 -2 -2V8.67" />
      <motion.g
        initial={false}
        animate={active ? { x: [0, 1.5, 0], y: [0, 1.5, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M13 7v6H7" />
        <path d="M4 4l9 9" />
      </motion.g>
    </svg>
  );
}

/* 49. SquareArrowDownRightExit — SquareArrowDownRightExitIcon */
export function SquareArrowDownRightExitIcon({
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
      <motion.g
        initial={false}
        animate={active ? { x: [0, 1.6, 0], y: [0, 1.6, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M21 21l-9 -9" />
        <path d="M21 15v6h-6" />
      </motion.g>
    </svg>
  );
}

/* 50. SquareArrowDownRight — SquareArrowDownRightIcon */
export function SquareArrowDownRightIcon({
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
        initial={false}
        animate={active ? { x: [0, 1.3, 0], y: [0, 1.3, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M15 15L9 9" />
        <path d="M9 15h6V9" />
      </motion.g>
    </svg>
  );
}

/* 51. SquareArrowLeftEnter — SquareArrowLeftEnterIcon */
export function SquareArrowLeftEnterIcon({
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
      <path d="M21 16v3a2 2 0 0 1 -2 2H5a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v3" />
      <motion.g
        initial={false}
        animate={active ? { x: [0, -1.8, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M15 8l-4 4l4 4" />
        <path d="M21 12H11" />
      </motion.g>
    </svg>
  );
}

/* 52. SquareArrowLeftExit — SquareArrowLeftExitIcon */
export function SquareArrowLeftExitIcon({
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
      <path d="M3 17.67V19a2 2 0 0 0 2 2h14a2 2 0 0 0 2 -2V5a2 2 0 0 0 -2 -2H5a2 2 0 0 0 -2 2v1.33" />
      <motion.g
        initial={false}
        animate={active ? { x: [0, -1.8, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M13 12H3" />
        <path d="M7 8l-4 4l4 4" />
      </motion.g>
    </svg>
  );
}

/* 53. SquareArrowLeft — SquareArrowLeftIcon */
export function SquareArrowLeftIcon({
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
        initial={false}
        animate={active ? { x: [0, -1.6, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M12 8l-4 4l4 4" />
        <path d="M16 12H8" />
      </motion.g>
    </svg>
  );
}

/* 54. SquareArrowRightEnter — SquareArrowRightEnterIcon */
export function SquareArrowRightEnterIcon({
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
      <path d="M3 8V5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2H5a2 2 0 0 1 -2 -2v-3" />
      <motion.g
        initial={false}
        animate={active ? { x: [0, 1.8, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M3 12h10" />
        <path d="M9 16l4 -4l-4 -4" />
      </motion.g>
    </svg>
  );
}

/* 55. SquareArrowRightExit — SquareArrowRightExitIcon */
export function SquareArrowRightExitIcon({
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
      <path d="M21 6.33V5a2 2 0 0 0 -2 -2H5a2 2 0 0 0 -2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2 -2v-1.33" />
      <motion.g
        initial={false}
        animate={active ? { x: [0, 1.8, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M11 12h10" />
        <path d="M17 16l4 -4l-4 -4" />
      </motion.g>
    </svg>
  );
}

/* 56. SquareArrowUpEnter — SquareArrowUpEnterIcon */
export function SquareArrowUpEnterIcon({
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
      <path d="M8 21H5a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-3" />
      <motion.g
        initial={false}
        animate={active ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M12 21V11" />
        <path d="M16 15l-4 -4l-4 4" />
      </motion.g>
    </svg>
  );
}

/* 57. SquareArrowUpExit — SquareArrowUpExitIcon */
export function SquareArrowUpExitIcon({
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
      <path d="M6.33 3H5a2 2 0 0 0 -2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2 -2V5a2 2 0 0 0 -2 -2h-1.33" />
      <motion.g
        initial={false}
        animate={active ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M12 13V3" />
        <path d="M16 7l-4 -4l-4 4" />
      </motion.g>
    </svg>
  );
}

/* 58. SquareArrowUpLeftEnter — SquareArrowUpLeftEnterIcon */
export function SquareArrowUpLeftEnterIcon({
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
      <path d="M15.33 21H5a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10.33" />
      <motion.g
        initial={false}
        animate={active ? { x: [0, -1.5, 0], y: [0, -1.5, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M17 11h-6v6" />
        <path d="M20 20l-9 -9" />
      </motion.g>
    </svg>
  );
}

/* 59. SquareArrowUpLeft — SquareArrowUpLeftIcon */
export function SquareArrowUpLeftIcon({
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
        initial={false}
        animate={active ? { x: [0, -1.3, 0], y: [0, -1.3, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M15 15L9 9" />
        <path d="M9 15V9h6" />
      </motion.g>
    </svg>
  );
}

/* 60. SquareArrowUp — SquareArrowUpIcon */
export function SquareArrowUpIcon({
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
        initial={false}
        animate={active ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M16 12l-4 -4l-4 4" />
        <path d="M12 16V8" />
      </motion.g>
    </svg>
  );
}

/* 61. SquareArrowUpRightEnter — SquareArrowUpRightEnterIcon */
export function SquareArrowUpRightEnterIcon({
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
      <path d="M3 15.33V5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2H8.67" />
      <motion.g
        initial={false}
        animate={active ? { x: [0, 1.5, 0], y: [0, -1.5, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M13 17v-6H7" />
        <path d="M4 20l9 -9" />
      </motion.g>
    </svg>
  );
}

/* 62. SquareArrowUpRightExit — SquareArrowUpRightExitIcon */
export function SquareArrowUpRightExitIcon({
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
        initial={false}
        animate={active ? { x: [0, 1.6, 0], y: [0, -1.6, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M21 3l-9 9" />
        <path d="M15 3h6v6" />
      </motion.g>
    </svg>
  );
}

/* 63. SquareArrowUpRight — SquareArrowUpRightIcon */
export function SquareArrowUpRightIcon({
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
        initial={false}
        animate={active ? { x: [0, 1.3, 0], y: [0, -1.3, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M15 15V9H9" />
        <path d="M9 15l6 -6" />
      </motion.g>
    </svg>
  );
}

/* 64. SquareAsterisk — SquareAsteriskIcon */
export function SquareAsteriskIcon({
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
          d="M12 8v8"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M8.5 14l7 -4"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M8.5 10l7 4"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.16, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.g>
    </svg>
  );
}

/* 65. SquareAxisDashedHorizontal — SquareAxisDashedHorizontalIcon */
export function SquareAxisDashedHorizontalIcon({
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
      <path d="M21 8V5a2 2 0 0 0 -2 -2H5a2 2 0 0 0 -2 2v3" />
      <path d="M21 16v3a2 2 0 0 1 -2 2H5a2 2 0 0 1 -2 -2v-3" />
      <motion.path
        d="M4 12H2"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M10 12H8"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.08, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M16 12h-2"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.16, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M22 12h-2"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.24, ease: [0.45, 0, 0.55, 1] }}
      />
    </svg>
  );
}

/* 66. SquareAxisDashedVertical — SquareAxisDashedVerticalIcon */
export function SquareAxisDashedVerticalIcon({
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
      <path d="M8 3H5a2 2 0 0 0 -2 2v14a2 2 0 0 0 2 2h3" />
      <path d="M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-3" />
      <motion.path
        d="M12 2v2"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M12 8v2"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.08, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M12 14v2"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.16, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M12 20v2"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.24, ease: [0.45, 0, 0.55, 1] }}
      />
    </svg>
  );
}

/* 67. SquareAxisVertical — SquareAxisVerticalIcon */
export function SquareAxisVerticalIcon({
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
      <path d="M8 3H5a2 2 0 0 0 -2 2v14a2 2 0 0 0 2 2h3" />
      <path d="M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-3" />
      <motion.path
        d="M12 2v20"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 68. SquareBookmark — SquareBookmarkIcon */
export function SquareBookmarkIcon({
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
        d="M11 3v7.751a.25 .25 0 0 0 .407 .195l2.28 -1.834a.5 .5 0 0 1 .627 0l2.28 1.834a.25 .25 0 0 0 .406 -.195V3"
        initial={false}
        animate={active ? { y: [0, 1.4, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 69. SquareBottomDashedScissors — SquareBottomDashedScissorsIcon */
export function SquareBottomDashedScissorsIcon({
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
      <path d="M5 21a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2" />
      <motion.g
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { rotate: [0, -8, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.45, 0, 0.55, 1] }}
      >
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="M9.56 9.56L12 12" />
        <path d="M17 17l-2.18 -2.18" />
      </motion.g>
      <motion.g
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { rotate: [0, 8, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.45, 0, 0.55, 1] }}
      >
        <circle cx="8.5" cy="15.5" r="1.5" />
        <path d="M9.56 14.44L17 7" />
      </motion.g>
      <motion.path
        d="M9 21h1"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M14 21h1"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.12, ease: [0.45, 0, 0.55, 1] }}
      />
    </svg>
  );
}

/* 70. SquareChartGantt — SquareChartGanttIcon */
export function SquareChartGanttIcon({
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
        d="M9 8h7"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M8 12h6"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.09, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M11 16h5"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.18, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 71. SquareCheckBig — SquareCheckBigIcon */
export function SquareCheckBigIcon({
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
      <path d="M21 10.656V19a2 2 0 0 1 -2 2H5a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2h12.344" />
      <motion.path
        d="M9 11l3 3L22 4"
        initial={false}
        animate={active ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 72. SquareCheck — SquareCheckIcon */
export function SquareCheckIcon({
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
        d="M16 9l-5.5 5.5L8 12"
        initial={false}
        animate={active ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 73. SquareChevronDown — SquareChevronDownIcon */
export function SquareChevronDownIcon({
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
        d="M16 10l-4 4l-4 -4"
        initial={false}
        animate={active ? { y: [0, 1.6, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 74. SquareChevronRight — SquareChevronRightIcon */
export function SquareChevronRightIcon({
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
        d="M10 8l4 4l-4 4"
        initial={false}
        animate={active ? { x: [0, 1.6, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 75. SquareChevronUp — SquareChevronUpIcon */
export function SquareChevronUpIcon({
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
        d="M8 14l4 -4l4 4"
        initial={false}
        animate={active ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 76. SquareChevronsDown — SquareChevronsDownIcon */
export function SquareChevronsDownIcon({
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
        d="M9 8l3 3l3 -3"
        initial={false}
        animate={active ? { y: [0, 1.5, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M9 14l3 3l3 -3"
        initial={false}
        animate={active ? { y: [0, 1.5, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.09, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 77. SquareChevronsLeft — SquareChevronsLeftIcon */
export function SquareChevronsLeftIcon({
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
        d="M16 9l-3 3l3 3"
        initial={false}
        animate={active ? { x: [0, -1.5, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M10 9l-3 3l3 3"
        initial={false}
        animate={active ? { x: [0, -1.5, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.09, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 78. SquareChevronsRight — SquareChevronsRightIcon */
export function SquareChevronsRightIcon({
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
        d="M8 15l3 -3l-3 -3"
        initial={false}
        animate={active ? { x: [0, 1.5, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M14 15l3 -3l-3 -3"
        initial={false}
        animate={active ? { x: [0, 1.5, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.09, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 79. SquareChevronsUp — SquareChevronsUpIcon */
export function SquareChevronsUpIcon({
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
        d="M15 16l-3 -3l-3 3"
        initial={false}
        animate={active ? { y: [0, -1.5, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M15 10l-3 -3l-3 3"
        initial={false}
        animate={active ? { y: [0, -1.5, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, delay: base * 0.09, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 80. SquareCode — SquareCodeIcon */
export function SquareCodeIcon({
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
        d="M10 9l-3 3l3 3"
        initial={false}
        animate={active ? { x: [0, -1, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M14 15l3 -3l-3 -3"
        initial={false}
        animate={active ? { x: [0, 1, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 81. SquareDashedBottomCode — SquareDashedBottomCodeIcon */
export function SquareDashedBottomCodeIcon({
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
      <path d="M5 21a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2" />
      <motion.path
        d="M10 9.5L8 12l2 2.5"
        initial={false}
        animate={active ? { x: [0, -1, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M14 9.5l2 2.5l-2 2.5"
        initial={false}
        animate={active ? { x: [0, 1, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M9 21h1"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M14 21h1"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.12, ease: [0.45, 0, 0.55, 1] }}
      />
    </svg>
  );
}

/* 82. SquareDashedBottom — SquareDashedBottomIcon */
export function SquareDashedBottomIcon({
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
      <path d="M5 21a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2" />
      <motion.path
        d="M9 21h1"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.45, 0, 0.55, 1] }}
      />
      <motion.path
        d="M14 21h1"
        initial={false}
        animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.14, ease: [0.45, 0, 0.55, 1] }}
      />
    </svg>
  );
}

/* 83. SquareDashedKanban — SquareDashedKanbanIcon */
export function SquareDashedKanbanIcon({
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
      <path d="M5 3a2 2 0 0 0 -2 2" />
      <path d="M9 3h1" />
      <path d="M14 3h1" />
      <path d="M19 3a2 2 0 0 1 2 2" />
      <path d="M21 9v1" />
      <path d="M21 14v1" />
      <path d="M21 19a2 2 0 0 1 -2 2" />
      <path d="M14 21h1" />
      <path d="M9 21h1" />
      <path d="M5 21a2 2 0 0 1 -2 -2" />
      <path d="M3 14v1" />
      <path d="M3 9v1" />
      <motion.path
        d="M8 7v7"
        style={pivot(8, 7)}
        initial={false}
        animate={active ? { scaleY: [0.3, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M12 7v4"
        style={pivot(12, 7)}
        initial={false}
        animate={active ? { scaleY: [0.3, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.09, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M16 7v9"
        style={pivot(16, 7)}
        initial={false}
        animate={active ? { scaleY: [0.3, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.18, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 84. SquareDashedMousePointer — SquareDashedMousePointerIcon */
export function SquareDashedMousePointerIcon({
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
      <path d="M5 3a2 2 0 0 0 -2 2" />
      <path d="M19 3a2 2 0 0 1 2 2" />
      <path d="M5 21a2 2 0 0 1 -2 -2" />
      <path d="M9 3h1" />
      <path d="M9 21h2" />
      <path d="M14 3h1" />
      <path d="M3 9v1" />
      <path d="M21 9v2" />
      <path d="M3 14v1" />
      <motion.path
        d="M12.034 12.681a.498 .498 0 0 1 .647 -.647l9 3.5a.5 .5 0 0 1 -.033 .943l-3.444 1.068a1 1 0 0 0 -.66 .66l-1.067 3.443a.5 .5 0 0 1 -.943 .033z"
        initial={false}
        animate={active ? { x: [0, -1.2, 0], y: [0, -1.2, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 85. SquareDashedPlus — SquareDashedPlusIcon */
export function SquareDashedPlusIcon({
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
      <path d="M5 3a2 2 0 0 0 -2 2" />
      <path d="M19 3a2 2 0 0 1 2 2" />
      <path d="M21 19a2 2 0 0 1 -2 2" />
      <path d="M5 21a2 2 0 0 1 -2 -2" />
      <path d="M9 3h1" />
      <path d="M9 21h1" />
      <path d="M14 3h1" />
      <path d="M14 21h1" />
      <path d="M3 9v1" />
      <path d="M21 9v1" />
      <path d="M3 14v1" />
      <path d="M21 14v1" />
      <motion.g
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.path
          d="M8 12h8"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M12 8v8"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.g>
    </svg>
  );
}

/* 86. SquareDashedSearch — SquareDashedSearchIcon */
export function SquareDashedSearchIcon({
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
      <path d="M14 3h1" />
      <path d="M19 3a2 2 0 0 1 2 2" />
      <path d="M21 9v1" />
      <path d="M3 14v1" />
      <path d="M3 9v1" />
      <path d="M5 21a2 2 0 0 1 -2 -2" />
      <path d="M5 3a2 2 0 0 0 -2 2" />
      <path d="M9 21h1" />
      <path d="M9 3h1" />
      <motion.g
        style={pivot(17, 17)}
        initial={false}
        animate={active ? { x: [0, 0.8, -0.8, 0], y: [0, -0.8, 0.8, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 1.0, times: [0, 0.35, 0.72, 1], ease: [0.45, 0, 0.55, 1] }}
      >
        <circle cx="17" cy="17" r="3" />
        <path d="M21 21l-1.875 -1.875" />
      </motion.g>
    </svg>
  );
}

/* 87. SquareDashedText — SquareDashedTextIcon */
export function SquareDashedTextIcon({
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
      <path d="M14 21h1" />
      <path d="M14 3h1" />
      <path d="M19 3a2 2 0 0 1 2 2" />
      <path d="M21 14v1" />
      <path d="M21 19a2 2 0 0 1 -2 2" />
      <path d="M21 9v1" />
      <path d="M3 14v1" />
      <path d="M3 9v1" />
      <path d="M5 21a2 2 0 0 1 -2 -2" />
      <path d="M5 3a2 2 0 0 0 -2 2" />
      <path d="M9 21h1" />
      <path d="M9 3h1" />
      <motion.path
        d="M7 8h8"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M7 12h10"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.09, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M7 16h6"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.18, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 88. SquareDashedXCorner — SquareDashedXCornerIcon */
export function SquareDashedXCornerIcon({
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
      <path d="M14 3h1" />
      <path d="M19 3a2 2 0 0 1 2 2" />
      <path d="M21 9v1" />
      <path d="M3 14v1" />
      <path d="M3 9v1" />
      <path d="M5 21a2 2 0 0 1 -2 -2" />
      <path d="M5 3a2 2 0 0 0 -2 2" />
      <path d="M9 21h1" />
      <path d="M9 3h1" />
      <motion.path
        d="M16 16l5 5"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M21 16l-5 5"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 89. SquareDashedX — SquareDashedXIcon */
export function SquareDashedXIcon({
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
      <path d="M14 21h1" />
      <path d="M14 3h1" />
      <path d="M19 3a2 2 0 0 1 2 2" />
      <path d="M21 14v1" />
      <path d="M21 19a2 2 0 0 1 -2 2" />
      <path d="M21 9v1" />
      <path d="M3 14v1" />
      <path d="M3 9v1" />
      <path d="M5 21a2 2 0 0 1 -2 -2" />
      <path d="M5 3a2 2 0 0 0 -2 2" />
      <path d="M9 21h1" />
      <path d="M9 3h1" />
      <motion.path
        d="M9 9l6 6"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M9 15l6 -6"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 90. SquareDimensions — SquareDimensionsIcon */
export function SquareDimensionsIcon({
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
        d="M12 7H7v5"
        initial={false}
        animate={active ? { x: [0, -0.8, 0], y: [0, -0.8, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M12 17h5v-5"
        initial={false}
        animate={active ? { x: [0, 0.8, 0], y: [0, 0.8, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: base * 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 91. SquareDivide — SquareDivideIcon */
export function SquareDivideIcon({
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
        d="M8 12h8"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M12 8z"
        style={pivot(12, 8)}
        initial={false}
        animate={active ? { y: [0, -0.8, 0], scale: [1, 1.3, 1] } : { y: 0, scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M12 16z"
        style={pivot(12, 16)}
        initial={false}
        animate={active ? { y: [0, 0.8, 0], scale: [1, 1.3, 1] } : { y: 0, scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 92. SquareDot — SquareDotIcon */
export function SquareDotIcon({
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
        r="1"
        style={pivot(12, 12)}
        initial={false}
        animate={active ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 93. SquareEqual — SquareEqualIcon */
export function SquareEqualIcon({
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
        d="M7 10h10"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.7, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M7 14h10"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.7, delay: base * 0.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 94. SquareExclamationPoint — SquareExclamationPointIcon */
export function SquareExclamationPointIcon({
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
        d="M12 8v4"
        initial={false}
        animate={active ? { y: [0, -1, 0], pathLength: [0.25, 1] } : { y: 0, pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M12 16h.01"
        style={pivot(12, 16)}
        initial={false}
        animate={active ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.6, delay: base * 0.14, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 95. SquareKanban — SquareKanbanIcon */
export function SquareKanbanIcon({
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
        d="M8 7v7"
        style={pivot(8, 7)}
        initial={false}
        animate={active ? { scaleY: [0.3, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M12 7v4"
        style={pivot(12, 7)}
        initial={false}
        animate={active ? { scaleY: [0.3, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.09, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M16 7v9"
        style={pivot(16, 7)}
        initial={false}
        animate={active ? { scaleY: [0.3, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.18, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 96. SquareKanbanPlus — SquareKanbanPlusIcon */
export function SquareKanbanPlusIcon({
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
      <path d="M8 7v7" />
      <path d="M12 7v4" />
      <path d="M16 7v4.536" />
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
          transition={reduced ? INSTANT : { duration: base * 0.65, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M18 21v-6"
          initial={false}
          animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.g>
    </svg>
  );
}

/* 97. SquareLetterA — SquareLetterAIcon */
export function SquareLetterAIcon({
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
        d="M8 16l3.453 -7.648a.6 .6 0 0 1 1.094 0L16 16"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M15 14H9"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.65, delay: base * 0.12, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 98. SquareLetterB — SquareLetterBIcon */
export function SquareLetterBIcon({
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
        d="M9 12h4.846a2.24 2.24 0 0 1 1.523 .586a2 2 0 0 1 .001 2.828a2.24 2.24 0 0 1 -1.524 .586H9.5a.5 .5 0 0 1 -.5 -.5v-7a.5 .5 0 0 1 .5 -.5H13a2 2 0 0 1 0 4"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 99. SquareLetterC — SquareLetterCIcon */
export function SquareLetterCIcon({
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
        d="M15 9.354a4 4 0 1 0 0 5.292"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* 100. SquareLetterD — SquareLetterDIcon */
export function SquareLetterDIcon({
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
        d="M12 8a4 4 0 0 1 0 8H9.412A.41 .41 0 0 1 9 15.588V8.412A.41 .41 0 0 1 9.412 8z"
        initial={false}
        animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: base * 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

export const ANIMATED_BATCH_4D_ITEMS: AnimatedBatch4DItem[] = [
  { id: "shirt", label: "Shirt", componentName: "ShirtIcon", motionSpec: "Shirt y [0,-1.4,0] · scale [1,1.04,1] at pivot(12,12)", category: "Batch 4D", Icon: ShirtIcon },
  { id: "shopping-basket", label: "Shopping Basket", componentName: "ShoppingBasketIcon", motionSpec: "Handles y [0,-1.4,0] · basket body y [0,0.8,0]", category: "Batch 4D", Icon: ShoppingBasketIcon },
  { id: "shopping-cart-minus", label: "Shopping Cart Minus", componentName: "ShoppingCartMinusIcon", motionSpec: "Cart x [0,1.2,0] · minus pathLength [0.15,1]", category: "Batch 4D", Icon: ShoppingCartMinusIcon },
  { id: "shopping-cart-plus", label: "Shopping Cart Plus", componentName: "ShoppingCartPlusIcon", motionSpec: "Cart x [0,1.2,0] · plus pathLength [0.2,1] staggered · scale [1,1.12,1] at (19,5)", category: "Batch 4D", Icon: ShoppingCartPlusIcon },
  { id: "shovel", label: "Shovel", componentName: "ShovelIcon", motionSpec: "Shovel x [0,-1.4,0] y [0,1.4,0] · rotate [0,-8,0] at pivot(12,12)", category: "Batch 4D", Icon: ShovelIcon },
  { id: "shredder", label: "Shredder", componentName: "ShredderIcon", motionSpec: "Sheet y [0,1.4,0] · strips y [0,1.8,0] staggered · feed line anchored", category: "Batch 4D", Icon: ShredderIcon },
  { id: "shrimp", label: "Shrimp", componentName: "ShrimpIcon", motionSpec: "Shrimp rotate [0,-6,4,0] at pivot(11,12) · y [0,-0.8,0]", category: "Batch 4D", Icon: ShrimpIcon },
  { id: "shrimp-off", label: "Shrimp Off", componentName: "ShrimpOffIcon", motionSpec: "Slash pathLength [0.1,1] · shrimp silhouette anchored", category: "Batch 4D", Icon: ShrimpOffIcon },
  { id: "shrub", label: "Shrub", componentName: "ShrubIcon", motionSpec: "Canopy rotate [0,-4.5,3,0] at pivot(12,20) · trunk anchored", category: "Batch 4D", Icon: ShrubIcon },
  { id: "shuttlecock", label: "Shuttlecock", componentName: "ShuttlecockIcon", motionSpec: "Cohesive arc x [0,1.6,0] y [0,-1.8,0] · rotate [0,6,0] at pivot(12,12)", category: "Batch 4D", Icon: ShuttlecockIcon },
  { id: "sigma", label: "Sigma", componentName: "SigmaIcon", motionSpec: "Sigma pathLength [0.15,1] · subtle scale [1,1.04,1] at (12,12)", category: "Batch 4D", Icon: SigmaIcon },
  { id: "signal-low", label: "Signal Low", componentName: "SignalLowIcon", motionSpec: "Dot opacity pulse · bar scaleY [0.3,1] at pivot(7,20)", category: "Batch 4D", Icon: SignalLowIcon },
  { id: "signal", label: "Signal", componentName: "SignalIcon", motionSpec: "Bars x=7,12,17,22 scaleY [0.2,1] staggered 0.07×base at baseline y=20", category: "Batch 4D", Icon: SignalIcon },
  { id: "signal-medium", label: "Signal Medium", componentName: "SignalMediumIcon", motionSpec: "Dot pulse · bars x=7,12 scaleY [0.2,1] staggered at baseline y=20", category: "Batch 4D", Icon: SignalMediumIcon },
  { id: "signal-zero", label: "Signal Zero", componentName: "SignalZeroIcon", motionSpec: "Dot scale [1,1.4,1] · opacity [1,0.35,1] at pivot(2,20)", category: "Batch 4D", Icon: SignalZeroIcon },
  { id: "signature", label: "Signature", componentName: "SignatureIcon", motionSpec: "Signature pathLength [0.05,1] · baseline anchored", category: "Batch 4D", Icon: SignatureIcon },
  { id: "signpost-big", label: "Signpost Big", componentName: "SignpostBigIcon", motionSpec: "Left arrow x [0,-1.4,0] · right arrow x [0,1.4,0] · post anchored", category: "Batch 4D", Icon: SignpostBigIcon },
  { id: "siren", label: "Siren", componentName: "SirenIcon", motionSpec: "5 rays opacity [1,0.2,1] & scale pulse · dome/base anchored", category: "Batch 4D", Icon: SirenIcon },
  { id: "siren-off", label: "Siren Off", componentName: "SirenOffIcon", motionSpec: "Slash pathLength [0.1,1] · dome & rays anchored", category: "Batch 4D", Icon: SirenOffIcon },
  { id: "skull", label: "Skull", componentName: "SkullIcon", motionSpec: "Skull rotate [0,-5,4,0] at (12,13) · eyes scaleY [1,0.3,1]", category: "Batch 4D", Icon: SkullIcon },
  { id: "slash", label: "Slash", componentName: "SlashIcon", motionSpec: "Slash pathLength [0.05,1]", category: "Batch 4D", Icon: SlashIcon },
  { id: "slice", label: "Slice", componentName: "SliceIcon", motionSpec: "Knife rotate [0,-12,4,0] at pivot(16,8) · slight translate (-0.8,0.8)", category: "Batch 4D", Icon: SliceIcon },
  { id: "smartphone-charging", label: "Smartphone Charging", componentName: "SmartphoneChargingIcon", motionSpec: "Bolt pathLength [0.1,1] & scale [1,1.12,1] at (12,12) · frame anchored", category: "Batch 4D", Icon: SmartphoneChargingIcon },
  { id: "smartphone", label: "Smartphone", componentName: "SmartphoneIcon", motionSpec: "Phone rotate [0,-4,4,0] at (12,12) · home dot pulse", category: "Batch 4D", Icon: SmartphoneIcon },
  { id: "smartphone-nfc", label: "Smartphone Nfc", componentName: "SmartphoneNfcIcon", motionSpec: "Arcs staggered opacity [1,0.2,1] & x [0,0.8,0] · phone anchored", category: "Batch 4D", Icon: SmartphoneNfcIcon },
  { id: "smartphone-user-round", label: "Smartphone User Round", componentName: "SmartphoneUserRoundIcon", motionSpec: "User head y [0,-1,0] at (17,15) · shoulders pathLength [0.25,1] · dot pulse", category: "Batch 4D", Icon: SmartphoneUserRoundIcon },
  { id: "soap-dispenser-droplet", label: "Soap Dispenser Droplet", componentName: "SoapDispenserDropletIcon", motionSpec: "Pump head y [0,1.4,0] · droplet y [0,1.2,0] & scale [1,1.08,1] at (17,16.5)", category: "Batch 4D", Icon: SoapDispenserDropletIcon },
  { id: "sofa", label: "Sofa", componentName: "SofaIcon", motionSpec: "Backrest y [0,1,0] · seat cushion pulse subtle · legs anchored", category: "Batch 4D", Icon: SofaIcon },
  { id: "solar-panel", label: "Solar Panel", componentName: "SolarPanelIcon", motionSpec: "Sun rays opacity [1,0.3,1] · panel grid lines draw softly", category: "Batch 4D", Icon: SolarPanelIcon },
  { id: "soup", label: "Soup", componentName: "SoupIcon", motionSpec: "Steam wisps x=6.5,11.5,16.5 y [0,-1.5,0] staggered · bowl anchored", category: "Batch 4D", Icon: SoupIcon },
  { id: "space", label: "Space", componentName: "SpaceIcon", motionSpec: "ScaleX [1,1.08,1] at pivot(12,18) · subtle y press", category: "Batch 4D", Icon: SpaceIcon },
  { id: "spade", label: "Spade", componentName: "SpadeIcon", motionSpec: "Leaf scale [1,1.09,1] at (12,11) · stem anchored", category: "Batch 4D", Icon: SpadeIcon },
  { id: "speech", label: "Speech", componentName: "SpeechIcon", motionSpec: "Inner/outer arcs staggered opacity [1,0.25,1] & x [0,0.8,0] · head anchored", category: "Batch 4D", Icon: SpeechIcon },
  { id: "spell-check2", label: "Spell Check 2", componentName: "SpellCheck2Icon", motionSpec: "Wavy underline pathLength [0.1,1] · letter A anchored", category: "Batch 4D", Icon: SpellCheck2Icon },
  { id: "spell-check", label: "Spell Check", componentName: "SpellCheckIcon", motionSpec: "Checkmark pathLength [0,1] · letter A anchored", category: "Batch 4D", Icon: SpellCheckIcon },
  { id: "spline", label: "Spline", componentName: "SplineIcon", motionSpec: "Curve pathLength [0.1,1] · endpoints scale [1,1.18,1] staggered", category: "Batch 4D", Icon: SplineIcon },
  { id: "spline-pointer", label: "Spline Pointer", componentName: "SplinePointerIcon", motionSpec: "Pointer x [0,-1.4,0] y [0,-1.4,0] · spline curve draws softly", category: "Batch 4D", Icon: SplinePointerIcon },
  { id: "spool", label: "Spool", componentName: "SpoolIcon", motionSpec: "Both wound paths sequential pathLength [0.25,1]", category: "Batch 4D", Icon: SpoolIcon },
  { id: "sport-shoe", label: "Sport Shoe", componentName: "SportShoeIcon", motionSpec: "Shoe rotate [0,-6,0] at (12,20) · x [0,1.6,0]", category: "Batch 4D", Icon: SportShoeIcon },
  { id: "spray-can", label: "Spray Can", componentName: "SprayCanIcon", motionSpec: "5 mist dots staggered x [0,-1.4,0] & opacity [1,0.3,1] · can anchored", category: "Batch 4D", Icon: SprayCanIcon },
  { id: "sprout", label: "Sprout", componentName: "SproutIcon", motionSpec: "Leaves rotate gently from base (12,21) · soil line anchored", category: "Batch 4D", Icon: SproutIcon },
  { id: "square-activity", label: "Square Activity", componentName: "SquareActivityIcon", motionSpec: "Pulse pathLength [0.1,1] · frame anchored", category: "Batch 4D", Icon: SquareActivityIcon },
  { id: "square-arrow-down-enter", label: "Square Arrow Down Enter", componentName: "SquareArrowDownEnterIcon", motionSpec: "Arrow y [0,1.8,0] · frame anchored", category: "Batch 4D", Icon: SquareArrowDownEnterIcon },
  { id: "square-arrow-down-exit", label: "Square Arrow Down Exit", componentName: "SquareArrowDownExitIcon", motionSpec: "Arrow y [0,1.8,0] · frame anchored", category: "Batch 4D", Icon: SquareArrowDownExitIcon },
  { id: "square-arrow-down-left-exit", label: "Square Arrow Down Left Exit", componentName: "SquareArrowDownLeftExitIcon", motionSpec: "Arrow x [0,-1.6,0] y [0,1.6,0] · frame anchored", category: "Batch 4D", Icon: SquareArrowDownLeftExitIcon },
  { id: "square-arrow-down-left", label: "Square Arrow Down Left", componentName: "SquareArrowDownLeftIcon", motionSpec: "Arrow x [0,-1.4,0] y [0,1.4,0] · frame anchored", category: "Batch 4D", Icon: SquareArrowDownLeftIcon },
  { id: "square-arrow-down", label: "Square Arrow Down", componentName: "SquareArrowDownIcon", motionSpec: "Arrow y [0,1.6,0] · frame anchored", category: "Batch 4D", Icon: SquareArrowDownIcon },
  { id: "square-arrow-down-right-enter", label: "Square Arrow Down Right Enter", componentName: "SquareArrowDownRightEnterIcon", motionSpec: "Arrow x [0,1.6,0] y [0,1.6,0] · frame anchored", category: "Batch 4D", Icon: SquareArrowDownRightEnterIcon },
  { id: "square-arrow-down-right-exit", label: "Square Arrow Down Right Exit", componentName: "SquareArrowDownRightExitIcon", motionSpec: "Arrow x [0,1.6,0] y [0,1.6,0] · frame anchored", category: "Batch 4D", Icon: SquareArrowDownRightExitIcon },
  { id: "square-arrow-down-right", label: "Square Arrow Down Right", componentName: "SquareArrowDownRightIcon", motionSpec: "Arrow x [0,1.3,0] y [0,1.3,0] · frame anchored", category: "Batch 4D", Icon: SquareArrowDownRightIcon },
  { id: "square-arrow-left-enter", label: "Square Arrow Left Enter", componentName: "SquareArrowLeftEnterIcon", motionSpec: "Arrow x [0,-1.8,0] · frame anchored", category: "Batch 4D", Icon: SquareArrowLeftEnterIcon },
  { id: "square-arrow-left-exit", label: "Square Arrow Left Exit", componentName: "SquareArrowLeftExitIcon", motionSpec: "Arrow x [0,-1.8,0] · frame anchored", category: "Batch 4D", Icon: SquareArrowLeftExitIcon },
  { id: "square-arrow-left", label: "Square Arrow Left", componentName: "SquareArrowLeftIcon", motionSpec: "Arrow x [0,-1.6,0] · frame anchored", category: "Batch 4D", Icon: SquareArrowLeftIcon },
  { id: "square-arrow-right-enter", label: "Square Arrow Right Enter", componentName: "SquareArrowRightEnterIcon", motionSpec: "Arrow x [0,1.8,0] · frame anchored", category: "Batch 4D", Icon: SquareArrowRightEnterIcon },
  { id: "square-arrow-right-exit", label: "Square Arrow Right Exit", componentName: "SquareArrowRightExitIcon", motionSpec: "Arrow x [0,1.8,0] · frame anchored", category: "Batch 4D", Icon: SquareArrowRightExitIcon },
  { id: "square-arrow-up-enter", label: "Square Arrow Up Enter", componentName: "SquareArrowUpEnterIcon", motionSpec: "Arrow y [0,-1.8,0] · frame anchored", category: "Batch 4D", Icon: SquareArrowUpEnterIcon },
  { id: "square-arrow-up-exit", label: "Square Arrow Up Exit", componentName: "SquareArrowUpExitIcon", motionSpec: "Arrow y [0,-1.8,0] · frame anchored", category: "Batch 4D", Icon: SquareArrowUpExitIcon },
  { id: "square-arrow-up-left-enter", label: "Square Arrow Up Left Enter", componentName: "SquareArrowUpLeftEnterIcon", motionSpec: "Arrow x [0,-1.6,0] y [0,-1.6,0] · frame anchored", category: "Batch 4D", Icon: SquareArrowUpLeftEnterIcon },
  { id: "square-arrow-up-left", label: "Square Arrow Up Left", componentName: "SquareArrowUpLeftIcon", motionSpec: "Arrow x [0,-1.3,0] y [0,-1.3,0] · frame anchored", category: "Batch 4D", Icon: SquareArrowUpLeftIcon },
  { id: "square-arrow-up", label: "Square Arrow Up", componentName: "SquareArrowUpIcon", motionSpec: "Arrow y [0,-1.6,0] · frame anchored", category: "Batch 4D", Icon: SquareArrowUpIcon },
  { id: "square-arrow-up-right-enter", label: "Square Arrow Up Right Enter", componentName: "SquareArrowUpRightEnterIcon", motionSpec: "Arrow x [0,1.5,0] y [0,-1.5,0] · frame anchored", category: "Batch 4D", Icon: SquareArrowUpRightEnterIcon },
  { id: "square-arrow-up-right-exit", label: "Square Arrow Up Right Exit", componentName: "SquareArrowUpRightExitIcon", motionSpec: "Arrow x [0,1.6,0] y [0,-1.6,0] · frame anchored", category: "Batch 4D", Icon: SquareArrowUpRightExitIcon },
  { id: "square-arrow-up-right", label: "Square Arrow Up Right", componentName: "SquareArrowUpRightIcon", motionSpec: "Arrow x [0,1.3,0] y [0,-1.3,0] · frame anchored", category: "Batch 4D", Icon: SquareArrowUpRightIcon },
  { id: "square-asterisk", label: "Square Asterisk", componentName: "SquareAsteriskIcon", motionSpec: "Asterisk rays pathLength [0.2,1] staggered · scale [1,1.1,1] at (12,12)", category: "Batch 4D", Icon: SquareAsteriskIcon },
  { id: "square-axis-dashed-horizontal", label: "Square Axis Dashed Horizontal", componentName: "SquareAxisDashedHorizontalIcon", motionSpec: "4 horizontal dashes opacity [1,0.25,1] staggered · brackets anchored", category: "Batch 4D", Icon: SquareAxisDashedHorizontalIcon },
  { id: "square-axis-dashed-vertical", label: "Square Axis Dashed Vertical", componentName: "SquareAxisDashedVerticalIcon", motionSpec: "4 vertical dashes opacity [1,0.25,1] staggered · brackets anchored", category: "Batch 4D", Icon: SquareAxisDashedVerticalIcon },
  { id: "square-axis-vertical", label: "Square Axis Vertical", componentName: "SquareAxisVerticalIcon", motionSpec: "Center axis pathLength [0.15,1] · brackets anchored", category: "Batch 4D", Icon: SquareAxisVerticalIcon },
  { id: "square-bookmark", label: "Square Bookmark", componentName: "SquareBookmarkIcon", motionSpec: "Ribbon y [0,1.4,0] · frame anchored", category: "Batch 4D", Icon: SquareBookmarkIcon },
  { id: "square-bottom-dashed-scissors", label: "Square Bottom Dashed Scissors", componentName: "SquareBottomDashedScissorsIcon", motionSpec: "Blades rotate ±8° at (12,12) · bottom dashes pulse", category: "Batch 4D", Icon: SquareBottomDashedScissorsIcon },
  { id: "square-chart-gantt", label: "Square Chart Gantt", componentName: "SquareChartGanttIcon", motionSpec: "Bars y=8,12,16 staggered pathLength [0.15,1] · frame anchored", category: "Batch 4D", Icon: SquareChartGanttIcon },
  { id: "square-check-big", label: "Square Check Big", componentName: "SquareCheckBigIcon", motionSpec: "Checkmark pathLength [0,1] · frame anchored", category: "Batch 4D", Icon: SquareCheckBigIcon },
  { id: "square-check", label: "Square Check", componentName: "SquareCheckIcon", motionSpec: "Checkmark pathLength [0,1] · frame anchored", category: "Batch 4D", Icon: SquareCheckIcon },
  { id: "square-chevron-down", label: "Square Chevron Down", componentName: "SquareChevronDownIcon", motionSpec: "Chevron y [0,1.6,0] · frame anchored", category: "Batch 4D", Icon: SquareChevronDownIcon },
  { id: "square-chevron-right", label: "Square Chevron Right", componentName: "SquareChevronRightIcon", motionSpec: "Chevron x [0,1.6,0] · frame anchored", category: "Batch 4D", Icon: SquareChevronRightIcon },
  { id: "square-chevron-up", label: "Square Chevron Up", componentName: "SquareChevronUpIcon", motionSpec: "Chevron y [0,-1.6,0] · frame anchored", category: "Batch 4D", Icon: SquareChevronUpIcon },
  { id: "square-chevrons-down", label: "Square Chevrons Down", componentName: "SquareChevronsDownIcon", motionSpec: "Chevrons y [0,1.5,0] staggered 0.08×base · frame anchored", category: "Batch 4D", Icon: SquareChevronsDownIcon },
  { id: "square-chevrons-left", label: "Square Chevrons Left", componentName: "SquareChevronsLeftIcon", motionSpec: "Chevrons x [0,-1.5,0] staggered 0.09×base · frame anchored", category: "Batch 4D", Icon: SquareChevronsLeftIcon },
  { id: "square-chevrons-right", label: "Square Chevrons Right", componentName: "SquareChevronsRightIcon", motionSpec: "Chevrons x [0,1.5,0] staggered 0.09×base · frame anchored", category: "Batch 4D", Icon: SquareChevronsRightIcon },
  { id: "square-chevrons-up", label: "Square Chevrons Up", componentName: "SquareChevronsUpIcon", motionSpec: "Chevrons y [0,-1.5,0] staggered 0.09×base · frame anchored", category: "Batch 4D", Icon: SquareChevronsUpIcon },
  { id: "square-code", label: "Square Code", componentName: "SquareCodeIcon", motionSpec: "Left chevron x [0,-1,0] · right chevron x [0,1,0] · frame anchored", category: "Batch 4D", Icon: SquareCodeIcon },
  { id: "square-dashed-bottom-code", label: "Square Dashed Bottom Code", componentName: "SquareDashedBottomCodeIcon", motionSpec: "Chevrons x ±1 · bottom dashes opacity pulse · frame anchored", category: "Batch 4D", Icon: SquareDashedBottomCodeIcon },
  { id: "square-dashed-bottom", label: "Square Dashed Bottom", componentName: "SquareDashedBottomIcon", motionSpec: "Bottom dashes opacity [1,0.25,1] staggered · frame anchored", category: "Batch 4D", Icon: SquareDashedBottomIcon },
  { id: "square-dashed-kanban", label: "Square Dashed Kanban", componentName: "SquareDashedKanbanIcon", motionSpec: "Columns x=8,12,16 scaleY [0.3,1] staggered from top y=7 · frame anchored", category: "Batch 4D", Icon: SquareDashedKanbanIcon },
  { id: "square-dashed-mouse-pointer", label: "Square Dashed Mouse Pointer", componentName: "SquareDashedMousePointerIcon", motionSpec: "Pointer x [0,-1.2,0] y [0,-1.2,0] · frame anchored", category: "Batch 4D", Icon: SquareDashedMousePointerIcon },
  { id: "square-dashed-plus", label: "Square Dashed Plus", componentName: "SquareDashedPlusIcon", motionSpec: "Upright plus pathLength [0.2,1] staggered · scale [1,1.12,1] at (12,12)", category: "Batch 4D", Icon: SquareDashedPlusIcon },
  { id: "square-dashed-search", label: "Square Dashed Search", componentName: "SquareDashedSearchIcon", motionSpec: "Lens+handle sweep x [0,0.8,-0.8,0] y [0,-0.8,0.8,0] · frame anchored", category: "Batch 4D", Icon: SquareDashedSearchIcon },
  { id: "square-dashed-text", label: "Square Dashed Text", componentName: "SquareDashedTextIcon", motionSpec: "Lines y=8,12,16 staggered pathLength [0.15,1] · frame anchored", category: "Batch 4D", Icon: SquareDashedTextIcon },
  { id: "square-dashed-x-corner", label: "Square Dashed X Corner", componentName: "SquareDashedXCornerIcon", motionSpec: "Upright X pathLength [0.15,1] staggered · frame anchored", category: "Batch 4D", Icon: SquareDashedXCornerIcon },
  { id: "square-dashed-x", label: "Square Dashed X", componentName: "SquareDashedXIcon", motionSpec: "Upright X pathLength [0.15,1] staggered · frame anchored", category: "Batch 4D", Icon: SquareDashedXIcon },
  { id: "square-dimensions", label: "Square Dimensions", componentName: "SquareDimensionsIcon", motionSpec: "Top-left bracket (-0.8,-0.8) · bottom-right bracket (+0.8,+0.8)", category: "Batch 4D", Icon: SquareDimensionsIcon },
  { id: "square-divide", label: "Square Divide", componentName: "SquareDivideIcon", motionSpec: "Bar pathLength [0.15,1] · dots y ±0.8 & pulse · frame anchored", category: "Batch 4D", Icon: SquareDivideIcon },
  { id: "square-dot", label: "Square Dot", componentName: "SquareDotIcon", motionSpec: "Center dot scale [1,1.35,1] at (12,12) · frame anchored", category: "Batch 4D", Icon: SquareDotIcon },
  { id: "square-equal", label: "Square Equal", componentName: "SquareEqualIcon", motionSpec: "Bars y=10,14 staggered pathLength [0.15,1] · frame anchored", category: "Batch 4D", Icon: SquareEqualIcon },
  { id: "square-exclamation-point", label: "Square Exclamation Point", componentName: "SquareExclamationPointIcon", motionSpec: "Stem pathLength [0.2,1] & y [0,-1,0] · dot scale [1,1.35,1]", category: "Batch 4D", Icon: SquareExclamationPointIcon },
  { id: "square-kanban", label: "Square Kanban", componentName: "SquareKanbanIcon", motionSpec: "Columns x=8,12,16 scaleY [0.3,1] staggered from top y=7 · frame anchored", category: "Batch 4D", Icon: SquareKanbanIcon },
  { id: "square-kanban-plus", label: "Square Kanban Plus", componentName: "SquareKanbanPlusIcon", motionSpec: "Upright plus pathLength [0.2,1] staggered · scale [1,1.12,1] at (18,18)", category: "Batch 4D", Icon: SquareKanbanPlusIcon },
  { id: "square-letter-a", label: "Square Letter A", componentName: "SquareLetterAIcon", motionSpec: "A arch then crossbar pathLength [0.15,1] · frame anchored", category: "Batch 4D", Icon: SquareLetterAIcon },
  { id: "square-letter-b", label: "Square Letter B", componentName: "SquareLetterBIcon", motionSpec: "Letter B pathLength [0.15,1] · frame anchored", category: "Batch 4D", Icon: SquareLetterBIcon },
  { id: "square-letter-c", label: "Square Letter C", componentName: "SquareLetterCIcon", motionSpec: "Letter C pathLength [0.15,1] · frame anchored", category: "Batch 4D", Icon: SquareLetterCIcon },
  { id: "square-letter-d", label: "Square Letter D", componentName: "SquareLetterDIcon", motionSpec: "Letter D pathLength [0.15,1] · frame anchored", category: "Batch 4D", Icon: SquareLetterDIcon },
];
