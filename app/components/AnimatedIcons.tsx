"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useId, type CSSProperties, type ReactNode } from "react";

export const DEFAULT_DURATION_MS = 420;

export interface AnimatedIconProps {
  active?: boolean;
  size?: number;
  strokeWidth?: number;
  duration?: number;
  className?: string;
}

export const EASE_OUT_CURVE = [0.22, 1, 0.36, 1] as const;
export const EASE_IN_OUT_CURVE = [0.45, 0, 0.55, 1] as const;
export const INSTANT = { duration: 0 } as const;

export const pivot = (x: number, y: number): CSSProperties => ({
  transformBox: "view-box",
  transformOrigin: `${x}px ${y}px`,
});

export function useMotionTokens(durationMs: number = DEFAULT_DURATION_MS) {
  const reduced = Boolean(useReducedMotion());
  const baseSec = Math.max(0.12, durationMs / 1000);

  return {
    reduced,
    baseSec,
    easeOut: reduced
      ? INSTANT
      : { duration: baseSec, ease: EASE_OUT_CURVE },
    easeInOut: reduced
      ? INSTANT
      : { duration: baseSec, ease: EASE_IN_OUT_CURVE },
    quick: reduced
      ? INSTANT
      : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE },
    instant: INSTANT,
  };
}

interface IconSvgProps {
  size: number;
  strokeWidth: number;
  className?: string;
  overflow?: "visible" | "hidden";
  children: ReactNode;
}

