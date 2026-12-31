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

export interface AnimatedBatch4GItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 4G";
  Icon: (props: AnimatedIconProps) => ReactElement;
}

/* 1. UsbCPort — UsbCPortLu */
export function UsbCPortIcon({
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
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M6 12h12" />
        <rect width="20" height="8" x="2" y="8" rx="4" />
      </motion.g>
    </IconSvg>
  );
}

/* 2. Usb — UsbLu */
export function UsbIcon({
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
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <circle cx="10" cy="7" r="1" />
        <circle cx="4" cy="20" r="1" />
        <path d="M4.7 19.3L19 5m2-2l-3 1l2 2ZM9.26 7.68L5 12l2 5m3-3l5 2l3.5-3.5" />
        <path d="m18 12l1-1l1 1l-1 1Z" />
      </motion.g>
    </IconSvg>
  );
}

/* 3. UserCog — UserCogLu */
export function UserCogIcon({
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
        <path d="M10 15H6a4 4 0 0 0-4 4v2m12.305-4.47l.923-.382m0-2.296l-.923-.383m2.547-1.241l-.383-.923m.383 6.467l-.383.924m2.679-6.468l.383-.923m-.001 7.391l-.382-.924m1.624-3.92l.924-.383m-.924 2.679l.924.383" />
        <circle cx="18" cy="15" r="3" />
        <circle cx="9" cy="7" r="4" />
      </motion.g>
    </IconSvg>
  );
}

/* 4. UserExclamationPoint — UserExclamationPointLu */
export function UserExclamationPointIcon({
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
        <path d="M15 15H9a4 4 0 0 0-4 4v2m13.988-8v4m0 4h.01" />
        <circle cx="12" cy="7" r="4" />
      </motion.g>
    </IconSvg>
  );
}

