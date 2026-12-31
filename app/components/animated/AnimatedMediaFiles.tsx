"use client";

import { motion } from "framer-motion";
import { useId, type ComponentType } from "react";
import {
  DEFAULT_DURATION_MS,
  EASE_IN_OUT_CURVE,
  EASE_OUT_CURVE,
  INSTANT,
  IconSvg,
  pivot,
  useMotionTokens,
  type AnimatedIconProps,
} from "../AnimatedIcons";

export interface AnimatedMediaFilesItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Media & Files";
  Icon: ComponentType<AnimatedIconProps>;
}

/* 1. Pause — PauseLu: bars gently breathe outward and settle to exact rest */
export function PauseIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.rect
        width="5"
        height="18"
        x="5"
        y="3"
        rx="1"
        initial={false}
        style={pivot(7.5, 12)}
        animate={{
          x: active && !reduced ? -1.7 : 0,
          scaleY: active && !reduced ? 0.94 : 1,
        }}
        transition={easeOut}
      />
      <motion.rect
        width="5"
        height="18"
        x="14"
        y="3"
        rx="1"
        initial={false}
        style={pivot(16.5, 12)}
        animate={{
          x: active && !reduced ? 1.7 : 0,
          scaleY: active && !reduced ? 0.94 : 1,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 2. SquareStop — SquareLu: crisp latch compression around center */
export function SquareStopIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.rect
        width="18"
        height="18"
        x="3"
        y="3"
        rx="2"
        initial={false}
        style={pivot(12, 12)}
        animate={{
          scale: active && !reduced ? 0.88 : 1,
        }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 3. SkipForward — SkipForwardLu: play triangle nudges into end bar */
export function SkipForwardIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, 1.8, 0] }
            : { x: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.55, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M21 4v16"
        initial={false}
        style={pivot(21, 12)}
        animate={{
          scaleY: active && !reduced ? 1.06 : 1,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 4. SkipBack — SkipBackLu: play triangle nudges back into start bar */
export function SkipBackIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, -1.8, 0] }
            : { x: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.55, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M3 20V4"
        initial={false}
        style={pivot(3, 12)}
        animate={{
          scaleY: active && !reduced ? 1.06 : 1,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 5. FastForward — FastForwardLu: staggered dual triangles advance right */
export function FastForwardIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.path
        d="M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.5, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.8, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: baseSec * 0.08,
                times: [0, 0.5, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 6. Rewind — RewindLu: staggered dual triangles sweep left */
export function RewindIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.path
        d="M22 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 22 18z"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.5, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 12 18z"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.8, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: baseSec * 0.08,
                times: [0, 0.5, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 7. Shuffle — ShuffleLu: crossing tracks nudge forward in rhythm */
export function ShuffleIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.path
        d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"
        initial={false}
        animate={active && !reduced ? { x: [0, 0.9, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M2 6h1.972a4 4 0 0 1 3.6 2.2M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"
        initial={false}
        animate={active && !reduced ? { x: [0, -0.7, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="m18 2l4 4l-4 4"
        initial={false}
        animate={{ x: active && !reduced ? 1.6 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="m18 14l4 4l-4 4"
        initial={false}
        animate={{ x: active && !reduced ? 1.6 : 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: baseSec * 0.08,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 8. Repeat — RepeatLu: upper and lower cycle arrows advance in unison */
export function RepeatIcon({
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
        animate={{ x: active && !reduced ? 1.6 : 0 }}
        transition={easeInOut}
      >
        <path d="m17 2l4 4l-4 4" />
        <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
      </motion.g>
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? -1.6 : 0 }}
        transition={easeInOut}
      >
        <path d="M7 22l-4-4l4-4" />
        <path d="M21 13v1a4 4 0 0 1-4 4H3" />
      </motion.g>
    </IconSvg>
  );
}

/* 9. Volume1 — Volume1Lu: single acoustic wave pulses gently outward */
export function Volume1Icon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
      <motion.path
        d="M16 9a5 5 0 0 1 0 6"
        initial={false}
        style={pivot(11, 12)}
        animate={{
          x: active && !reduced ? 2.1 : 0,
          scale: active && !reduced ? 1.08 : 1,
          opacity: active ? 1 : 0.86,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 10. VolumeX — VolumeXLu: mute cross draws/snaps with subtle cone recoil */
export function VolumeXIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"
        initial={false}
        animate={{ x: active && !reduced ? -1.3 : 0 }}
        transition={easeOut}
      />
      <motion.g
        initial={false}
        style={pivot(19, 12)}
        animate={{
          scale: active && !reduced ? 1.12 : 1,
        }}
        transition={quick}
      >
        <path d="m16.5 14.5l5-5" />
        <path d="m16.5 9.5l5 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 11. MicOff — MicOffLu: diagonal slash draws smoothly across capsule */
export function MicOffIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ opacity: active ? 0.72 : 1 }}
        transition={easeOut}
      >
        <path d="M12 19v3m3-12.66V5a3 3 0 0 0-5.68-1.33m7.63 13.28A7 7 0 0 1 5 12v-2m13.89 3.23A7 7 0 0 0 19 12v-2" />
        <path d="M9 9v3a3 3 0 0 0 5.12 2.12" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1] }
            : { pathLength: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 12. Headphones — HeadphonesLu: gentle vertical settle as if placed on ear */
export function HeadphonesIcon({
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
        d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"
        initial={false}
        style={pivot(12, 11)}
        animate={
          active && !reduced
            ? { scaleX: [1, 1.05, 1], y: [0, -0.8, 0] }
            : { scaleX: 1, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 13. Speaker — SpeakerLu: woofer cone pulses once around its center */
export function SpeakerIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="16" height="20" x="4" y="2" rx="2" />
      <path d="M12 6h.01" />
      <motion.g
        initial={false}
        style={pivot(12, 14)}
        animate={
          active && !reduced
            ? { scale: [1, 1.16, 0.96, 1] }
            : { scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.35, 0.7, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      >
        <circle cx="12" cy="14" r="4" />
        <path d="M12 14h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 14. Music — EighthNotesLu (real Lu substitute for MusicLu): buoyant tilt */
export function MusicIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 19)}
        animate={
          active && !reduced
            ? { rotate: [0, -7, 3, 0], y: [0, -1.1, 0] }
            : { rotate: 0, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.4, 0.75, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      >
        <path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19" />
        <circle cx="18" cy="16" r="3" />
        <circle cx="6" cy="19" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 15. Radio — RadioLu: inner and outer broadcast arcs radiate outward */
export function RadioIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="2" />
      <motion.path
        d="M16.247 7.761a6 6 0 0 1 0 8.478m-8.494 0a6 6 0 0 1 0-8.478"
        initial={false}
        style={pivot(12, 12)}
        animate={{
          scale: active && !reduced ? 1.06 : 1,
          opacity: active ? 1 : 0.85,
        }}
        transition={easeOut}
      />
      <motion.path
        d="M19.075 4.933a10 10 0 0 1 0 14.134m-14.15 0a10 10 0 0 1 0-14.134"
        initial={false}
        style={pivot(12, 12)}
        animate={{
          scale: active && !reduced ? 1.08 : 1,
          opacity: active ? 1 : 0.72,
        }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: baseSec * 0.1,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 16. Video — VideoLu: camera body stays grounded, lens cone nods slightly */
export function VideoIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="14" height="12" x="2" y="6" rx="2" />
      <motion.path
        d="m16 13l5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"
        initial={false}
        style={pivot(16, 12)}
        animate={{
          rotate: active && !reduced ? -14 : 0,
          x: active && !reduced ? 1 : 0,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 17. Film — FilmLu: sprocket strip advances slightly inside frame */
export function FilmIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const clipId = useId();

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <defs>
        <clipPath id={clipId}>
          <rect width="18" height="18" x="3" y="3" rx="2" />
        </clipPath>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g clipPath={`url(#${clipId})`}>
        <path d="M7 3v18M17 3v18" />
        <motion.path
          d="M3 7.5h4M3 12h18M3 16.5h4M17 7.5h4M17 16.5h4"
          initial={false}
          animate={active && !reduced ? { y: [0, -2.5, 0] } : { y: 0 }}
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 1.15,
                  times: [0, 0.5, 1],
                  ease: EASE_IN_OUT_CURVE,
                }
          }
        />
      </g>
    </IconSvg>
  );
}

/* 18. Image — ImageLu: sun lifts slightly while mountain ridge settles */
export function ImageIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  const clipId = useId();

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <defs>
        <clipPath id={clipId}>
          <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
        </clipPath>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <g clipPath={`url(#${clipId})`}>
        <motion.circle
          cx="9"
          cy="9"
          r="2"
          initial={false}
          animate={{ y: active && !reduced ? -1.7 : 0 }}
          transition={easeOut}
        />
        <motion.path
          d="m21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21"
          initial={false}
          animate={{ y: active && !reduced ? -1.3 : 0 }}
          transition={easeOut}
        />
      </g>
    </IconSvg>
  );
}

/* 19. Aperture — ApertureLu: iris blades turn one crisp mechanical detent */
export function ApertureIcon({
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
        d="m14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83m13.79-4l-5.74 9.94"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 30 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 20. Focus — FocusLu: brackets tighten inward around center target */
export function FocusIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.circle
        cx="12"
        cy="12"
        r="3"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 0.88 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M3 7V5a2 2 0 0 1 2-2h2"
        initial={false}
        animate={{
          x: active && !reduced ? 1.9 : 0,
          y: active && !reduced ? 1.9 : 0,
        }}
        transition={easeOut}
      />
      <motion.path
        d="M17 3h2a2 2 0 0 1 2 2v2"
        initial={false}
        animate={{
          x: active && !reduced ? -1.9 : 0,
          y: active && !reduced ? 1.9 : 0,
        }}
        transition={easeOut}
      />
      <motion.path
        d="M21 17v2a2 2 0 0 1-2 2h-2"
        initial={false}
        animate={{
          x: active && !reduced ? -1.9 : 0,
          y: active && !reduced ? -1.9 : 0,
        }}
        transition={easeOut}
      />
      <motion.path
        d="M7 21H5a2 2 0 0 1-2-2v-2"
        initial={false}
        animate={{
          x: active && !reduced ? 1.9 : 0,
          y: active && !reduced ? -1.9 : 0,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 21. File — FileLu: folded corner subtly flexes from its crease */
export function FileIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <motion.path
        d="M14 2v5a1 1 0 0 0 1 1h5"
        initial={false}
        style={pivot(14, 8)}
        animate={{
          scale: active && !reduced ? 0.9 : 1,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 22. FileText — FileTextLu: text lines draw in top-to-bottom */
export function FileTextIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  const lineTransition = (delay: number) =>
    reduced
      ? INSTANT
      : { duration: baseSec * 0.85, delay, ease: EASE_OUT_CURVE };

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M10 9H8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={lineTransition(0)}
      />
      <motion.path
        d="M16 13H8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={lineTransition(baseSec * 0.1)}
      />
      <motion.path
        d="M16 17H8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={lineTransition(baseSec * 0.2)}
      />
    </IconSvg>
  );
}

/* 23. FilePlus — FilePlusLu: plus sign rotates a crisp 90deg detent */
export function FilePlusIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M9 15h6m-3 3v-6"
        initial={false}
        style={pivot(12, 15)}
        animate={{ rotate: active && !reduced ? 90 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 24. FileCheck — FileCheckLu: checkmark draws left-to-right */
export function FileCheckIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M9 15l2 2l4-4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.05, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 25. FileCode — FileCodeLu: angle brackets gently separate outward */
export function FileCodeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="m10 12.5L8 15l2 2.5"
        initial={false}
        animate={{ x: active && !reduced ? -1.5 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="m14 12.5l2 2.5l-2 2.5"
        initial={false}
        animate={{ x: active && !reduced ? 1.5 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 26. FileSearch — FileSearchLu: magnifying glass sweeps across page */
export function FileSearchIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.g
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, -0.9, 0.7, 0], y: [0, -0.7, -0.2, 0] }
            : { x: 0, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 1.15,
                times: [0, 0.35, 0.72, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      >
        <circle cx="11.5" cy="14.5" r="2.5" />
        <path d="M13.3 16.3L15 18" />
      </motion.g>
    </IconSvg>
  );
}

/* 27. FileDown — FileDownLu: download arrow descends inside clipped sheet */
export function FileDownIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const clipId = useId();

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <defs>
        <clipPath id={clipId}>
          <rect x="4" y="8" width="16" height="14" />
        </clipPath>
      </defs>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <g clipPath={`url(#${clipId})`}>
        <motion.path
          d="M12 18v-6m-3 3l3 3l3-3"
          initial={false}
          animate={
            active && !reduced
              ? { y: [0, 2.2, 0] }
              : { y: 0 }
          }
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 1.1,
                  times: [0, 0.55, 1],
                  ease: EASE_IN_OUT_CURVE,
                }
          }
        />
      </g>
    </IconSvg>
  );
}

/* 28. FileUp — FileUpLu: upload arrow lifts inside clipped sheet */
export function FileUpIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const clipId = useId();

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <defs>
        <clipPath id={clipId}>
          <rect x="4" y="8" width="16" height="14" />
        </clipPath>
      </defs>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <g clipPath={`url(#${clipId})`}>
        <motion.path
          d="M12 12v6m3-3l-3-3l-3 3"
          initial={false}
          animate={
            active && !reduced
              ? { y: [0, -2.2, 0] }
              : { y: 0 }
          }
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 1.1,
                  times: [0, 0.55, 1],
                  ease: EASE_IN_OUT_CURVE,
                }
          }
        />
      </g>
    </IconSvg>
  );
}

/* 29. Files — FilesLu: front sheet lifts slightly off stacked back sheet */
export function FilesIcon({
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
        d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1"
        initial={false}
        animate={{
          x: active && !reduced ? -1.7 : 0,
          y: active && !reduced ? 1.5 : 0,
        }}
        transition={easeOut}
      />
      <motion.g
        initial={false}
        animate={{
          x: active && !reduced ? 1.7 : 0,
          y: active && !reduced ? -1.5 : 0,
        }}
        transition={easeOut}
      >
        <path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8" />
        <path d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z" />
      </motion.g>
    </IconSvg>
  );
}

/* 30. Archive — ArchiveLu: lid lifts cleanly while box body stays grounded */
export function ArchiveIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.rect
        width="20"
        height="5"
        x="2"
        y="3"
        rx="1"
        initial={false}
        style={pivot(12, 5.5)}
        animate={{
          y: active && !reduced ? -1.9 : 0,
        }}
        transition={easeOut}
      />
      <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
      <motion.path
        d="M10 12h4"
        initial={false}
        animate={{ y: active && !reduced ? 1.1 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 31. BookOpen — BookOpenLu: pages visibly turn open around the spine */
export function BookOpenIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 5v16" />
      <motion.path
        d="M12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2"
        initial={false}
        style={pivot(12, 13)}
        animate={
          active && !reduced
            ? { rotate: [0, -9, -4], scaleX: [1, 0.88, 1], y: [0, -1.4, -0.5] }
            : { rotate: 0, scaleX: 1, y: 0 }
        }
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M12 21a5 5 0 0 1 4-2h4.001A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5"
        initial={false}
        style={pivot(12, 13)}
        animate={
          active && !reduced
            ? { rotate: [0, 9, 4], scaleX: [1, 0.88, 1], y: [0, -1.4, -0.5] }
            : { rotate: 0, scaleX: 1, y: 0 }
        }
        transition={reduced ? INSTANT : easeOut}
      />
    </IconSvg>
  );
}

/* 32. Notebook — NotebookLu: pure silhouette gently tilts from its spiral spine */
export function NotebookIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const ringYs = [6, 10, 14, 18];

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(4, 12)}
        animate={active && !reduced ? { rotate: -6, y: -0.8 } : { rotate: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      >
        <rect width="16" height="20" x="4" y="2" rx="2" />
        <path d="M16 2v20" />
        {ringYs.map((y, idx) => (
          <motion.path
            key={y}
            d={`M2 ${y}h4`}
            initial={false}
            animate={active && !reduced ? { x: [0, -1.2, 0] } : { x: 0 }}
            transition={
              reduced
                ? INSTANT
                : {
                    duration: baseSec * 0.65,
                    delay: active ? baseSec * (idx * 0.07) : 0,
                    ease: EASE_IN_OUT_CURVE,
                  }
            }
          />
        ))}
      </motion.g>
    </IconSvg>
  );
}

/* 33. Clipboard — ClipboardLu: metal clip lifts slightly from top edge */
export function ClipboardIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <motion.rect
        width="8"
        height="4"
        x="8"
        y="2"
        rx="1"
        ry="1"
        initial={false}
        animate={{ y: active && !reduced ? -1.7 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 34. ClipboardCheck — ClipboardCheckLu: clip lifts and checkmark draws */
export function ClipboardCheckIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <motion.rect
        width="8"
        height="4"
        x="8"
        y="2"
        rx="1"
        ry="1"
        initial={false}
        animate={{ y: active && !reduced ? -1.5 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="m9 14l2 2l4-4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.05, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 35. Printer — PrinterLu: output sheet feeds smoothly downward */
export function PrinterIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
      <motion.rect
        width="12"
        height="8"
        x="6"
        y="14"
        rx="1"
        initial={false}
        animate={active && !reduced ? { y: [0, 1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 1.1,
                times: [0, 0.55, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 36. Save — SaveLu: top shutter commits down, label card draws cleanly */
export function SaveIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"
        initial={false}
        animate={active && !reduced ? { y: [0, 1.4, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M7 3v4a1 1 0 0 0 1 1h7"
        initial={false}
        animate={active && !reduced ? { y: 2.2 } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [1, 0.25, 1], y: -1.4 }
            : { pathLength: 1, y: 0 }
        }
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 37. Code — CodeLu: angle brackets gently breathe apart */
export function CodeIcon({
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
        d="m8 6l-6 6l6 6"
        initial={false}
        animate={{ x: active && !reduced ? -1.9 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="m16 18l6-6l-6-6"
        initial={false}
        animate={{ x: active && !reduced ? 1.9 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 38. Code2 — CodeXmlLu: brackets spread while slash tilts slightly */
export function Code2Icon({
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
        d="m6 8l-4 4l4 4"
        initial={false}
        animate={{ x: active && !reduced ? -1.6 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="m18 16l4-4l-4-4"
        initial={false}
        animate={{ x: active && !reduced ? 1.6 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="m14.5 4l-5 16"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? -11 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 39. Braces — BracesLu: curly braces gently expand outward */
export function BracesIcon({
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
        d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2a2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"
        initial={false}
        animate={{ x: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"
        initial={false}
        animate={{ x: active && !reduced ? 1.8 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 40. Brackets — BracketsLu: square brackets expand cleanly apart */
export function BracketsIcon({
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
        d="M8 21H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h3"
        initial={false}
        animate={{ x: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M16 3h3a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-3"
        initial={false}
        animate={{ x: active && !reduced ? 1.8 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 41. GitBranch — GitBranchLu: branch curve draws out to target node */
export function GitBranchIcon({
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
        d="M15 6a9 9 0 0 0-9 9V3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.circle
        cx="18"
        cy="6"
        r="3"
        initial={false}
        style={pivot(18, 6)}
        animate={{ scale: active && !reduced ? 1.12 : 1 }}
        transition={easeOut}
      />
      <circle cx="6" cy="18" r="3" />
    </IconSvg>
  );
}

/* 42. GitCommit — GitCommitHorizontalLu: center node locks in on horizontal rail */
export function GitCommitIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M3 12h6m6 0h6" />
      <motion.circle
        cx="12"
        cy="12"
        r="3"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 1.18 : 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 43. GitMerge — GitMergeLu: merge arc draws smoothly into main trunk */
export function GitMergeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="6" cy="6" r="3" />
      <motion.path
        d="M6 21V9a9 9 0 0 0 9 9"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.circle
        cx="18"
        cy="18"
        r="3"
        initial={false}
        style={pivot(18, 18)}
        animate={{ scale: active && !reduced ? 1.12 : 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 44. GitPullRequest — GitPullRequestLu: PR path traces toward target commit */
export function GitPullRequestIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="6" cy="6" r="3" />
      <path d="M6 9v12" />
      <motion.path
        d="M13 6h3a2 2 0 0 1 2 2v7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.circle
        cx="18"
        cy="18"
        r="3"
        initial={false}
        style={pivot(18, 18)}
        animate={{ scale: active && !reduced ? 1.12 : 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 45. Database — DatabaseLu: platter rings settle sequentially downward */
export function DatabaseIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M3 5v14a9 3 0 0 0 18 0V5" />
      <motion.ellipse
        cx="12"
        cy="5"
        rx="9"
        ry="3"
        initial={false}
        animate={{ y: active && !reduced ? -1.1 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M3 12a9 3 0 0 0 18 0"
        initial={false}
        animate={{ y: active && !reduced ? 1.7 : 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.08, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 46. Server — ServerLu: chassis units separate slightly to breathe */
export function ServerIcon({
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
        animate={{ y: active && !reduced ? -1.1 : 0 }}
        transition={easeOut}
      >
        <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
        <path d="M6 6h.01" />
      </motion.g>
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? 1.1 : 0 }}
        transition={easeOut}
      >
        <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
        <path d="M6 18h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 47. Cpu — CpuLu: inner die gently pulses inside anchored package pins */
export function CpuIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M12 20v2m0-20v2m5 16v2m0-20v2M2 12h2m-2 5h2M2 7h2m16 5h2m-2 5h2M20 7h2M7 20v2M7 2v2" />
      <rect width="16" height="16" x="4" y="4" rx="2" />
      <motion.rect
        width="8"
        height="8"
        x="8"
        y="8"
        rx="1"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 1.12 : 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 48. HardDrive — HardDriveLu: status LEDs blink quietly on anchored bay */
export function HardDriveIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M2.202 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
      <path d="M21.936 12.013H2.054" />
      <motion.path
        d="M6 16h.01"
        initial={false}
        animate={{ opacity: active && !reduced ? 0.25 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M10 16h.01"
        initial={false}
        animate={{ opacity: active && !reduced ? 0.25 : 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.7, delay: baseSec * 0.12, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 49. Bug — BugLu: antennae and legs make a restrained scurry twitch */
export function BugIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M12 20v-9m2-4a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z" />
      <motion.path
        d="M14.12 3.88L16 2M8 2l1.88 1.88M9 7.13V6a3 3 0 1 1 6 0v1.13"
        initial={false}
        style={pivot(12, 7)}
        animate={
          active && !reduced
            ? { rotate: [0, -4, 4, 0] }
            : { rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.35, 0.7, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M21 21a4 4 0 0 0-3.81-4M21 5a4 4 0 0 1-3.55 3.97M22 13h-4M3 21a4 4 0 0 1 3.81-4M3 5a4 4 0 0 0 3.55 3.97M6 13H2"
        initial={false}
        style={pivot(12, 13)}
        animate={
          active && !reduced
            ? { scaleX: [1, 1.05, 0.98, 1] }
            : { scaleX: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.35, 0.7, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 50. Command — CommandLu: subtle keycap press compression around center */
export function CommandIcon({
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
        d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 0.9 : 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

export const ANIMATED_MEDIA_FILES_ITEMS: AnimatedMediaFilesItem[] = [
  { id: "pause", label: "Pause", componentName: "PauseIcon", motionSpec: "Bars breathe outward slightly around their midpoints.", category: "Media & Files", Icon: PauseIcon },
  { id: "square-stop", label: "Stop", componentName: "SquareStopIcon", motionSpec: "Crisp latch compression around center.", category: "Media & Files", Icon: SquareStopIcon },
  { id: "skip-forward", label: "Skip Forward", componentName: "SkipForwardIcon", motionSpec: "Triangle advances toward end bar and settles.", category: "Media & Files", Icon: SkipForwardIcon },
  { id: "skip-back", label: "Skip Back", componentName: "SkipBackIcon", motionSpec: "Triangle retreats toward start bar and settles.", category: "Media & Files", Icon: SkipBackIcon },
  { id: "fast-forward", label: "Fast Forward", componentName: "FastForwardIcon", motionSpec: "Staggered dual triangles sweep forward.", category: "Media & Files", Icon: FastForwardIcon },
  { id: "rewind", label: "Rewind", componentName: "RewindIcon", motionSpec: "Staggered dual triangles sweep backward.", category: "Media & Files", Icon: RewindIcon },
  { id: "shuffle", label: "Shuffle", componentName: "ShuffleIcon", motionSpec: "Crossing tracks shift while arrowheads advance.", category: "Media & Files", Icon: ShuffleIcon },
  { id: "repeat", label: "Repeat", componentName: "RepeatIcon", motionSpec: "Upper and lower cycle arrows advance in unison.", category: "Media & Files", Icon: RepeatIcon },
  { id: "volume-1", label: "Volume Low", componentName: "Volume1Icon", motionSpec: "Acoustic arc expands gently from the cone.", category: "Media & Files", Icon: Volume1Icon },
  { id: "volume-x", label: "Mute", componentName: "VolumeXIcon", motionSpec: "Cross snaps cleanly with subtle cone recoil.", category: "Media & Files", Icon: VolumeXIcon },
  { id: "mic-off", label: "Mic Off", componentName: "MicOffIcon", motionSpec: "Slash draws diagonally across muted capsule.", category: "Media & Files", Icon: MicOffIcon },
  { id: "headphones", label: "Headphones", componentName: "HeadphonesIcon", motionSpec: "Subtle arch flex and lift on rest axis.", category: "Media & Files", Icon: HeadphonesIcon },
  { id: "speaker", label: "Speaker", componentName: "SpeakerIcon", motionSpec: "Woofer cone pulses once around its center.", category: "Media & Files", Icon: SpeakerIcon },
  { id: "music", label: "Music", componentName: "MusicIcon", motionSpec: "Beamed note tilts buoyantly around its base.", category: "Media & Files", Icon: MusicIcon },
  { id: "radio", label: "Radio", componentName: "RadioIcon", motionSpec: "Inner and outer broadcast arcs radiate sequentially.", category: "Media & Files", Icon: RadioIcon },
  { id: "video", label: "Video", componentName: "VideoIcon", motionSpec: "Lens cone nods slightly off grounded body.", category: "Media & Files", Icon: VideoIcon },
  { id: "film", label: "Film", componentName: "FilmIcon", motionSpec: "Sprocket dividers advance inside clipped frame.", category: "Media & Files", Icon: FilmIcon },
  { id: "image", label: "Image", componentName: "ImageIcon", motionSpec: "Sun and ridge lift softly inside clipped frame.", category: "Media & Files", Icon: ImageIcon },
  { id: "aperture", label: "Aperture", componentName: "ApertureIcon", motionSpec: "Iris blades rotate one crisp 30° detent.", category: "Media & Files", Icon: ApertureIcon },
  { id: "focus", label: "Focus", componentName: "FocusIcon", motionSpec: "Corner brackets tighten inward around center.", category: "Media & Files", Icon: FocusIcon },
  { id: "file", label: "File", componentName: "FileIcon", motionSpec: "Folded corner flexes gently from its crease.", category: "Media & Files", Icon: FileIcon },
  { id: "file-text", label: "File Text", componentName: "FileTextIcon", motionSpec: "Text lines draw top-to-bottom with causal stagger.", category: "Media & Files", Icon: FileTextIcon },
  { id: "file-plus", label: "File Plus", componentName: "FilePlusIcon", motionSpec: "Plus glyph rotates a crisp 90° detent.", category: "Media & Files", Icon: FilePlusIcon },
  { id: "file-check", label: "File Check", componentName: "FileCheckIcon", motionSpec: "Checkmark draws left-to-right on the page.", category: "Media & Files", Icon: FileCheckIcon },
  { id: "file-code", label: "File Code", componentName: "FileCodeIcon", motionSpec: "Angle brackets gently part outward.", category: "Media & Files", Icon: FileCodeIcon },
  { id: "file-search", label: "File Search", componentName: "FileSearchIcon", motionSpec: "Magnifier sweeps smoothly across the document.", category: "Media & Files", Icon: FileSearchIcon },
  { id: "file-down", label: "File Down", componentName: "FileDownIcon", motionSpec: "Arrow descends within the clipped page bounds.", category: "Media & Files", Icon: FileDownIcon },
  { id: "file-up", label: "File Up", componentName: "FileUpIcon", motionSpec: "Arrow lifts within the clipped page bounds.", category: "Media & Files", Icon: FileUpIcon },
  { id: "files", label: "Files", componentName: "FilesIcon", motionSpec: "Stacked sheets separate gently in opposite directions.", category: "Media & Files", Icon: FilesIcon },
  { id: "archive", label: "Archive", componentName: "ArchiveIcon", motionSpec: "Top lid lifts cleanly while box stays grounded.", category: "Media & Files", Icon: ArchiveIcon },
  { id: "book-open", label: "Book Open", componentName: "BookOpenIcon", motionSpec: "Pages fan slightly outward around the spine.", category: "Media & Files", Icon: BookOpenIcon },
  { id: "notebook", label: "Notebook", componentName: "NotebookIcon", motionSpec: "Spine rule and binding rings nudge left.", category: "Media & Files", Icon: NotebookIcon },
  { id: "clipboard", label: "Clipboard", componentName: "ClipboardIcon", motionSpec: "Top clip lifts off the grounded board.", category: "Media & Files", Icon: ClipboardIcon },
  { id: "clipboard-check", label: "Clipboard Check", componentName: "ClipboardCheckIcon", motionSpec: "Clip lifts as checkmark draws left-to-right.", category: "Media & Files", Icon: ClipboardCheckIcon },
  { id: "printer", label: "Printer", componentName: "PrinterIcon", motionSpec: "Output sheet feeds smoothly downward.", category: "Media & Files", Icon: PrinterIcon },
  { id: "save", label: "Save", componentName: "SaveIcon", motionSpec: "Metal shutter slides slightly into latched rest.", category: "Media & Files", Icon: SaveIcon },
  { id: "code", label: "Code", componentName: "CodeIcon", motionSpec: "Angle brackets gently breathe apart.", category: "Media & Files", Icon: CodeIcon },
  { id: "code-2", label: "Code XML", componentName: "Code2Icon", motionSpec: "Brackets part while slash tilts slightly.", category: "Media & Files", Icon: Code2Icon },
  { id: "braces", label: "Braces", componentName: "BracesIcon", motionSpec: "Curly braces expand outward symmetrically.", category: "Media & Files", Icon: BracesIcon },
  { id: "brackets", label: "Brackets", componentName: "BracketsIcon", motionSpec: "Square brackets part cleanly outward.", category: "Media & Files", Icon: BracketsIcon },
  { id: "git-branch", label: "Git Branch", componentName: "GitBranchIcon", motionSpec: "Branch path traces out to the target node.", category: "Media & Files", Icon: GitBranchIcon },
  { id: "git-commit", label: "Git Commit", componentName: "GitCommitIcon", motionSpec: "Center commit node locks in on its rail.", category: "Media & Files", Icon: GitCommitIcon },
  { id: "git-merge", label: "Git Merge", componentName: "GitMergeIcon", motionSpec: "Merge curve draws smoothly into main trunk.", category: "Media & Files", Icon: GitMergeIcon },
  { id: "git-pull-request", label: "Pull Request", componentName: "GitPullRequestIcon", motionSpec: "PR route traces down toward the target node.", category: "Media & Files", Icon: GitPullRequestIcon },
  { id: "database", label: "Database", componentName: "DatabaseIcon", motionSpec: "Platter rings settle sequentially along cylinder.", category: "Media & Files", Icon: DatabaseIcon },
  { id: "server", label: "Server", componentName: "ServerIcon", motionSpec: "Rack units separate slightly to breathe.", category: "Media & Files", Icon: ServerIcon },
  { id: "cpu", label: "CPU", componentName: "CpuIcon", motionSpec: "Inner die pulses quietly inside anchored pins.", category: "Media & Files", Icon: CpuIcon },
  { id: "hard-drive", label: "Hard Drive", componentName: "HardDriveIcon", motionSpec: "Status LEDs blink sequentially on bay front.", category: "Media & Files", Icon: HardDriveIcon },
  { id: "bug", label: "Bug", componentName: "BugIcon", motionSpec: "Antennae and legs make a restrained twitch.", category: "Media & Files", Icon: BugIcon },
  { id: "command", label: "Command", componentName: "CommandIcon", motionSpec: "Quiet keycap press compression around center.", category: "Media & Files", Icon: CommandIcon },
];