export function IconSvg({
  size,
  strokeWidth,
  className,
  overflow,
  children,
}: IconSvgProps) {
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
      style={overflow ? { overflow } : undefined}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/* 1. SunMoon — real SunLu & MoonLu crossfade with contracting rays */
export function SunMoonIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      {/* SunLu */}
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{
          opacity: active ? 0 : 1,
          scale: active ? 0.55 : 1,
        }}
        transition={easeOut}
      >
        <circle cx="12" cy="12" r="4" />
      </motion.g>
      <motion.path
        d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
        initial={false}
        style={pivot(12, 12)}
        animate={{
          opacity: active ? 0 : 1,
          scale: active ? 0.45 : 1,
          rotate: active && !reduced ? -18 : 0,
        }}
        transition={easeInOut}
      />

      {/* MoonLu */}
      <motion.path
        d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"
        initial={false}
        style={pivot(12, 12)}
        animate={{
          opacity: active ? 1 : 0,
          scale: active ? 1 : 0.72,
          rotate: active ? 0 : -14,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 2. Folder — real FolderLu -> FolderOpenLu transition */
export function FolderIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      {/* FolderLu (closed rest) */}
      <motion.path
        d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"
        initial={false}
        style={pivot(12, 20)}
        animate={{
          opacity: active ? 0 : 1,
          scaleY: active && !reduced ? 0.96 : 1,
        }}
        transition={easeOut}
      />
      {/* FolderOpenLu (active) */}
      <motion.path
        d="m6 14l1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"
        initial={false}
        style={pivot(4, 20)}
        animate={{
          opacity: active ? 1 : 0,
          y: active || reduced ? 0 : 0.6,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 3. Trash — real TrashLu, lid hinges cleanly on left pin (3, 6) */
export function TrashIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      {/* Stationary bin body */}
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />

      {/* Hinged lid + handle */}
      <motion.g
        initial={false}
        style={pivot(3, 6)}
        animate={{
          rotate: active && !reduced ? -18 : 0,
          y: active && !reduced ? -0.75 : 0,
        }}
        transition={easeOut}
      >
        <path d="M3 6h18" />
        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </motion.g>
    </IconSvg>
  );
}

/* 4. Copy — real CopyLu, sheets separate symmetrically on diagonal */
export function CopyIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      {/* Back sheet */}
      <motion.path
        d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"
        initial={false}
        animate={{
          x: active && !reduced ? -1 : 0,
          y: active && !reduced ? -1 : 0,
        }}
        transition={easeOut}
      />
      {/* Front sheet */}
      <motion.rect
        width="14"
        height="14"
        x="8"
        y="8"
        rx="2"
        ry="2"
        initial={false}
        animate={{
          x: active && !reduced ? 0.9 : 0,
          y: active && !reduced ? 0.9 : 0,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 5. Lock — real LockLu, shackle lifts clear of body, keyhole latches */
export function LockIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      {/* Shackle */}
      <motion.path
        d="M7 11V7a5 5 0 0 1 10 0v4"
        initial={false}
        animate={{
          y: active ? -2 : 0,
        }}
        transition={easeOut}
      />
      {/* Body */}
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      {/* Keyhole latch dot */}
      <motion.circle
        cx="12"
        cy="16.5"
        r="0.85"
        initial={false}
        style={pivot(12, 16.5)}
        animate={{
          scale: active && !reduced ? 0.72 : 1,
          y: active && !reduced ? 0.4 : 0,
        }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 6. Download — real DownloadLu, arrow descends into clipped tray and re-enters */
export function DownloadIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const clipId = useId();
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);
  const transferDur = Math.max(0.55, baseSec * 1.9);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width="24" height="16.5" />
        </clipPath>
      </defs>

      {/* Arrow masked by tray floor */}
      <g clipPath={`url(#${clipId})`}>
        <motion.g
          initial={false}
          animate={
            active && !reduced
              ? {
                  y: [0, 9, -9, 0],
                  opacity: [1, 0, 0, 1],
                }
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
        >
          <path d="M12 15V3" />
          <path d="m7 10l5 5l5-5" />
        </motion.g>
      </g>

      {/* Tray anchor with subtle grounded response */}
      <motion.path
        d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
        initial={false}
        animate={
          active && !reduced ? { y: [0, 0.75, 0] } : { y: 0 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: transferDur,
                  times: [0, 0.42, 0.78],
                  ease: ["easeOut", "easeInOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 7. Upload — real UploadLu, arrow launches upward and re-enters from tray */
export function UploadIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const clipId = useId();
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);
  const transferDur = Math.max(0.55, baseSec * 1.9);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width="24" height="16.5" />
        </clipPath>
      </defs>

      {/* Arrow masked by frame edge & tray floor */}
      <g clipPath={`url(#${clipId})`}>
        <motion.g
          initial={false}
          animate={
            active && !reduced
              ? {
                  y: [0, -10, 9, 0],
                  opacity: [1, 0, 0, 1],
                }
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
        >
          <path d="M12 3v12" />
          <path d="m17 8l-5-5l-5 5" />
        </motion.g>
      </g>

      {/* Stationary tray anchor */}
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    </IconSvg>
  );
}

/* 8. Send — real SendLu, plane glides along nose vector and re-enters */
export function SendIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const clipId = useId();
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);
  const flightDur = Math.max(0.6, baseSec * 2.0);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width="24" height="24" rx="2" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        <motion.g
          initial={false}
          animate={
            active && !reduced
              ? {
                  x: [0, 10, -10, 0],
                  y: [0, -10, 10, 0],
                  opacity: [1, 0, 0, 1],
                }
              : { x: 0, y: 0, opacity: 1 }
          }
          transition={
            reduced
              ? instant
              : active
                ? {
                    duration: flightDur,
                    times: [0, 0.42, 0.5, 1],
                    ease: ["easeInOut", "linear", "easeOut"],
                  }
                : easeOut
          }
        >
          <path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />
          <path d="M20.7 3.3L9.34 14.66" />
        </motion.g>
      </g>
    </IconSvg>
  );
}

/* 9. Search — real SearchLu, unified lens + handle inspection sweep */
export function SearchIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);
  const sweepDur = Math.max(0.45, baseSec * 1.45);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.g
        initial={false}
        style={pivot(14, 14)}
        animate={
          active && !reduced
            ? {
                x: [0, -0.7, 0.7, 0],
                y: [0, -0.6, 0.2, 0],
                rotate: [0, -7, 5, 0],
              }
            : { x: 0, y: 0, rotate: 0 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: sweepDur,
                  times: [0, 0.35, 0.72, 1],
                  ease: ["easeInOut", "easeInOut", "easeOut"],
                }
              : easeOut
        }
      >
        <path d="m21 21l-4.34-4.34" />
        <circle cx="11" cy="11" r="8" />
      </motion.g>
    </IconSvg>
  );
}

