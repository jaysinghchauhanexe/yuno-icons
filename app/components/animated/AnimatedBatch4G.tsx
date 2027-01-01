"use client";

import { motion } from "framer-motion";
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

export interface AnimatedBatch4GItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 4G";
  Icon: (props: AnimatedIconProps) => ReactElement;
}

/* 1. UsbCPort — UsbCPortIcon */
export function UsbCPortIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <rect width="20" height="8" x="2" y="8" rx="4" />
      <motion.path initial={false} d="M6 12h12" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }} />
    </svg>
  );
}

/* 2. Usb — UsbIcon */
export function UsbIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.circle initial={false} cx="4" cy="20" r="1" style={pivot(4, 20)} animate={active ? { scale: [1, 1.3, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55 }} />
      <motion.path initial={false} d="M4.7 19.3L19 5" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.8 }} />
      <motion.path initial={false} d="M21 3l-3 1l2 2Z" style={pivot(19.5, 4.5)} animate={active ? { scale: [1, 1.2, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55, delay: baseSec * 0.22 }} />
      <motion.path initial={false} d="M9.26 7.68L5 12l2 5" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.65, delay: baseSec * 0.1 }} />
      <motion.circle initial={false} cx="10" cy="7" r="1" style={pivot(10, 7)} animate={active ? { scale: [1, 1.3, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55, delay: baseSec * 0.26 }} />
      <motion.path initial={false} d="M10 14l5 2l3.5 -3.5" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.65, delay: baseSec * 0.16 }} />
      <motion.path initial={false} d="M18 12l1 -1l1 1l-1 1Z" style={pivot(19, 12)} animate={active ? { scale: [1, 1.25, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55, delay: baseSec * 0.3 }} />
    </svg>
  );
}

/* 3. UserCog — UserCogIcon */
export function UserCogIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M10 15H6a4 4 0 0 0 -4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <motion.g initial={false} style={pivot(18, 15)} animate={active ? { rotate: [0, 45, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }}>
        <circle cx="18" cy="15" r="3" />
        <path d="M14.305 16.53l.923 -.382" />
        <path d="M15.228 13.852l-.923 -.383" />
        <path d="M16.852 12.228l-.383 -.923" />
        <path d="M16.852 17.772l-.383 .924" />
        <path d="M19.148 12.228l.383 -.923" />
        <path d="M19.53 18.696l-.382 -.924" />
        <path d="M20.772 13.852l.924 -.383" />
        <path d="M20.772 16.148l.924 .383" />
      </motion.g>
    </svg>
  );
}

/* 4. UserExclamationPoint — UserExclamationPointIcon */
export function UserExclamationPointIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M15 15H9a4 4 0 0 0 -4 4v2" />
      <circle cx="12" cy="7" r="4" />
      <motion.path initial={false} d="M18.988 13v4" animate={active ? { pathLength: [0.2, 1], y: [0, 0.6, 0] } : { pathLength: 1, y: 0 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.72 }} />
      <motion.path initial={false} d="M18.988 21h.01" style={pivot(18.99, 21)} animate={active ? { scale: [1, 1.35, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55, delay: baseSec * 0.16 }} />
    </svg>
  );
}

/* 5. UserKey — UserKeyIcon */
export function UserKeyIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M3 21v-2a4 4 0 0 1 4 -4h6a4 4 0 0 1 2.072 .578" />
      <circle cx="10" cy="7" r="4" />
      <motion.g initial={false} style={pivot(20, 19)} animate={active ? { y: [0, -1.1, 0], rotate: [0, -8, 0] } : { y: 0, rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }}>
        <path d="M20 11v6" />
        <path d="M20 13h2" />
        <circle cx="20" cy="19" r="2" />
      </motion.g>
    </svg>
  );
}

/* 6. UserLock — UserLockIcon */
export function UserLockIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M9.5 15H7a4 4 0 0 0 -4 4v2" />
      <circle cx="10" cy="7" r="4" />
      <rect width="8" height="5" x="13" y="16" rx=".899" />
      <motion.path initial={false} d="M19 16v-2a2 2 0 0 0 -4 0v2" animate={active ? { y: [0, -1.4, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }} />
    </svg>
  );
}

/* 7. UserMinus — UserMinusIcon */
export function UserMinusIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M16 21v-2a4 4 0 0 0 -4 -4H6a4 4 0 0 0 -4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <motion.path initial={false} d="M22 11h-6" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.72 }} />
    </svg>
  );
}

/* 8. UserPen — UserPenIcon */
export function UserPenIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M11.5 15H7a4 4 0 0 0 -4 4v2" />
      <circle cx="10" cy="7" r="4" />
      <motion.path initial={false} d="M21.378 16.626a1 1 0 0 0 -3.004 -3.004l-4.01 4.012a2 2 0 0 0 -.506 .854l-.837 2.87a.5 .5 0 0 0 .62 .62l2.87 -.837a2 2 0 0 0 .854 -.506z" style={pivot(13.6, 21.3)} animate={active ? { rotate: [0, -9, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 9. UserQuestionMark — UserQuestionMarkIcon */
export function UserQuestionMarkIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M13.15 15H8a4 4 0 0 0 -4 4v2" />
      <circle cx="11" cy="7" r="4" />
      <motion.path initial={false} d="M19 17.5c.5 -1 2 -1 2 -2.5a2 2 0 0 0 -2 -2a2.5 2.5 0 0 0 -2 1" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.78 }} />
      <motion.path initial={false} d="M18.988 21h.01" style={pivot(18.99, 21)} animate={active ? { scale: [1, 1.35, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55, delay: baseSec * 0.16 }} />
    </svg>
  );
}

/* 10. UserRoundArrowLeft — UserRoundArrowLeftIcon */
export function UserRoundArrowLeftIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M2 21a8 8 0 0 1 12.664 -6.5" />
      <circle cx="10" cy="8" r="5" />
      <motion.g initial={false} animate={active ? { x: [0, -1.8, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }}>
        <path d="M19 16l-3 3" />
        <path d="M22 19h-6l3 3" />
      </motion.g>
    </svg>
  );
}

/* 11. UserRoundClock — UserRoundClockIcon */
export function UserRoundClockIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M2 21a8 8 0 0 1 6.898 -7.924" />
      <path d="M8.987 12.897a5 5 0 1 1 6.008 -4.673" />
      <circle cx="17" cy="17" r="5" />
      <motion.path initial={false} d="M17 15.5v1.7l1 .625" style={pivot(17, 17)} animate={active ? { rotate: [0, 45, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 12. UserRoundCog — UserRoundCogIcon */
export function UserRoundCogIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M2 21a8 8 0 0 1 10.434 -7.62" />
      <circle cx="10" cy="8" r="5" />
      <motion.g initial={false} style={pivot(18, 18)} animate={active ? { rotate: [0, 45, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }}>
        <circle cx="18" cy="18" r="3" />
        <path d="M14.305 19.53l.923 -.382" />
        <path d="M15.228 16.852l-.923 -.383" />
        <path d="M16.852 15.228l-.383 -.923" />
        <path d="M16.852 20.772l-.383 .924" />
        <path d="M19.148 15.228l.383 -.923" />
        <path d="M19.53 21.696l-.382 -.924" />
        <path d="M20.772 16.852l.924 -.383" />
        <path d="M20.772 19.148l.924 .383" />
      </motion.g>
    </svg>
  );
}

/* 13. UserRoundExclamationPoint — UserRoundExclamationPointIcon */
export function UserRoundExclamationPointIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M4 21a8 8 0 0 1 11.99 -6.934" />
      <circle cx="12" cy="8" r="5" />
      <motion.path initial={false} d="M19.99 13v4" animate={active ? { pathLength: [0.2, 1], y: [0, 0.6, 0] } : { pathLength: 1, y: 0 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.72 }} />
      <motion.path initial={false} d="M19.99 21H20" style={pivot(19.99, 21)} animate={active ? { scale: [1, 1.35, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55, delay: baseSec * 0.16 }} />
    </svg>
  );
}

/* 14. UserRoundGroup — UserRoundGroupIcon */
export function UserRoundGroupIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M17 21a5 5 0 0 0 -10 0" />
      <circle cx="12" cy="13" r="3" />
      <motion.g initial={false} animate={active ? { y: [0, -1.1, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.8 }}>
        <path d="M7.507 7.632A3.5 3.5 0 0 0 2 10.5" />
        <circle cx="5.5" cy="4.5" r="2.5" />
      </motion.g>
      <motion.g initial={false} animate={active ? { y: [0, -1.1, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.8, delay: baseSec * 0.12 }}>
        <path d="M22 10.5a3.5 3.5 0 0 0 -5.507 -2.868" />
        <circle cx="18.5" cy="4.5" r="2.5" />
      </motion.g>
    </svg>
  );
}

/* 15. UserRoundKey — UserRoundKeyIcon */
export function UserRoundKeyIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M2 21a8 8 0 0 1 12.868 -6.349" />
      <circle cx="10" cy="8" r="5" />
      <motion.g initial={false} style={pivot(19, 19)} animate={active ? { y: [0, -1.1, 0], rotate: [0, -8, 0] } : { y: 0, rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }}>
        <path d="M19 11v6" />
        <path d="M19 13h2" />
        <circle cx="19" cy="19" r="2" />
      </motion.g>
    </svg>
  );
}

/* 16. UserRound — UserRoundIcon */
export function UserRoundIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M20 21a8 8 0 0 0 -16 0" />
      <motion.circle initial={false} cx="12" cy="8" r="5" animate={active ? { y: [0, -1.1, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }} />
    </svg>
  );
}

/* 17. UserRoundMinus — UserRoundMinusIcon */
export function UserRoundMinusIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M2 21a8 8 0 0 1 13.292 -6" />
      <circle cx="10" cy="8" r="5" />
      <motion.path initial={false} d="M22 19h-6" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.72 }} />
    </svg>
  );
}

/* 18. UserRoundPen — UserRoundPenIcon */
export function UserRoundPenIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M2 21a8 8 0 0 1 10.821 -7.487" />
      <circle cx="10" cy="8" r="5" />
      <motion.path initial={false} d="M21.378 16.626a1 1 0 0 0 -3.004 -3.004l-4.01 4.012a2 2 0 0 0 -.506 .854l-.837 2.87a.5 .5 0 0 0 .62 .62l2.87 -.837a2 2 0 0 0 .854 -.506z" style={pivot(13.6, 21.3)} animate={active ? { rotate: [0, -9, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 19. UserRoundQuestionMark — UserRoundQuestionMarkIcon */
export function UserRoundQuestionMarkIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M3 21a8 8 0 0 1 11.021 -7.408" />
      <circle cx="11" cy="8" r="5" />
      <motion.path initial={false} d="M20 17.5c.5 -1 2 -1 2 -2.5a2 2 0 0 0 -2 -2a2.5 2.5 0 0 0 -2 1" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.78 }} />
      <motion.path initial={false} d="M19.99 21H20" style={pivot(19.99, 21)} animate={active ? { scale: [1, 1.35, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55, delay: baseSec * 0.16 }} />
    </svg>
  );
}

