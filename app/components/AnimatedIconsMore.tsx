"use client";

import { motion } from "framer-motion";
import { useId } from "react";
import {
  DEFAULT_DURATION_MS,
  EASE_OUT_CURVE,
  IconSvg,
  pivot,
  useMotionTokens,
  type AnimatedIconProps,
} from "./AnimatedIcons";

/* 21. Plus — real PlusLu, crisp 90° mechanical turn */
export function PlusIcon({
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
        d="M5 12h14m-7-7v14"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 90 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 22. X — real XLu, calm 90° detent turn */
export function XIcon({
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
        d="M18 6L6 18M6 6l12 12"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 90 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 23. Menu — real MenuLu, bars respond cleanly in parallel */
export function MenuIcon({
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
        d="M4 5h16"
        initial={false}
        animate={{ x: active && !reduced ? 1.5 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M4 12h16"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scaleX: active && !reduced ? 0.78 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M4 19h16"
        initial={false}
        animate={{ x: active && !reduced ? -1.5 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 24. ArrowRight — real ArrowRightLu, glides right along direction vector */
export function ArrowRightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.path
        d="M5 12h14m-7-7l7 7l-7 7"
        initial={false}
        animate={active && !reduced ? { x: [0, 2.8, 0] } : { x: 0 }}
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.15,
                  times: [0, 0.45, 1],
                  ease: ["easeOut", "easeInOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 25. ArrowLeft — real ArrowLeftLu, glides left along direction vector */
export function ArrowLeftIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.path
        d="m12 19l-7-7l7-7m7 7H5"
        initial={false}
        animate={active && !reduced ? { x: [0, -2.8, 0] } : { x: 0 }}
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.15,
                  times: [0, 0.45, 1],
                  ease: ["easeOut", "easeInOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 26. ArrowUp — real ArrowUpLu, glides upward along direction vector */
export function ArrowUpIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.path
        d="m5 12l7-7l7 7m-7 7V5"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.15,
                  times: [0, 0.45, 1],
                  ease: ["easeOut", "easeInOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 27. ArrowDown — real ArrowDownLu, glides downward along direction vector */
export function ArrowDownIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.path
        d="M12 5v14m7-7l-7 7l-7-7"
        initial={false}
        animate={active && !reduced ? { y: [0, 2.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.15,
                  times: [0, 0.45, 1],
                  ease: ["easeOut", "easeInOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 28. ChevronDown — real ChevronDownLu, smooth downward press & settle */
export function ChevronDownIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.path
        d="m6 9l6 6l6-6"
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.05,
                  times: [0, 0.45, 1],
                  ease: ["easeOut", "easeInOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 29. ExternalLink — real ExternalLinkLu, box grounded, arrow launches upper-right */
export function ExternalLinkIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      {/* Stationary box */}
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      {/* Departing arrow */}
      <motion.path
        d="M15 3h6v6m-11 5L21 3"
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, 2.2, 0], y: [0, -2.2, 0] }
            : { x: 0, y: 0 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.25,
                  times: [0, 0.48, 1],
                  ease: ["easeOut", "easeInOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 30. Link — real LinkLu, halves subtly latch toward center bridge */
export function LinkIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      {/* Upper-right loop */}
      <motion.path
        d="m11 6l1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13"
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, -0.75, 0], y: [0, 0.75, 0] }
            : { x: 0, y: 0 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.2,
                  times: [0, 0.48, 1],
                  ease: ["easeInOut", "easeOut"],
                }
              : easeOut
        }
      />
      {/* Lower-left loop */}
      <motion.path
        d="m13 18l-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11"
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, 0.75, 0], y: [0, -0.75, 0] }
            : { x: 0, y: 0 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.2,
                  times: [0, 0.48, 1],
                  ease: ["easeInOut", "easeOut"],
                }
              : easeOut
        }
      />
      {/* Center bridge */}
      <path d="m9 15l6-6" />
    </IconSvg>
  );
}

/* 31. Pencil — real PencilLu, writes a gentle stroke pivoting near tip */
export function PencilIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.path
        d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497zM15 5l4 4"
        initial={false}
        style={pivot(3, 21)}
        animate={
          active && !reduced
            ? {
                rotate: [0, -7, 4, -3, 0],
                x: [0, 1.2, -0.5, 0],
              }
            : { rotate: 0, x: 0 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.4,
                  times: [0, 0.28, 0.56, 0.8, 1],
                  ease: ["easeOut", "easeInOut", "easeInOut", "easeOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 32. Share — real ShareLu, tray grounded, arrow departs upward & returns */
export function ShareIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const clipId = useId();
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);
  const transferDur = Math.max(0.5, baseSec * 1.7);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width="24" height="17" />
        </clipPath>
      </defs>

      {/* Arrow */}
      <g clipPath={`url(#${clipId})`}>
        <motion.path
          d="M12 2v13m4-9l-4-4l-4 4"
          initial={false}
          animate={
            active && !reduced
              ? { y: [0, -7, 7, 0], opacity: [1, 0, 0, 1] }
              : { y: 0, opacity: 1 }
          }
          transition={
            reduced
              ? instant
              : active
                ? {
                    duration: transferDur,
                    times: [0, 0.42, 0.52, 1],
                    ease: ["easeInOut", "linear", "easeOut"],
                  }
                : easeOut
          }
        />
      </g>

      {/* Stationary tray */}
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
    </IconSvg>
  );
}

/* 33. Paperclip — real PaperclipLu, gentle sway from top bend */
export function PaperclipIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.path
        d="m16 6l-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"
        initial={false}
        style={pivot(16, 6)}
        animate={
          active && !reduced
            ? { rotate: [0, -10, 5, 0] }
            : { rotate: 0 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.35,
                  times: [0, 0.35, 0.7, 1],
                  ease: ["easeOut", "easeInOut", "easeOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 34. Scissors — real ScissorsLu, blades snip cleanly around screw (12, 12) */
export function ScissorsIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);
  const snipTransition = reduced
    ? instant
    : active
      ? {
          duration: baseSec * 1.25,
          times: [0, 0.45, 1],
          ease: ["easeOut", "easeInOut"] as ("easeOut" | "easeInOut")[],
        }
      : easeOut;

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      {/* Top blade + top handle */}
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced ? { rotate: [0, -14, 0] } : { rotate: 0 }
        }
        transition={snipTransition}
      >
        <circle cx="6" cy="6" r="3" />
        <path d="M8.12 8.12L12 12" />
        <path d="M14.8 14.8L20 20" />
      </motion.g>

      {/* Bottom blade + bottom handle */}
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced ? { rotate: [0, 14, 0] } : { rotate: 0 }
        }
        transition={snipTransition}
      >
        <circle cx="6" cy="18" r="3" />
        <path d="M20 4L8.12 15.88" />
      </motion.g>
    </IconSvg>
  );
}

/* 35. Star — real StarLu, quiet radiant scale + slight turn */
export function StarIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.path
        d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { scale: [1, 1.12, 1], rotate: [0, 10, 0] }
            : { scale: 1, rotate: 0 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.25,
                  times: [0, 0.45, 1],
                  ease: ["easeOut", "easeInOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 36. Shield — real ShieldLu, calm grounded protective pulse */
export function ShieldIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.path
        d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { scale: [1, 1.07, 1], y: [0, -0.4, 0] }
            : { scale: 1, y: 0 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.2,
                  times: [0, 0.45, 1],
                  ease: ["easeOut", "easeInOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 37. Zap — real ZapLu, crisp energetic strike settle */
export function ZapIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.path
        d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { scale: [1, 1.1, 1], y: [0, -1, 0.4, 0] }
            : { scale: 1, y: 0 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.1,
                  times: [0, 0.35, 0.72, 1],
                  ease: ["easeOut", "easeInOut", "easeOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 38. Flame — real FlameLu, living flicker anchored at base */
export function FlameIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.path
        d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0a5 5 0 0 1 1-3a1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"
        initial={false}
        style={pivot(12, 20)}
        animate={
          active && !reduced
            ? {
                scaleY: [1, 1.09, 0.96, 1.04, 1],
                skewX: [0, -3, 2, -1, 0],
              }
            : { scaleY: 1, skewX: 0 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.45,
                  times: [0, 0.28, 0.54, 0.78, 1],
                  ease: ["easeOut", "easeInOut", "easeInOut", "easeOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 39. Sparkles — real SparklesLu, staggered gentle glimmer */
export function SparklesIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      {/* Main star */}
      <motion.path
        d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.25,
                  times: [0, 0.45, 1],
                  ease: ["easeOut", "easeInOut"],
                }
              : easeOut
        }
      />
      {/* Top-right cross sparkle */}
      <motion.path
        d="M20 2v4m2-2h-4"
        initial={false}
        style={pivot(20, 4)}
        animate={
          active && !reduced
            ? { scale: [1, 0.65, 1.15, 1], rotate: [0, 45, 0] }
            : { scale: 1, rotate: 0 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.25,
                  delay: baseSec * 0.08,
                  times: [0, 0.35, 0.72, 1],
                  ease: ["easeInOut", "easeOut", "easeOut"],
                }
              : easeOut
        }
      />
      {/* Bottom-left dot */}
      <motion.circle
        cx="4"
        cy="20"
        r="2"
        initial={false}
        style={pivot(4, 20)}
        animate={
          active && !reduced
            ? { scale: [1, 0.7, 1.1, 1] }
            : { scale: 1 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.2,
                  delay: baseSec * 0.14,
                  times: [0, 0.35, 0.72, 1],
                  ease: ["easeInOut", "easeOut", "easeOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 40. Clock — real ClockLu, hands sweep smoothly clockwise around (12, 12) */
export function ClockIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M12 6v6l4 2"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 60 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 41. Globe — real GlobeLu, meridian gently rotates across sphere */
export function GlobeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <motion.path
        d="M12 2a14.5 14.5 0 0 0 0 20a14.5 14.5 0 0 0 0-20"
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced ? { scaleX: [1, 0.55, 1] } : { scaleX: 1 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.45,
                  times: [0, 0.5, 1],
                  ease: ["easeInOut", "easeOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 42. Compass — real CompassLu, needle seeks north smoothly */
export function CompassIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="m16.24 7.76l-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { rotate: [0, -28, 12, 0] }
            : { rotate: 0 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.5,
                  times: [0, 0.35, 0.72, 1],
                  ease: ["easeOut", "easeInOut", "easeOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 43. MapPin — real MapPinLu, lifts gently and settles onto anchor tip */
export function MapPinIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2.5, 0] } : { y: 0 }}
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.2,
                  times: [0, 0.45, 1],
                  ease: ["easeOut", "easeInOut"],
                }
              : easeOut
        }
      >
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
        <circle cx="12" cy="10" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 44. Play — real PlayLu, crisp forward nudge along play direction */
export function PlayIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.path
        d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"
        initial={false}
        style={pivot(10, 12)}
        animate={
          active && !reduced
            ? { x: [0, 1.6, 0], scale: [1, 1.05, 1] }
            : { x: 0, scale: 1 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.15,
                  times: [0, 0.45, 1],
                  ease: ["easeOut", "easeInOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 45. Volume2 — real Volume2Lu, speaker grounded, waves ripple outward */
export function Volume2Icon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      {/* Stationary speaker cone */}
      <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
      {/* Inner wave */}
      <motion.path
        d="M16 9a5 5 0 0 1 0 6"
        initial={false}
        animate={
          active && !reduced
            ? { opacity: [0.35, 1, 1], x: [0, 0.6, 0] }
            : { opacity: 1, x: 0 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.1,
                  times: [0, 0.45, 1],
                  ease: ["easeOut", "easeOut"],
                }
              : easeOut
        }
      />
      {/* Outer wave */}
      <motion.path
        d="M19.364 18.364a9 9 0 0 0 0-12.728"
        initial={false}
        animate={
          active && !reduced
            ? { opacity: [0.25, 1, 1], x: [0, 0.9, 0] }
            : { opacity: 1, x: 0 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.1,
                  delay: baseSec * 0.14,
                  times: [0, 0.45, 1],
                  ease: ["easeOut", "easeOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 46. Mic — real MicLu, stand grounded, capsule lifts subtly */
export function MicIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      {/* Grounded stand */}
      <path d="M12 19v3m7-12v2a7 7 0 0 1-14 0v-2" />
      {/* Capsule */}
      <motion.rect
        width="6"
        height="13"
        x="9"
        y="2"
        rx="3"
        initial={false}
        style={pivot(12, 15)}
        animate={
          active && !reduced
            ? { y: [0, -1.2, 0], scaleY: [1, 1.04, 1] }
            : { y: 0, scaleY: 1 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.2,
                  times: [0, 0.45, 1],
                  ease: ["easeOut", "easeInOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 47. Camera — real CameraLu, body grounded, lens clicks calmly */
export function CameraIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" />
      <motion.circle
        cx="12"
        cy="13"
        r="3"
        initial={false}
        style={pivot(12, 13)}
        animate={
          active && !reduced ? { scale: [1, 0.62, 1] } : { scale: 1 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 0.95,
                  times: [0, 0.42, 1],
                  ease: ["easeInOut", "easeOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 48. ShoppingBag — real ShoppingBagLu, bag grounded, handle lifts cleanly */
export function ShoppingBagIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      {/* Bag body */}
      <path d="M3.103 6.034h17.794" />
      <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />
      {/* Handle lifts gently */}
      <motion.path
        d="M16 10a4 4 0 0 1-8 0"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec * 1.15,
                  times: [0, 0.45, 1],
                  ease: ["easeOut", "easeInOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 49. Terminal — real TerminalLu, chevron nudges, cursor draws cleanly */
export function TerminalIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M4 17l6-6l-6-6"
        initial={false}
        animate={active && !reduced ? { x: [0, 1, 0] } : { x: 0 }}
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: baseSec,
                  times: [0, 0.45, 1],
                  ease: ["easeOut", "easeOut"],
                }
              : easeOut
        }
      />
      <motion.path
        d="M12 19h8"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0, 1], opacity: [0.35, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? instant
            : active
              ? { duration: baseSec, ease: EASE_OUT_CURVE }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 50. Wifi — real WifiLu, anchor dot grounded, 3 waves ripple outward */
export function WifiIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);
  const waveTransition = (delay: number) =>
    reduced
      ? instant
      : active
        ? {
            duration: baseSec * 0.9,
            delay,
            times: [0, 0.45, 1],
            ease: ["easeOut", "easeOut"] as ("easeOut")[],
          }
        : easeOut;

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      {/* Anchor dot */}
      <path d="M12 20h.01" />
      {/* Inner wave */}
      <motion.path
        d="M8.5 16.429a5 5 0 0 1 7 0"
        initial={false}
        animate={
          active && !reduced ? { opacity: [0.25, 1, 1] } : { opacity: 1 }
        }
        transition={waveTransition(0)}
      />
      {/* Middle wave */}
      <motion.path
        d="M5 12.859a10 10 0 0 1 14 0"
        initial={false}
        animate={
          active && !reduced ? { opacity: [0.25, 1, 1] } : { opacity: 1 }
        }
        transition={waveTransition(baseSec * 0.14)}
      />
      {/* Outer wave */}
      <motion.path
        d="M2 8.82a15 15 0 0 1 20 0"
        initial={false}
        animate={
          active && !reduced ? { opacity: [0.25, 1, 1] } : { opacity: 1 }
        }
        transition={waveTransition(baseSec * 0.28)}
      />
    </IconSvg>
  );
}
