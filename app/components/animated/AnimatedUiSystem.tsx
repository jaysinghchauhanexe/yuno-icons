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
  type AnimatedIconProps,
} from "../AnimatedIcons";

const DEFAULT_DURATION_MS = 420;

export interface AnimatedIconItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "UI & System";
  Icon: ComponentType<AnimatedIconProps>;
}

/* 1. Minus — MinusLu */
export function MinusIcon({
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
        d="M5 12h14"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scaleX: active && !reduced ? 0.68 : 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 2. CheckCheck — CheckCheckLu */
export function CheckCheckIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M18 6L7 17l-5-5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.78, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="m22 10l-7.5 7.5L13 16"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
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
    </IconSvg>
  );
}

/* 3. CircleCheck — CircleCheckLu */
export function CircleCheckIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="m16 9l-5.5 5.5L8 12"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 4. CircleAlert — CircleExclamationPointLu: stem drops & draws with clear pulse */
export function CircleAlertIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.circle
        cx="12"
        cy="12"
        r="10"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M12 8v4"
        initial={false}
        animate={
          active && !reduced
            ? { y: [0, 1.8, 0], pathLength: [0.3, 1] }
            : { y: 0, pathLength: 1 }
        }
        transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M12 16h.01"
        initial={false}
        style={pivot(12, 16)}
        animate={
          active && !reduced
            ? { scale: [1, 1.45, 1], y: [0, -1.2, 0] }
            : { scale: 1, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: baseSec * 0.1, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 5. Info — InfoLu: stem draws upward cleanly with crisp dot settle */
export function InfoIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.circle
        cx="12"
        cy="12"
        r="10"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M12 16v-4"
        initial={false}
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], pathLength: [0.25, 1] }
            : { y: 0, pathLength: 1 }
        }
        transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M12 8h.01"
        initial={false}
        style={pivot(12, 8)}
        animate={
          active && !reduced
            ? { scale: [1, 1.45, 1], y: [0, 1.2, 0] }
            : { scale: 1, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: baseSec * 0.1, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 6. HelpCircle — CircleQuestionMarkLu */
export function HelpCircleIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"
        initial={false}
        style={pivot(12, 11)}
        animate={{ rotate: active && !reduced ? 18 : 0, y: active && !reduced ? -1 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M12 17h.01"
        initial={false}
        animate={{ y: active && !reduced ? -0.8 : 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.7,
                delay: active ? baseSec * 0.08 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 7. Ban — BanLu */
export function BanIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M4.929 4.929L19.07 19.071"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 8. Filter — FunnelLu */
export function FilterIcon({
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
        d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z"
        initial={false}
        style={pivot(12, 12)}
        animate={{ y: active && !reduced ? 2.1 : 0, scaleX: active && !reduced ? 0.94 : 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 9. Funnel — ListFilterLu */
export function FunnelIcon({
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
          duration: baseSec * 0.85,
          delay: active ? baseSec * offset : 0,
          ease: EASE_OUT_CURVE,
        };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M2 5h20"
        initial={false}
        style={pivot(12, 5)}
        animate={{ scaleX: active && !reduced ? 0.8 : 1 }}
        transition={barTransition(0)}
      />
      <motion.path
        d="M6 12h12"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scaleX: active && !reduced ? 0.72 : 1 }}
        transition={barTransition(0.08)}
      />
      <motion.path
        d="M9 19h6"
        initial={false}
        style={pivot(12, 19)}
        animate={{ scaleX: active && !reduced ? 0.6 : 1 }}
        transition={barTransition(0.16)}
      />
    </IconSvg>
  );
}

/* 10. SortAsc — ArrowUpNarrowWideLu */
export function SortAscIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);

  const barTransition = (offset: number) =>
    reduced
      ? INSTANT
      : {
          duration: baseSec * 0.8,
          delay: active ? baseSec * offset : 0,
          ease: EASE_OUT_CURVE,
        };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="m3 8l4-4l4 4M7 4v16"
        initial={false}
        animate={{ y: active && !reduced ? -1.9 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M11 12h4"
        initial={false}
        animate={{ x: active && !reduced ? 1.5 : 0 }}
        transition={barTransition(0.04)}
      />
      <motion.path
        d="M11 16h7"
        initial={false}
        animate={{ x: active && !reduced ? 2.1 : 0 }}
        transition={barTransition(0.08)}
      />
      <motion.path
        d="M11 20h10"
        initial={false}
        animate={{ x: active && !reduced ? 1.9 : 0 }}
        transition={barTransition(0.12)}
      />
    </IconSvg>
  );
}

/* 11. SortDesc — ArrowDownWideNarrowLu */
export function SortDescIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);

  const barTransition = (offset: number) =>
    reduced
      ? INSTANT
      : {
          duration: baseSec * 0.8,
          delay: active ? baseSec * offset : 0,
          ease: EASE_OUT_CURVE,
        };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="m3 16l4 4l4-4m-4 4V4"
        initial={false}
        animate={{ y: active && !reduced ? 1.9 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M11 4h10"
        initial={false}
        animate={{ x: active && !reduced ? 1.9 : 0 }}
        transition={barTransition(0.04)}
      />
      <motion.path
        d="M11 8h7"
        initial={false}
        animate={{ x: active && !reduced ? 2.1 : 0 }}
        transition={barTransition(0.08)}
      />
      <motion.path
        d="M11 12h4"
        initial={false}
        animate={{ x: active && !reduced ? 1.5 : 0 }}
        transition={barTransition(0.12)}
      />
    </IconSvg>
  );
}

/* 12. Pin — PinLu */
export function PinIcon({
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
        d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4a1 1 0 0 1 1 1z"
        initial={false}
        style={pivot(12, 22)}
        animate={{ y: active && !reduced ? 2 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 13. PinOff — PinOffLu */
export function PinOffIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M12 17v5m3-12.66V7a1 1 0 0 1 1-1a2 2 0 0 0 0-4H7.89M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11" />
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 14. Unlink — LinkBrokenLu */
export function UnlinkIcon({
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
        d="m11 6l1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13"
        initial={false}
        animate={{
          x: active && !reduced ? 1.9 : 0,
          y: active && !reduced ? -1.9 : 0,
        }}
        transition={easeOut}
      />
      <motion.path
        d="m13 18l-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11"
        initial={false}
        animate={{
          x: active && !reduced ? -1.9 : 0,
          y: active && !reduced ? 1.9 : 0,
        }}
        transition={easeOut}
      />
      <motion.path
        d="m17 20v2m-15-15h2m16 10h2M7 2v2"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 1.06 : 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 15. ToggleLeft — ToggleLeftLu */
export function ToggleLeftIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="20" height="14" x="2" y="5" rx="7" />
      <motion.circle
        cx="9"
        cy="12"
        r="3"
        initial={false}
        animate={{ x: active && !reduced ? 6 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 16. ToggleRight — ToggleRightLu */
export function ToggleRightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="20" height="14" x="2" y="5" rx="7" />
      <motion.circle
        cx="15"
        cy="12"
        r="3"
        initial={false}
        animate={{ x: active && !reduced ? -6 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 17. MoreHorizontal — EllipsisLu */
export function MoreHorizontalIcon({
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
          ease: EASE_IN_OUT_CURVE,
        };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.circle
        cx="5"
        cy="12"
        r="1"
        initial={false}
        animate={{ y: active && !reduced ? -1.9 : 0 }}
        transition={dotTransition(0)}
      />
      <motion.circle
        cx="12"
        cy="12"
        r="1"
        initial={false}
        animate={{ y: active && !reduced ? -1.9 : 0 }}
        transition={dotTransition(0.1)}
      />
      <motion.circle
        cx="19"
        cy="12"
        r="1"
        initial={false}
        animate={{ y: active && !reduced ? -1.9 : 0 }}
        transition={dotTransition(0.2)}
      />
    </IconSvg>
  );
}

/* 18. MoreVertical — EllipsisVerticalLu */
export function MoreVerticalIcon({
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
          ease: EASE_IN_OUT_CURVE,
        };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.circle
        cx="12"
        cy="5"
        r="1"
        initial={false}
        animate={{ x: active && !reduced ? 1.6 : 0 }}
        transition={dotTransition(0)}
      />
      <motion.circle
        cx="12"
        cy="12"
        r="1"
        initial={false}
        animate={{ x: active && !reduced ? 1.6 : 0 }}
        transition={dotTransition(0.1)}
      />
      <motion.circle
        cx="12"
        cy="19"
        r="1"
        initial={false}
        animate={{ x: active && !reduced ? 1.6 : 0 }}
        transition={dotTransition(0.2)}
      />
    </IconSvg>
  );
}

/* 19. GripVertical — GripVerticalLu */
export function GripVerticalIcon({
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
        animate={{ y: active && !reduced ? -1.9 : 0 }}
        transition={easeInOut}
      >
        <circle cx="9" cy="5" r="1" />
        <circle cx="9" cy="12" r="1" />
        <circle cx="9" cy="19" r="1" />
      </motion.g>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? 1.9 : 0 }}
        transition={easeInOut}
      >
        <circle cx="15" cy="5" r="1" />
        <circle cx="15" cy="12" r="1" />
        <circle cx="15" cy="19" r="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 20. SlidersVertical — SlidersVerticalLu */
export function SlidersVerticalIcon({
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
          duration: baseSec * 0.9,
          delay: active ? baseSec * offset : 0,
          ease: EASE_OUT_CURVE,
        };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      {/* Col 1 (x=5): knob y=14 -> 9 (dy=-5) */}
      <motion.line
        x1="5"
        y1="3"
        x2="5"
        initial={false}
        animate={{ y2: active && !reduced ? 5 : 10 }}
        transition={railTransition(0)}
      />
      <motion.line
        x1="3"
        y1="14"
        x2="7"
        y2="14"
        initial={false}
        animate={{ y: active && !reduced ? -5 : 0 }}
        transition={railTransition(0)}
      />
      <motion.line
        x1="5"
        x2="5"
        y2="21"
        initial={false}
        animate={{ y1: active && !reduced ? 9 : 14 }}
        transition={railTransition(0)}
      />

      {/* Col 2 (x=12): knob y=8 -> 14 (dy=+6) */}
      <motion.line
        x1="12"
        y1="3"
        x2="12"
        initial={false}
        animate={{ y2: active && !reduced ? 14 : 8 }}
        transition={railTransition(0.06)}
      />
      <motion.line
        x1="10"
        y1="8"
        x2="14"
        y2="8"
        initial={false}
        animate={{ y: active && !reduced ? 6 : 0 }}
        transition={railTransition(0.06)}
      />
      <motion.line
        x1="12"
        x2="12"
        y2="21"
        initial={false}
        animate={{ y1: active && !reduced ? 18 : 12 }}
        transition={railTransition(0.06)}
      />

      {/* Col 3 (x=19): knob y=16 -> 10 (dy=-6) */}
      <motion.line
        x1="19"
        y1="3"
        x2="19"
        initial={false}
        animate={{ y2: active && !reduced ? 6 : 12 }}
        transition={railTransition(0.12)}
      />
      <motion.line
        x1="17"
        y1="16"
        x2="21"
        y2="16"
        initial={false}
        animate={{ y: active && !reduced ? -6 : 0 }}
        transition={railTransition(0.12)}
      />
      <motion.line
        x1="19"
        x2="19"
        y2="21"
        initial={false}
        animate={{ y1: active && !reduced ? 10 : 16 }}
        transition={railTransition(0.12)}
      />
    </IconSvg>
  );
}

/* 21. Wrench — WrenchLu */
export function WrenchIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"
        initial={false}
        style={pivot(15, 9)}
        animate={{ rotate: active && !reduced ? -16 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 22. Hammer — HammerLu */
export function HammerIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(4, 20)}
        animate={{ rotate: active && !reduced ? 18 : 0 }}
        transition={easeOut}
      >
        <path d="m15 12l-9.373 9.373a1 1 0 0 1-3.001-3L12 9m6 6l4-4" />
        <path d="m21.5 11.5l-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 23. Paintbrush — PaintbrushLu */
export function PaintbrushIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="m14.622 17.897l-10.68-2.913M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0zM9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15"
        initial={false}
        style={pivot(15, 9)}
        animate={{ rotate: active && !reduced ? -12 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 24. Palette — PaletteLu */
export function PaletteIcon({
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
        animate={{ rotate: active && !reduced ? -18 : 0 }}
        transition={easeInOut}
      >
        <path d="M12 22a1 1 0 0 1 0-20a10 9 0 0 1 10 9a5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
        <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
        <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
        <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
        <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
      </motion.g>
    </IconSvg>
  );
}

/* 25. Pipette — PipetteLu */
export function PipetteIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(4, 20)}
        animate={{
          x: active && !reduced ? 1.5 : 0,
          y: active && !reduced ? -1.5 : 0,
          rotate: active && !reduced ? -11 : 0,
        }}
        transition={easeOut}
      >
        <path d="m12 9l-8.414 8.414A2 2 0 0 0 3 18.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 3.828 21h1.344a2 2 0 0 0 1.414-.586L15 12" />
        <path d="m18 9l.4.4a1 1 0 1 1-3 3l-3.8-3.8a1 1 0 1 1 3-3l.4.4l3.4-3.4a1 1 0 1 1 3 3zM2 22l.414-.414" />
      </motion.g>
    </IconSvg>
  );
}

/* 26. Eraser — EraserLu */
export function EraserIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21m-7.752-9.91l8.828 8.828"
        initial={false}
        animate={{ x: active && !reduced ? -1.9 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 27. Type — TypeLu */
export function TypeIcon({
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
        d="M12 4v16"
        initial={false}
        style={pivot(12, 20)}
        animate={{ scaleY: active && !reduced ? 0.92 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"
        initial={false}
        animate={{ y: active && !reduced ? 1.6 : 0 }}
        transition={easeOut}
      />
      <path d="M9 20h6" />
    </IconSvg>
  );
}

/* 28. Bold — LetterBLu */
export function BoldIcon({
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
        d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"
        initial={false}
        style={pivot(10, 12)}
        animate={{ scaleX: active && !reduced ? 1.08 : 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 29. AlignLeft — TextAlignStartLu */
export function AlignLeftIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  const lineTransition = (offset: number) =>
    reduced
      ? INSTANT
      : {
          duration: baseSec * 0.8,
          delay: active ? baseSec * offset : 0,
          ease: EASE_OUT_CURVE,
        };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M21 5H3"
        initial={false}
        style={pivot(3, 5)}
        animate={{ scaleX: active && !reduced ? 0.88 : 1 }}
        transition={lineTransition(0)}
      />
      <motion.path
        d="M15 12H3"
        initial={false}
        style={pivot(3, 12)}
        animate={{ scaleX: active && !reduced ? 0.78 : 1 }}
        transition={lineTransition(0.08)}
      />
      <motion.path
        d="M17 19H3"
        initial={false}
        style={pivot(3, 19)}
        animate={{ scaleX: active && !reduced ? 0.86 : 1 }}
        transition={lineTransition(0.16)}
      />
    </IconSvg>
  );
}

/* 30. AlignCenter — TextAlignCenterLu */
export function AlignCenterIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  const lineTransition = (offset: number) =>
    reduced
      ? INSTANT
      : {
          duration: baseSec * 0.8,
          delay: active ? baseSec * offset : 0,
          ease: EASE_OUT_CURVE,
        };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M21 5H3"
        initial={false}
        style={pivot(12, 5)}
        animate={{ scaleX: active && !reduced ? 0.88 : 1 }}
        transition={lineTransition(0)}
      />
      <motion.path
        d="M17 12H7"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scaleX: active && !reduced ? 1.15 : 1 }}
        transition={lineTransition(0.08)}
      />
      <motion.path
        d="M19 19H5"
        initial={false}
        style={pivot(12, 19)}
        animate={{ scaleX: active && !reduced ? 0.8 : 1 }}
        transition={lineTransition(0.16)}
      />
    </IconSvg>
  );
}

/* 31. ZoomIn — ZoomInLu */
export function ZoomInIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(11, 11)}
        animate={{ scale: active && !reduced ? 1.08 : 1 }}
        transition={easeOut}
      >
        <circle cx="11" cy="11" r="8" />
        <path d="M11 8v6m-3-3h6" />
      </motion.g>
      <path d="m21 21l-4.35-4.35" />
    </IconSvg>
  );
}

/* 32. ZoomOut — ZoomOutLu */
export function ZoomOutIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(11, 11)}
        animate={{ scale: active && !reduced ? 0.9 : 1 }}
        transition={easeOut}
      >
        <circle cx="11" cy="11" r="8" />
        <path d="M8 11h6" />
      </motion.g>
      <path d="m21 21l-4.35-4.35" />
    </IconSvg>
  );
}

/* 33. Crop — CropLu */
export function CropIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M6 2v14a2 2 0 0 0 2 2h14"
        initial={false}
        animate={{
          x: active && !reduced ? 1.7 : 0,
          y: active && !reduced ? -1.7 : 0,
        }}
        transition={easeInOut}
      />
      <motion.path
        d="M18 22V8a2 2 0 0 0-2-2H2"
        initial={false}
        animate={{
          x: active && !reduced ? -1.7 : 0,
          y: active && !reduced ? 1.7 : 0,
        }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 34. Sun — SunLu */
export function SunIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="4" />
      <motion.path
        d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
        initial={false}
        style={pivot(12, 12)}
        animate={{
          rotate: active && !reduced ? 22.5 : 0,
          scale: active && !reduced ? 1.06 : 1,
        }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 35. Moon — MoonLu */
export function MoonIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? -12 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 36. Cloud — CloudLu */
export function CloudIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9"
        initial={false}
        animate={{ x: active && !reduced ? 1.9 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 37. CloudRain — CloudRainLu */
export function CloudRainIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  const dropTransition = (offset: number) =>
    reduced
      ? INSTANT
      : {
          duration: baseSec * 0.85,
          delay: active ? baseSec * offset : 0,
          ease: EASE_IN_OUT_CURVE,
        };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <motion.path
        d="M8 14v6"
        initial={false}
        animate={{ y: active && !reduced ? 2.2 : 0 }}
        transition={dropTransition(0)}
      />
      <motion.path
        d="M12 16v6"
        initial={false}
        animate={{ y: active && !reduced ? 2.2 : 0 }}
        transition={dropTransition(0.1)}
      />
      <motion.path
        d="M16 14v6"
        initial={false}
        animate={{ y: active && !reduced ? 2.2 : 0 }}
        transition={dropTransition(0.2)}
      />
    </IconSvg>
  );
}

/* 38. Wind — WindLu */
export function WindIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  const gustTransition = (offset: number) =>
    reduced
      ? INSTANT
      : {
          duration: baseSec * 0.85,
          delay: active ? baseSec * offset : 0,
          ease: EASE_OUT_CURVE,
        };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M9.8 4.4A2 2 0 1 1 11 8H2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={gustTransition(0)}
      />
      <motion.path
        d="M17.5 8a2.5 2.5 0 1 1 2 4H2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={gustTransition(0.08)}
      />
      <motion.path
        d="M12.8 19.6A2 2 0 1 0 14 16H2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={gustTransition(0.16)}
      />
    </IconSvg>
  );
}

/* 39. Snowflake — SnowflakeLu */
export function SnowflakeIcon({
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
        animate={{ rotate: active && !reduced ? 30 : 0 }}
        transition={easeInOut}
      >
        <path d="m10 20l-1.25-2.5L6 18m4-14L8.75 6.5L6 6m8 14l1.25-2.5L18 18M14 4l1.25 2.5L18 6" />
        <path d="m17 21l-3-6h-4m7-12l-3 6l1.5 3M2 12h6.5L10 9m10 1l-1.5 2l1.5 2" />
        <path d="M22 12h-6.5L14 15M4 10l1.5 2L4 14m3 7l3-6l-1.5-3M7 3l3 6h4" />
      </motion.g>
    </IconSvg>
  );
}

/* 40. Thermometer — ThermometerLu */
export function ThermometerIcon({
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
        d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0"
        initial={false}
        style={pivot(12, 17)}
        animate={{ scaleY: active && !reduced ? 1.04 : 1, y: active && !reduced ? -0.8 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 41. Umbrella — UmbrellaLu */
export function UmbrellaIcon({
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
        style={pivot(12, 13)}
        animate={{ rotate: active && !reduced ? -18 : 0 }}
        transition={easeInOut}
      >
        <path d="M12 13v7a2 2 0 0 0 4 0M12 2v2" />
        <path d="M20.992 13a1 1 0 0 0 .97-1.274a10.284 10.284 0 0 0-19.923 0A1 1 0 0 0 3 13z" />
      </motion.g>
    </IconSvg>
  );
}

/* 42. Timer — TimerLu */
export function TimerIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="14" r="8" />
      <motion.path
        d="M10 2h4"
        initial={false}
        animate={{ y: active && !reduced ? 1.9 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="m12 14l3-3"
        initial={false}
        style={pivot(12, 14)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 43. AlarmClock — AlarmClockLu */
export function AlarmClockIcon({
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
        style={pivot(12, 13)}
        animate={{ rotate: active && !reduced ? -14 : 0 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="13" r="8" />
        <path d="M5 3L2 6m20 0l-3-3M6.38 18.7L4 21m13.64-2.33L20 21" />
        <motion.path
          d="M12 9v4l2 2"
          initial={false}
          style={pivot(12, 13)}
          animate={{ rotate: active && !reduced ? 24 : 0 }}
          transition={easeInOut}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 44. Hourglass — HourglassLu */
export function HourglassIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M5 22h14M5 2h14m-2 20v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 180 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 45. Activity — ActivityLu */
export function ActivityIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 46. TrendingUp — TrendingUpLu */
export function TrendingUpIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="m22 7l-8.5 8.5l-5-5L2 17"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M16 7h6v6"
        initial={false}
        animate={{
          x: active && !reduced ? 1.5 : 0,
          y: active && !reduced ? -1.5 : 0,
        }}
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

/* 47. TrendingDown — TrendingDownLu */
export function TrendingDownIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="m22 17l-8.5-8.5l-5 5L2 7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M16 17h6v-6"
        initial={false}
        animate={{
          x: active && !reduced ? 1.5 : 0,
          y: active && !reduced ? 1.5 : 0,
        }}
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

/* 48. BarChart3 — ChartColumnLu: all 3 bars visibly rise from the baseline in sequence */
export function BarChart3Icon({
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
          duration: baseSec * 0.9,
          delay: active ? baseSec * offset : 0,
          ease: EASE_OUT_CURVE,
        };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <motion.path
        d="M8 17v-3"
        initial={false}
        style={pivot(8, 17)}
        animate={active && !reduced ? { scaleY: [0.1, 2.2, 1] } : { scaleY: 1 }}
        transition={barTransition(0)}
      />
      <motion.path
        d="M13 17V5"
        initial={false}
        style={pivot(13, 17)}
        animate={active && !reduced ? { scaleY: [0.1, 0.55, 1] } : { scaleY: 1 }}
        transition={barTransition(0.1)}
      />
      <motion.path
        d="M18 17V9"
        initial={false}
        style={pivot(18, 17)}
        animate={active && !reduced ? { scaleY: [0.1, 1.45, 1] } : { scaleY: 1 }}
        transition={barTransition(0.2)}
      />
    </IconSvg>
  );
}

/* 49. PieChart — ChartPieLu */
export function PieChartIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
      <motion.path
        d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"
        initial={false}
        animate={{
          x: active && !reduced ? 1.6 : 0,
          y: active && !reduced ? -1.6 : 0,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 50. Gauge — GaugeLu */
export function GaugeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M3.34 19a10 10 0 1 1 17.32 0" />
      <motion.path
        d="m12 14l4-4"
        initial={false}
        style={pivot(12, 14)}
        animate={{ rotate: active && !reduced ? 38 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

export const ANIMATED_UI_SYSTEM_ITEMS: AnimatedIconItem[] = [
  { id: "minus", label: "Minus", componentName: "MinusIcon", motionSpec: "Subtle horizontal compression", category: "UI & System", Icon: MinusIcon },
  { id: "check-check", label: "Check Check", componentName: "CheckCheckIcon", motionSpec: "Staggered dual stroke draw", category: "UI & System", Icon: CheckCheckIcon },
  { id: "circle-check", label: "Circle Check", componentName: "CircleCheckIcon", motionSpec: "Grounded ring, checkmark draw", category: "UI & System", Icon: CircleCheckIcon },
  { id: "circle-alert", label: "Circle Alert", componentName: "CircleAlertIcon", motionSpec: "Stem drop and dot settle", category: "UI & System", Icon: CircleAlertIcon },
  { id: "info", label: "Info", componentName: "InfoIcon", motionSpec: "Stem lift and dot settle", category: "UI & System", Icon: InfoIcon },
  { id: "help-circle", label: "Help Circle", componentName: "HelpCircleIcon", motionSpec: "Question curve gentle tilt", category: "UI & System", Icon: HelpCircleIcon },
  { id: "ban", label: "Ban", componentName: "BanIcon", motionSpec: "Diagonal slash draw-on", category: "UI & System", Icon: BanIcon },
  { id: "filter", label: "Filter", componentName: "FilterIcon", motionSpec: "Funnel settle and narrow", category: "UI & System", Icon: FilterIcon },
  { id: "funnel", label: "List Filter", componentName: "FunnelIcon", motionSpec: "Staggered bar taper", category: "UI & System", Icon: FunnelIcon },
  { id: "sort-asc", label: "Sort Asc", componentName: "SortAscIcon", motionSpec: "Arrow lifts, bars fan", category: "UI & System", Icon: SortAscIcon },
  { id: "sort-desc", label: "Sort Desc", componentName: "SortDescIcon", motionSpec: "Arrow lowers, bars fan", category: "UI & System", Icon: SortDescIcon },
  { id: "pin", label: "Pin", componentName: "PinIcon", motionSpec: "Vertical anchor drop", category: "UI & System", Icon: PinIcon },
  { id: "pin-off", label: "Pin Off", componentName: "PinOffIcon", motionSpec: "Slash draws across pin", category: "UI & System", Icon: PinOffIcon },
  { id: "unlink", label: "Unlink", componentName: "UnlinkIcon", motionSpec: "Links part diagonally", category: "UI & System", Icon: UnlinkIcon },
  { id: "toggle-left", label: "Toggle Left", componentName: "ToggleLeftIcon", motionSpec: "Knob slides right on rail", category: "UI & System", Icon: ToggleLeftIcon },
  { id: "toggle-right", label: "Toggle Right", componentName: "ToggleRightIcon", motionSpec: "Knob slides left on rail", category: "UI & System", Icon: ToggleRightIcon },
  { id: "more-horizontal", label: "More Horizontal", componentName: "MoreHorizontalIcon", motionSpec: "Staggered horizontal wave", category: "UI & System", Icon: MoreHorizontalIcon },
  { id: "more-vertical", label: "More Vertical", componentName: "MoreVerticalIcon", motionSpec: "Staggered vertical ripple", category: "UI & System", Icon: MoreVerticalIcon },
  { id: "grip-vertical", label: "Grip Vertical", componentName: "GripVerticalIcon", motionSpec: "Opposing column shear", category: "UI & System", Icon: GripVerticalIcon },
  { id: "sliders-vertical", label: "Sliders Vertical", componentName: "SlidersVerticalIcon", motionSpec: "Calibrated vertical rails", category: "UI & System", Icon: SlidersVerticalIcon },
  { id: "wrench", label: "Wrench", componentName: "WrenchIcon", motionSpec: "Jaw detent turn", category: "UI & System", Icon: WrenchIcon },
  { id: "hammer", label: "Hammer", componentName: "HammerIcon", motionSpec: "Handle swing pivot", category: "UI & System", Icon: HammerIcon },
  { id: "paintbrush", label: "Paintbrush", componentName: "PaintbrushIcon", motionSpec: "Restrained brush sweep", category: "UI & System", Icon: PaintbrushIcon },
  { id: "palette", label: "Palette", componentName: "PaletteIcon", motionSpec: "Gentle wrist tilt", category: "UI & System", Icon: PaletteIcon },
  { id: "pipette", label: "Pipette", componentName: "PipetteIcon", motionSpec: "Tip-anchored draw-up", category: "UI & System", Icon: PipetteIcon },
  { id: "eraser", label: "Eraser", componentName: "EraserIcon", motionSpec: "Horizontal wipe stroke", category: "UI & System", Icon: EraserIcon },
  { id: "type", label: "Type", componentName: "TypeIcon", motionSpec: "Top serif settle", category: "UI & System", Icon: TypeIcon },
  { id: "bold", label: "Bold", componentName: "BoldIcon", motionSpec: "Subtle weight expansion", category: "UI & System", Icon: BoldIcon },
  { id: "align-left", label: "Align Left", componentName: "AlignLeftIcon", motionSpec: "Left-anchored line reflow", category: "UI & System", Icon: AlignLeftIcon },
  { id: "align-center", label: "Align Center", componentName: "AlignCenterIcon", motionSpec: "Center-anchored reflow", category: "UI & System", Icon: AlignCenterIcon },
  { id: "zoom-in", label: "Zoom In", componentName: "ZoomInIcon", motionSpec: "Lens expands subtly", category: "UI & System", Icon: ZoomInIcon },
  { id: "zoom-out", label: "Zoom Out", componentName: "ZoomOutIcon", motionSpec: "Lens compresses subtly", category: "UI & System", Icon: ZoomOutIcon },
  { id: "crop", label: "Crop", componentName: "CropIcon", motionSpec: "Brackets close inward", category: "UI & System", Icon: CropIcon },
  { id: "sun", label: "Sun", componentName: "SunIcon", motionSpec: "Rays half-step rotate", category: "UI & System", Icon: SunIcon },
  { id: "moon", label: "Moon", componentName: "MoonIcon", motionSpec: "Calm crescent rock", category: "UI & System", Icon: MoonIcon },
  { id: "cloud", label: "Cloud", componentName: "CloudIcon", motionSpec: "Soft horizontal drift", category: "UI & System", Icon: CloudIcon },
  { id: "cloud-rain", label: "Cloud Rain", componentName: "CloudRainIcon", motionSpec: "Staggered raindrop fall", category: "UI & System", Icon: CloudRainIcon },
  { id: "wind", label: "Wind", componentName: "WindIcon", motionSpec: "Sequential gust draw", category: "UI & System", Icon: WindIcon },
  { id: "snowflake", label: "Snowflake", componentName: "SnowflakeIcon", motionSpec: "Six-fold symmetry turn", category: "UI & System", Icon: SnowflakeIcon },
  { id: "thermometer", label: "Thermometer", componentName: "ThermometerIcon", motionSpec: "Subtle mercury rise", category: "UI & System", Icon: ThermometerIcon },
  { id: "umbrella", label: "Umbrella", componentName: "UmbrellaIcon", motionSpec: "Canopy breeze tilt", category: "UI & System", Icon: UmbrellaIcon },
  { id: "timer", label: "Timer", componentName: "TimerIcon", motionSpec: "Crown press, hand tick", category: "UI & System", Icon: TimerIcon },
  { id: "alarm-clock", label: "Alarm Clock", componentName: "AlarmClockIcon", motionSpec: "Body tilt, hand advance", category: "UI & System", Icon: AlarmClockIcon },
  { id: "hourglass", label: "Hourglass", componentName: "HourglassIcon", motionSpec: "Smooth half-turn flip", category: "UI & System", Icon: HourglassIcon },
  { id: "activity", label: "Activity", componentName: "ActivityIcon", motionSpec: "Waveform path draw", category: "UI & System", Icon: ActivityIcon },
  { id: "trending-up", label: "Trending Up", componentName: "TrendingUpIcon", motionSpec: "Line draws, head lifts", category: "UI & System", Icon: TrendingUpIcon },
  { id: "trending-down", label: "Trending Down", componentName: "TrendingDownIcon", motionSpec: "Line draws, head drops", category: "UI & System", Icon: TrendingDownIcon },
  { id: "bar-chart-3", label: "Bar Chart", componentName: "BarChart3Icon", motionSpec: "Baseline-anchored bars", category: "UI & System", Icon: BarChart3Icon },
  { id: "pie-chart", label: "Pie Chart", componentName: "PieChartIcon", motionSpec: "Wedge slides outward", category: "UI & System", Icon: PieChartIcon },
  { id: "gauge", label: "Gauge", componentName: "GaugeIcon", motionSpec: "Needle clockwise sweep", category: "UI & System", Icon: GaugeIcon },
];