/* 20. UserRoundSearch — UserRoundSearchIcon */
export function UserRoundSearchIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <circle cx="10" cy="8" r="5" />
      <path d="M2 21a8 8 0 0 1 10.434 -7.62" />
      <motion.g initial={false} animate={active ? { x: [0, 1.1, -0.6, 0], y: [0, -0.8, 0.5, 0] } : { x: 0, y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }}>
        <circle cx="18" cy="18" r="3" />
        <path d="M22 22l-1.9 -1.9" />
      </motion.g>
    </svg>
  );
}

/* 21. UserRoundShield — UserRoundShieldIcon */
export function UserRoundShieldIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M2 21a8 8 0 0 1 8 -8a5 5 0 1 1 4.845 -3.759" />
      <motion.path initial={false} d="M22 17.5c0 2.5 -1.75 3.75 -3.83 4.474a.5 .5 0 0 1 -.335 -.005C15.75 21.25 14 20 14 17.5V14a.5 .5 0 0 1 .5 -.499c1 0 2.25 -.6 3.12 -1.36a.6 .6 0 0 1 .76 -.001c.875 .765 2.12 1.36 3.12 1.36a.5 .5 0 0 1 .5 .5z" style={pivot(18, 17.06)} animate={active ? { scale: [1, 1.1, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }} />
    </svg>
  );
}

/* 22. UserRoundStar — UserRoundStarIcon */
export function UserRoundStarIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M2 21a8 8 0 0 1 6.778 -7.905" />
      <path d="M8.927 12.885a5 5 0 1 1 6.061 -4.535" />
      <motion.path initial={false} d="M16.051 12.616a1 1 0 0 1 1.909 .024l.737 1.452a1 1 0 0 0 .737 .535l1.634 .256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0 -.282 .866l.259 1.613a1 1 0 0 1 -1.541 1.134l-1.465 -.75a1 1 0 0 0 -.912 0l-1.465 .75a1 1 0 0 1 -1.539 -1.133l.258 -1.613a1 1 0 0 0 -.282 -.867l-1.156 -1.152a1 1 0 0 1 .572 -1.822l1.633 -.256a1 1 0 0 0 .737 -.535z" style={pivot(17.01, 17.04)} animate={active ? { scale: [1, 1.14, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }} />
    </svg>
  );
}

/* 23. UserRoundStethoscope — UserRoundStethoscopeIcon */
export function UserRoundStethoscopeIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M20 21a8 8 0 0 0 -16 0" />
      <circle cx="12" cy="8" r="5" />
      <motion.path initial={false} d="M8 14.08V19" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.7 }} />
      <motion.path initial={false} d="M14 13.258V18.5" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.7, delay: baseSec * 0.12 }} />
      <motion.path initial={false} d="M12 21a2 2.5 0 0 1 4 0" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.65, delay: baseSec * 0.22 }} />
    </svg>
  );
}

/* 24. UserRoundX — UserRoundXIcon */
export function UserRoundXIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M2 21a8 8 0 0 1 11.531 -7.18" />
      <circle cx="10" cy="8" r="5" />
      <motion.path initial={false} d="M16.5 16.5l5 5" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.7 }} />
      <motion.path initial={false} d="M21.5 16.5l-5 5" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.7, delay: baseSec * 0.14 }} />
    </svg>
  );
}

/* 25. UserSearch — UserSearchIcon */
export function UserSearchIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <circle cx="10" cy="7" r="4" />
      <path d="M10.3 15H7a4 4 0 0 0 -4 4v2" />
      <motion.g initial={false} animate={active ? { x: [0, 1.1, -0.6, 0], y: [0, -0.8, 0.5, 0] } : { x: 0, y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }}>
        <circle cx="17" cy="17" r="3" />
        <path d="M21 21l-1.9 -1.9" />
      </motion.g>
    </svg>
  );
}

/* 26. UserStar — UserStarIcon */
export function UserStarIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M8 15H7a4 4 0 0 0 -4 4v2" />
      <circle cx="10" cy="7" r="4" />
      <motion.path initial={false} d="M16.051 12.616a1 1 0 0 1 1.909 .024l.737 1.452a1 1 0 0 0 .737 .535l1.634 .256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0 -.282 .866l.259 1.613a1 1 0 0 1 -1.541 1.134l-1.465 -.75a1 1 0 0 0 -.912 0l-1.465 .75a1 1 0 0 1 -1.539 -1.133l.258 -1.613a1 1 0 0 0 -.282 -.866l-1.156 -1.153a1 1 0 0 1 .572 -1.822l1.633 -.256a1 1 0 0 0 .737 -.535z" style={pivot(17.01, 17.04)} animate={active ? { scale: [1, 1.14, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }} />
    </svg>
  );
}

/* 27. UsersCollaboration — UsersCollaborationIcon */
export function UsersCollaborationIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M13 22a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2" />
      <path d="M3 12a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2" />
      <circle cx="17" cy="14" r="2" />
      <circle cx="7" cy="4" r="2" />
      <motion.path initial={false} d="M12.925 3.047a9 9 0 0 1 7.616 6.11" animate={active ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }} />
      <motion.path initial={false} d="M3.889 15.9a9 9 0 0 0 5.247 4.632" animate={active ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85, delay: baseSec * 0.14 }} />
    </svg>
  );
}

/* 28. UsersRoundCollaboration — UsersRoundCollaborationIcon */
export function UsersRoundCollaborationIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M21 22a4 4 0 0 0 -8 0" />
      <path d="M3 12a4 4 0 0 1 7.963 -.543" />
      <circle cx="17" cy="15" r="3" />
      <circle cx="7" cy="5" r="3" />
      <motion.path initial={false} d="M20.453 8.911a9 9 0 0 0 -6.696 -5.738" animate={active ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }} />
      <motion.path initial={false} d="M3.889 15.9a9 9 0 0 0 5.247 4.632" animate={active ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85, delay: baseSec * 0.14 }} />
    </svg>
  );
}

/* 29. UsersRound — UsersRoundIcon */
export function UsersRoundIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M18 21a8 8 0 0 0 -16 0" />
      <circle cx="10" cy="8" r="5" />
      <motion.path initial={false} d="M22 20c0 -3.37 -2 -6.5 -4 -8a5 5 0 0 0 -.45 -8.3" animate={active ? { x: [0, 1.2, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }} />
    </svg>
  );
}

/* 30. UtensilsCrossed — UtensilsCrossedIcon */
export function UtensilsCrossedIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} style={pivot(12, 12)} animate={active ? { rotate: [0, -7, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }}>
        <path d="M15 15L3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7 .7 2 .7 2.8 0z" />
        <path d="M15 15l7 7" />
      </motion.g>
      <motion.g initial={false} style={pivot(12, 12)} animate={active ? { rotate: [0, 7, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }}>
        <path d="M16 2l-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8" />
        <path d="M2.1 21.8l6.4 -6.3" />
        <path d="M19 5l-7 7" />
      </motion.g>
    </svg>
  );
}

/* 31. Utensils — UtensilsIcon */
export function UtensilsIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} animate={active ? { y: [0, -1.4, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }}>
        <path d="M3 2v7c0 1.1 .9 2 2 2h4a2 2 0 0 0 2 -2V2" />
        <path d="M7 2v20" />
      </motion.g>
      <motion.g initial={false} animate={active ? { y: [0, -1.4, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85, delay: baseSec * 0.12 }}>
        <path d="M21 15V2a5 5 0 0 0 -5 5v6c0 1.1 .9 2 2 2z" />
        <path d="M21 15v7" />
      </motion.g>
    </svg>
  );
}

/* 32. UtilityPole — UtilityPoleIcon */
export function UtilityPoleIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M12 2v20" />
      <path d="M2 5h20" />
      <motion.path initial={false} d="M3 3v2" animate={active ? { y: [0, -0.7, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.5 }} />
      <motion.path initial={false} d="M7 3v2" animate={active ? { y: [0, -0.7, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.5, delay: baseSec * 0.08 }} />
      <motion.path initial={false} d="M17 3v2" animate={active ? { y: [0, -0.7, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.5, delay: baseSec * 0.16 }} />
      <motion.path initial={false} d="M21 3v2" animate={active ? { y: [0, -0.7, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.5, delay: baseSec * 0.24 }} />
      <motion.path initial={false} d="M19 5l-7 7l-7 -7" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }} />
    </svg>
  );
}

/* 33. Variable — VariableIcon */
export function VariableIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M8 21s-4 -3 -4 -9s4 -9 4 -9" animate={active ? { x: [0, -0.9, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }} />
      <motion.path initial={false} d="M16 3s4 3 4 9s-4 9 -4 9" animate={active ? { x: [0, 0.9, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }} />
      <motion.path initial={false} d="M15 9l-6 6" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.65 }} />
      <motion.path initial={false} d="M9 9l6 6" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.65, delay: baseSec * 0.12 }} />
    </svg>
  );
}

/* 34. Vault — VaultIcon */
export function VaultIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
      <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
      <circle cx="7.5" cy="16.5" r=".5" fill="currentColor" />
      <circle cx="16.5" cy="16.5" r=".5" fill="currentColor" />
      <motion.g initial={false} style={pivot(12, 12)} animate={active ? { rotate: [0, 45, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }}>
        <circle cx="12" cy="12" r="2" />
        <path d="M7.9 7.9l2.7 2.7" />
        <path d="M13.4 10.6l2.7 -2.7" />
        <path d="M7.9 16.1l2.7 -2.7" />
        <path d="M13.4 13.4l2.7 2.7" />
      </motion.g>
    </svg>
  );
}

/* 35. VectorPolygon — VectorPolygonIcon */
export function VectorPolygonIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <circle cx="11" cy="4" r="2" />
      <circle cx="20" cy="8" r="2" />
      <circle cx="15" cy="20" r="2" />
      <circle cx="4" cy="13" r="2" />
      <motion.path initial={false} d="M12.828 4.813l5.344 2.375" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55 }} />
      <motion.path initial={false} d="M15.769 18.153l3.461 -8.306" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55, delay: baseSec * 0.1 }} />
      <motion.path initial={false} d="M5.687 14.074l7.625 4.852" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55, delay: baseSec * 0.2 }} />
      <motion.path initial={false} d="M9.772 5.579L5.228 11.42" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55, delay: baseSec * 0.3 }} />
    </svg>
  );
}