/* 10. Eye — real EyeLu, lid and iris compress vertically in one calm blink */
export function EyeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);
  const blinkDur = Math.max(0.32, baseSec * 1.05);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { scaleY: [1, 0.14, 1] }
            : { scaleY: 1 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: blinkDur,
                  times: [0, 0.45, 1],
                  ease: ["easeInOut", "easeOut"],
                }
              : easeOut
        }
      >
        <path d="M2.062 12.348a1 1 0 0 1 0-.696a10.75 10.75 0 0 1 19.876 0a1 1 0 0 1 0 .696a10.75 10.75 0 0 1-19.876 0" />
        <motion.circle
          cx="12"
          cy="12"
          r="3"
          initial={false}
          animate={
            active && !reduced
              ? { opacity: [1, 0.35, 1] }
              : { opacity: 1 }
          }
          transition={
            reduced
              ? instant
              : active
                ? {
                    duration: blinkDur,
                    times: [0, 0.45, 1],
                    ease: ["easeInOut", "easeOut"],
                  }
                : easeOut
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 11. Refresh — real RefreshCwLu, one partial mechanical 180° detent turn */
export function RefreshIcon({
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
        animate={{
          rotate: active && !reduced ? 180 : 0,
        }}
        transition={easeInOut}
      >
        <path d="M3 12a9 9 0 0 1 9-9a9.75 9.75 0 0 1 6.74 2.74L21 8" />
        <path d="M21 3v5h-5" />
        <path d="M21 12a9 9 0 0 1-9 9a9.75 9.75 0 0 1-6.74-2.74L3 16" />
        <path d="M8 16H3v5" />
      </motion.g>
    </IconSvg>
  );
}

/* 12. Bell — real BellLu, crown sway with lagging clapper */
export function BellIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);
  const swayDur = Math.max(0.45, baseSec * 1.45);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      {/* Bell body pivoting from crown */}
      <motion.path
        d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"
        initial={false}
        style={pivot(12, 3)}
        animate={
          active && !reduced
            ? { rotate: [0, 12, -8, 4, 0] }
            : { rotate: 0 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: swayDur,
                  times: [0, 0.28, 0.56, 0.8, 1],
                  ease: ["easeOut", "easeInOut", "easeInOut", "easeOut"],
                }
              : easeOut
        }
      />

      {/* Clapper lagging slightly behind */}
      <motion.path
        d="M10.268 21a2 2 0 0 0 3.464 0"
        initial={false}
        style={pivot(12, 3)}
        animate={
          active && !reduced
            ? { rotate: [0, 16, -11, 5, 0] }
            : { rotate: 0 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: swayDur,
                  delay: 0.04,
                  times: [0, 0.3, 0.6, 0.82, 1],
                  ease: ["easeOut", "easeInOut", "easeInOut", "easeOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 13. Check — real CheckLu, draws cleanly left-to-right */
export function CheckIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M4 12l5 5L20 6"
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
              ? { duration: easeOut.duration, ease: EASE_OUT_CURVE }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 14. Settings — real SettingsLu, rotates one 45° detent around axle (12, 12) */
export function SettingsIcon({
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
        d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0a2.34 2.34 0 0 0 3.319 1.915a2.34 2.34 0 0 1 2.33 4.033a2.34 2.34 0 0 0 0 3.831a2.34 2.34 0 0 1-2.33 4.033a2.34 2.34 0 0 0-3.319 1.915a2.34 2.34 0 0 1-4.659 0a2.34 2.34 0 0 0-3.32-1.915a2.34 2.34 0 0 1-2.33-4.033a2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"
        initial={false}
        style={pivot(12, 12)}
        animate={{
          rotate: active && !reduced ? 45 : 0,
        }}
        transition={easeInOut}
      />
      <circle cx="12" cy="12" r="3" />
    </IconSvg>
  );
}

/* 15. Home — real HouseLu, roof & walls grounded, door reveals cleanly along path */
export function HomeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, instant } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      {/* Grounded house shell */}
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      {/* Door path reveal */}
      <motion.path
        d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0, 1], opacity: [0.3, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? instant
            : active
              ? { duration: easeOut.duration, ease: EASE_OUT_CURVE }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 16. Mail — real MailLu -> MailOpenLu clean transition */
export function MailIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      {/* MailLu (closed rest) */}
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{
          opacity: active ? 0 : 1,
          y: active && !reduced ? 0.6 : 0,
        }}
        transition={easeOut}
      >
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
      </motion.g>

      {/* MailOpenLu (active) */}
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{
          opacity: active ? 1 : 0,
          y: active || reduced ? 0 : -0.6,
        }}
        transition={easeOut}
      >
        <path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0z" />
        <path d="m22 10l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10" />
      </motion.g>
    </IconSvg>
  );
}

/* 17. Heart — real HeartLu, one quiet lub-dub pulse around lower visual center */
export function HeartIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);
  const pulseDur = Math.max(0.45, baseSec * 1.4);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.path
        d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676a.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"
        initial={false}
        style={pivot(12, 14)}
        animate={
          active && !reduced
            ? { scale: [1, 1.12, 1.02, 1.08, 1] }
            : { scale: 1 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: pulseDur,
                  times: [0, 0.24, 0.48, 0.72, 1],
                  ease: ["easeOut", "easeInOut", "easeOut", "easeOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 18. Bookmark — real BookmarkLu, ribbon drops gently from top anchor */
export function BookmarkIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);
  const dropDur = Math.max(0.36, baseSec * 1.15);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.path
        d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"
        initial={false}
        style={pivot(12, 3)}
        animate={
          active && !reduced
            ? { y: [0, 1.6, 0], scaleY: [1, 1.03, 1] }
            : { y: 0, scaleY: 1 }
        }
        transition={
          reduced
            ? instant
            : active
              ? {
                  duration: dropDur,
                  times: [0, 0.48, 1],
                  ease: ["easeOut", "easeInOut"],
                }
              : easeOut
        }
      />
    </IconSvg>
  );
}