/* 5. UserKey — UserKeyLu */
export function UserKeyIcon({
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
        <path d="M20 11v6m0-4h2M3 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 2.072.578" />
        <circle cx="10" cy="7" r="4" />
        <circle cx="20" cy="19" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 6. UserLock — UserLockLu */
export function UserLockIcon({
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
        <path d="M19 16v-2a2 2 0 0 0-4 0v2m-5.5-1H7a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <rect width="8" height="5" x="13" y="16" rx=".899" />
      </motion.g>
    </IconSvg>
  );
}

/* 7. UserMinus — UserMinusLu */
export function UserMinusIcon({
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
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 11h-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 8. UserPen — UserPenLu */
export function UserPenIcon({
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
        <path d="M11.5 15H7a4 4 0 0 0-4 4v2m18.378-4.374a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
        <circle cx="10" cy="7" r="4" />
      </motion.g>
    </IconSvg>
  );
}

/* 9. UserQuestionMark — UserQuestionMarkLu */
export function UserQuestionMarkIcon({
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
        <path d="M13.15 15H8a4 4 0 0 0-4 4v2m14.988 0h.01M19 17.5c.5-1 2-1 2-2.5a2 2 0 0 0-2-2a2.5 2.5 0 0 0-2 1" />
        <circle cx="11" cy="7" r="4" />
      </motion.g>
    </IconSvg>
  );
}

/* 10. UserRoundArrowLeft — UserRoundArrowLeftLu */
export function UserRoundArrowLeftIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="m19 16l-3 3M2 21a8 8 0 0 1 12.664-6.5M22 19h-6l3 3" />
        <circle cx="10" cy="8" r="5" />
      </motion.g>
    </IconSvg>
  );
}

/* 11. UserRoundClock — UserRoundClockLu */
export function UserRoundClockIcon({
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
        <path d="M17 15.5v1.7l1 .625M2 21a8 8 0 0 1 6.898-7.924m.089-.179a5 5 0 1 1 6.008-4.673" />
        <circle cx="17" cy="17" r="5" />
      </motion.g>
    </IconSvg>
  );
}

/* 12. UserRoundCog — UserRoundCogLu */
export function UserRoundCogIcon({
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
        <path d="m14.305 19.53l.923-.382m0-2.296l-.923-.383m2.547-1.241l-.383-.923m.383 6.467l-.383.924m2.679-6.468l.383-.923m-.001 7.391l-.382-.924M2 21a8 8 0 0 1 10.434-7.62m8.338 3.472l.924-.383m-.924 2.679l.924.383" />
        <circle cx="10" cy="8" r="5" />
        <circle cx="18" cy="18" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 13. UserRoundExclamationPoint — UserRoundExclamationPointLu */
export function UserRoundExclamationPointIcon({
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
        <path d="M19.99 13v4m0 4H20M4 21a8 8 0 0 1 11.99-6.934" />
        <circle cx="12" cy="8" r="5" />
      </motion.g>
    </IconSvg>
  );
}

/* 14. UserRoundGroup — UserRoundGroupLu */
export function UserRoundGroupIcon({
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
        <path d="M17 21a5 5 0 0 0-10 0m15-10.5a3.5 3.5 0 0 0-5.507-2.868m-8.986 0A3.5 3.5 0 0 0 2 10.5" />
        <circle cx="12" cy="13" r="3" />
        <circle cx="18.5" cy="4.5" r="2.5" />
        <circle cx="5.5" cy="4.5" r="2.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 15. UserRoundKey — UserRoundKeyLu */
export function UserRoundKeyIcon({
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
        <path d="M19 11v6m0-4h2M2 21a8 8 0 0 1 12.868-6.349" />
        <circle cx="10" cy="8" r="5" />
        <circle cx="19" cy="19" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 16. UserRound — UserRoundLu */
export function UserRoundIcon({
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
        <circle cx="12" cy="8" r="5" />
        <path d="M20 21a8 8 0 0 0-16 0" />
      </motion.g>
    </IconSvg>
  );
}

/* 17. UserRoundMinus — UserRoundMinusLu */
export function UserRoundMinusIcon({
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
        <path d="M2 21a8 8 0 0 1 13.292-6" />
        <circle cx="10" cy="8" r="5" />
        <path d="M22 19h-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 18. UserRoundPen — UserRoundPenLu */
export function UserRoundPenIcon({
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
        <path d="M2 21a8 8 0 0 1 10.821-7.487m8.557 3.113a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
        <circle cx="10" cy="8" r="5" />
      </motion.g>
    </IconSvg>
  );
}

/* 19. UserRoundQuestionMark — UserRoundQuestionMarkLu */
export function UserRoundQuestionMarkIcon({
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
        <path d="M19.99 21H20m0-3.5c.5-1 2-1 2-2.5a2 2 0 0 0-2-2a2.5 2.5 0 0 0-2 1M3 21a8 8 0 0 1 11.021-7.408" />
        <circle cx="11" cy="8" r="5" />
      </motion.g>
    </IconSvg>
  );
}

/* 20. UserRoundSearch — UserRoundSearchLu */
export function UserRoundSearchIcon({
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
        <circle cx="10" cy="8" r="5" />
        <path d="M2 21a8 8 0 0 1 10.434-7.62" />
        <circle cx="18" cy="18" r="3" />
        <path d="m22 22l-1.9-1.9" />
      </motion.g>
    </IconSvg>
  );
}

/* 21. UserRoundShield — UserRoundShieldLu */
export function UserRoundShieldIcon({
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
        <path d="M2 21a8 8 0 0 1 8-8a5 5 0 1 1 4.845-3.759M22 17.5c0 2.5-1.75 3.75-3.83 4.474a.5.5 0 0 1-.335-.005C15.75 21.25 14 20 14 17.5V14a.5.5 0 0 1 .5-.499c1 0 2.25-.6 3.12-1.36a.6.6 0 0 1 .76-.001c.875.765 2.12 1.36 3.12 1.36a.5.5 0 0 1 .5.5z" />
      </motion.g>
    </IconSvg>
  );
}

/* 22. UserRoundStar — UserRoundStarLu */
export function UserRoundStarIcon({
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
        <path d="M16.051 12.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.867l-1.156-1.152a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535zM2 21a8 8 0 0 1 6.778-7.905m.149-.21a5 5 0 1 1 6.061-4.535" />
      </motion.g>
    </IconSvg>
  );
}

/* 23. UserRoundStethoscope — UserRoundStethoscopeLu */
export function UserRoundStethoscopeIcon({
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
        <path d="M12 21a2 2.5 0 0 1 4 0m-2-7.742V18.5" />
        <path d="M20 21a8 8 0 0 0-16 0m4-6.92V19" />
        <circle cx="12" cy="8" r="5" />
      </motion.g>
    </IconSvg>
  );
}

/* 24. UserRoundX — UserRoundXLu */
export function UserRoundXIcon({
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
        <path d="m16.5 16.5l5 5M2 21a8 8 0 0 1 11.531-7.18M21.5 16.5l-5 5" />
        <circle cx="10" cy="8" r="5" />
      </motion.g>
    </IconSvg>
  );
}

/* 25. UserSearch — UserSearchLu */
export function UserSearchIcon({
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
        <circle cx="10" cy="7" r="4" />
        <path d="M10.3 15H7a4 4 0 0 0-4 4v2" />
        <circle cx="17" cy="17" r="3" />
        <path d="m21 21l-1.9-1.9" />
      </motion.g>
    </IconSvg>
  );
}

/* 26. UserStar — UserStarLu */
export function UserStarIcon({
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
        <path d="M16.051 12.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.866l-1.156-1.153a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535zM8 15H7a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
      </motion.g>
    </IconSvg>
  );
}

/* 27. UsersCollaboration — UsersCollaborationLu */
export function UsersCollaborationIcon({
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
        <path d="M12.925 3.047a9 9 0 0 1 7.616 6.11M13 22a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2M3 12a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2m-7.111 3.9a9 9 0 0 0 5.247 4.632" />
        <circle cx="17" cy="14" r="2" />
        <circle cx="7" cy="4" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 28. UsersRoundCollaboration — UsersRoundCollaborationLu */
export function UsersRoundCollaborationIcon({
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
        <path d="M20.453 8.911a9 9 0 0 0-6.696-5.738M21 22a4 4 0 0 0-8 0M3 12a4 4 0 0 1 7.963-.543M3.889 15.9a9 9 0 0 0 5.247 4.632" />
        <circle cx="17" cy="15" r="3" />
        <circle cx="7" cy="5" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 29. UsersRound — UsersRoundLu */
export function UsersRoundIcon({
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
        <path d="M18 21a8 8 0 0 0-16 0" />
        <circle cx="10" cy="8" r="5" />
        <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
      </motion.g>
    </IconSvg>
  );
}

/* 30. UtensilsCrossed — UtensilsCrossedLu */
export function UtensilsCrossedIcon({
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
        <path d="m16 2l-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8m-7 7L3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0zm0 0l7 7m-19.9-.2l6.4-6.3M19 5l-7 7" />
      </motion.g>
    </IconSvg>
  );
}

/* 31. Utensils — UtensilsLu */
export function UtensilsIcon({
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
        animate={{ rotate: active && !reduced ? -10 : 0, y: active && !reduced ? -1 : 0 }}
        transition={easeOut}
      >
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20m14-7V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7" />
      </motion.g>
    </IconSvg>
  );
}

/* 32. UtilityPole — UtilityPoleLu */
export function UtilityPoleIcon({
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
        <path d="M12 2v20M2 5h20M3 3v2m4-2v2m10-2v2m4-2v2m-2 0l-7 7l-7-7" />
      </motion.g>
    </IconSvg>
  );
}

/* 33. Variable — VariableLu */
export function VariableIcon({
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
          d="M8 21s-4-3-4-9s4-9 4-9m8 0s4 3 4 9s-4 9-4 9M15 9l-6 6m0-6l6 6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 34. Vault — VaultLu */
export function VaultIcon({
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
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
        <path d="m7.9 7.9l2.7 2.7" />
        <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
        <path d="m13.4 10.6l2.7-2.7" />
        <circle cx="7.5" cy="16.5" r=".5" fill="currentColor" />
        <path d="m7.9 16.1l2.7-2.7" />
        <circle cx="16.5" cy="16.5" r=".5" fill="currentColor" />
        <path d="m13.4 13.4l2.7 2.7" />
        <circle cx="12" cy="12" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 35. VectorPolygon — VectorPolygonLu */
export function VectorPolygonIcon({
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
        <path d="m12.828 4.813l5.344 2.375m-2.403 10.965l3.461-8.306M5.687 14.074l7.625 4.852M9.772 5.579L5.228 11.42" />
        <circle cx="11" cy="4" r="2" />
        <circle cx="15" cy="20" r="2" />
        <circle cx="20" cy="8" r="2" />
        <circle cx="4" cy="13" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 36. VectorSquare — VectorSquareLu */
export function VectorSquareIcon({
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
        <path d="M17.055 4.533a24 24 0 0 0-10.11 0m12.522 12.522a24 24 0 0 0 0-10.11m-14.934 0a24 24 0 0 0 0 10.11m2.412 2.412a24 24 0 0 0 10.11 0" />
        <circle cx="19" cy="19" r="2" />
        <circle cx="19" cy="5" r="2" />
        <circle cx="5" cy="19" r="2" />
        <circle cx="5" cy="5" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 37. Vegan — VeganLu */
export function VeganIcon({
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
        <path d="M16 8q6 0 6-6q-6 0-6 6" />
        <path d="M17.41 3.59a10 10 0 1 0 3 3" />
        <path d="M2 2a26.6 26.6 0 0 1 10 20c.9-6.82 1.5-9.5 4-14" />
      </motion.g>
    </IconSvg>
  );
}

/* 38. VenetianMask — VenetianMaskLu */
export function VenetianMaskIcon({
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
        <path d="M18 11c-1.5 0-2.5.5-3 2" />
        <path d="M4 6a2 2 0 0 0-2 2v4a5 5 0 0 0 5 5a8 8 0 0 1 5 2a8 8 0 0 1 5-2a5 5 0 0 0 5-5V8a2 2 0 0 0-2-2h-3a8 8 0 0 0-5 2a8 8 0 0 0-5-2z" />
        <path d="M6 11c1.5 0 2.5.5 3 2" />
      </motion.g>
    </IconSvg>
  );
}

/* 39. VenusAndMars — VenusAndMarsLu */
export function VenusAndMarsIcon({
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
        <path d="M10 20h4m-2-4v6m5-20h4v4m0-4l-5.46 5.46" />
        <circle cx="12" cy="11" r="5" />
      </motion.g>
    </IconSvg>
  );
}

/* 40. Vibrate — VibrateLu */
export function VibrateIcon({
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
        <path d="m2 8l2 2l-2 2l2 2l-2 2m20-8l-2 2l2 2l-2 2l2 2" />
        <rect width="8" height="14" x="8" y="5" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 41. VibrateOff — VibrateOffLu */
export function VibrateOffIcon({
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
        <path d="M10.657 5H14a2 2 0 0 1 2 2v3.343M16 16v1a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8M2 2l20 20M2 8l2 2l-2 2l2 2l-2 2m20-8l-2 2l2 2l-2 2l2 2" />
      </motion.g>
    </IconSvg>
  );
}

/* 42. VideoOff — VideoOffLu */
export function VideoOffIcon({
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
        <path d="M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2M2 2l20 20" />
      </motion.g>
    </IconSvg>
  );
}

/* 43. Videotape — VideotapeLu */
export function VideotapeIcon({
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
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="M2 8h20" />
        <circle cx="8" cy="14" r="2" />
        <path d="M8 12h8" />
        <circle cx="16" cy="14" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 44. View — ViewLu */
export function ViewIcon({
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
        <path d="M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2" />
        <circle cx="12" cy="12" r="1" />
        <path d="M18.944 12.33a1 1 0 0 0 0-.66a7.5 7.5 0 0 0-13.888 0a1 1 0 0 0 0 .66a7.5 7.5 0 0 0 13.888 0" />
      </motion.g>
    </IconSvg>
  );
}

/* 45. Virus — VirusLu */
export function VirusIcon({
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
        <path d="M12 14.991h.01M12 22v-3m0-17v3m1 17h-2m2-20h-2m2.99 8H14m2.5 9.794l-1-1.733m1-13.856l-1 1.732M19.794 16.5l-1.732-1m1.732-8l-1.732 1M2 12h3m-3 1v-2m20 1h-3m3 1v-2M4.206 16.5l1.732-1m-1.732-8l1.732 1M7.5 19.794l1-1.733m-1-13.856l1 1.732M9 12h.01" />
        <circle cx="12" cy="12" r="7" />
      </motion.g>
    </IconSvg>
  );
}

/* 46. Voicemail — VoicemailLu */
export function VoicemailIcon({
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
        <circle cx="6" cy="12" r="4" />
        <circle cx="18" cy="12" r="4" />
        <path d="M6 16h12" />
      </motion.g>
    </IconSvg>
  );
}

/* 47. Volcano — VolcanoLu */
export function VolcanoIcon({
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
        <path d="M12 5V2m7 1a3 3 0 0 0-2.83 2M2 22c1.817-2.18 3.378-4.49 4.551-7a24.6 24.6 0 0 0 1.794-5.316a.856.856 0 0 1 1.26-.566l.88.472a3 3 0 0 0 3.03 0l.878-.47a.856.856 0 0 1 1.261.565A25 25 0 0 0 17.942 16c1.104 2.127 2.485 4.112 4.058 6M5 3a3 3 0 0 1 2.83 2" />
        <path d="M6.551 15H9a2 2 0 0 1 2 2v1a2 2 0 0 0 4 0v-1a1 1 0 0 1 1-1h1.942" />
      </motion.g>
    </IconSvg>
  );
}

/* 48. Volleyball — VolleyballLu */
export function VolleyballIcon({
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
        <path d="M11 7a16 16 20 0 1 10.98 4.362M12 12a13 13 0 0 1-8.66 5m13.49-3.366a16 16 0 0 1-9.267 7.328" />
        <path d="M20.66 17A13 13 0 0 0 12 12a13 13 0 0 1 0-10M8.17 15.366a16 16 0 0 1-1.713-11.69" />
        <circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 49. Volume — VolumeLu */
export function VolumeIcon({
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
        <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
      </motion.g>
    </IconSvg>
  );
}

/* 50. VolumeOff — VolumeOffLu */
export function VolumeOffIcon({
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
        <path d="M16 9a5 5 0 0 1 .95 2.293m2.414-5.657a9 9 0 0 1 1.889 9.96M2 2l20 20M7 7l-.587.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298V11M9.828 4.172A.686.686 0 0 1 11 4.657v.686" />
      </motion.g>
    </IconSvg>
  );
}

/* 51. Vote — VoteLu */
export function VoteIcon({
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
        <path d="m9 12l2 2l4-4" />
        <path d="M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5zm17 12H2" />
      </motion.g>
    </IconSvg>
  );
}

/* 52. WalletCards — WalletCardsLu */
export function WalletCardsIcon({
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
        <path d="M3 11h3.75a2 2 0 0 1 1.6.8l.45.6a4 4 0 0 0 6.4 0l.45-.6a2 2 0 0 1 1.6-.8H21M3 7h18" />
        <rect width="18" height="18" x="3" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 53. Wallpaper — WallpaperLu */
export function WallpaperIcon({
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
        <path d="M12 17v4m-4 0h8m-7-4l6.1-6.1a2 2 0 0 1 2.81.01L22 15" />
        <circle cx="8" cy="9" r="2" />
        <rect width="20" height="14" x="2" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 54. Wand — WandLu */
export function WandIcon({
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
        style={pivot(6, 18)}
        animate={{ rotate: active && !reduced ? -12 : 0, y: active && !reduced ? -1 : 0 }}
        transition={easeOut}
      >
        <path d="M15 4V2m0 14v-2M8 9h2m10 0h2m-4.2 2.8L19 13m-4-4h.01m2.79-2.8L19 5M3 21l9-9m.2-5.8L11 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 55. WandSparkles — WandSparklesLu */
export function WandSparklesIcon({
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
        style={pivot(6, 18)}
        animate={{ rotate: active && !reduced ? -12 : 0, y: active && !reduced ? -1 : 0 }}
        transition={easeOut}
      >
        <path d="m21.64 3.64l-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72M14 7l3 3M5 6v4m14 4v4M10 2v2M7 8H3m18 8h-4M11 3H9" />
      </motion.g>
    </IconSvg>
  );
}

/* 56. Wardrobe — WardrobeLu */
export function WardrobeIcon({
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
        <path d="M12 2v14m4-7h.01M20 16H4m16 6V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18m0-2h16M8 9h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 57. Warehouse — WarehouseLu */
export function WarehouseIcon({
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
        <path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11" />
        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8zM6 13h12M6 17h12" />
      </motion.g>
    </IconSvg>
  );
}

/* 58. WarehouseWaves — WarehouseWavesLu */
export function WarehouseWavesIcon({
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
        <path d="M2 11V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8v3" />
        <path d="M6 11v-1a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1M2 16q2.5 2 5 0t5 0t5 0t5 0M2 21q2.5 2 5 0t5 0t5 0t5 0" />
      </motion.g>
    </IconSvg>
  );
}

/* 59. WashingMachine — WashingMachineLu */
export function WashingMachineIcon({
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
        <path d="M3 6h3m11 0h.01" />
        <rect width="18" height="20" x="3" y="2" rx="2" />
        <circle cx="12" cy="13" r="5" />
        <path d="M12 18a2.5 2.5 0 0 0 0-5a2.5 2.5 0 0 1 0-5" />
      </motion.g>
    </IconSvg>
  );
}

/* 60. WavesArrowDown — WavesArrowDownLu */
export function WavesArrowDownIcon({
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
        <path d="M12 3v6l3-3M2 14c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M2 20c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M9 6l3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 61. WavesArrowUp — WavesArrowUpLu */
export function WavesArrowUpIcon({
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
        <path d="M12 3v6M2 14c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M2 20c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M9 6l3-3l3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 62. WavesHorizontal — WavesHorizontalLu */
export function WavesHorizontalIcon({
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
        <path d="M2 12q2.5 2 5 0t5 0t5 0t5 0M2 19q2.5 2 5 0t5 0t5 0t5 0M2 5q2.5 2 5 0t5 0t5 0t5 0" />
      </motion.g>
    </IconSvg>
  );
}

/* 63. WavesLadder — WavesLadderLu */
export function WavesLadderIcon({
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
          d="M19 5a2 2 0 0 0-2 2v11"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
        <motion.path
          d="M2 18c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M7 13h10M7 9h10"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
        <motion.path
          d="M9 5a2 2 0 0 0-2 2v11"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 64. WavesVertical — WavesVerticalLu */
export function WavesVerticalIcon({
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
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12 2q2 2.5 0 5t0 5t0 5t0 5m7-20q2 2.5 0 5t0 5t0 5t0 5M5 2q2 2.5 0 5t0 5t0 5t0 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 65. Waypoints — WaypointsLu */
export function WaypointsIcon({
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
        <path d="m10.586 5.414l-5.172 5.172m13.172 2.828l-5.172 5.172M6 12h12" />
        <circle cx="12" cy="20" r="2" />
        <circle cx="12" cy="4" r="2" />
        <circle cx="20" cy="12" r="2" />
        <circle cx="4" cy="12" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 66. Webcam — WebcamLu */
export function WebcamIcon({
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
        <circle cx="12" cy="10" r="8" />
        <circle cx="12" cy="10" r="3" />
        <path d="M7 22h10m-5 0v-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 67. Webhook — WebhookLu */
export function WebhookIcon({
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
        <path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2" />
        <path d="m6 17l3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06" />
        <path d="m12 6l3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8" />
      </motion.g>
    </IconSvg>
  );
}

/* 68. WebhookOff — WebhookOffLu */
export function WebhookOffIcon({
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
        <path d="M17 17h-5c-1.09-.02-1.94.92-2.5 1.9A3 3 0 1 1 2.57 15M9 3.4a4 4 0 0 1 6.52.66" />
        <path d="m6 17l3.1-5.8a2.5 2.5 0 0 0 .057-2.05M20.3 20.3a4 4 0 0 1-2.3.7m.6-8a4 4 0 0 1 3.357 3.414M12 6l.6 1M2 2l20 20" />
      </motion.g>
    </IconSvg>
  );
}

/* 69. Weight — WeightLu */
export function WeightIcon({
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
        <circle cx="12" cy="5" r="3" />
        <path d="M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z" />
      </motion.g>
    </IconSvg>
  );
}

/* 70. WeightTilde — WeightTildeLu */
export function WeightTildeIcon({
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
        <path d="M6.5 8a2 2 0 0 0-1.906 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8z" />
        <path d="M7.999 15a2.5 2.5 0 0 1 4 0a2.5 2.5 0 0 0 4 0" />
        <circle cx="12" cy="5" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 71. Wheat — WheatLu */
export function WheatIcon({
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
        <path d="M2 22L16 8M3.47 12.53L5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94m4-4L9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94m4-4L13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4" />
        <path d="M11.47 17.47L13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0m4-4L17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0m4-4L21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />
      </motion.g>
    </IconSvg>
  );
}

/* 72. WheatOff — WheatOffLu */
export function WheatOffIcon({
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
        <path d="m2 22l10-10m4-4l-1.17 1.17M3.47 12.53L5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94M8 8l-.53.53a3.5 3.5 0 0 0 0 4.94L9 15l1.53-1.53c.55-.55.88-1.25.98-1.97m-.6-6.24c.15-.26.34-.51.56-.73L13 3l1.53 1.53a3.5 3.5 0 0 1 .28 4.62M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4" />
        <path d="M11.47 17.47L13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0M16 16l-.53.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 1.97-.98m6.24.6c.26-.15.51-.34.73-.56L21 11l-1.53-1.53a3.5 3.5 0 0 0-4.62-.28M2 2l20 20" />
      </motion.g>
    </IconSvg>
  );
}

/* 73. WholeWord — WholeWordLu */
export function WholeWordIcon({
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
        <circle cx="7" cy="12" r="3" />
        <path d="M10 9v6" />
        <circle cx="17" cy="12" r="3" />
        <path d="M14 7v8m8 2v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1" />
      </motion.g>
    </IconSvg>
  );
}

/* 74. WifiCog — WifiCogLu */
export function WifiCogIcon({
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
        <path d="m14.305 19.53l.923-.382m0-2.296l-.923-.383m2.547-1.241l-.383-.923m.383 6.467l-.383.924m2.679-6.468l.383-.923m-.001 7.391l-.382-.924M2 8.82a15 15 0 0 1 20 0m-1.228 8.032l.924-.383m-.924 2.679l.924.383M5 12.859a10 10 0 0 1 10.18-2.342M8.5 16.429a5 5 0 0 1 1.998-1.2" />
        <circle cx="18" cy="18" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 75. WifiHigh — WifiHighLu */
export function WifiHighIcon({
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
        <path d="M12 20h.01M5 12.859a10 10 0 0 1 14 0m-10.5 3.57a5 5 0 0 1 7 0" />
      </motion.g>
    </IconSvg>
  );
}

/* 76. WifiLock — WifiLockLu */
export function WifiLockIcon({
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
        <path d="M2 8.82a15 15 0 0 1 20 0M20 16v-2a2 2 0 0 0-4 0v2M5 12.859a10 10 0 0 1 8.436-2.756M8.5 16.429a5 5 0 0 1 1.794-1.13" />
        <rect width="8" height="5" x="14" y="16" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 77. WifiLow — WifiLowLu */
export function WifiLowIcon({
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
        <path d="M12 20h.01M8.5 16.429a5 5 0 0 1 7 0" />
      </motion.g>
    </IconSvg>
  );
}

/* 78. WifiOff — WifiOffLu */
export function WifiOffIcon({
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
        <path d="M12 20h.01M8.5 16.429a5 5 0 0 1 7 0M5 12.859a10 10 0 0 1 5.17-2.69m8.83 2.69a10 10 0 0 0-2.007-1.523M2 8.82a15 15 0 0 1 4.177-2.643M22 8.82a15 15 0 0 0-11.288-3.764M2 2l20 20" />
      </motion.g>
    </IconSvg>
  );
}

/* 79. WifiPen — WifiPenLu */
export function WifiPenIcon({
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
        <path d="M2 8.82a15 15 0 0 1 20 0m-.622 7.806a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506zM5 12.859a10 10 0 0 1 10.5-2.222m-7 5.792a5 5 0 0 1 3-1.406" />
      </motion.g>
    </IconSvg>
  );
}

/* 80. WifiZero — WifiZeroLu */
export function WifiZeroIcon({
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
        <path d="M12 20h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 81. WindArrowDown — WindArrowDownLu */
export function WindArrowDownIcon({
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
        <path d="M11 3v6m1.8 11.6A2 2 0 1 0 14 17H2m15.5-8a2.5 2.5 0 1 1 2 4H2m6-7l3 3l3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 82. WindArrowUp — WindArrowUpLu */
export function WindArrowUpIcon({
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
        <path d="M11 3v6m1.8 11.6A2 2 0 1 0 14 17H2m15.5-8a2.5 2.5 0 1 1 2 4H2m6-7l3-3l3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 83. Wine — WineLu */
export function WineIcon({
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
        <path d="M8 22h8M7 10h10m-5 5v7m0-7a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 84. WineOff — WineOffLu */
export function WineOffIcon({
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
        <path d="M8 22h8M7 10h3m7 0h-1.343M12 15v7M7.307 7.307A12.3 12.3 0 0 0 7 10a5 5 0 0 0 7.391 4.391M8.638 2.981Q8.807 2.511 9 2h6c1.5 4 2 6 2 8q-.001.613-.145 1.198M2 2l20 20" />
      </motion.g>
    </IconSvg>
  );
}

/* 85. Workflow — WorkflowLu */
export function WorkflowIcon({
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
        <rect width="8" height="8" x="3" y="3" rx="2" />
        <path d="M7 11v4a2 2 0 0 0 2 2h4" />
        <rect width="8" height="8" x="13" y="13" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 86. Worm — WormLu */
export function WormIcon({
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
        <path d="m19 12l-1.5 3m2.13 3.81L22 20M6.47 8.23a1.68 1.68 0 0 1 2.44 1.93l-.64 2.08a6.76 6.76 0 0 0 10.16 7.67l.42-.27a1 1 0 1 0-2.73-4.21l-.42.27a1.76 1.76 0 0 1-2.63-1.99l.64-2.08A6.66 6.66 0 0 0 3.94 3.9l-.7.4a1 1 0 1 0 2.55 4.34z" />
      </motion.g>
    </IconSvg>
  );
}

/* 87. XLineTop — XLineTopLu */
export function XLineTopIcon({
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
          d="M18 4H6m12 4L6 20M6 8l12 12"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 88. ZapOff — ZapOffLu */
export function ZapOffIcon({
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
        <path d="M10.768 5.111L13.44 2.44a1.5 1.5 0 0 1 2.474 1.561l-1.633 4.625m4.608 4.606l.672-.672A1.5 1.5 0 0 0 18.5 10h-2.844M2 2l20 20M7.94 7.94l-3.5 3.499A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l5.5-5.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 89. ZodiacAquarius — ZodiacAquariusLu */
export function ZodiacAquariusIcon({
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
          d="m2 10l2.456-3.684a.7.7 0 0 1 1.106-.013l2.39 3.413a.7.7 0 0 0 1.096-.001l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.389-3.413a.7.7 0 0 1 1.106.013L22 10M2 18.002l2.456-3.684a.7.7 0 0 1 1.106-.013l2.39 3.413a.7.7 0 0 0 1.097 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.389-3.413a.7.7 0 0 1 1.106.013L22 18.002"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 90. ZodiacAries — ZodiacAriesLu */
export function ZodiacAriesIcon({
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
          d="M12 7.5a4.5 4.5 0 1 1 5 4.5M7 12a4.5 4.5 0 1 1 5-4.5V21"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 91. ZodiacCancer — ZodiacCancerLu */
export function ZodiacCancerIcon({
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
        <path d="M21 14.5A9 6.5 0 0 1 5.5 19M3 9.5A9 6.5 0 0 1 18.5 5" />
        <circle cx="17.5" cy="14.5" r="3.5" />
        <circle cx="6.5" cy="9.5" r="3.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 92. ZodiacCapricorn — ZodiacCapricornLu */
export function ZodiacCapricornIcon({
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
        <path d="M11 21a3 3 0 0 0 3-3V6.5a1 1 0 0 0-7 0M7 19V6a3 3 0 0 0-3-3" />
        <circle cx="17" cy="17" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 93. ZodiacGemini — ZodiacGeminiLu */
export function ZodiacGeminiIcon({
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
          d="M16 4.525v14.948M20 3A17 17 0 0 1 4 3m0 18a17 17 0 0 1 16 0M8 4.525v14.948"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 94. ZodiacLibra — ZodiacLibraLu */
export function ZodiacLibraIcon({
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
          d="M3 16h6.857c.162-.012.19-.323.038-.38a6 6 0 1 1 4.212 0c-.153.057-.125.368.038.38H21M3 20h18"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 95. ZodiacOphiuchus — ZodiacOphiuchusLu */
export function ZodiacOphiuchusIcon({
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
          d="M3 10a6.06 6.06 0 0 1 9 0a6.06 6.06 0 0 0 9 0"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
        <motion.path
          d="M6 3v12a6 6 0 0 0 12 0V3"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 96. ZodiacPisces — ZodiacPiscesLu */
export function ZodiacPiscesIcon({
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
          d="M19 21a15 15 0 0 1 0-18m1 9H4m1-9a15 15 0 0 1 0 18"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 97. ZodiacSagittarius — ZodiacSagittariusLu */
export function ZodiacSagittariusIcon({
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
          d="M15 3h6v6m0-6L3 21M9 9l6 6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 98. ZodiacScorpio — ZodiacScorpioLu */
export function ZodiacScorpioIcon({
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
          d="M10 19V5.5a1 1 0 0 1 5 0V17a2 2 0 0 0 2 2h5l-3-3m3 3l-3 3M5 19V5.5a1 1 0 0 1 5 0m-5 0A2.5 2.5 0 0 0 2.5 3"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

/* 99. ZodiacTaurus — ZodiacTaurusLu */
export function ZodiacTaurusIcon({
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
        <circle cx="12" cy="15" r="6" />
        <path d="M18 3A6 6 0 0 1 6 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 100. ZodiacVirgo — ZodiacVirgoLu */
export function ZodiacVirgoIcon({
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
          d="M11 5.5a1 1 0 0 1 5 0V16a5 5 0 0 0 5 5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
        <motion.path
          d="M16 11.5a1 1 0 0 1 5 0V16a5 5 0 0 1-5 5M6 19V6a3 3 0 0 0-3-3m3 2.5a1 1 0 0 1 5 0V19"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
        />
    </IconSvg>
  );
}

export const ANIMATED_BATCH_4G_ITEMS: AnimatedBatch4GItem[] = [
  { id: "usb-c-port", label: "Usb C Port", componentName: "UsbCPortIcon", motionSpec: "USB-C port lifts -1.6px", category: "Batch 4G", Icon: UsbCPortIcon },
  { id: "usb", label: "Usb", componentName: "UsbIcon", motionSpec: "USB lifts upward -2px", category: "Batch 4G", Icon: UsbIcon },
  { id: "user-cog", label: "User Cog", componentName: "UserCogIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: UserCogIcon },
  { id: "user-exclamation-point", label: "User Exclamation Point", componentName: "UserExclamationPointIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: UserExclamationPointIcon },
  { id: "user-key", label: "User Key", componentName: "UserKeyIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: UserKeyIcon },
  { id: "user-lock", label: "User Lock", componentName: "UserLockIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: UserLockIcon },
  { id: "user-minus", label: "User Minus", componentName: "UserMinusIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: UserMinusIcon },
  { id: "user-pen", label: "User Pen", componentName: "UserPenIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: UserPenIcon },
  { id: "user-question-mark", label: "User Question Mark", componentName: "UserQuestionMarkIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: UserQuestionMarkIcon },
  { id: "user-round-arrow-left", label: "User Round Arrow Left", componentName: "UserRoundArrowLeftIcon", motionSpec: "User arrow shifts left -2px", category: "Batch 4G", Icon: UserRoundArrowLeftIcon },
  { id: "user-round-clock", label: "User Round Clock", componentName: "UserRoundClockIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 4G", Icon: UserRoundClockIcon },
  { id: "user-round-cog", label: "User Round Cog", componentName: "UserRoundCogIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: UserRoundCogIcon },
  { id: "user-round-exclamation-point", label: "User Round Exclamation Point", componentName: "UserRoundExclamationPointIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: UserRoundExclamationPointIcon },
  { id: "user-round-group", label: "User Round Group", componentName: "UserRoundGroupIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 4G", Icon: UserRoundGroupIcon },
  { id: "user-round-key", label: "User Round Key", componentName: "UserRoundKeyIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: UserRoundKeyIcon },
  { id: "user-round", label: "User Round", componentName: "UserRoundIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 4G", Icon: UserRoundIcon },
  { id: "user-round-minus", label: "User Round Minus", componentName: "UserRoundMinusIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: UserRoundMinusIcon },
  { id: "user-round-pen", label: "User Round Pen", componentName: "UserRoundPenIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: UserRoundPenIcon },
  { id: "user-round-question-mark", label: "User Round Question Mark", componentName: "UserRoundQuestionMarkIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: UserRoundQuestionMarkIcon },
  { id: "user-round-search", label: "User Round Search", componentName: "UserRoundSearchIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 4G", Icon: UserRoundSearchIcon },
  { id: "user-round-shield", label: "User Round Shield", componentName: "UserRoundShieldIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 4G", Icon: UserRoundShieldIcon },
  { id: "user-round-star", label: "User Round Star", componentName: "UserRoundStarIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 4G", Icon: UserRoundStarIcon },
  { id: "user-round-stethoscope", label: "User Round Stethoscope", componentName: "UserRoundStethoscopeIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 4G", Icon: UserRoundStethoscopeIcon },
  { id: "user-round-x", label: "User Round X", componentName: "UserRoundXIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: UserRoundXIcon },
  { id: "user-search", label: "User Search", componentName: "UserSearchIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 4G", Icon: UserSearchIcon },
  { id: "user-star", label: "User Star", componentName: "UserStarIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 4G", Icon: UserStarIcon },
  { id: "users-collaboration", label: "Users Collaboration", componentName: "UsersCollaborationIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 4G", Icon: UsersCollaborationIcon },
  { id: "users-round-collaboration", label: "Users Round Collaboration", componentName: "UsersRoundCollaborationIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 4G", Icon: UsersRoundCollaborationIcon },
  { id: "users-round", label: "Users Round", componentName: "UsersRoundIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 4G", Icon: UsersRoundIcon },
  { id: "utensils-crossed", label: "Utensils Crossed", componentName: "UtensilsCrossedIcon", motionSpec: "Crossed utensils tilt -10°", category: "Batch 4G", Icon: UtensilsCrossedIcon },
  { id: "utensils", label: "Utensils", componentName: "UtensilsIcon", motionSpec: "Utensils tilt -10°", category: "Batch 4G", Icon: UtensilsIcon },
  { id: "utility-pole", label: "Utility Pole", componentName: "UtilityPoleIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 4G", Icon: UtilityPoleIcon },
  { id: "variable", label: "Variable", componentName: "VariableIcon", motionSpec: "Smooth stroke draw-on reveal", category: "Batch 4G", Icon: VariableIcon },
  { id: "vault", label: "Vault", componentName: "VaultIcon", motionSpec: "Restrained pulse 1.07 around center", category: "Batch 4G", Icon: VaultIcon },
  { id: "vector-polygon", label: "Vector Polygon", componentName: "VectorPolygonIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 4G", Icon: VectorPolygonIcon },
  { id: "vector-square", label: "Vector Square", componentName: "VectorSquareIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 4G", Icon: VectorSquareIcon },
  { id: "vegan", label: "Vegan", componentName: "VeganIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 4G", Icon: VeganIcon },
  { id: "venetian-mask", label: "Venetian Mask", componentName: "VenetianMaskIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 4G", Icon: VenetianMaskIcon },
  { id: "venus-and-mars", label: "Venus And Mars", componentName: "VenusAndMarsIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 4G", Icon: VenusAndMarsIcon },
  { id: "vibrate", label: "Vibrate", componentName: "VibrateIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 4G", Icon: VibrateIcon },
  { id: "vibrate-off", label: "Vibrate Off", componentName: "VibrateOffIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: VibrateOffIcon },
  { id: "video-off", label: "Video Off", componentName: "VideoOffIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: VideoOffIcon },
  { id: "videotape", label: "Videotape", componentName: "VideotapeIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 4G", Icon: VideotapeIcon },
  { id: "view", label: "View", componentName: "ViewIcon", motionSpec: "Restrained pulse 1.07 around center", category: "Batch 4G", Icon: ViewIcon },
  { id: "virus", label: "Virus", componentName: "VirusIcon", motionSpec: "Virus turns 30° detent", category: "Batch 4G", Icon: VirusIcon },
  { id: "voicemail", label: "Voicemail", componentName: "VoicemailIcon", motionSpec: "Restrained pulse 1.07 around center", category: "Batch 4G", Icon: VoicemailIcon },
  { id: "volcano", label: "Volcano", componentName: "VolcanoIcon", motionSpec: "Restrained pulse 1.07 around center", category: "Batch 4G", Icon: VolcanoIcon },
  { id: "volleyball", label: "Volleyball", componentName: "VolleyballIcon", motionSpec: "Volleyball rotates 36° detent", category: "Batch 4G", Icon: VolleyballIcon },
  { id: "volume", label: "Volume", componentName: "VolumeIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 4G", Icon: VolumeIcon },
  { id: "volume-off", label: "Volume Off", componentName: "VolumeOffIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: VolumeOffIcon },
  { id: "vote", label: "Vote", componentName: "VoteIcon", motionSpec: "Restrained pulse 1.07 around center", category: "Batch 4G", Icon: VoteIcon },
  { id: "wallet-cards", label: "Wallet Cards", componentName: "WalletCardsIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 4G", Icon: WalletCardsIcon },
  { id: "wallpaper", label: "Wallpaper", componentName: "WallpaperIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 4G", Icon: WallpaperIcon },
  { id: "wand", label: "Wand", componentName: "WandIcon", motionSpec: "Wand flicks -12° from handle", category: "Batch 4G", Icon: WandIcon },
  { id: "wand-sparkles", label: "Wand Sparkles", componentName: "WandSparklesIcon", motionSpec: "Magic wand flicks -12°", category: "Batch 4G", Icon: WandSparklesIcon },
  { id: "wardrobe", label: "Wardrobe", componentName: "WardrobeIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 4G", Icon: WardrobeIcon },
  { id: "warehouse", label: "Warehouse", componentName: "WarehouseIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 4G", Icon: WarehouseIcon },
  { id: "warehouse-waves", label: "Warehouse Waves", componentName: "WarehouseWavesIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 4G", Icon: WarehouseWavesIcon },
  { id: "washing-machine", label: "Washing Machine", componentName: "WashingMachineIcon", motionSpec: "Restrained pulse 1.07 around center", category: "Batch 4G", Icon: WashingMachineIcon },
  { id: "waves-arrow-down", label: "Waves Arrow Down", componentName: "WavesArrowDownIcon", motionSpec: "Waves arrow dips +2.2px", category: "Batch 4G", Icon: WavesArrowDownIcon },
  { id: "waves-arrow-up", label: "Waves Arrow Up", componentName: "WavesArrowUpIcon", motionSpec: "Waves arrow rises -2.2px", category: "Batch 4G", Icon: WavesArrowUpIcon },
  { id: "waves-horizontal", label: "Waves Horizontal", componentName: "WavesHorizontalIcon", motionSpec: "Waves drift right +2px", category: "Batch 4G", Icon: WavesHorizontalIcon },
  { id: "waves-ladder", label: "Waves Ladder", componentName: "WavesLadderIcon", motionSpec: "Smooth stroke draw-on reveal", category: "Batch 4G", Icon: WavesLadderIcon },
  { id: "waves-vertical", label: "Waves Vertical", componentName: "WavesVerticalIcon", motionSpec: "Vertical waves rise -2px", category: "Batch 4G", Icon: WavesVerticalIcon },
  { id: "waypoints", label: "Waypoints", componentName: "WaypointsIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 4G", Icon: WaypointsIcon },
  { id: "webcam", label: "Webcam", componentName: "WebcamIcon", motionSpec: "Restrained pulse 1.07 around center", category: "Batch 4G", Icon: WebcamIcon },
  { id: "webhook", label: "Webhook", componentName: "WebhookIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 4G", Icon: WebhookIcon },
  { id: "webhook-off", label: "Webhook Off", componentName: "WebhookOffIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: WebhookOffIcon },
  { id: "weight", label: "Weight", componentName: "WeightIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 4G", Icon: WeightIcon },
  { id: "weight-tilde", label: "Weight Tilde", componentName: "WeightTildeIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: WeightTildeIcon },
  { id: "wheat", label: "Wheat", componentName: "WheatIcon", motionSpec: "Cohesive lift -1.8px preserving geometry", category: "Batch 4G", Icon: WheatIcon },
  { id: "wheat-off", label: "Wheat Off", componentName: "WheatOffIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: WheatOffIcon },
  { id: "whole-word", label: "Whole Word", componentName: "WholeWordIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 4G", Icon: WholeWordIcon },
  { id: "wifi-cog", label: "Wifi Cog", componentName: "WifiCogIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: WifiCogIcon },
  { id: "wifi-high", label: "Wifi High", componentName: "WifiHighIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 4G", Icon: WifiHighIcon },
  { id: "wifi-lock", label: "Wifi Lock", componentName: "WifiLockIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: WifiLockIcon },
  { id: "wifi-low", label: "Wifi Low", componentName: "WifiLowIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 4G", Icon: WifiLowIcon },
  { id: "wifi-off", label: "Wifi Off", componentName: "WifiOffIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: WifiOffIcon },
  { id: "wifi-pen", label: "Wifi Pen", componentName: "WifiPenIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: WifiPenIcon },
  { id: "wifi-zero", label: "Wifi Zero", componentName: "WifiZeroIcon", motionSpec: "Cohesive pulse 1.07 around center", category: "Batch 4G", Icon: WifiZeroIcon },
  { id: "wind-arrow-down", label: "Wind Arrow Down", componentName: "WindArrowDownIcon", motionSpec: "Wind arrow dips +2.2px", category: "Batch 4G", Icon: WindArrowDownIcon },
  { id: "wind-arrow-up", label: "Wind Arrow Up", componentName: "WindArrowUpIcon", motionSpec: "Wind arrow rises -2.2px", category: "Batch 4G", Icon: WindArrowUpIcon },
  { id: "wine", label: "Wine", componentName: "WineIcon", motionSpec: "Wine glass tilts -10°", category: "Batch 4G", Icon: WineIcon },
  { id: "wine-off", label: "Wine Off", componentName: "WineOffIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: WineOffIcon },
  { id: "workflow", label: "Workflow", componentName: "WorkflowIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 4G", Icon: WorkflowIcon },
  { id: "worm", label: "Worm", componentName: "WormIcon", motionSpec: "Worm inches right +1.8px", category: "Batch 4G", Icon: WormIcon },
  { id: "x-line-top", label: "X Line Top", componentName: "XLineTopIcon", motionSpec: "Smooth stroke draw-on reveal", category: "Batch 4G", Icon: XLineTopIcon },
  { id: "zap-off", label: "Zap Off", componentName: "ZapOffIcon", motionSpec: "Cohesive lift -1.8px preserving badge alignment", category: "Batch 4G", Icon: ZapOffIcon },
  { id: "zodiac-aquarius", label: "Zodiac Aquarius", componentName: "ZodiacAquariusIcon", motionSpec: "Smooth stroke draw-on reveal", category: "Batch 4G", Icon: ZodiacAquariusIcon },
  { id: "zodiac-aries", label: "Zodiac Aries", componentName: "ZodiacAriesIcon", motionSpec: "Smooth stroke draw-on reveal", category: "Batch 4G", Icon: ZodiacAriesIcon },
  { id: "zodiac-cancer", label: "Zodiac Cancer", componentName: "ZodiacCancerIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 4G", Icon: ZodiacCancerIcon },
  { id: "zodiac-capricorn", label: "Zodiac Capricorn", componentName: "ZodiacCapricornIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 4G", Icon: ZodiacCapricornIcon },
  { id: "zodiac-gemini", label: "Zodiac Gemini", componentName: "ZodiacGeminiIcon", motionSpec: "Smooth stroke draw-on reveal", category: "Batch 4G", Icon: ZodiacGeminiIcon },
  { id: "zodiac-libra", label: "Zodiac Libra", componentName: "ZodiacLibraIcon", motionSpec: "Smooth stroke draw-on reveal", category: "Batch 4G", Icon: ZodiacLibraIcon },
  { id: "zodiac-ophiuchus", label: "Zodiac Ophiuchus", componentName: "ZodiacOphiuchusIcon", motionSpec: "Smooth stroke draw-on reveal", category: "Batch 4G", Icon: ZodiacOphiuchusIcon },
  { id: "zodiac-pisces", label: "Zodiac Pisces", componentName: "ZodiacPiscesIcon", motionSpec: "Smooth stroke draw-on reveal", category: "Batch 4G", Icon: ZodiacPiscesIcon },
  { id: "zodiac-sagittarius", label: "Zodiac Sagittarius", componentName: "ZodiacSagittariusIcon", motionSpec: "Smooth stroke draw-on reveal", category: "Batch 4G", Icon: ZodiacSagittariusIcon },
  { id: "zodiac-scorpio", label: "Zodiac Scorpio", componentName: "ZodiacScorpioIcon", motionSpec: "Smooth stroke draw-on reveal", category: "Batch 4G", Icon: ZodiacScorpioIcon },
  { id: "zodiac-taurus", label: "Zodiac Taurus", componentName: "ZodiacTaurusIcon", motionSpec: "Clean cohesive lift -1.8px", category: "Batch 4G", Icon: ZodiacTaurusIcon },
  { id: "zodiac-virgo", label: "Zodiac Virgo", componentName: "ZodiacVirgoIcon", motionSpec: "Smooth stroke draw-on reveal", category: "Batch 4G", Icon: ZodiacVirgoIcon },
];