/* 36. VectorSquare — VectorSquareIcon */
export function VectorSquareIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <circle cx="5" cy="5" r="2" />
      <circle cx="19" cy="5" r="2" />
      <circle cx="19" cy="19" r="2" />
      <circle cx="5" cy="19" r="2" />
      <motion.path initial={false} d="M17.055 4.533a24 24 0 0 0 -10.11 0" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55 }} />
      <motion.path initial={false} d="M19.467 17.055a24 24 0 0 0 0 -10.11" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55, delay: baseSec * 0.1 }} />
      <motion.path initial={false} d="M6.945 19.467a24 24 0 0 0 10.11 0" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55, delay: baseSec * 0.2 }} />
      <motion.path initial={false} d="M4.533 6.945a24 24 0 0 0 0 10.11" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55, delay: baseSec * 0.3 }} />
    </svg>
  );
}

/* 37. Vegan — VeganIcon */
export function VeganIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M2 2a26.6 26.6 0 0 1 10 20c.9 -6.82 1.5 -9.5 4 -14" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.9 }} />
      <motion.path initial={false} d="M16 8q6 0 6 -6q-6 0 -6 6" style={pivot(16, 8)} animate={active ? { rotate: [0, 8, 0], scale: [1, 1.08, 1] } : { rotate: 0, scale: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85, delay: baseSec * 0.1 }} />
      <path d="M17.41 3.59a10 10 0 1 0 3 3" />
    </svg>
  );
}

/* 38. VenetianMask — VenetianMaskIcon */
export function VenetianMaskIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} style={pivot(12, 12)} animate={active ? { rotate: [0, -4, 3, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }}>
        <path d="M4 6a2 2 0 0 0 -2 2v4a5 5 0 0 0 5 5a8 8 0 0 1 5 2a8 8 0 0 1 5 -2a5 5 0 0 0 5 -5V8a2 2 0 0 0 -2 -2h-3a8 8 0 0 0 -5 2a8 8 0 0 0 -5 -2z" />
        <motion.path initial={false} d="M6 11c1.5 0 2.5 .5 3 2" style={pivot(7.5, 12)} animate={active ? { scaleY: [1, 0.3, 1] } : { scaleY: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.65 }} />
        <motion.path initial={false} d="M18 11c-1.5 0 -2.5 .5 -3 2" style={pivot(16.5, 12)} animate={active ? { scaleY: [1, 0.3, 1] } : { scaleY: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.65 }} />
      </motion.g>
    </svg>
  );
}

/* 39. VenusAndMars — VenusAndMarsIcon */
export function VenusAndMarsIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.circle initial={false} cx="12" cy="11" r="5" style={pivot(12, 11)} animate={active ? { scale: [1, 1.09, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.8 }} />
      <motion.path initial={false} d="M12 16v6" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.65 }} />
      <motion.path initial={false} d="M10 20h4" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.65, delay: baseSec * 0.1 }} />
      <motion.path initial={false} d="M21 2l-5.46 5.46" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.65, delay: baseSec * 0.08 }} />
      <path d="M17 2h4v4" />
    </svg>
  );
}

/* 40. Vibrate — VibrateIcon */
export function VibrateIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.rect initial={false} width="8" height="14" x="8" y="5" rx="2" animate={active ? { x: [0, -1.1, 1.1, -0.7, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
      <motion.path initial={false} d="M2 8l2 2l-2 2l2 2l-2 2" animate={active ? { x: [0, -1, 0], opacity: [1, 0.55, 1] } : { x: 0, opacity: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
      <motion.path initial={false} d="M22 8l-2 2l2 2l-2 2l2 2" animate={active ? { x: [0, 1, 0], opacity: [1, 0.55, 1] } : { x: 0, opacity: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
    </svg>
  );
}

/* 41. VibrateOff — VibrateOffIcon */
export function VibrateOffIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M10.657 5H14a2 2 0 0 1 2 2v3.343" />
      <path d="M16 16v1a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2V8" />
      <path d="M2 8l2 2l-2 2l2 2l-2 2" />
      <path d="M22 8l-2 2l2 2l-2 2l2 2" />
      <motion.path initial={false} d="M2 2l20 20" animate={active ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 42. VideoOff — VideoOffIcon */
export function VideoOffIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248 -3.062A.5 .5 0 0 1 22 7.87v8.196" />
      <path d="M16 16a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V8a2 2 0 0 1 2 -2h2" />
      <motion.path initial={false} d="M2 2l20 20" animate={active ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 43. Videotape — VideotapeIcon */
export function VideotapeIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="M2 8h20" />
      <motion.circle initial={false} cx="8" cy="14" r="2" style={pivot(8, 14)} animate={active ? { scale: [1, 1.15, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.8 }} />
      <motion.path initial={false} d="M8 12h8" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.75 }} />
      <motion.circle initial={false} cx="16" cy="14" r="2" style={pivot(16, 14)} animate={active ? { scale: [1, 1.15, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.8, delay: baseSec * 0.1 }} />
    </svg>
  );
}

/* 44. View — ViewIcon */
export function ViewIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M21 17v2a2 2 0 0 1 -2 2H5a2 2 0 0 1 -2 -2v-2" />
      <path d="M21 7V5a2 2 0 0 0 -2 -2H5a2 2 0 0 0 -2 2v2" />
      <motion.g initial={false} style={pivot(12, 12)} animate={active ? { scaleY: [1, 0.2, 1] } : { scaleY: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.8 }}>
        <circle cx="12" cy="12" r="1" />
        <path d="M18.944 12.33a1 1 0 0 0 0 -.66a7.5 7.5 0 0 0 -13.888 0a1 1 0 0 0 0 .66a7.5 7.5 0 0 0 13.888 0" />
      </motion.g>
    </svg>
  );
}

/* 45. Virus — VirusIcon */
export function VirusIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} style={pivot(12, 12)} animate={active ? { rotate: [0, 30, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }}>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 14.991h.01" />
        <path d="M13.99 10H14" />
        <path d="M9 12h.01" />
        <path d="M12 22v-3" />
        <path d="M12 2v3" />
        <path d="M13 22h-2" />
        <path d="M13 2h-2" />
        <path d="M16.5 19.794l-1 -1.733" />
        <path d="M16.5 4.205l-1 1.732" />
        <path d="M19.794 16.5l-1.732 -1" />
        <path d="M19.794 7.5l-1.732 1" />
        <path d="M2 12h3" />
        <path d="M2 13v-2" />
        <path d="M22 12h-3" />
        <path d="M22 13v-2" />
        <path d="M4.206 16.5l1.732 -1" />
        <path d="M4.206 7.5l1.732 1" />
        <path d="M7.5 19.794l1 -1.733" />
        <path d="M7.5 4.205l1 1.732" />
      </motion.g>
    </svg>
  );
}

/* 46. Voicemail — VoicemailIcon */
export function VoicemailIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.circle initial={false} cx="6" cy="12" r="4" style={pivot(6, 12)} animate={active ? { scale: [1, 1.1, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.8 }} />
      <motion.circle initial={false} cx="18" cy="12" r="4" style={pivot(18, 12)} animate={active ? { scale: [1, 1.1, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.8, delay: baseSec * 0.14 }} />
      <motion.path initial={false} d="M6 16h12" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.8 }} />
    </svg>
  );
}

/* 47. Volcano — VolcanoIcon */
export function VolcanoIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M2 22c1.817 -2.18 3.378 -4.49 4.551 -7a24.6 24.6 0 0 0 1.794 -5.316a.856 .856 0 0 1 1.26 -.566l.88 .472a3 3 0 0 0 3.03 0l.878 -.47a.856 .856 0 0 1 1.261 .565A25 25 0 0 0 17.942 16c1.104 2.127 2.485 4.112 4.058 6" />
      <path d="M6.551 15H9a2 2 0 0 1 2 2v1a2 2 0 0 0 4 0v-1a1 1 0 0 1 1 -1h1.942" />
      <motion.path initial={false} d="M12 5V2" animate={active ? { y: [0, -1.6, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }} />
      <motion.path initial={false} d="M5 3a3 3 0 0 1 2.83 2" animate={active ? { y: [0, -1.2, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85, delay: baseSec * 0.1 }} />
      <motion.path initial={false} d="M19 3a3 3 0 0 0 -2.83 2" animate={active ? { y: [0, -1.2, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85, delay: baseSec * 0.1 }} />
    </svg>
  );
}

/* 48. Volleyball — VolleyballIcon */
export function VolleyballIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} style={pivot(12, 12)} animate={active ? { rotate: [0, 36, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }}>
        <circle cx="12" cy="12" r="10" />
        <path d="M11 7a16 16 20 0 1 10.98 4.362" />
        <path d="M12 12a13 13 0 0 1 -8.66 5" />
        <path d="M16.83 13.634a16 16 0 0 1 -9.267 7.328" />
        <path d="M20.66 17A13 13 0 0 0 12 12a13 13 0 0 1 0 -10" />
        <path d="M8.17 15.366a16 16 0 0 1 -1.713 -11.69" />
      </motion.g>
    </svg>
  );
}

/* 49. Volume — VolumeIcon */
export function VolumeIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M11 4.702a.705 .705 0 0 0 -1.203 -.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0 -1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997 .413l3.383 3.384A.705 .705 0 0 0 11 19.298z" style={pivot(11, 12)} animate={active ? { scale: [1, 1.09, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.8 }} />
    </svg>
  );
}

/* 50. VolumeOff — VolumeOffIcon */
export function VolumeOffIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M16 9a5 5 0 0 1 .95 2.293" />
      <path d="M19.364 5.636a9 9 0 0 1 1.889 9.96" />
      <path d="M7 7l-.587 .587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0 -1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997 .413l3.383 3.384A.705 .705 0 0 0 11 19.298V11" />
      <path d="M9.828 4.172A.686 .686 0 0 1 11 4.657v.686" />
      <motion.path initial={false} d="M2 2l20 20" animate={active ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 51. Vote — VoteIcon */
export function VoteIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M5 7c0 -1.1 .9 -2 2 -2h10a2 2 0 0 1 2 2v12H5z" />
      <path d="M22 19H2" />
      <motion.path initial={false} d="M9 12l2 2l4 -4" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }} />
    </svg>
  );
}