/* 19. Calendar — real CalendarLu + 3 clean date dots from CalendarDaysLu */
export function CalendarIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);
  const dots = [
    { d: "M8 14h.01", delay: 0 },
    { d: "M12 14h.01", delay: 0.035 },
    { d: "M16 14h.01", delay: 0.07 },
  ];

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      {/* Binding rings lift subtly */}
      <motion.path
        d="M8 2v3m8-3v3"
        initial={false}
        animate={{
          y: active && !reduced ? -0.9 : 0,
        }}
        transition={easeOut}
      />

      {/* Grounded calendar frame + header rule */}
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M3 9h18" />

      {/* 3 crisp date dots settling with causal stagger */}
      {dots.map(({ d, delay }) => (
        <motion.path
          key={d}
          d={d}
          initial={false}
          animate={
            active && !reduced
              ? { y: [0, -0.9, 0], opacity: [0.55, 1, 1] }
              : { y: 0, opacity: 1 }
          }
          transition={
            reduced
              ? instant
              : active
                ? {
                    duration: Math.max(0.28, baseSec * 0.85),
                    delay,
                    times: [0, 0.45, 1],
                    ease: ["easeOut", "easeOut"],
                  }
                : easeOut
          }
        />
      ))}
    </IconSvg>
  );
}

/* 20. Sliders — real SlidersHorizontalLu split into clean non-overlapping rails */
export function SlidersIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut, instant } = useMotionTokens(duration);

  const rowTransition = (delay: number) =>
    reduced
      ? instant
      : {
          duration: baseSec,
          delay: active ? delay : 0,
          ease: EASE_OUT_CURVE,
        };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      {/* Row 1 (y=5): left 3..10, right 14..21, knob at 14 -> shifts -4 */}
      <motion.line
        x1="3"
        y1="5"
        y2="5"
        initial={false}
        animate={{ x2: active && !reduced ? 6 : 10 }}
        transition={rowTransition(0)}
      />
      <motion.line
        x1="14"
        y1="3"
        x2="14"
        y2="7"
        initial={false}
        animate={{ x: active && !reduced ? -4 : 0 }}
        transition={rowTransition(0)}
      />
      <motion.line
        y1="5"
        x2="21"
        y2="5"
        initial={false}
        animate={{ x1: active && !reduced ? 10 : 14 }}
        transition={rowTransition(0)}
      />

      {/* Row 2 (y=12): left 3..8, right 12..21, knob at 8 -> shifts +5 */}
      <motion.line
        x1="3"
        y1="12"
        y2="12"
        initial={false}
        animate={{ x2: active && !reduced ? 13 : 8 }}
        transition={rowTransition(0.03)}
      />
      <motion.line
        x1="8"
        y1="10"
        x2="8"
        y2="14"
        initial={false}
        animate={{ x: active && !reduced ? 5 : 0 }}
        transition={rowTransition(0.03)}
      />
      <motion.line
        y1="12"
        x2="21"
        y2="12"
        initial={false}
        animate={{ x1: active && !reduced ? 17 : 12 }}
        transition={rowTransition(0.03)}
      />

      {/* Row 3 (y=19): left 3..12, right 16..21, knob at 16 -> shifts -5 */}
      <motion.line
        x1="3"
        y1="19"
        y2="19"
        initial={false}
        animate={{ x2: active && !reduced ? 7 : 12 }}
        transition={rowTransition(0.06)}
      />
      <motion.line
        x1="16"
        y1="17"
        x2="16"
        y2="21"
        initial={false}
        animate={{ x: active && !reduced ? -5 : 0 }}
        transition={rowTransition(0.06)}
      />
      <motion.line
        y1="19"
        x2="21"
        y2="19"
        initial={false}
        animate={{ x1: active && !reduced ? 11 : 16 }}
        transition={rowTransition(0.06)}
      />
    </IconSvg>
  );
}

export {
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  CameraIcon,
  ChevronDownIcon,
  ClockIcon,
  CompassIcon,
  ExternalLinkIcon,
  FlameIcon,
  GlobeIcon,
  LinkIcon,
  MapPinIcon,
  MenuIcon,
  MicIcon,
  PaperclipIcon,
  PencilIcon,
  PlayIcon,
  PlusIcon,
  ScissorsIcon,
  ShareIcon,
  ShieldIcon,
  ShoppingBagIcon,
  SparklesIcon,
  StarIcon,
  TerminalIcon,
  Volume2Icon,
  WifiIcon,
  XIcon,
  ZapIcon,
} from "./AnimatedIconsMore";