/* 52. WalletCards — WalletCardsIcon */
export function WalletCardsIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path initial={false} d="M3 7h18" animate={active ? { y: [0, -1.2, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }} />
      <path d="M3 11h3.75a2 2 0 0 1 1.6 .8l.45 .6a4 4 0 0 0 6.4 0l.45 -.6a2 2 0 0 1 1.6 -.8H21" />
    </svg>
  );
}

/* 53. Wallpaper — WallpaperIcon */
export function WallpaperIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
      <motion.circle initial={false} cx="8" cy="9" r="2" style={pivot(8, 9)} animate={active ? { scale: [1, 1.18, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.7 }} />
      <motion.path initial={false} d="M9 17l6.1 -6.1a2 2 0 0 1 2.81 .01L22 15" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85, delay: baseSec * 0.1 }} />
    </svg>
  );
}

/* 54. Wand — WandIcon */
export function WandIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M3 21l9 -9" />
      <path d="M15 9h.01" />
      <motion.g initial={false} style={pivot(15, 9)} animate={active ? { scale: [1, 1.18, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }}>
        <path d="M15 4V2" />
        <path d="M15 16v-2" />
        <path d="M8 9h2" />
        <path d="M20 9h2" />
        <path d="M17.8 11.8L19 13" />
        <path d="M17.8 6.2L19 5" />
        <path d="M12.2 6.2L11 5" />
      </motion.g>
    </svg>
  );
}

/* 55. WandSparkles — WandSparklesIcon */
export function WandSparklesIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} style={pivot(4, 20)} animate={active ? { rotate: [0, -6, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }}>
        <path d="M21.64 3.64l-1.28 -1.28a1.21 1.21 0 0 0 -1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.21 1.21 0 0 0 1.72 0L21.64 5.36a1.21 1.21 0 0 0 0 -1.72" />
        <path d="M14 7l3 3" />
      </motion.g>
      <motion.g initial={false} style={pivot(5, 8)} animate={active ? { scale: [1, 1.25, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.65 }}>
        <path d="M5 6v4" />
        <path d="M7 8H3" />
      </motion.g>
      <motion.g initial={false} style={pivot(10, 3)} animate={active ? { scale: [1, 1.25, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.65, delay: baseSec * 0.12 }}>
        <path d="M10 2v2" />
        <path d="M11 3H9" />
      </motion.g>
      <motion.g initial={false} style={pivot(19, 16)} animate={active ? { scale: [1, 1.25, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.65, delay: baseSec * 0.24 }}>
        <path d="M19 14v4" />
        <path d="M21 16h-4" />
      </motion.g>
    </svg>
  );
}

/* 56. Wardrobe — WardrobeIcon */
export function WardrobeIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M20 22V4a2 2 0 0 0 -2 -2H6a2 2 0 0 0 -2 2v18" />
      <path d="M20 16H4" />
      <path d="M4 20h16" />
      <path d="M12 2v14" />
      <motion.path initial={false} d="M8 9h.01" animate={active ? { x: [0, -0.8, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.8 }} />
      <motion.path initial={false} d="M16 9h.01" animate={active ? { x: [0, 0.8, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.8 }} />
    </svg>
  );
}

/* 57. Warehouse — WarehouseIcon */
export function WarehouseIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M22 19a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V8a2 2 0 0 1 1.132 -1.803l7.95 -3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z" />
      <path d="M18 21V10a1 1 0 0 0 -1 -1H7a1 1 0 0 0 -1 1v11" />
      <motion.path initial={false} d="M6 13h12" animate={active ? { y: [0, -1.1, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }} />
      <motion.path initial={false} d="M6 17h12" animate={active ? { y: [0, -1.1, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85, delay: baseSec * 0.1 }} />
    </svg>
  );
}

/* 58. WarehouseWaves — WarehouseWavesIcon */
export function WarehouseWavesIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M2 11V8a2 2 0 0 1 1.132 -1.803l7.95 -3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8v3" />
      <path d="M6 11v-1a1 1 0 0 1 1 -1h10a1 1 0 0 1 1 1v1" />
      <motion.path initial={false} d="M2 16q2.5 2 5 0t5 0t5 0t5 0" animate={active ? { x: [0, 1.3, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
      <motion.path initial={false} d="M2 21q2.5 2 5 0t5 0t5 0t5 0" animate={active ? { x: [0, -1.3, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
    </svg>
  );
}

/* 59. WashingMachine — WashingMachineIcon */
export function WashingMachineIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <rect width="18" height="20" x="3" y="2" rx="2" />
      <path d="M3 6h3" />
      <path d="M17 6h.01" />
      <circle cx="12" cy="13" r="5" />
      <motion.path initial={false} d="M12 18a2.5 2.5 0 0 0 0 -5a2.5 2.5 0 0 1 0 -5" style={pivot(12, 13)} animate={active ? { rotate: [0, 90, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
    </svg>
  );
}

/* 60. WavesArrowDown — WavesArrowDownIcon */
export function WavesArrowDownIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} animate={active ? { y: [0, 1.8, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }}>
        <path d="M12 3v6l3 -3" />
        <path d="M9 6l3 3" />
      </motion.g>
      <motion.path initial={false} d="M2 14c.6 .5 1.2 1 2.5 1c2.5 0 2.5 -2 5 -2c2.6 0 2.4 2 5 2c2.5 0 2.5 -2 5 -2c1.3 0 1.9 .5 2.5 1" animate={active ? { x: [0, 1.1, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
      <motion.path initial={false} d="M2 20c.6 .5 1.2 1 2.5 1c2.5 0 2.5 -2 5 -2c2.6 0 2.4 2 5 2c2.5 0 2.5 -2 5 -2c1.3 0 1.9 .5 2.5 1" animate={active ? { x: [0, -1.1, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
    </svg>
  );
}

/* 61. WavesArrowUp — WavesArrowUpIcon */
export function WavesArrowUpIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} animate={active ? { y: [0, -1.8, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }}>
        <path d="M12 3v6" />
        <path d="M9 6l3 -3l3 3" />
      </motion.g>
      <motion.path initial={false} d="M2 14c.6 .5 1.2 1 2.5 1c2.5 0 2.5 -2 5 -2c2.6 0 2.4 2 5 2c2.5 0 2.5 -2 5 -2c1.3 0 1.9 .5 2.5 1" animate={active ? { x: [0, 1.1, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
      <motion.path initial={false} d="M2 20c.6 .5 1.2 1 2.5 1c2.5 0 2.5 -2 5 -2c2.6 0 2.4 2 5 2c2.5 0 2.5 -2 5 -2c1.3 0 1.9 .5 2.5 1" animate={active ? { x: [0, -1.1, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
    </svg>
  );
}

/* 62. WavesHorizontal — WavesHorizontalIcon */
export function WavesHorizontalIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M2 5q2.5 2 5 0t5 0t5 0t5 0" animate={active ? { x: [0, 1.5, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
      <motion.path initial={false} d="M2 12q2.5 2 5 0t5 0t5 0t5 0" animate={active ? { x: [0, -1.5, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec, delay: baseSec * 0.08 }} />
      <motion.path initial={false} d="M2 19q2.5 2 5 0t5 0t5 0t5 0" animate={active ? { x: [0, 1.5, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec, delay: baseSec * 0.16 }} />
    </svg>
  );
}

/* 63. WavesLadder — WavesLadderIcon */
export function WavesLadderIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M19 5a2 2 0 0 0 -2 2v11" />
      <path d="M9 5a2 2 0 0 0 -2 2v11" />
      <path d="M7 13h10" />
      <path d="M7 9h10" />
      <motion.path initial={false} d="M2 18c.6 .5 1.2 1 2.5 1c2.5 0 2.5 -2 5 -2c2.6 0 2.4 2 5 2c2.5 0 2.5 -2 5 -2c1.3 0 1.9 .5 2.5 1" animate={active ? { x: [0, 1.4, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
    </svg>
  );
}

/* 64. WavesVertical — WavesVerticalIcon */
export function WavesVerticalIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M5 2q2 2.5 0 5t0 5t0 5t0 5" animate={active ? { y: [0, -1.5, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
      <motion.path initial={false} d="M12 2q2 2.5 0 5t0 5t0 5t0 5" animate={active ? { y: [0, 1.5, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec, delay: baseSec * 0.08 }} />
      <motion.path initial={false} d="M19 2q2 2.5 0 5t0 5t0 5t0 5" animate={active ? { y: [0, -1.5, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec, delay: baseSec * 0.16 }} />
    </svg>
  );
}

/* 65. Waypoints — WaypointsIcon */
export function WaypointsIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <circle cx="12" cy="4" r="2" />
      <circle cx="4" cy="12" r="2" />
      <circle cx="20" cy="12" r="2" />
      <circle cx="12" cy="20" r="2" />
      <motion.path initial={false} d="M10.586 5.414l-5.172 5.172" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.6 }} />
      <motion.path initial={false} d="M6 12h12" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.6, delay: baseSec * 0.14 }} />
      <motion.path initial={false} d="M18.586 13.414l-5.172 5.172" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.6, delay: baseSec * 0.28 }} />
    </svg>
  );
}

/* 66. Webcam — WebcamIcon */
export function WebcamIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <circle cx="12" cy="10" r="8" />
      <path d="M7 22h10" />
      <path d="M12 22v-4" />
      <motion.circle initial={false} cx="12" cy="10" r="3" style={pivot(12, 10)} animate={active ? { scale: [1, 1.2, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.8 }} />
    </svg>
  );
}

/* 67. Webhook — WebhookIcon */
export function WebhookIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M18 16.98h-5.99c-1.1 0 -1.95 .94 -2.48 1.9A4 4 0 0 1 2 17c.01 -.7 .2 -1.4 .57 -2" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.72 }} />
      <motion.path initial={false} d="M6 17l3.13 -5.78c.53 -.97 .1 -2.18 -.5 -3.1a4 4 0 1 1 6.89 -4.06" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.72, delay: baseSec * 0.12 }} />
      <motion.path initial={false} d="M12 6l3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.72, delay: baseSec * 0.24 }} />
    </svg>
  );
}

/* 68. WebhookOff — WebhookOffIcon */
export function WebhookOffIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M17 17h-5c-1.09 -.02 -1.94 .92 -2.5 1.9A3 3 0 1 1 2.57 15" />
      <path d="M9 3.4a4 4 0 0 1 6.52 .66" />
      <path d="M6 17l3.1 -5.8a2.5 2.5 0 0 0 .057 -2.05" />
      <path d="M20.3 20.3a4 4 0 0 1 -2.3 .7" />
      <path d="M18.6 13a4 4 0 0 1 3.357 3.414" />
      <path d="M12 6l.6 1" />
      <motion.path initial={false} d="M2 2l20 20" animate={active ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 69. Weight — WeightIcon */
export function WeightIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} animate={active ? { y: [0, 1.4, -0.4, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }}>
        <circle cx="12" cy="5" r="3" />
        <path d="M6.5 8a2 2 0 0 0 -1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925 -2.54L19.4 9.5A2 2 0 0 0 17.48 8Z" />
      </motion.g>
    </svg>
  );
}

/* 70. WeightTilde — WeightTildeIcon */
export function WeightTildeIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <circle cx="12" cy="5" r="3" />
      <path d="M6.5 8a2 2 0 0 0 -1.906 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925 -2.54L19.4 9.5A2 2 0 0 0 17.48 8z" />
      <motion.path initial={false} d="M7.999 15a2.5 2.5 0 0 1 4 0a2.5 2.5 0 0 0 4 0" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }} />
    </svg>
  );
}

/* 71. Wheat — WheatIcon */
export function WheatIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} style={pivot(2, 22)} animate={active ? { rotate: [0, 5, -3, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }}>
        <path d="M2 22L16 8" />
        <path d="M3.47 12.53L5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53 -1.53a3.5 3.5 0 0 1 0 -4.94" />
        <path d="M7.47 8.53L9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53 -1.53a3.5 3.5 0 0 1 0 -4.94" />
        <path d="M11.47 4.53L13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53 -1.53a3.5 3.5 0 0 1 0 -4.94" />
        <path d="M20 2h2v2a4 4 0 0 1 -4 4h-2V6a4 4 0 0 1 4 -4" />
        <path d="M11.47 17.47L13 19l-1.53 1.53a3.5 3.5 0 0 1 -4.94 0L5 19l1.53 -1.53a3.5 3.5 0 0 1 4.94 0" />
        <path d="M15.47 13.47L17 15l-1.53 1.53a3.5 3.5 0 0 1 -4.94 0L9 15l1.53 -1.53a3.5 3.5 0 0 1 4.94 0" />
        <path d="M19.47 9.47L21 11l-1.53 1.53a3.5 3.5 0 0 1 -4.94 0L13 11l1.53 -1.53a3.5 3.5 0 0 1 4.94 0" />
      </motion.g>
    </svg>
  );
}

/* 72. WheatOff — WheatOffIcon */
export function WheatOffIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M2 22l10 -10" />
      <path d="M16 8l-1.17 1.17" />
      <path d="M3.47 12.53L5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53 -1.53a3.5 3.5 0 0 1 0 -4.94" />
      <path d="M8 8l-.53 .53a3.5 3.5 0 0 0 0 4.94L9 15l1.53 -1.53c.55 -.55 .88 -1.25 .98 -1.97" />
      <path d="M10.91 5.26c.15 -.26 .34 -.51 .56 -.73L13 3l1.53 1.53a3.5 3.5 0 0 1 .28 4.62" />
      <path d="M20 2h2v2a4 4 0 0 1 -4 4h-2V6a4 4 0 0 1 4 -4" />
      <path d="M11.47 17.47L13 19l-1.53 1.53a3.5 3.5 0 0 1 -4.94 0L5 19l1.53 -1.53a3.5 3.5 0 0 1 4.94 0" />
      <path d="M16 16l-.53 .53a3.5 3.5 0 0 1 -4.94 0L9 15l1.53 -1.53a3.5 3.5 0 0 1 1.97 -.98" />
      <path d="M18.74 13.09c.26 -.15 .51 -.34 .73 -.56L21 11l-1.53 -1.53a3.5 3.5 0 0 0 -4.62 -.28" />
      <motion.path initial={false} d="M2 2l20 20" animate={active ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 73. WholeWord — WholeWordIcon */
export function WholeWordIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <circle cx="7" cy="12" r="3" />
      <path d="M10 9v6" />
      <circle cx="17" cy="12" r="3" />
      <path d="M14 7v8" />
      <motion.path initial={false} d="M22 17v1c0 .5 -.5 1 -1 1H3c-.5 0 -1 -.5 -1 -1v-1" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }} />
    </svg>
  );
}

/* 74. WifiCog — WifiCogIcon */
export function WifiCogIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M2 8.82a15 15 0 0 1 20 0" />
      <path d="M5 12.859a10 10 0 0 1 10.18 -2.342" />
      <path d="M8.5 16.429a5 5 0 0 1 1.998 -1.2" />
      <motion.g initial={false} style={pivot(18, 18)} animate={active ? { rotate: [0, 45, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }}>
        <circle cx="18" cy="18" r="3" />
        <path d="M14.305 19.53l.923 -.382" />
        <path d="M15.228 16.852l-.923 -.383" />
        <path d="M16.852 15.228l-.383 -.923" />
        <path d="M16.852 20.772l-.383 .924" />
        <path d="M19.148 15.228l.383 -.923" />
        <path d="M19.53 21.696l-.382 -.924" />
        <path d="M20.772 16.852l.924 -.383" />
        <path d="M20.772 19.148l.924 .383" />
      </motion.g>
    </svg>
  );
}

/* 75. WifiHigh — WifiHighIcon */
export function WifiHighIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M12 20h.01" style={pivot(12, 20)} animate={active ? { scale: [1, 1.3, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.55 }} />
      <motion.path initial={false} d="M8.5 16.429a5 5 0 0 1 7 0" animate={active ? { opacity: [1, 0.3, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.7, delay: baseSec * 0.1 }} />
      <motion.path initial={false} d="M5 12.859a10 10 0 0 1 14 0" animate={active ? { opacity: [1, 0.3, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.7, delay: baseSec * 0.22 }} />
    </svg>
  );
}

/* 76. WifiLock — WifiLockIcon */
export function WifiLockIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M2 8.82a15 15 0 0 1 20 0" />
      <path d="M5 12.859a10 10 0 0 1 8.436 -2.756" />
      <path d="M8.5 16.429a5 5 0 0 1 1.794 -1.13" />
      <rect width="8" height="5" x="14" y="16" rx="1" />
      <motion.path initial={false} d="M20 16v-2a2 2 0 0 0 -4 0v2" animate={active ? { y: [0, -1.4, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }} />
    </svg>
  );
}

/* 77. WifiLow — WifiLowIcon */
export function WifiLowIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M12 20h.01" style={pivot(12, 20)} animate={active ? { scale: [1, 1.3, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.55 }} />
      <motion.path initial={false} d="M8.5 16.429a5 5 0 0 1 7 0" animate={active ? { opacity: [1, 0.3, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.72, delay: baseSec * 0.12 }} />
    </svg>
  );
}

/* 78. WifiOff — WifiOffIcon */
export function WifiOffIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M12 20h.01" />
      <path d="M8.5 16.429a5 5 0 0 1 7 0" />
      <path d="M5 12.859a10 10 0 0 1 5.17 -2.69" />
      <path d="M19 12.859a10 10 0 0 0 -2.007 -1.523" />
      <path d="M2 8.82a15 15 0 0 1 4.177 -2.643" />
      <path d="M22 8.82a15 15 0 0 0 -11.288 -3.764" />
      <motion.path initial={false} d="M2 2l20 20" animate={active ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 79. WifiPen — WifiPenIcon */
export function WifiPenIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M2 8.82a15 15 0 0 1 20 0" />
      <path d="M5 12.859a10 10 0 0 1 10.5 -2.222" />
      <path d="M8.5 16.429a5 5 0 0 1 3 -1.406" />
      <motion.path initial={false} d="M21.378 16.626a1 1 0 0 0 -3.004 -3.004l-4.01 4.012a2 2 0 0 0 -.506 .854l-.837 2.87a.5 .5 0 0 0 .62 .62l2.87 -.837a2 2 0 0 0 .854 -.506z" style={pivot(13.6, 21.3)} animate={active ? { rotate: [0, -9, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 80. WifiZero — WifiZeroIcon */
export function WifiZeroIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M12 20h.01" style={pivot(12, 20)} animate={active ? { scale: [1, 1.35, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.8 }} />
    </svg>
  );
}

/* 81. WindArrowDown — WindArrowDownIcon */
export function WindArrowDownIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} animate={active ? { y: [0, 1.8, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }}>
        <path d="M11 3v6" />
        <path d="M8 6l3 3l3 -3" />
      </motion.g>
      <motion.path initial={false} d="M17.5 9a2.5 2.5 0 1 1 2 4H2" animate={active ? { x: [0, 1.4, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
      <motion.path initial={false} d="M12.8 20.6A2 2 0 1 0 14 17H2" animate={active ? { x: [0, 1.1, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec, delay: baseSec * 0.1 }} />
    </svg>
  );
}

/* 82. WindArrowUp — WindArrowUpIcon */
export function WindArrowUpIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} animate={active ? { y: [0, -1.8, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }}>
        <path d="M11 3v6" />
        <path d="M8 6l3 -3l3 3" />
      </motion.g>
      <motion.path initial={false} d="M17.5 9a2.5 2.5 0 1 1 2 4H2" animate={active ? { x: [0, 1.4, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
      <motion.path initial={false} d="M12.8 20.6A2 2 0 1 0 14 17H2" animate={active ? { x: [0, 1.1, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec, delay: baseSec * 0.1 }} />
    </svg>
  );
}

/* 83. Wine — WineIcon */
export function WineIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M8 22h8" />
      <motion.g initial={false} style={pivot(12, 22)} animate={active ? { rotate: [0, -7, 4, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }}>
        <path d="M12 15v7" />
        <path d="M12 15a5 5 0 0 0 5 -5c0 -2 -.5 -4 -2 -8H9c-1.5 4 -2 6 -2 8a5 5 0 0 0 5 5" />
        <path d="M7 10h10" />
      </motion.g>
    </svg>
  );
}

/* 84. WineOff — WineOffIcon */
export function WineOffIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M8 22h8" />
      <path d="M7 10h3" />
      <path d="M17 10h-1.343" />
      <path d="M12 15v7" />
      <path d="M7.307 7.307A12.3 12.3 0 0 0 7 10a5 5 0 0 0 7.391 4.391" />
      <path d="M8.638 2.981Q8.807 2.511 9 2h6c1.5 4 2 6 2 8q-.001 .613 -.145 1.198" />
      <motion.path initial={false} d="M2 2l20 20" animate={active ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 85. Workflow — WorkflowIcon */
export function WorkflowIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <rect width="8" height="8" x="3" y="3" rx="2" />
      <rect width="8" height="8" x="13" y="13" rx="2" />
      <motion.path initial={false} d="M7 11v4a2 2 0 0 0 2 2h4" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }} />
    </svg>
  );
}

/* 86. Worm — WormIcon */
export function WormIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} style={pivot(11, 12)} animate={active ? { x: [0, 1.4, 0], scaleX: [1, 1.04, 1] } : { x: 0, scaleX: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }}>
        <path d="M19 12l-1.5 3" />
        <path d="M19.63 18.81L22 20" />
        <path d="M6.47 8.23a1.68 1.68 0 0 1 2.44 1.93l-.64 2.08a6.76 6.76 0 0 0 10.16 7.67l.42 -.27a1 1 0 1 0 -2.73 -4.21l-.42 .27a1.76 1.76 0 0 1 -2.63 -1.99l.64 -2.08A6.66 6.66 0 0 0 3.94 3.9l-.7 .4a1 1 0 1 0 2.55 4.34z" />
      </motion.g>
    </svg>
  );
}

/* 87. XLineTop — XLineTopIcon */
export function XLineTopIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M18 4H6" />
      <motion.path initial={false} d="M18 8L6 20" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.72 }} />
      <motion.path initial={false} d="M6 8l12 12" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.72, delay: baseSec * 0.14 }} />
    </svg>
  );
}

/* 88. ZapOff — ZapOffIcon */
export function ZapOffIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M10.768 5.111L13.44 2.44a1.5 1.5 0 0 1 2.474 1.561l-1.633 4.625" />
      <path d="M18.889 13.232l.672 -.672A1.5 1.5 0 0 0 18.5 10h-2.844" />
      <path d="M7.94 7.94l-3.5 3.499A1.5 1.5 0 0 0 5.5 14h4.002a.5 .5 0 0 1 .471 .666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l5.5 -5.5" />
      <motion.path initial={false} d="M2 2l20 20" animate={active ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 89. ZodiacAquarius — ZodiacAquariusIcon */
export function ZodiacAquariusIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M2 10l2.456 -3.684a.7 .7 0 0 1 1.106 -.013l2.39 3.413a.7 .7 0 0 0 1.096 -.001l2.402 -3.432a.7 .7 0 0 1 1.098 0l2.402 3.432a.7 .7 0 0 0 1.098 0l2.389 -3.413a.7 .7 0 0 1 1.106 .013L22 10" animate={active ? { x: [0, 1.3, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
      <motion.path initial={false} d="M2 18.002l2.456 -3.684a.7 .7 0 0 1 1.106 -.013l2.39 3.413a.7 .7 0 0 0 1.097 0l2.402 -3.432a.7 .7 0 0 1 1.098 0l2.402 3.432a.7 .7 0 0 0 1.098 0l2.389 -3.413a.7 .7 0 0 1 1.106 .013L22 18.002" animate={active ? { x: [0, -1.3, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
    </svg>
  );
}

/* 90. ZodiacAries — ZodiacAriesIcon */
export function ZodiacAriesIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M7 12a4.5 4.5 0 1 1 5 -4.5V21" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.9 }} />
      <motion.path initial={false} d="M12 7.5a4.5 4.5 0 1 1 5 4.5" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.9, delay: baseSec * 0.08 }} />
    </svg>
  );
}

/* 91. ZodiacCancer — ZodiacCancerIcon */
export function ZodiacCancerIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.circle initial={false} cx="6.5" cy="9.5" r="3.5" style={pivot(6.5, 9.5)} animate={active ? { scale: [1, 1.1, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.7 }} />
      <motion.path initial={false} d="M3 9.5A9 6.5 0 0 1 18.5 5" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }} />
      <motion.circle initial={false} cx="17.5" cy="14.5" r="3.5" style={pivot(17.5, 14.5)} animate={active ? { scale: [1, 1.1, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.7, delay: baseSec * 0.1 }} />
      <motion.path initial={false} d="M21 14.5A9 6.5 0 0 1 5.5 19" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85, delay: baseSec * 0.1 }} />
    </svg>
  );
}

/* 92. ZodiacCapricorn — ZodiacCapricornIcon */
export function ZodiacCapricornIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M7 19V6a3 3 0 0 0 -3 -3" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.75 }} />
      <motion.path initial={false} d="M11 21a3 3 0 0 0 3 -3V6.5a1 1 0 0 0 -7 0" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85, delay: baseSec * 0.1 }} />
      <motion.circle initial={false} cx="17" cy="17" r="3" style={pivot(17, 17)} animate={active ? { scale: [1, 1.15, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.65, delay: baseSec * 0.2 }} />
    </svg>
  );
}

/* 93. ZodiacGemini — ZodiacGeminiIcon */
export function ZodiacGeminiIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M20 3A17 17 0 0 1 4 3" />
      <path d="M4 21a17 17 0 0 1 16 0" />
      <motion.path initial={false} d="M8 4.525v14.948" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.8 }} />
      <motion.path initial={false} d="M16 4.525v14.948" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.8, delay: baseSec * 0.12 }} />
    </svg>
  );
}

/* 94. ZodiacLibra — ZodiacLibraIcon */
export function ZodiacLibraIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M3 20h18" />
      <motion.path initial={false} d="M3 16h6.857c.162 -.012 .19 -.323 .038 -.38a6 6 0 1 1 4.212 0c-.153 .057 -.125 .368 .038 .38H21" animate={active ? { y: [0, -1.3, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }} />
    </svg>
  );
}

/* 95. ZodiacOphiuchus — ZodiacOphiuchusIcon */
export function ZodiacOphiuchusIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M6 3v12a6 6 0 0 0 12 0V3" />
      <motion.path initial={false} d="M3 10a6.06 6.06 0 0 1 9 0a6.06 6.06 0 0 0 9 0" animate={active ? { x: [0, 1.3, -0.9, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
    </svg>
  );
}

/* 96. ZodiacPisces — ZodiacPiscesIcon */
export function ZodiacPiscesIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M5 3a15 15 0 0 1 0 18" animate={active ? { x: [0, -0.8, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }} />
      <motion.path initial={false} d="M19 21a15 15 0 0 1 0 -18" animate={active ? { x: [0, 0.8, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }} />
      <motion.path initial={false} d="M20 12H4" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.8 }} />
    </svg>
  );
}

/* 97. ZodiacSagittarius — ZodiacSagittariusIcon */
export function ZodiacSagittariusIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} animate={active ? { x: [0, 1.4, 0], y: [0, -1.4, 0] } : { x: 0, y: 0 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }}>
        <path d="M21 3L3 21" />
        <path d="M15 3h6v6" />
        <path d="M9 9l6 6" />
      </motion.g>
    </svg>
  );
}

/* 98. ZodiacScorpio — ZodiacScorpioIcon */
export function ZodiacScorpioIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M5 5.5A2.5 2.5 0 0 0 2.5 3" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.5 }} />
      <motion.path initial={false} d="M5 19V5.5a1 1 0 0 1 5 0" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.7, delay: baseSec * 0.08 }} />
      <motion.path initial={false} d="M10 19V5.5a1 1 0 0 1 5 0V17a2 2 0 0 0 2 2h5l-3 -3" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85, delay: baseSec * 0.16 }} />
      <motion.path initial={false} d="M22 19l-3 3" style={pivot(22, 19)} animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.5, delay: baseSec * 0.34 }} />
    </svg>
  );
}

/* 99. ZodiacTaurus — ZodiacTaurusIcon */
export function ZodiacTaurusIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.circle initial={false} cx="12" cy="15" r="6" style={pivot(12, 15)} animate={active ? { scale: [1, 1.06, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }} />
      <motion.path initial={false} d="M18 3A6 6 0 0 1 6 3" animate={active ? { y: [0, -1.3, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }} />
    </svg>
  );
}

/* 100. ZodiacVirgo — ZodiacVirgoIcon */
export function ZodiacVirgoIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M6 19V6a3 3 0 0 0 -3 -3" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.65 }} />
      <motion.path initial={false} d="M6 5.5a1 1 0 0 1 5 0V19" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.72, delay: baseSec * 0.08 }} />
      <motion.path initial={false} d="M11 5.5a1 1 0 0 1 5 0V16a5 5 0 0 0 5 5" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.8, delay: baseSec * 0.16 }} />
      <motion.path initial={false} d="M16 11.5a1 1 0 0 1 5 0V16a5 5 0 0 1 -5 5" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.72, delay: baseSec * 0.24 }} />
    </svg>
  );
}

export const ANIMATED_BATCH_4G_ITEMS: AnimatedBatch4GItem[] = [
  { id: "usb-c-port", label: "Usb C Port", componentName: "UsbCPortIcon", motionSpec: "Anchored port shell; center bar pathLength draws 0.2->1", category: "Batch 4G", Icon: UsbCPortIcon },
  { id: "usb", label: "Usb", componentName: "UsbIcon", motionSpec: "Trunk traces first; circle and square branches follow sequentially", category: "Batch 4G", Icon: UsbIcon },
  { id: "user-cog", label: "User Cog", componentName: "UserCogIcon", motionSpec: "Anchored user; cog teeth and ring turn 45° around (18, 15)", category: "Batch 4G", Icon: UserCogIcon },
  { id: "user-exclamation-point", label: "User Exclamation Point", componentName: "UserExclamationPointIcon", motionSpec: "Anchored user; stem draws with +0.6px drop, dot pops at (18.99, 21)", category: "Batch 4G", Icon: UserExclamationPointIcon },
  { id: "user-key", label: "User Key", componentName: "UserKeyIcon", motionSpec: "Anchored user; key lifts -1.2px and rotates -8° around (20, 19)", category: "Batch 4G", Icon: UserKeyIcon },
  { id: "user-lock", label: "User Lock", componentName: "UserLockIcon", motionSpec: "Anchored user & lock body; shackle rises -1.4px and settles", category: "Batch 4G", Icon: UserLockIcon },
  { id: "user-minus", label: "User Minus", componentName: "UserMinusIcon", motionSpec: "Anchored user; minus bar pathLength draws 0.15->1", category: "Batch 4G", Icon: UserMinusIcon },
  { id: "user-pen", label: "User Pen", componentName: "UserPenIcon", motionSpec: "Anchored user; pen rocks -9° around nib pivot (13.6, 21.3)", category: "Batch 4G", Icon: UserPenIcon },
  { id: "user-question-mark", label: "User Question Mark", componentName: "UserQuestionMarkIcon", motionSpec: "Anchored user; question hook pathLength draws, dot pulses at (18.99, 21)", category: "Batch 4G", Icon: UserQuestionMarkIcon },
  { id: "user-round-arrow-left", label: "User Round Arrow Left", componentName: "UserRoundArrowLeftIcon", motionSpec: "Anchored user; arrow group shifts -1.8px left and returns", category: "Batch 4G", Icon: UserRoundArrowLeftIcon },
  { id: "user-round-clock", label: "User Round Clock", componentName: "UserRoundClockIcon", motionSpec: "Anchored user & dial; hands rotate 45° around (17, 17)", category: "Batch 4G", Icon: UserRoundClockIcon },
  { id: "user-round-cog", label: "User Round Cog", componentName: "UserRoundCogIcon", motionSpec: "Anchored user; cog turns 45° around (18, 18)", category: "Batch 4G", Icon: UserRoundCogIcon },
  { id: "user-round-exclamation-point", label: "User Round Exclamation Point", componentName: "UserRoundExclamationPointIcon", motionSpec: "Anchored user; stem draws with +0.6px drop, dot pops at (19.99, 21)", category: "Batch 4G", Icon: UserRoundExclamationPointIcon },
  { id: "user-round-group", label: "User Round Group", componentName: "UserRoundGroupIcon", motionSpec: "Foreground anchors; side silhouettes lift -1.1px in staggered sequence", category: "Batch 4G", Icon: UserRoundGroupIcon },
  { id: "user-round-key", label: "User Round Key", componentName: "UserRoundKeyIcon", motionSpec: "Anchored user; key lifts -1.1px and rotates -8° around (19, 19)", category: "Batch 4G", Icon: UserRoundKeyIcon },
  { id: "user-round", label: "User Round", componentName: "UserRoundIcon", motionSpec: "Anchored shoulders; head lifts -1.1px and settles calmly", category: "Batch 4G", Icon: UserRoundIcon },
  { id: "user-round-minus", label: "User Round Minus", componentName: "UserRoundMinusIcon", motionSpec: "Anchored user; minus bar pathLength draws 0.15->1", category: "Batch 4G", Icon: UserRoundMinusIcon },
  { id: "user-round-pen", label: "User Round Pen", componentName: "UserRoundPenIcon", motionSpec: "Anchored user; pen rocks -9° around nib pivot (13.6, 21.3)", category: "Batch 4G", Icon: UserRoundPenIcon },
  { id: "user-round-question-mark", label: "User Round Question Mark", componentName: "UserRoundQuestionMarkIcon", motionSpec: "Anchored user; hook traces pathLength, dot pulses at (19.99, 21)", category: "Batch 4G", Icon: UserRoundQuestionMarkIcon },
  { id: "user-round-search", label: "User Round Search", componentName: "UserRoundSearchIcon", motionSpec: "Anchored user; lens sweeps +1.1px/-0.9px and returns cleanly", category: "Batch 4G", Icon: UserRoundSearchIcon },
  { id: "user-round-shield", label: "User Round Shield", componentName: "UserRoundShieldIcon", motionSpec: "Anchored user; shield scales 1->1.1->1 around (18, 17.06)", category: "Batch 4G", Icon: UserRoundShieldIcon },
  { id: "user-round-star", label: "User Round Star", componentName: "UserRoundStarIcon", motionSpec: "Anchored user; star scales 1->1.14->1 around (17.01, 17.04)", category: "Batch 4G", Icon: UserRoundStarIcon },
  { id: "user-round-stethoscope", label: "User Round Stethoscope", componentName: "UserRoundStethoscopeIcon", motionSpec: "Anchored user; tubing lines draw downward with staggered timing", category: "Batch 4G", Icon: UserRoundStethoscopeIcon },
  { id: "user-round-x", label: "User Round X", componentName: "UserRoundXIcon", motionSpec: "Anchored user; sequential upright X pathLength draw", category: "Batch 4G", Icon: UserRoundXIcon },
  { id: "user-search", label: "User Search", componentName: "UserSearchIcon", motionSpec: "Anchored user; lens sweeps +1.1px/-0.8px and settles back", category: "Batch 4G", Icon: UserSearchIcon },
  { id: "user-star", label: "User Star", componentName: "UserStarIcon", motionSpec: "Anchored user; star scales 1->1.14->1 around (17.01, 17.04)", category: "Batch 4G", Icon: UserStarIcon },
  { id: "users-collaboration", label: "Users Collaboration", componentName: "UsersCollaborationIcon", motionSpec: "Static users; top and bottom connecting arcs draw with pathLength", category: "Batch 4G", Icon: UsersCollaborationIcon },
  { id: "users-round-collaboration", label: "Users Round Collaboration", componentName: "UsersRoundCollaborationIcon", motionSpec: "Static round users; top and bottom connecting arcs draw sequentially", category: "Batch 4G", Icon: UsersRoundCollaborationIcon },
  { id: "users-round", label: "Users Round", componentName: "UsersRoundIcon", motionSpec: "Front user grounded; rear user shifts +1.2px right softly", category: "Batch 4G", Icon: UsersRoundIcon },
  { id: "utensils-crossed", label: "Utensils Crossed", componentName: "UtensilsCrossedIcon", motionSpec: "Opposing ±6° tilts on fork and knife around center intersection", category: "Batch 4G", Icon: UtensilsCrossedIcon },
  { id: "utensils", label: "Utensils", componentName: "UtensilsIcon", motionSpec: "Fork lifts -1.4px; knife follows -1.4px with 12% stagger", category: "Batch 4G", Icon: UtensilsIcon },
  { id: "utility-pole", label: "Utility Pole", componentName: "UtilityPoleIcon", motionSpec: "Anchored mast; diagonal brace draws pathLength with insulator accents", category: "Batch 4G", Icon: UtilityPoleIcon },
  { id: "variable", label: "Variable", componentName: "VariableIcon", motionSpec: "Parens open ±1px horizontally; interior X traces pathLength", category: "Batch 4G", Icon: VariableIcon },
  { id: "vault", label: "Vault", componentName: "VaultIcon", motionSpec: "Anchored door; inner dial + 4 spokes rotate 45° around (12, 12)", category: "Batch 4G", Icon: VaultIcon },
  { id: "vector-polygon", label: "Vector Polygon", componentName: "VectorPolygonIcon", motionSpec: "4 static node circles; 4 polygon edges draw clockwise", category: "Batch 4G", Icon: VectorPolygonIcon },
  { id: "vector-square", label: "Vector Square", componentName: "VectorSquareIcon", motionSpec: "4 static corner nodes; 4 bezier edges draw clockwise", category: "Batch 4G", Icon: VectorSquareIcon },
  { id: "vegan", label: "Vegan", componentName: "VeganIcon", motionSpec: "Stem traces pathLength; leaf rotates subtly around (16, 8)", category: "Batch 4G", Icon: VeganIcon },
  { id: "venetian-mask", label: "Venetian Mask", componentName: "VenetianMaskIcon", motionSpec: "Mask tilts ±4°; left and right eye slits compress softly", category: "Batch 4G", Icon: VenetianMaskIcon },
  { id: "venus-and-mars", label: "Venus And Mars", componentName: "VenusAndMarsIcon", motionSpec: "Center ring scales 1->1.09->1; arrow and cross draw outward", category: "Batch 4G", Icon: VenusAndMarsIcon },
  { id: "vibrate", label: "Vibrate", componentName: "VibrateIcon", motionSpec: "Phone buzzes ±1.1px horizontally; side zigzags expand ±1px", category: "Batch 4G", Icon: VibrateIcon },
  { id: "vibrate-off", label: "Vibrate Off", componentName: "VibrateOffIcon", motionSpec: "Static split icon; slash pathLength draws 0.18->1", category: "Batch 4G", Icon: VibrateOffIcon },
  { id: "video-off", label: "Video Off", componentName: "VideoOffIcon", motionSpec: "Static split camera; slash pathLength draws 0.18->1", category: "Batch 4G", Icon: VideoOffIcon },
  { id: "videotape", label: "Videotape", componentName: "VideotapeIcon", motionSpec: "Static shell; left/right reels pulse at (8, 14) and (16, 14)", category: "Batch 4G", Icon: VideotapeIcon },
  { id: "view", label: "View", componentName: "ViewIcon", motionSpec: "Anchored brackets; eye blinks vertically around (12, 12)", category: "Batch 4G", Icon: ViewIcon },
  { id: "virus", label: "Virus", componentName: "VirusIcon", motionSpec: "Single 30° clockwise detent around (12, 12)", category: "Batch 4G", Icon: VirusIcon },
  { id: "voicemail", label: "Voicemail", componentName: "VoicemailIcon", motionSpec: "Left and right reels pulse; bottom tape line traces pathLength", category: "Batch 4G", Icon: VoicemailIcon },
  { id: "volcano", label: "Volcano", componentName: "VolcanoIcon", motionSpec: "Anchored mountain & lava rim; 3 plume strokes lift upward staggered", category: "Batch 4G", Icon: VolcanoIcon },
  { id: "volleyball", label: "Volleyball", componentName: "VolleyballIcon", motionSpec: "Full volleyball rotates 36° around (12, 12)", category: "Batch 4G", Icon: VolleyballIcon },
  { id: "volume", label: "Volume", componentName: "VolumeIcon", motionSpec: "Cone scales 1->1.09->1 around (11, 12)", category: "Batch 4G", Icon: VolumeIcon },
  { id: "volume-off", label: "Volume Off", componentName: "VolumeOffIcon", motionSpec: "Static split speaker; slash pathLength draws 0.18->1", category: "Batch 4G", Icon: VolumeOffIcon },
  { id: "vote", label: "Vote", componentName: "VoteIcon", motionSpec: "Anchored ballot box; checkmark pathLength draws 0.15->1", category: "Batch 4G", Icon: VoteIcon },
  { id: "wallet-cards", label: "Wallet Cards", componentName: "WalletCardsIcon", motionSpec: "Anchored wallet; card line lifts -1.2px and settles", category: "Batch 4G", Icon: WalletCardsIcon },
  { id: "wallpaper", label: "Wallpaper", componentName: "WallpaperIcon", motionSpec: "Anchored monitor; mountain ridge traces pathLength, sun pops at (8, 9)", category: "Batch 4G", Icon: WallpaperIcon },
  { id: "wand", label: "Wand", componentName: "WandIcon", motionSpec: "Anchored handle; ray cluster scales 1->1.15->1 around (15, 9)", category: "Batch 4G", Icon: WandIcon },
  { id: "wand-sparkles", label: "Wand Sparkles", componentName: "WandSparklesIcon", motionSpec: "Wand flicks -6° around (4, 20); 3 sparkles scale pop staggered", category: "Batch 4G", Icon: WandSparklesIcon },
  { id: "wardrobe", label: "Wardrobe", componentName: "WardrobeIcon", motionSpec: "Cabinet anchored; left/right knobs nudge ±0.7px outward", category: "Batch 4G", Icon: WardrobeIcon },
  { id: "warehouse", label: "Warehouse", componentName: "WarehouseIcon", motionSpec: "Anchored roof & walls; 2 shutter slats lift -1.2px staggered", category: "Batch 4G", Icon: WarehouseIcon },
  { id: "warehouse-waves", label: "Warehouse Waves", componentName: "WarehouseWavesIcon", motionSpec: "Anchored roof; twin waves oscillate ±1.2px in opposite directions", category: "Batch 4G", Icon: WarehouseWavesIcon },
  { id: "washing-machine", label: "Washing Machine", componentName: "WashingMachineIcon", motionSpec: "Anchored housing; inner water swirl rotates 60° around (12, 13)", category: "Batch 4G", Icon: WashingMachineIcon },
  { id: "waves-arrow-down", label: "Waves Arrow Down", componentName: "WavesArrowDownIcon", motionSpec: "Arrow dips +1.6px down; waves glide ±1.1px horizontally", category: "Batch 4G", Icon: WavesArrowDownIcon },
  { id: "waves-arrow-up", label: "Waves Arrow Up", componentName: "WavesArrowUpIcon", motionSpec: "Arrow rises -1.8px up; waves glide ±1.1px horizontally", category: "Batch 4G", Icon: WavesArrowUpIcon },
  { id: "waves-horizontal", label: "Waves Horizontal", componentName: "WavesHorizontalIcon", motionSpec: "3 waves oscillate ±1.6px horizontally with staggered phase", category: "Batch 4G", Icon: WavesHorizontalIcon },
  { id: "waves-ladder", label: "Waves Ladder", componentName: "WavesLadderIcon", motionSpec: "Anchored ladder; wave oscillates +1.3px/-1.3px horizontally", category: "Batch 4G", Icon: WavesLadderIcon },
  { id: "waves-vertical", label: "Waves Vertical", componentName: "WavesVerticalIcon", motionSpec: "3 waves oscillate ±1.5px vertically with staggered phase", category: "Batch 4G", Icon: WavesVerticalIcon },
  { id: "waypoints", label: "Waypoints", componentName: "WaypointsIcon", motionSpec: "Static nodes; 3 route segments trace in sequence", category: "Batch 4G", Icon: WaypointsIcon },
  { id: "webcam", label: "Webcam", componentName: "WebcamIcon", motionSpec: "Anchored stand & shell; lens pupil scales 1->1.22->1 around (12, 10)", category: "Batch 4G", Icon: WebcamIcon },
  { id: "webhook", label: "Webhook", componentName: "WebhookIcon", motionSpec: "3 interlocking webhook paths draw sequentially with pathLength", category: "Batch 4G", Icon: WebhookIcon },
  { id: "webhook-off", label: "Webhook Off", componentName: "WebhookOffIcon", motionSpec: "Static split webhook; slash pathLength draws 0.18->1", category: "Batch 4G", Icon: WebhookOffIcon },
  { id: "weight", label: "Weight", componentName: "WeightIcon", motionSpec: "Weight drops +1.4px and rebounds softly to rest", category: "Batch 4G", Icon: WeightIcon },
  { id: "weight-tilde", label: "Weight Tilde", componentName: "WeightTildeIcon", motionSpec: "Anchored weight; tilde pathLength traces 0.15->1", category: "Batch 4G", Icon: WeightTildeIcon },
  { id: "wheat", label: "Wheat", componentName: "WheatIcon", motionSpec: "Rooted at (2, 22); gentle ±5° breeze sway", category: "Batch 4G", Icon: WheatIcon },
  { id: "wheat-off", label: "Wheat Off", componentName: "WheatOffIcon", motionSpec: "Static split wheat; slash pathLength draws 0.18->1", category: "Batch 4G", Icon: WheatOffIcon },
  { id: "whole-word", label: "Whole Word", componentName: "WholeWordIcon", motionSpec: "Letters anchored with slight pulse; bracket pathLength traces", category: "Batch 4G", Icon: WholeWordIcon },
  { id: "wifi-cog", label: "Wifi Cog", componentName: "WifiCogIcon", motionSpec: "Anchored arcs; cog turns 45° around (18, 18)", category: "Batch 4G", Icon: WifiCogIcon },
  { id: "wifi-high", label: "Wifi High", componentName: "WifiHighIcon", motionSpec: "Bottom-to-top signal wave across dot and 2 arcs", category: "Batch 4G", Icon: WifiHighIcon },
  { id: "wifi-lock", label: "Wifi Lock", componentName: "WifiLockIcon", motionSpec: "Anchored arcs & lock body; shackle lifts -1.4px and settles", category: "Batch 4G", Icon: WifiLockIcon },
  { id: "wifi-low", label: "Wifi Low", componentName: "WifiLowIcon", motionSpec: "Dot scales 1->1.3->1; arc ripples opacity 1->0.3->1", category: "Batch 4G", Icon: WifiLowIcon },
  { id: "wifi-off", label: "Wifi Off", componentName: "WifiOffIcon", motionSpec: "Static split arcs; slash pathLength draws 0.18->1", category: "Batch 4G", Icon: WifiOffIcon },
  { id: "wifi-pen", label: "Wifi Pen", componentName: "WifiPenIcon", motionSpec: "Anchored arcs; pen rocks -9° around nib pivot (13.6, 21.3)", category: "Batch 4G", Icon: WifiPenIcon },
  { id: "wifi-zero", label: "Wifi Zero", componentName: "WifiZeroIcon", motionSpec: "Dot scales 1->1.35->1 around (12, 20)", category: "Batch 4G", Icon: WifiZeroIcon },
  { id: "wind-arrow-down", label: "Wind Arrow Down", componentName: "WindArrowDownIcon", motionSpec: "Arrow dips +1.8px down; wind gusts glide +1.4px right", category: "Batch 4G", Icon: WindArrowDownIcon },
  { id: "wind-arrow-up", label: "Wind Arrow Up", componentName: "WindArrowUpIcon", motionSpec: "Arrow rises -1.8px up; wind gusts glide +1.4px right", category: "Batch 4G", Icon: WindArrowUpIcon },
  { id: "wine", label: "Wine", componentName: "WineIcon", motionSpec: "Rooted at (12, 22); gentle ±6° toast tilt", category: "Batch 4G", Icon: WineIcon },
  { id: "wine-off", label: "Wine Off", componentName: "WineOffIcon", motionSpec: "Static split glass; slash pathLength draws 0.18->1", category: "Batch 4G", Icon: WineOffIcon },
  { id: "workflow", label: "Workflow", componentName: "WorkflowIcon", motionSpec: "Static node boxes; connector pathLength traces 0.15->1", category: "Batch 4G", Icon: WorkflowIcon },
  { id: "worm", label: "Worm", componentName: "WormIcon", motionSpec: "Whole worm advances +1.6px with subtle scaleX ripple", category: "Batch 4G", Icon: WormIcon },
  { id: "x-line-top", label: "X Line Top", componentName: "XLineTopIcon", motionSpec: "Anchored top bar; sequential X pathLength draw", category: "Batch 4G", Icon: XLineTopIcon },
  { id: "zap-off", label: "Zap Off", componentName: "ZapOffIcon", motionSpec: "Static split zap; slash pathLength draws 0.18->1", category: "Batch 4G", Icon: ZapOffIcon },
  { id: "zodiac-aquarius", label: "Zodiac Aquarius", componentName: "ZodiacAquariusIcon", motionSpec: "Top and bottom waves oscillate ±1.4px in opposite directions", category: "Batch 4G", Icon: ZodiacAquariusIcon },
  { id: "zodiac-aries", label: "Zodiac Aries", componentName: "ZodiacAriesIcon", motionSpec: "Symmetric pathLength draw across both Aries horns", category: "Batch 4G", Icon: ZodiacAriesIcon },
  { id: "zodiac-cancer", label: "Zodiac Cancer", componentName: "ZodiacCancerIcon", motionSpec: "Opposing arc pathLength draws; twin circles pulse at exact centers", category: "Batch 4G", Icon: ZodiacCancerIcon },
  { id: "zodiac-capricorn", label: "Zodiac Capricorn", componentName: "ZodiacCapricornIcon", motionSpec: "Sequential pathLength draw on legs; loop pulses at (17, 17)", category: "Batch 4G", Icon: ZodiacCapricornIcon },
  { id: "zodiac-gemini", label: "Zodiac Gemini", componentName: "ZodiacGeminiIcon", motionSpec: "Static top/bottom arcs; twin pillars draw downward staggered", category: "Batch 4G", Icon: ZodiacGeminiIcon },
  { id: "zodiac-libra", label: "Zodiac Libra", componentName: "ZodiacLibraIcon", motionSpec: "Baseline fixed at y=20; upper scale lifts -1.3px and settles", category: "Batch 4G", Icon: ZodiacLibraIcon },
  { id: "zodiac-ophiuchus", label: "Zodiac Ophiuchus", componentName: "ZodiacOphiuchusIcon", motionSpec: "Static U vessel; serpent wave oscillates ±1.3px horizontally", category: "Batch 4G", Icon: ZodiacOphiuchusIcon },
  { id: "zodiac-pisces", label: "Zodiac Pisces", componentName: "ZodiacPiscesIcon", motionSpec: "Opposing fish arcs pull softly; center bar pathLength traces", category: "Batch 4G", Icon: ZodiacPiscesIcon },
  { id: "zodiac-sagittarius", label: "Zodiac Sagittarius", componentName: "ZodiacSagittariusIcon", motionSpec: "Shaft & head translate +1.5px/-1.5px together; crossbar follows", category: "Batch 4G", Icon: ZodiacSagittariusIcon },
  { id: "zodiac-scorpio", label: "Zodiac Scorpio", componentName: "ZodiacScorpioIcon", motionSpec: "Sequential pathLength trace across body arches into locked stinger tip", category: "Batch 4G", Icon: ZodiacScorpioIcon },
  { id: "zodiac-taurus", label: "Zodiac Taurus", componentName: "ZodiacTaurusIcon", motionSpec: "Base circle pulses subtly; horns lift -1.3px and settle", category: "Batch 4G", Icon: ZodiacTaurusIcon },
  { id: "zodiac-virgo", label: "Zodiac Virgo", componentName: "ZodiacVirgoIcon", motionSpec: "4 strokes trace left-to-right with staggered pathLength", category: "Batch 4G", Icon: ZodiacVirgoIcon },
];
