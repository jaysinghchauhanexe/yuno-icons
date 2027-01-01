"use client";

import { motion } from "framer-motion";
import { useId, type ReactElement } from "react";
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

export interface AnimatedBatch3IItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 3I";
  Icon: (props: AnimatedIconProps) => ReactElement;
}

/* 1. IceSkate — IceSkateIcon */
export function IceSkateIcon({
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
        style={pivot(12, 22)}
        animate={
          active && !reduced
            ? { x: [0, 2.4, 0], rotate: [0, -5, 0] }
            : { x: 0, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 3L6.45 4.585A2 2 0 0 0 5 6.51V16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2a3 3 0 0 0-1.8-2.8L12 11l-3 1" />
        <path d="M12 2v9" />
        <path d="M12 7L9 8" />
        <path d="M16 18v4" />
        <path d="M8 18v4" />
        <motion.path
          d="M3 22h14c2.1 0 3.9-1.1 5-2.7"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 2. IdCard — IdCardIcon */
export function IdCardIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <motion.g
        initial={false}
        style={pivot(9, 19)}
        animate={active && !reduced ? { scale: 1.07 } : { scale: 1 }}
        transition={easeOut}
      >
        <path d="M13 19a4 4 0 0 0-8 0" />
        <circle cx="9" cy="12" r="3" />
      </motion.g>
      <motion.path
        d="M16 10h2"
        initial={false}
        style={pivot(16, 10)}
        animate={
          active && !reduced
            ? { scaleX: [0.35, 1], opacity: [0.4, 1] }
            : { scaleX: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 14h2"
        initial={false}
        style={pivot(16, 14)}
        animate={
          active && !reduced
            ? { scaleX: [0.35, 1], opacity: [0.4, 1] }
            : { scaleX: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.1 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 3. ImageDown — ImageDownIcon */
export function ImageDownIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21" />
      <circle cx="9" cy="9" r="2" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 2.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M14 19l3 3v-5.5" />
        <path d="M17 22l3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 4. ImageExclamationPoint — ImageExclamationPointIcon */
export function ImageExclamationPointIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M16.99 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4" />
      <path d="M17.286 11.49a2 2 0 0 0-2.2.424L6 21" />
      <circle cx="9" cy="9" r="2" />
      <motion.path
        d="M20.99 13v4"
        initial={false}
        style={pivot(20.99, 17)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], y: [0, -1.4, 0] }
            : { pathLength: 1, y: 0 }
        }
        transition={quick}
      />
      <motion.path
        d="M20.99 21H21"
        initial={false}
        style={pivot(21, 21)}
        animate={active && !reduced ? { scale: [1, 1.4, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.1 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 5. ImageMinus — ImageMinusIcon */
export function ImageMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 9v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7" />
      <circle cx="9" cy="9" r="2" />
      <path d="M21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
      <motion.path
        d="M16 5h6"
        initial={false}
        style={pivot(19, 5)}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], scaleX: [1, 1.14, 1] }
            : { pathLength: 1, scaleX: 1 }
        }
        transition={quick}
      />
    </IconSvg>
  );
}

/* 6. ImageOff — ImageOffIcon */
export function ImageOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ opacity: active && !reduced ? 0.72 : 1 }}
        transition={easeOut}
      >
        <path d="M10.41 10.41a2 2 0 1 1-2.83-2.83" />
        <path d="M13.5 13.5L6 21" />
        <path d="M18 12l3 3" />
        <path d="M3.59 3.59A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59" />
        <path d="M21 15V5a2 2 0 0 0-2-2H9" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 7. ImagePlay — ImagePlayIcon */
export function ImagePlayIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 12.17V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6" />
      <path d="M6 21l5-5" />
      <circle cx="9" cy="9" r="2" />
      <motion.path
        d="M15 15.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z"
        initial={false}
        style={pivot(18, 18)}
        animate={
          active && !reduced
            ? { x: [0, 1.8, 0], scale: [1, 1.1, 1] }
            : { x: 0, scale: 1 }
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

/* 8. ImagePlus — ImagePlusIcon */
export function ImagePlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5" />
      <path d="M21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
      <circle cx="9" cy="9" r="2" />
      <motion.g
        initial={false}
        style={pivot(19, 5)}
        animate={
          active && !reduced
            ? { rotate: 90, scale: [1, 1.12, 1] }
            : { rotate: 0, scale: 1 }
        }
        transition={easeOut}
      >
        <path d="M16 5h6" />
        <path d="M19 2v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 9. ImageSparkles — ImageSparklesIcon */
export function ImageSparklesIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 11.873V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="M6 21l9.086-9.086a2 2 0 0 1 2.828 0L21 15" />
      <circle cx="9" cy="9" r="2" />
      <motion.g
        initial={false}
        style={pivot(14, 3)}
        animate={
          active && !reduced
            ? { scale: [1, 1.28, 0.94, 1], rotate: [0, 45, 0] }
            : { scale: 1, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 0.78, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M13 3h2" />
        <path d="M14 2v2" />
      </motion.g>
      <motion.g
        initial={false}
        style={pivot(20, 6)}
        animate={
          active && !reduced
            ? { scale: [1, 1.24, 0.94, 1], rotate: [0, -45, 0] }
            : { scale: 1, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.12 : 0,
                times: [0, 0.45, 0.78, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      >
        <path d="M18 6h4" />
        <path d="M20 4v4" />
      </motion.g>
    </IconSvg>
  );
}

/* 10. ImageUpscale — ImageUpscaleIcon */
export function ImageUpscaleIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M17 21h2a2 2 0 0 0 2-2" />
      <path d="M21 12v3" />
      <path d="M3 7V5a2 2 0 0 1 2-2" />
      <path d="M9 3h3" />
      <motion.g
        initial={false}
        style={pivot(3, 21)}
        animate={active && !reduced ? { scale: [1, 1.14, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="10" height="10" x="3" y="11" rx="1" />
        <path d="M5 21l4.144-4.144a1.21 1.21 0 0 1 1.712 0L13 19" />
      </motion.g>
      <motion.g
        initial={false}
        animate={
          active && !reduced
            ? { x: [0, 2, 0], y: [0, -2, 0] }
            : { x: 0, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M16 3h5v5" />
        <path d="M21 3l-5 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 11. Images — ImagesIcon */
export function ImagesIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"
        initial={false}
        animate={active && !reduced ? { x: -1.4, y: 1.4 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: 1.4, y: -1.4 } : { x: 0, y: 0 }}
        transition={easeOut}
      >
        <rect width="14" height="14" x="8" y="2" rx="2" />
        <path d="M22 11l-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16" />
        <circle cx="13" cy="7" r="1" fill="currentColor" />
      </motion.g>
    </IconSvg>
  );
}

/* 12. Import — ImportIcon */
export function ImportIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const clipId = useId();
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <defs>
        <clipPath id={clipId}>
          <rect x="5" y="-2" width="14" height="19.5" />
        </clipPath>
      </defs>
      <motion.path
        d="M8 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4"
        initial={false}
        animate={active && !reduced ? { y: [0, 0.9, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.45, times: [0, 0.36, 1], ease: EASE_OUT_CURVE }
        }
      />
      <g clipPath={`url(#${clipId})`}>
        <motion.g
          initial={false}
          animate={
            active && !reduced
              ? {
                  y: [0, 3.2, 6.2, -4.4, -1.6, 0],
                  opacity: [1, 1, 0, 0, 0.72, 1],
                }
              : { y: 0, opacity: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 1.45,
                  times: [0, 0.24, 0.44, 0.52, 0.76, 1],
                  ease: EASE_IN_OUT_CURVE,
                }
          }
        >
          <path d="M12 3v12" />
          <path d="M8 11l4 4l4-4" />
        </motion.g>
      </g>
    </IconSvg>
  );
}

/* 13. IndianRupee — IndianRupeeIcon */
export function IndianRupeeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M6 4h12"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M6 8h12"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.1 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M14 20l-8-8h4c5.333 0 5.333-8 0-8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.85,
                delay: active ? baseSec * 0.18 : 0,
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 14. Infinity — InfinityIcon */
export function InfinityIcon({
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
        d="M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.15, ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 15. InspectionPanel — InspectionPanelIcon */
export function InspectionPanelIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const boltTransition = (step: number) =>
    reduced
      ? INSTANT
      : {
          duration: baseSec * 0.68,
          delay: active ? baseSec * 0.08 * step : 0,
          times: [0, 0.45, 1],
          ease: EASE_OUT_CURVE,
        };
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M7 7h.01"
        initial={false}
        style={pivot(7, 7)}
        animate={active && !reduced ? { scale: [1, 1.45, 1] } : { scale: 1 }}
        transition={boltTransition(0)}
      />
      <motion.path
        d="M17 7h.01"
        initial={false}
        style={pivot(17, 7)}
        animate={active && !reduced ? { scale: [1, 1.45, 1] } : { scale: 1 }}
        transition={boltTransition(1)}
      />
      <motion.path
        d="M17 17h.01"
        initial={false}
        style={pivot(17, 17)}
        animate={active && !reduced ? { scale: [1, 1.45, 1] } : { scale: 1 }}
        transition={boltTransition(2)}
      />
      <motion.path
        d="M7 17h.01"
        initial={false}
        style={pivot(7, 17)}
        animate={active && !reduced ? { scale: [1, 1.45, 1] } : { scale: 1 }}
        transition={boltTransition(3)}
      />
    </IconSvg>
  );
}

/* 16. Italic — ItalicIcon */
export function ItalicIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M14 20H5" />
      <motion.g
        initial={false}
        style={pivot(9, 20)}
        animate={active && !reduced ? { skewX: [0, -10, 0] } : { skewX: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M19 4h-9" />
        <path d="M15 4L9 20" />
      </motion.g>
    </IconSvg>
  );
}

/* 17. IterationCw — IterationCwIcon */
export function IterationCwIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M4 10a8 8 0 1 1 8 8H4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      />
      <motion.path
        d="m8 22l-4-4l4-4"
        initial={false}
        style={pivot(6, 18)}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], scale: [1, 1.08, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : active
              ? { duration: baseSec * 0.65, delay: baseSec * 0.22, ease: EASE_OUT_CURVE }
              : quick
        }
      />
    </IconSvg>
  );
}

/* 18. IvBag — IvBagIcon */
export function IvBagIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M9.293 3c.453 0 .887-.18 1.207-.5s.754-.5 1.207-.5h.586c.453 0 .887.18 1.207.5s.754.5 1.207.5H16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
      <motion.path
        d="M6 11c.72.5 1.44 1 3 1c3 0 3-2 6-2c1.56 0 2.28.5 3 1"
        initial={false}
        style={pivot(12, 11)}
        animate={
          active && !reduced
            ? { y: [0, 1.1, 0], rotate: [0, -3, 3, 0] }
            : { y: 0, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.15, times: [0, 0.35, 0.7, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 18v2a2 2 0 0 0 2 2h6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.85,
                delay: active ? baseSec * 0.12 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 19. Jacket — JacketIcon */
export function JacketIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M18 10v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V10" />
      <path d="M18 20h3a1 1 0 0 0 1-1V9a7 7 0 0 0-7-7H9a7 7 0 0 0-7 7v10a1 1 0 0 0 1 1h3" />
      <path d="M18 17h-2" />
      <path d="M6 17h2" />
      <motion.path
        d="M11 2a3 3 0 0 0-3 3c0 2.6 4 4.4 4 7c0-2.6 4-4.4 4-7a3 3 0 0 0-3-3"
        initial={false}
        style={pivot(12, 7)}
        animate={active && !reduced ? { scaleX: [1, 0.9, 1] } : { scaleX: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M12 12v10"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.85,
                delay: active ? baseSec * 0.08 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 20. JapaneseYen — JapaneseYenIcon */
export function JapaneseYenIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M6 4l6 8l6-8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M12 12v8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.1 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M8 13h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.65,
                delay: active ? baseSec * 0.18 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M8 17h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.65,
                delay: active ? baseSec * 0.24 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 21. Joystick — JoystickIcon */
export function JoystickIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" />
      <motion.path
        d="M6 15v-2"
        initial={false}
        style={pivot(6, 15)}
        animate={active && !reduced ? { scaleY: [1, 0.45, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.65,
                delay: active ? baseSec * 0.12 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.g
        initial={false}
        style={pivot(12, 15)}
        animate={
          active && !reduced ? { rotate: [0, -16, 14, 0] } : { rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.1, times: [0, 0.34, 0.68, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 15V9" />
        <circle cx="12" cy="6" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 22. Kanban — KanbanIcon */
export function KanbanIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const colTransition = (step: number) =>
    reduced
      ? INSTANT
      : {
          duration: baseSec * 0.78,
          delay: active ? baseSec * 0.09 * step : 0,
          ease: EASE_OUT_CURVE,
        };
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M5 3v14"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={colTransition(0)}
      />
      <motion.path
        d="M12 3v8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={colTransition(1)}
      />
      <motion.path
        d="M19 3v18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={colTransition(2)}
      />
    </IconSvg>
  );
}

/* 23. KazakhTenge — KazakhTengeIcon */
export function KazakhTengeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M6 4h12"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M6 8h12"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.1 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M12 8v12"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.78,
                delay: active ? baseSec * 0.18 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 24. KeySquare — KeySquareIcon */
export function KeySquareIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(5, 19)}
        animate={
          active && !reduced ? { rotate: [0, -12, 8, 0] } : { rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.1, times: [0, 0.36, 0.7, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12.4 2.7a2.5 2.5 0 0 1 3.4 0l5.5 5.5a2.5 2.5 0 0 1 0 3.4l-3.7 3.7a2.5 2.5 0 0 1-3.4 0L8.7 9.8a2.5 2.5 0 0 1 0-3.4z" />
        <motion.path
          d="M14 7l3 3"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={quick}
        />
        <path d="M9.4 10.6l-6.814 6.814A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814" />
      </motion.g>
    </IconSvg>
  );
}

/* 25. Keyboard — KeyboardIcon */
export function KeyboardIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const keyTransition = (step: number) =>
    reduced
      ? INSTANT
      : {
          duration: baseSec * 0.56,
          delay: active ? baseSec * 0.08 * step : 0,
          times: [0, 0.45, 1],
          ease: EASE_OUT_CURVE,
        };
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <motion.path
        d="M6 8h.01"
        initial={false}
        style={pivot(6, 8)}
        animate={active && !reduced ? { y: [0, 0.9, 0], scale: [1, 1.3, 1] } : { y: 0, scale: 1 }}
        transition={keyTransition(0)}
      />
      <motion.path
        d="M10 8h.01"
        initial={false}
        style={pivot(10, 8)}
        animate={active && !reduced ? { y: [0, 0.9, 0], scale: [1, 1.3, 1] } : { y: 0, scale: 1 }}
        transition={keyTransition(1)}
      />
      <motion.path
        d="M14 8h.01"
        initial={false}
        style={pivot(14, 8)}
        animate={active && !reduced ? { y: [0, 0.9, 0], scale: [1, 1.3, 1] } : { y: 0, scale: 1 }}
        transition={keyTransition(0)}
      />
      <motion.path
        d="M18 8h.01"
        initial={false}
        style={pivot(18, 8)}
        animate={active && !reduced ? { y: [0, 0.9, 0], scale: [1, 1.3, 1] } : { y: 0, scale: 1 }}
        transition={keyTransition(2)}
      />
      <motion.path
        d="M8 12h.01"
        initial={false}
        style={pivot(8, 12)}
        animate={active && !reduced ? { y: [0, 0.9, 0], scale: [1, 1.3, 1] } : { y: 0, scale: 1 }}
        transition={keyTransition(2)}
      />
      <motion.path
        d="M12 12h.01"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { y: [0, 0.9, 0], scale: [1, 1.3, 1] } : { y: 0, scale: 1 }}
        transition={keyTransition(1)}
      />
      <motion.path
        d="M16 12h.01"
        initial={false}
        style={pivot(16, 12)}
        animate={active && !reduced ? { y: [0, 0.9, 0], scale: [1, 1.3, 1] } : { y: 0, scale: 1 }}
        transition={keyTransition(2)}
      />
      <motion.path
        d="M7 16h10"
        initial={false}
        style={pivot(12, 16)}
        animate={active && !reduced ? { y: [0, 0.9, 0], scaleX: [1, 0.94, 1] } : { y: 0, scaleX: 1 }}
        transition={keyTransition(3)}
      />
    </IconSvg>
  );
}

/* 26. KeyboardMusic — KeyboardMusicIcon */
export function KeyboardMusicIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const keyPositions = [
    { x: 6, d: "M6 12v4" },
    { x: 10, d: "M10 12v4" },
    { x: 14, d: "M14 12v4" },
    { x: 18, d: "M18 12v4" },
  ];
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="M6 8h4" />
      <path d="M2 12h20" />
      <motion.path
        d="M14 8h.01"
        initial={false}
        style={pivot(14, 8)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.68, delay: baseSec * 0.1, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M18 8h.01"
        initial={false}
        style={pivot(18, 8)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.68, delay: baseSec * 0.22, ease: EASE_OUT_CURVE }
        }
      />
      {keyPositions.map((key, idx) => (
        <motion.path
          key={key.x}
          d={key.d}
          initial={false}
          style={pivot(key.x, 12)}
          animate={active && !reduced ? { scaleY: [1, 1.35, 1] } : { scaleY: 1 }}
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.65,
                  delay: baseSec * 0.08 * idx,
                  times: [0, 0.45, 1],
                  ease: EASE_IN_OUT_CURVE,
                }
          }
        />
      ))}
    </IconSvg>
  );
}

/* 27. KeyboardOff — KeyboardOffIcon */
export function KeyboardOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ opacity: active && !reduced ? 0.72 : 1 }}
        transition={easeOut}
      >
        <path d="M20 4a2 2 0 0 1 2 2" />
        <path d="M22 6v10.41" />
        <path d="M7 16h9" />
        <path d="M9.69 4H20" />
        <path d="M14 8h.01" />
        <path d="M18 8h.01" />
        <path d="M20 20H4a2 2 0 0 1 -2 -2V6a2 2 0 0 1 2 -2" />
        <path d="M6 8h.01" />
        <path d="M8 12h.01" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }}
        transition={active ? quick : easeOut}
      />
    </IconSvg>
  );
}

/* 28. Lambda — LambdaIcon */
export function LambdaIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M19 18a2 2 0 0 1 -2 2c-4.87 -.003 -5.052 -16 -10 -16a2 2 0 0 0 -2 2"
        initial={false}
        animate={{ pathLength: active && !reduced ? [0.2, 1] : 1 }}
        transition={
          reduced || !active
            ? easeOut
            : { duration: baseSec * 0.78, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M11.38 10L5 20"
        initial={false}
        animate={{ pathLength: active && !reduced ? [0.15, 1] : 1 }}
        transition={
          reduced || !active
            ? easeOut
            : { duration: baseSec * 0.65, delay: baseSec * 0.16, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 29. Lamp — LampIcon */
export function LampIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 12v6" />
      <path d="M8 20a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v1a1 1 0 0 1 -1 1H9a1 1 0 0 1 -1 -1z" />
      <motion.path
        d="M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923 -1.385l-3.077 -7.384A2 2 0 0 0 15 2H9a2 2 0 0 0 -1.846 1.23Z"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: -8 } : { rotate: 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 30. LampDesk — LampDeskIcon */
export function LampDeskIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 20a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v1a1 1 0 0 1 -1 1H4a1 1 0 0 1 -1 -1z" />
      <motion.g
        initial={false}
        style={pivot(7, 18)}
        animate={active && !reduced ? { rotate: -5 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M9.086 6.5l-4.793 4.793a1 1 0 0 0 -.18 1.17L7 18" />
        <motion.g
          initial={false}
          style={pivot(9.09, 6.5)}
          animate={active && !reduced ? { rotate: 12 } : { rotate: 0 }}
          transition={easeInOut}
        >
          <path d="M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5l5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1 -1.687 -.506l-1.227 -5.994l-2.5 -2.5a1 1 0 0 1 0 -1.414z" />
          <path d="M14.207 4.793l-3.414 3.414" />
        </motion.g>
      </motion.g>
    </IconSvg>
  );
}

/* 31. LampFloor — LampFloorIcon */
export function LampFloorIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M9 22h6" />
      <motion.g
        initial={false}
        style={pivot(12, 22)}
        animate={active && !reduced ? { rotate: -3.5 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M12 10v12" />
        <motion.path
          d="M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1 -.928 -1.371l2 -5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928 .629z"
          initial={false}
          style={pivot(12, 9)}
          animate={active && !reduced ? { rotate: -6 } : { rotate: 0 }}
          transition={easeInOut}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 32. LampWallDown — LampWallDownIcon */
export function LampWallDownIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2H5a1 1 0 0 1 -1 -1V4a1 1 0 0 1 1 -1z" />
      <path d="M8 6h4a2 2 0 0 1 2 2v5" />
      <motion.path
        d="M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1 -.928 -1.371l2 -5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928 .629z"
        initial={false}
        style={pivot(14, 13)}
        animate={active && !reduced ? { rotate: 12 } : { rotate: 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 33. LampWallUp — LampWallUpIcon */
export function LampWallUpIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2H5a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1z" />
      <path d="M8 18h4a2 2 0 0 0 2 -2v-5" />
      <motion.path
        d="M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1 -.928 -1.371l2 -5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928 .629z"
        initial={false}
        style={pivot(14, 11)}
        animate={active && !reduced ? { rotate: -12 } : { rotate: 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 34. LandPlot — LandPlotIcon */
export function LandPlotIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M8 11.99l-5.5 3.14a1 1 0 0 0 0 1.74l8.5 4.86a2 2 0 0 0 2 0l8.5 -4.86a1 1 0 0 0 0 -1.74L16 12" />
      <motion.path
        d="M6.49 12.85l11.02 6.3"
        initial={false}
        animate={{ pathLength: active && !reduced ? [0.2, 1] : 1 }}
        transition={
          reduced || !active
            ? easeOut
            : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M17.51 12.85L6.5 19.15"
        initial={false}
        animate={{ pathLength: active && !reduced ? [0.2, 1] : 1 }}
        transition={
          reduced || !active
            ? easeOut
            : { duration: baseSec * 0.72, delay: baseSec * 0.12, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 8l6 -3l-6 -3v10"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, -10, 4, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.74, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 35. Landmark — LandmarkIcon */
export function LandmarkIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  const pillars = [
    { x: 6, d: "M6 18v-7" },
    { x: 10, d: "M10 18v-7" },
    { x: 14, d: "M14 18v-7" },
    { x: 18, d: "M18 18v-7" },
  ];
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 22h18" />
      {pillars.map((pillar, idx) => (
        <motion.path
          key={pillar.x}
          d={pillar.d}
          initial={false}
          style={pivot(pillar.x, 18)}
          animate={{ scaleY: active && !reduced ? [0.25, 1] : 1 }}
          transition={
            reduced || !active
              ? easeOut
              : {
                  duration: baseSec * 0.7,
                  delay: baseSec * 0.06 * idx,
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      ))}
      <motion.path
        d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5 .5 0 0 1 20.5 7h-17a.5 .5 0 0 1 -.22 -.949z"
        initial={false}
        animate={active && !reduced ? { y: [-2, 0] } : { y: 0 }}
        transition={
          reduced || !active
            ? easeOut
            : { duration: baseSec * 0.76, delay: baseSec * 0.14, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 36. Languages — LanguagesIcon */
export function LanguagesIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: -1.2, y: -1.2 } : { x: 0, y: 0 }}
        transition={easeOut}
      >
        <path d="M5 8l6 6" />
        <path d="M4 14l6 -6l2 -3" />
        <path d="M2 5h12" />
        <path d="M7 2h1" />
      </motion.g>
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: 1.2, y: 1.2 } : { x: 0, y: 0 }}
        transition={easeOut}
      >
        <path d="M22 22l-5 -10l-5 10" />
        <motion.path
          d="M14 18h6"
          initial={false}
          animate={{ pathLength: active && !reduced ? [0.15, 1] : 1 }}
          transition={
            reduced || !active
              ? easeOut
              : { duration: baseSec * 0.72, delay: baseSec * 0.14, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 37. LaptopMinimal — LaptopMinimalIcon */
export function LaptopMinimalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 20h20" />
      <motion.rect
        width="18"
        height="12"
        x="3"
        y="4"
        rx="2"
        ry="2"
        initial={false}
        style={pivot(12, 16)}
        animate={{ scaleY: active && !reduced ? [0.72, 1] : 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 38. LaptopMinimalCheck — LaptopMinimalCheckIcon */
export function LaptopMinimalCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="12" x="3" y="4" rx="2" />
      <path d="M2 20h20" />
      <motion.path
        d="M9 10l2 2l4 -4"
        initial={false}
        animate={{ pathLength: active && !reduced ? [0, 1] : 1 }}
        transition={active ? quick : easeOut}
      />
    </IconSvg>
  );
}

/* 39. LaptopMinimalOff — LaptopMinimalOffIcon */
export function LaptopMinimalOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ opacity: active && !reduced ? 0.72 : 1 }}
        transition={easeOut}
      >
        <path d="M11 4h8a2 2 0 0 1 2 2v8" />
        <path d="M16 16H5a2 2 0 0 1 -2 -2V6a2 2 0 0 1 1 -1.742" />
        <path d="M2 20h18" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }}
        transition={active ? quick : easeOut}
      />
    </IconSvg>
  );
}

/* 40. LaptopMinimalX — LaptopMinimalXIcon */
export function LaptopMinimalXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="12" x="3" y="4" rx="2" />
      <path d="M2 20h20" />
      <motion.path
        d="M10 8l4 4"
        initial={false}
        animate={{ pathLength: active && !reduced ? [0, 1] : 1 }}
        transition={
          reduced || !active
            ? easeOut
            : { duration: baseSec * 0.55, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M14 8l-4 4"
        initial={false}
        animate={{ pathLength: active && !reduced ? [0, 1] : 1 }}
        transition={
          reduced || !active
            ? easeOut
            : { duration: baseSec * 0.55, delay: baseSec * 0.16, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 41. Laser — LaserIcon */
export function LaserIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  const sparks = [
    { d: "M13 8l.95 -.95", dx: 1.3, dy: -1.3 },
    { d: "M13.95 16.95L13 16", dx: 1.3, dy: 1.3 },
    { d: "M5 8l-.95 -.95", dx: -1.3, dy: -1.3 },
    { d: "M4.05 16.95L5 16", dx: -1.3, dy: 1.3 },
  ];
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M9 19v-2" />
      <path d="M9 7V5" />
      <motion.path
        d="M9 12h.01"
        initial={false}
        style={pivot(9, 12)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.7, delay: baseSec * 0.14, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M22 12h-9"
        initial={false}
        animate={{ pathLength: active && !reduced ? [0.15, 1] : 1 }}
        transition={
          reduced || !active
            ? easeOut
            : { duration: baseSec * 0.62, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M4 12H2"
        initial={false}
        animate={{ pathLength: active && !reduced ? [0.15, 1] : 1 }}
        transition={
          reduced || !active
            ? easeOut
            : { duration: baseSec * 0.52, delay: baseSec * 0.22, ease: EASE_OUT_CURVE }
        }
      />
      {sparks.map((spark, idx) => (
        <motion.path
          key={idx}
          d={spark.d}
          initial={false}
          animate={
            active && !reduced
              ? { x: [0, spark.dx, 0], y: [0, spark.dy, 0] }
              : { x: 0, y: 0 }
          }
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.68,
                  delay: baseSec * 0.16,
                  times: [0, 0.45, 1],
                  ease: EASE_IN_OUT_CURVE,
                }
          }
        />
      ))}
    </IconSvg>
  );
}

/* 42. Lasso — LassoIcon */
export function LassoIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="5" cy="16" r="2" />
      <path d="M7 22a5 5 0 0 1 -2 -3.994" />
      <motion.path
        d="M3.704 14.467a10 8 0 1 1 3.115 2.375"
        initial={false}
        style={pivot(5, 16)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], scale: [1, 0.94, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced || !active
            ? easeOut
            : { duration: baseSec, ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 43. LassoSelect — LassoSelectIcon */
export function LassoSelectIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M7 22a5 5 0 0 1 -2 -4" />
      <path d="M7 16.93c.96 .43 1.96 .74 2.99 .91" />
      <path d="M5 18a2 2 0 1 0 0 -4a2 2 0 0 0 0 4" />
      <motion.path
        d="M3.34 14A6.8 6.8 0 0 1 2 10c0 -4.42 4.48 -8 10 -8s10 3.58 10 8a7.2 7.2 0 0 1 -.33 2"
        initial={false}
        animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }}
        transition={
          reduced || !active
            ? easeOut
            : { duration: baseSec * 0.82, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M14.33 22h-.09a.35 .35 0 0 1 -.24 -.32v-10a.34 .34 0 0 1 .33 -.34c.08 0 .15 .03 .21 .08l7.34 6a.33 .33 0 0 1 -.21 .59h-4.49l-2.57 3.85a.35 .35 0 0 1 -.28 .14"
        initial={false}
        style={pivot(14, 11.34)}
        animate={
          active && !reduced
            ? { x: [0, -1.3, 0], y: [0, -1.3, 0], scale: [1, 0.92, 1] }
            : { x: 0, y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.85,
                delay: baseSec * 0.12,
                times: [0, 0.45, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 44. LayerArrowUp — LayerArrowUpIcon */
export function LayerArrowUpIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M7.674 10.774L2.58 13.09a1 1 0 0 0 0 1.822l8.6 3.91a2 2 0 0 0 1.65 0l8.58 -3.9a1 1 0 0 0 .59 -.92a1 1 0 0 0 -.59 -.922l-5.078 -2.308" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 14V4" />
        <path d="M9 7l3 -3l3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 45. Layers2 — Layers2Icon */
export function Layers2Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M20 14.285l1.5 .845a1 1 0 0 1 0 1.74L13 21.74a2 2 0 0 1 -2 0l-8.5 -4.87a1 1 0 0 1 0 -1.74l1.5 -.845" />
      <motion.path
        d="M13 13.74a2 2 0 0 1 -2 0L2.5 8.87a1 1 0 0 1 0 -1.74L11 2.26a2 2 0 0 1 2 0l8.5 4.87a1 1 0 0 1 0 1.74z"
        initial={false}
        animate={active && !reduced ? { y: -2.2 } : { y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 46. LayersArrowDown — LayersArrowDownIcon */
export function LayersArrowDownIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 12a1 1 0 0 0 .58 .91l5.093 2.316" />
      <path d="M22 12a1 1 0 0 1 -.59 .92l-5.077 2.308" />
      <path d="M8 10.37L2.6 7.91a1 1 0 0 1 0 -1.831l8.57 -3.9a2 2 0 0 1 1.66 .001l8.59 3.91a1 1 0 0 1 0 1.831l-5.392 2.45" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 2.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 7v15" />
        <path d="M9 19l3 3l3 -3" />
      </motion.g>
    </IconSvg>
  );
}

/* 47. LayersArrowUp — LayersArrowUpIcon */
export function LayersArrowUpIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 17.002a1 1 0 0 0 .58 .91l8.6 3.91a2 2 0 0 0 1.65 0l8.58 -3.9a1 1 0 0 0 .59 -.92" />
      <path d="M7.674 8.774L2.58 11.09a1 1 0 0 0 0 1.822l8.6 3.91a2 2 0 0 0 1.65 0l8.58 -3.9a1 1 0 0 0 .59 -.92a1 1 0 0 0 -.59 -.922l-5.078 -2.308" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 12V2" />
        <path d="M9 5l3 -3l3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 48. LayersMinus — LayersMinusIcon */
export function LayersMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12.83 2.18a2 2 0 0 0 -1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 .83 .18a2 2 0 0 0 .83 -.18l8.58 -3.9a1 1 0 0 0 0 -1.832z" />
      <path d="M2.003 11.995a1 1 0 0 0 .597 .915l8.58 3.91a2 2 0 0 0 .83 .18" />
      <path d="M2.003 16.995a1 1 0 0 0 .597 .915l8.58 3.91a2 2 0 0 0 .83 .18a2 2 0 0 0 .83 -.18l2.11 -.96" />
      <path d="M22.018 12.004a1 1 0 0 1 -.598 .916l-.177 .08" />
      <motion.path
        d="M16 17h6"
        initial={false}
        style={pivot(19, 17)}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], scaleX: [1, 1.12, 1] }
            : { pathLength: 1, scaleX: 1 }
        }
        transition={active ? quick : easeOut}
      />
    </IconSvg>
  );
}

/* 49. LayersPlus — LayersPlusIcon */
export function LayersPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12.83 2.18a2 2 0 0 0 -1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 .83 .18a2 2 0 0 0 .83 -.18l8.58 -3.9a1 1 0 0 0 0 -1.831z" />
      <path d="M2 12a1 1 0 0 0 .58 .91l8.6 3.91a2 2 0 0 0 .825 .178" />
      <path d="M2 17a1 1 0 0 0 .58 .91l8.6 3.91a2 2 0 0 0 1.65 0l2.116 -.962" />
      <motion.g
        initial={false}
        style={pivot(19, 17)}
        animate={active && !reduced ? { rotate: 90 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M16 17h6" />
        <path d="M19 14v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 50. LayoutArrowDown — LayoutArrowDownIcon */
export function LayoutArrowDownIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="7" height="7" x="3" y="3" rx="1" />
      <rect width="7" height="7" x="3" y="14" rx="1" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 2.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M18 3v18" />
        <path d="M21 18l-3 3l-3 -3" />
      </motion.g>
    </IconSvg>
  );
}

/* 51. LayoutFreeform — LayoutFreeformIcon */
export function LayoutFreeformIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="7" height="7" x="3" y="3" rx="1" />
      <motion.rect
        width="7"
        height="7"
        x="14"
        y="4"
        rx="1"
        initial={false}
        animate={active && !reduced ? { x: 1.4, y: -0.8 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
      <motion.rect
        width="7"
        height="7"
        x="4"
        y="14"
        rx="1"
        initial={false}
        animate={active && !reduced ? { x: -0.8, y: 1.4 } : { x: 0, y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 52. LayoutGridCircles — LayoutGridCirclesIcon */
export function LayoutGridCirclesIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="6.5" cy="6.5" r="3.5" />
      <motion.circle
        cx="17.5"
        cy="6.5"
        r="3.5"
        initial={false}
        style={pivot(17.5, 6.5)}
        animate={active && !reduced ? { scale: [1, 1.16, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.circle
        cx="6.5"
        cy="17.5"
        r="3.5"
        initial={false}
        style={pivot(6.5, 17.5)}
        animate={active && !reduced ? { scale: [1, 1.16, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.08 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.circle
        cx="17.5"
        cy="17.5"
        r="3.5"
        initial={false}
        style={pivot(17.5, 17.5)}
        animate={active && !reduced ? { scale: [1, 1.16, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.16 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 53. LayoutGridPlus — LayoutGridPlusIcon */
export function LayoutGridPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="7" height="7" x="14" y="3" rx="1" />
      <rect width="7" height="7" x="3" y="14" rx="1" />
      <rect width="7" height="7" x="3" y="3" rx="1" />
      <motion.g
        initial={false}
        style={pivot(18, 18)}
        animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      >
        <motion.path
          d="M15 18h6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={quick}
        />
        <motion.path
          d="M18 15v6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.72,
                  delay: active ? baseSec * 0.08 : 0,
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 54. LayoutPanelLeft — LayoutPanelLeftIcon */
export function LayoutPanelLeftIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.rect
        width="7"
        height="18"
        x="3"
        y="3"
        rx="1"
        initial={false}
        animate={active && !reduced ? { x: -1.8 } : { x: 0 }}
        transition={easeOut}
      />
      <rect width="7" height="7" x="14" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="14" rx="1" />
    </IconSvg>
  );
}

/* 55. LayoutPanelTop — LayoutPanelTopIcon */
export function LayoutPanelTopIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.rect
        width="18"
        height="7"
        x="3"
        y="3"
        rx="1"
        initial={false}
        animate={active && !reduced ? { y: -1.8 } : { y: 0 }}
        transition={easeOut}
      />
      <rect width="7" height="7" x="3" y="14" rx="1" />
      <rect width="7" height="7" x="14" y="14" rx="1" />
    </IconSvg>
  );
}

/* 56. LayoutTemplate — LayoutTemplateIcon */
export function LayoutTemplateIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.rect
        width="18"
        height="7"
        x="3"
        y="3"
        rx="1"
        initial={false}
        animate={active && !reduced ? { y: -1.6 } : { y: 0 }}
        transition={easeOut}
      />
      <rect width="9" height="7" x="3" y="14" rx="1" />
      <motion.rect
        width="5"
        height="7"
        x="16"
        y="14"
        rx="1"
        initial={false}
        animate={active && !reduced ? { x: 1.6 } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 57. LeafyGreen — LeafyGreenIcon */
export function LeafyGreenIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(2, 22)}
        animate={active && !reduced ? { rotate: [0, -6.5, 2.5, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.15, times: [0, 0.4, 0.75, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M2 22c1.25-.987 2.27-1.975 3.9-2.2a5.56 5.56 0 0 1 3.8 1.5a4 4 0 0 0 6.187-2.353a3.5 3.5 0 0 0 3.69-5.116A3.5 3.5 0 0 0 20.95 8A3.5 3.5 0 1 0 16 3.05a3.5 3.5 0 0 0-5.831 1.373a3.5 3.5 0 0 0-5.116 3.69a4 4 0 0 0-2.348 6.155C3.499 15.42 4.409 16.712 4.2 18.1C3.926 19.743 3.014 20.732 2 22" />
        <motion.path
          d="M2 22L17 7"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
          transition={easeOut}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 58. Leather — LeatherIcon */
export function LeatherIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M17.924 4.852a3 3 0 0 1-3.756-1.87C13.987 2.46 13.554 2 13.002 2h-2.004c-.552 0-.985.46-1.166.982a3 3 0 0 1-3.755 1.871c-.642-.21-1.463-.082-1.764.522l-.63 1.26c-.246.494-.038 1.087.396 1.427a5 5 0 0 1 0 7.875c-.434.34-.642.934-.396 1.427l.799 1.598c.309.618 1.152.74 1.774.438a4 4 0 0 1 5.584 2.479a.17.17 0 0 0 .319 0a4 4 0 0 1 5.586-2.479c.621.303 1.464.181 1.773-.437l.8-1.598c.246-.493.038-1.087-.397-1.427a5 5 0 0 1 0-7.877c.435-.34.643-.934.396-1.428l-.63-1.259c-.301-.603-1.122-.731-1.763-.522"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.22, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 59. LeatherOff — LeatherOffIcon */
export function LeatherOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={{ opacity: active && !reduced ? 0.78 : 1 }}
        transition={easeOut}
      >
        <path d="M18.014 12.357a5 5 0 0 1 1.907-4.296c.435-.34.643-.934.396-1.428l-.63-1.259c-.301-.603-1.122-.731-1.763-.522a3 3 0 0 1-3.756-1.87C13.987 2.46 13.554 2 13.002 2h-2.004c-.552 0-.985.46-1.166.982a3 3 0 0 1-.41.783" />
        <path d="M4.897 4.863a1 1 0 0 0-.584.512l-.63 1.26c-.246.494-.038 1.087.396 1.427a5 5 0 0 1 0 7.875c-.434.34-.642.934-.396 1.427l.799 1.598c.309.618 1.152.74 1.774.438a4 4 0 0 1 5.584 2.479a.17.17 0 0 0 .319 0a4 4 0 0 1 5.586-2.479c.496.242 1.134.213 1.528-.124" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 60. Lectern — LecternIcon */
export function LecternIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M15 22V11a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11" />
      <path d="M18 22H6" />
      <motion.g
        initial={false}
        style={pivot(12, 11)}
        animate={active && !reduced ? { rotate: -5 } : { rotate: 0 }}
        transition={easeOut}
      >
        <path d="M15 13h4a2 2 0 0 0 1.901-1.38l1.057-4.333A1 1 0 0 0 21 6H3a1 1 0 0 0-.958 1.287L3.1 11.621A2 2 0 0 0 5.001 13h4" />
        <motion.path
          d="M18 6V3a1 1 0 0 0-1-1h-3"
          initial={false}
          style={pivot(18, 6)}
          animate={active && !reduced ? { rotate: -10 } : { rotate: 0 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec, delay: active ? baseSec * 0.06 : 0, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 61. Lens — LensIcon */
export function LensIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 36 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M15.725 7.296h.01" />
        <path d="M6 12a6 6 0 0 1 6-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 62. LensConcave — LensConcaveIcon */
export function LensConcaveIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M7 2a1 1 0 0 0-.8 1.6a14 14 0 0 1 0 16.8A1 1 0 0 0 7 22h10a1 1 0 0 0 .8-1.6a14 14 0 0 1 0-16.8A1 1 0 0 0 17 2z"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.22, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 63. LensConvex — LensConvexIcon */
export function LensConvexIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M13.433 2a1 1 0 0 1 .824.448a18 18 0 0 1 0 19.104a1 1 0 0 1-.824.448h-2.866a1 1 0 0 1-.824-.448a18 18 0 0 1 0-19.104A1 1 0 0 1 10.567 2z"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.22, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 64. LetterC — LetterCIcon */
export function LetterCIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M19 6.708a8 8 0 1 0 0 10.584"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 65. LetterD — LetterDIcon */
export function LetterDIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M11 4a8 8 0 0 1 0 16H6.406A.406.406 0 0 1 6 19.594V4.406A.406.406 0 0 1 6.406 4z"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 66. LetterE — LetterEIcon */
export function LetterEIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M18 4H7a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h11"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M6 12h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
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

/* 67. LetterF — LetterFIcon */
export function LetterFIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M6 20V5a1 1 0 0 1 1-1h11"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M6 12h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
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

/* 68. LetterG — LetterGIcon */
export function LetterGIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M19 6.708a8 8 0 1 0-.526 11.126c.355-.333.526-.811.526-1.299V13a1 1 0 0 0-1-1h-4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 69. LetterH — LetterHIcon */
export function LetterHIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M6 20V4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M18 20V4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.08 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M6 12h12"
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

/* 70. LetterI — LetterIIcon */
export function LetterIIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M12 20V4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.12, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 71. LetterK — LetterKIcon */
export function LetterKIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M6 20V4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M17 4L6 15"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.85,
                delay: active ? baseSec * 0.08 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M9 12l8 8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.85,
                delay: active ? baseSec * 0.16 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 72. LetterL — LetterLIcon */
export function LetterLIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M6 4v15a1 1 0 0 0 1 1h11"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 73. LetterM — LetterMIcon */
export function LetterMIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M4 20V4.253a.25.25 0 0 1 .454-.144l6.727 9.467a1 1 0 0 0 1.63 0l6.735-9.468a.25.25 0 0 1 .454.145V20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 74. LetterN — LetterNIcon */
export function LetterNIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M6 20V4.25a.25.25 0 0 1 .455-.143l11.09 15.786a.25.25 0 0 0 .455-.144V4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 75. LetterO — LetterOIcon */
export function LetterOIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.circle
        cx="12"
        cy="12"
        r="8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 76. LetterP — LetterPIcon */
export function LetterPIcon({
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
        d="M6 12h8a4 4 0 0 0 0-8H7a1 1 0 0 0-1 1v15"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.16, 1], opacity: [0.55, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 77. LetterQ — LetterQIcon */
export function LetterQIcon({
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
        cx="12"
        cy="12"
        r="8"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.22, 1], opacity: [0.6, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.82, ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M20 20l-5-5"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0, 1], opacity: [0.35, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.52,
                delay: baseSec * 0.34,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 78. LetterS — LetterSIcon */
export function LetterSIcon({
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
        d="M17 4h-7a4 4 0 0 0 0 8h4a4 4 0 0 1 0 8H6"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.14, 1], opacity: [0.55, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.05, ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 79. LetterSpacing — LetterSpacingIcon */
export function LetterSpacingIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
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
      <path d="M8 16l3.453-7.648a.6.6 0 0 1 1.094.001L16 16" />
      <path d="M15 14H9" />
      <motion.path
        d="M3 3v18"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.8, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.45, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M21 3v18"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.8, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.45, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 80. LetterT — LetterTIcon */
export function LetterTIcon({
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
        d="M12 20V4"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], opacity: [0.55, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.68, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M5 4h14"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.1, 1], opacity: [0.4, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.62,
                delay: baseSec * 0.24,
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 81. LetterU — LetterUIcon */
export function LetterUIcon({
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
        d="M6 4v10a6 6 0 0 0 12 0V4"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.14, 1], opacity: [0.55, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 82. LetterV — LetterVIcon */
export function LetterVIcon({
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
        d="M6 4l5.765 15.835a.25.25 0 0 0 .47 0L18 4"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.14, 1], opacity: [0.55, 1] }
            : { pathLength: 1, opacity: 1 }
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

/* 83. LetterW — LetterWIcon */
export function LetterWIcon({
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
        d="M21 4l-4.794 15.821a.25.25 0 0 1-.471.021l-3.503-8.685a.25.25 0 0 0-.464 0l-3.503 8.685a.25.25 0 0 1-.47-.021L3 4"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.12, 1], opacity: [0.55, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.15, ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 84. LetterX — LetterXIcon */
export function LetterXIcon({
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
        d="M6 4l12 16"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.12, 1], opacity: [0.5, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M18 4L6 20"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.08, 1], opacity: [0.4, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.65,
                delay: baseSec * 0.24,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 85. LetterZ — LetterZIcon */
export function LetterZIcon({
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
        d="M6 4h11.5a.5.5 0 0 1 .387.817L6.114 19.183a.5.5 0 0 0 .387.817H18"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.14, 1], opacity: [0.55, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 86. Letters — LettersIcon */
export function LettersIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 6.2)}
        animate={active && !reduced ? { scale: [1, 1.09, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.62, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <motion.path
          d="M8 10l3.453-7.648a.6.6 0 0 1 1.094 0L16 10"
          initial={false}
          animate={
            active && !reduced
              ? { pathLength: [0.22, 1], opacity: [0.55, 1] }
              : { pathLength: 1, opacity: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.56, ease: EASE_OUT_CURVE }
          }
        />
        <motion.path
          d="M15 8H9"
          initial={false}
          animate={
            active && !reduced
              ? { pathLength: [0.1, 1], opacity: [0.45, 1] }
              : { pathLength: 1, opacity: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.42,
                  delay: baseSec * 0.08,
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      </motion.g>
      <motion.path
        d="M3 18h4a2 2 0 0 1 0 4H3.5a.5.5 0 0 1-.5-.5v-7a.5.5 0 0 1 .5-.5H6a2 2 0 0 1 0 4"
        initial={false}
        style={pivot(5, 18)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], scale: [1, 1.08, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.62,
                delay: baseSec * 0.16,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M21 15.354a4 4 0 1 0 0 5.292"
        initial={false}
        style={pivot(18, 18)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], scale: [1, 1.08, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.62,
                delay: baseSec * 0.32,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 87. Library — LibraryIcon */
export function LibraryIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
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
      <path d="M4 4v16" />
      <path d="M8 8v12" />
      <motion.path
        d="M12 6v14"
        initial={false}
        style={pivot(12, 20)}
        animate={active && !reduced ? { rotate: [0, -4, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.85,
                delay: baseSec * 0.12,
                times: [0, 0.45, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M16 6l4 14"
        initial={false}
        style={pivot(20, 20)}
        animate={active && !reduced ? { rotate: [0, -14, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.46, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 88. LibraryBig — LibraryBigIcon */
export function LibraryBigIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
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
      <rect width="8" height="18" x="3" y="3" rx="1" />
      <path d="M7 3v18" />
      <motion.path
        d="M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z"
        initial={false}
        style={pivot(16.6, 20.3)}
        animate={active && !reduced ? { rotate: [0, 14, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 1.05,
                times: [0, 0.46, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 89. LifeBuoy — LifeBuoyIcon */
export function LifeBuoyIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="4" />
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 90 } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.15, ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M4.93 4.93l4.24 4.24" />
        <path d="M14.83 9.17l4.24-4.24" />
        <path d="M14.83 14.83l4.24 4.24" />
        <path d="M9.17 14.83l-4.24 4.24" />
      </motion.g>
    </IconSvg>
  );
}

/* 90. Ligature — LigatureIcon */
export function LigatureIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M6 20h4" />
      <path d="M14 20h4" />
      <motion.path
        d="M8 20V8a4 4 0 0 1 7.464-2"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.16, 1], opacity: [0.55, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M6 12h4"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], opacity: [0.45, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.5,
                delay: baseSec * 0.16,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M14 12h2v8"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], opacity: [0.45, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.62,
                delay: baseSec * 0.28,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 91. LightbulbOff — LightbulbOffIcon */
export function LightbulbOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={active && !reduced ? { opacity: 0.72 } : { opacity: 1 }}
        transition={easeOut}
      >
        <path d="M16.8 11.2c.8-.9 1.2-2 1.2-3.2a6 6 0 0 0-9.3-5" />
        <path d="M6.3 6.3a4.67 4.67 0 0 0 1.2 5.2c.7.7 1.3 1.5 1.5 2.5" />
        <path d="M9 18h6" />
        <path d="M10 22h4" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0, 1], opacity: [0.45, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 92. Lighthouse — LighthouseIcon */
export function LighthouseIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const rays = [
    { d: "M3 9H2", delay: 0 },
    { d: "M4.208 4.5L3.342 4", delay: 0.08 },
    { d: "M12 3V2", delay: 0.16 },
    { d: "M19.792 4.5l.866-.5", delay: 0.24 },
    { d: "M21 9h1", delay: 0.32 },
    { d: "M19.797 13.5l.866.5", delay: 0.4 },
    { d: "M4.203 13.5l-.866.5", delay: 0.48 },
  ];
  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <path d="M16.066 16.865L7 22l2-11V6a3 3 0 0 1 6 0v5l2 11" />
      <path d="M5.5 22h13" />
      <path d="M7.932 16.875l7.377-4.178" />
      <path d="M8 11h8" />
      <path d="M8 7h8" />
      {rays.map((ray) => (
        <motion.path
          key={ray.d}
          d={ray.d}
          initial={false}
          animate={
            active && !reduced
              ? { pathLength: [0, 1], opacity: [0.2, 1] }
              : { pathLength: 1, opacity: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.56,
                  delay: baseSec * ray.delay,
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      ))}
    </IconSvg>
  );
}

/* 93. LineDotBottomVertical — LineDotBottomVerticalIcon */
export function LineDotBottomVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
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
        d="M12 3v12"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.16, 1], opacity: [0.5, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.circle
        cx="12"
        cy="18"
        r="3"
        initial={false}
        style={pivot(12, 18)}
        animate={active && !reduced ? { scale: [1, 1.18, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.6,
                delay: baseSec * 0.28,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 94. LineDotLeftHorizontal — LineDotLeftHorizontalIcon */
export function LineDotLeftHorizontalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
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
      <motion.circle
        cx="6"
        cy="12"
        r="3"
        initial={false}
        style={pivot(6, 12)}
        animate={active && !reduced ? { scale: [1, 1.18, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.58,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M9 12h12"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.16, 1], opacity: [0.5, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: baseSec * 0.14,
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 95. LineDotRightHorizontal — LineDotRightHorizontalIcon */
export function LineDotRightHorizontalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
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
        d="M3 12h12"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.16, 1], opacity: [0.5, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.circle
        cx="18"
        cy="12"
        r="3"
        initial={false}
        style={pivot(18, 12)}
        animate={active && !reduced ? { scale: [1, 1.18, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.6,
                delay: baseSec * 0.28,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 96. LineDotTopVertical — LineDotTopVerticalIcon */
export function LineDotTopVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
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
      <motion.circle
        cx="12"
        cy="6"
        r="3"
        initial={false}
        style={pivot(12, 6)}
        animate={active && !reduced ? { scale: [1, 1.18, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.58,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M12 9v12"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.16, 1], opacity: [0.5, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: baseSec * 0.14,
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 97. LineHeight — LineHeightIcon */
export function LineHeightIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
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
      <path d="M8 16l3.453-7.648a.6.6 0 0 1 1.094.001L16 16" />
      <path d="M15 14H9" />
      <motion.path
        d="M21 3H3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.45, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M21 21H3"
        initial={false}
        animate={active && !reduced ? { y: [0, 1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.45, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 98. LineStyle — LineStyleIcon */
export function LineStyleIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M3 19h18" />
      <motion.path
        d="M3 12h6"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0, 1], opacity: [0.35, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.56,
                delay: baseSec * 0.06,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M15 12h6"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0, 1], opacity: [0.35, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.56,
                delay: baseSec * 0.22,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M3 5h2"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0, 1], opacity: [0.3, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.44,
                delay: baseSec * 0.14,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M11 5h2"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0, 1], opacity: [0.3, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.44,
                delay: baseSec * 0.28,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M19 5h2"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0, 1], opacity: [0.3, 1] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.44,
                delay: baseSec * 0.42,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 99. LinkHorizontal — LinkHorizontalIcon */
export function LinkHorizontalIcon({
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
        d="M9 17H7A5 5 0 0 1 7 7h2"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.45, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M15 7h2a5 5 0 1 1 0 10h-2"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.45, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M8 12h8"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scaleX: [1, 0.78, 1] } : { scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.45, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 100. LinkHorizontalBroken — LinkHorizontalBrokenIcon */
export function LinkHorizontalBrokenIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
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
        d="M9 17H7A5 5 0 0 1 7 7h2"
        initial={false}
        animate={active && !reduced ? { x: [0, -2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.46, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M15 7h2a5 5 0 0 1 0 10h-2"
        initial={false}
        animate={active && !reduced ? { x: [0, 2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                times: [0, 0.46, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

export const ANIMATED_BATCH_3I_ITEMS: AnimatedBatch3IItem[] = [
  { id: "ice-skate", label: "Ice Skate", componentName: "IceSkateIcon", motionSpec: "Skate glides +2.4px with rocker pitch", category: "Batch 3I", Icon: IceSkateIcon },
  { id: "id-card", label: "Id Card", componentName: "IdCardIcon", motionSpec: "Anchored card with staggered credential lines", category: "Batch 3I", Icon: IdCardIcon },
  { id: "image-down", label: "Image Down", componentName: "ImageDownIcon", motionSpec: "Anchored frame with +2.6px arrow glide", category: "Batch 3I", Icon: ImageDownIcon },
  { id: "image-exclamation-point", label: "Image Exclamation Point", componentName: "ImageExclamationPointIcon", motionSpec: "Anchored frame with exclamation pulse", category: "Batch 3I", Icon: ImageExclamationPointIcon },
  { id: "image-minus", label: "Image Minus", componentName: "ImageMinusIcon", motionSpec: "Anchored frame with minus draw", category: "Batch 3I", Icon: ImageMinusIcon },
  { id: "image-off", label: "Image Off", componentName: "ImageOffIcon", motionSpec: "Slash draw-on with dimmed host", category: "Batch 3I", Icon: ImageOffIcon },
  { id: "image-play", label: "Image Play", componentName: "ImagePlayIcon", motionSpec: "Anchored frame with play badge nudge", category: "Batch 3I", Icon: ImagePlayIcon },
  { id: "image-plus", label: "Image Plus", componentName: "ImagePlusIcon", motionSpec: "Anchored frame with 90° plus detent", category: "Batch 3I", Icon: ImagePlusIcon },
  { id: "image-sparkles", label: "Image Sparkles", componentName: "ImageSparklesIcon", motionSpec: "Anchored frame with staggered sparkles", category: "Batch 3I", Icon: ImageSparklesIcon },
  { id: "image-upscale", label: "Image Upscale", componentName: "ImageUpscaleIcon", motionSpec: "Thumbnail scales up with diagonal arrow", category: "Batch 3I", Icon: ImageUpscaleIcon },
  { id: "images", label: "Images", componentName: "ImagesIcon", motionSpec: "Stacked image cards fan apart", category: "Batch 3I", Icon: ImagesIcon },
  { id: "import", label: "Import", componentName: "ImportIcon", motionSpec: "Arrow enters box and re-enters", category: "Batch 3I", Icon: ImportIcon },
  { id: "indian-rupee", label: "Indian Rupee", componentName: "IndianRupeeIcon", motionSpec: "Sequential stroke draw-on", category: "Batch 3I", Icon: IndianRupeeIcon },
  { id: "infinity", label: "Infinity", componentName: "InfinityIcon", motionSpec: "Continuous loop pathLength trace", category: "Batch 3I", Icon: InfinityIcon },
  { id: "inspection-panel", label: "Inspection Panel", componentName: "InspectionPanelIcon", motionSpec: "Anchored panel with clockwise bolt check", category: "Batch 3I", Icon: InspectionPanelIcon },
  { id: "italic", label: "Italic", componentName: "ItalicIcon", motionSpec: "Grounded baseline with italic slant", category: "Batch 3I", Icon: ItalicIcon },
  { id: "iteration-cw", label: "Iteration Cw", componentName: "IterationCwIcon", motionSpec: "Arc traces into locked arrow", category: "Batch 3I", Icon: IterationCwIcon },
  { id: "iv-bag", label: "Iv Bag", componentName: "IvBagIcon", motionSpec: "Fluid wave tilt with drip trace", category: "Batch 3I", Icon: IvBagIcon },
  { id: "jacket", label: "Jacket", componentName: "JacketIcon", motionSpec: "Zipper draw-on with collar tuck", category: "Batch 3I", Icon: JacketIcon },
  { id: "japanese-yen", label: "Japanese Yen", componentName: "JapaneseYenIcon", motionSpec: "Sequential yen stroke draw-on", category: "Batch 3I", Icon: JapaneseYenIcon },
  { id: "joystick", label: "Joystick", componentName: "JoystickIcon", motionSpec: "Stick rocks at socket with button press", category: "Batch 3I", Icon: JoystickIcon },
  { id: "kanban", label: "Kanban", componentName: "KanbanIcon", motionSpec: "Staggered columns from top rail", category: "Batch 3I", Icon: KanbanIcon },
  { id: "kazakh-tenge", label: "Kazakh Tenge", componentName: "KazakhTengeIcon", motionSpec: "Sequential tenge stroke draw-on", category: "Batch 3I", Icon: KazakhTengeIcon },
  { id: "key-square", label: "Key Square", componentName: "KeySquareIcon", motionSpec: "Key turns around keyhole tip", category: "Batch 3I", Icon: KeySquareIcon },
  { id: "keyboard", label: "Keyboard", componentName: "KeyboardIcon", motionSpec: "Anchored chassis with typing key ripple", category: "Batch 3I", Icon: KeyboardIcon },
  { id: "keyboard-music", label: "Keyboard Music", componentName: "KeyboardMusicIcon", motionSpec: "Anchored deck; staggered key press ripple", category: "Batch 3I", Icon: KeyboardMusicIcon },
  { id: "keyboard-off", label: "Keyboard Off", componentName: "KeyboardOffIcon", motionSpec: "Keyboard dims while slash draws across", category: "Batch 3I", Icon: KeyboardOffIcon },
  { id: "lambda", label: "Lambda", componentName: "LambdaIcon", motionSpec: "Two-stroke calligraphic pathLength draw", category: "Batch 3I", Icon: LambdaIcon },
  { id: "lamp", label: "Lamp", componentName: "LampIcon", motionSpec: "Base grounded; shade tilts on neck", category: "Batch 3I", Icon: LampIcon },
  { id: "lamp-desk", label: "Lamp Desk", componentName: "LampDeskIcon", motionSpec: "Articulated arm and head aim down", category: "Batch 3I", Icon: LampDeskIcon },
  { id: "lamp-floor", label: "Lamp Floor", componentName: "LampFloorIcon", motionSpec: "Grounded base; pole and shade sway", category: "Batch 3I", Icon: LampFloorIcon },
  { id: "lamp-wall-down", label: "Lamp Wall Down", componentName: "LampWallDownIcon", motionSpec: "Mounted arm static; shade swivels", category: "Batch 3I", Icon: LampWallDownIcon },
  { id: "lamp-wall-up", label: "Lamp Wall Up", componentName: "LampWallUpIcon", motionSpec: "Mounted arm static; shade tilts", category: "Batch 3I", Icon: LampWallUpIcon },
  { id: "land-plot", label: "Land Plot", componentName: "LandPlotIcon", motionSpec: "Flag waves; survey diagonals trace", category: "Batch 3I", Icon: LandPlotIcon },
  { id: "landmark", label: "Landmark", componentName: "LandmarkIcon", motionSpec: "Staggered pillars rise; roof settles", category: "Batch 3I", Icon: LandmarkIcon },
  { id: "languages", label: "Languages", componentName: "LanguagesIcon", motionSpec: "Paired scripts part; crossbar traces", category: "Batch 3I", Icon: LanguagesIcon },
  { id: "laptop-minimal", label: "Laptop Minimal", componentName: "LaptopMinimalIcon", motionSpec: "Base static; screen hinges open", category: "Batch 3I", Icon: LaptopMinimalIcon },
  { id: "laptop-minimal-check", label: "Laptop Minimal Check", componentName: "LaptopMinimalCheckIcon", motionSpec: "Laptop anchored; check draws inside", category: "Batch 3I", Icon: LaptopMinimalCheckIcon },
  { id: "laptop-minimal-off", label: "Laptop Minimal Off", componentName: "LaptopMinimalOffIcon", motionSpec: "Laptop dims while slash draws across", category: "Batch 3I", Icon: LaptopMinimalOffIcon },
  { id: "laptop-minimal-x", label: "Laptop Minimal X", componentName: "LaptopMinimalXIcon", motionSpec: "Laptop anchored; cross draws inside", category: "Batch 3I", Icon: LaptopMinimalXIcon },
  { id: "laser", label: "Laser", componentName: "LaserIcon", motionSpec: "Beam traces to impact; sparks flare", category: "Batch 3I", Icon: LaserIcon },
  { id: "lasso", label: "Lasso", componentName: "LassoIcon", motionSpec: "Anchor knot; lasso loop traces", category: "Batch 3I", Icon: LassoIcon },
  { id: "lasso-select", label: "Lasso Select", componentName: "LassoSelectIcon", motionSpec: "Lasso traces; cursor clicks selection", category: "Batch 3I", Icon: LassoSelectIcon },
  { id: "layer-arrow-up", label: "Layer Arrow Up", componentName: "LayerArrowUpIcon", motionSpec: "Layer grounded; arrow glides up", category: "Batch 3I", Icon: LayerArrowUpIcon },
  { id: "layers2", label: "Layers2", componentName: "Layers2Icon", motionSpec: "Base static; top layer lifts -2.2px", category: "Batch 3I", Icon: Layers2Icon },
  { id: "layers-arrow-down", label: "Layers Arrow Down", componentName: "LayersArrowDownIcon", motionSpec: "Layers static; arrow glides down", category: "Batch 3I", Icon: LayersArrowDownIcon },
  { id: "layers-arrow-up", label: "Layers Arrow Up", componentName: "LayersArrowUpIcon", motionSpec: "Layers static; arrow glides up", category: "Batch 3I", Icon: LayersArrowUpIcon },
  { id: "layers-minus", label: "Layers Minus", componentName: "LayersMinusIcon", motionSpec: "Layers static; corner minus draws", category: "Batch 3I", Icon: LayersMinusIcon },
  { id: "layers-plus", label: "Layers Plus", componentName: "LayersPlusIcon", motionSpec: "Layers static; plus badge detents 90°", category: "Batch 3I", Icon: LayersPlusIcon },
  { id: "layout-arrow-down", label: "Layout Arrow Down", componentName: "LayoutArrowDownIcon", motionSpec: "Tiles anchored; arrow glides down", category: "Batch 3I", Icon: LayoutArrowDownIcon },
  { id: "layout-freeform", label: "Layout Freeform", componentName: "LayoutFreeformIcon", motionSpec: "Freeform blocks glide outward", category: "Batch 3I", Icon: LayoutFreeformIcon },
  { id: "layout-grid-circles", label: "Layout Grid Circles", componentName: "LayoutGridCirclesIcon", motionSpec: "Grid circles cascade pulse", category: "Batch 3I", Icon: LayoutGridCirclesIcon },
  { id: "layout-grid-plus", label: "Layout Grid Plus", componentName: "LayoutGridPlusIcon", motionSpec: "Plus badge draws at (18, 18)", category: "Batch 3I", Icon: LayoutGridPlusIcon },
  { id: "layout-panel-left", label: "Layout Panel Left", componentName: "LayoutPanelLeftIcon", motionSpec: "Left panel slides outward", category: "Batch 3I", Icon: LayoutPanelLeftIcon },
  { id: "layout-panel-top", label: "Layout Panel Top", componentName: "LayoutPanelTopIcon", motionSpec: "Top panel lifts cleanly", category: "Batch 3I", Icon: LayoutPanelTopIcon },
  { id: "layout-template", label: "Layout Template", componentName: "LayoutTemplateIcon", motionSpec: "Header and sidebar articulate", category: "Batch 3I", Icon: LayoutTemplateIcon },
  { id: "leafy-green", label: "Leafy Green", componentName: "LeafyGreenIcon", motionSpec: "Leaf sways from stem base", category: "Batch 3I", Icon: LeafyGreenIcon },
  { id: "leather", label: "Leather", componentName: "LeatherIcon", motionSpec: "Hide outline traces smoothly", category: "Batch 3I", Icon: LeatherIcon },
  { id: "leather-off", label: "Leather Off", componentName: "LeatherOffIcon", motionSpec: "Slash draws as hide dims", category: "Batch 3I", Icon: LeatherOffIcon },
  { id: "lectern", label: "Lectern", componentName: "LecternIcon", motionSpec: "Desk and gooseneck pivot", category: "Batch 3I", Icon: LecternIcon },
  { id: "lens", label: "Lens", componentName: "LensIcon", motionSpec: "Glint sweeps inside lens rim", category: "Batch 3I", Icon: LensIcon },
  { id: "lens-concave", label: "Lens Concave", componentName: "LensConcaveIcon", motionSpec: "Concave profile draws smoothly", category: "Batch 3I", Icon: LensConcaveIcon },
  { id: "lens-convex", label: "Lens Convex", componentName: "LensConvexIcon", motionSpec: "Convex profile draws smoothly", category: "Batch 3I", Icon: LensConvexIcon },
  { id: "letter-c", label: "Letter C", componentName: "LetterCIcon", motionSpec: "Arc traces counter-clockwise", category: "Batch 3I", Icon: LetterCIcon },
  { id: "letter-d", label: "Letter D", componentName: "LetterDIcon", motionSpec: "Bowl and stem trace cleanly", category: "Batch 3I", Icon: LetterDIcon },
  { id: "letter-e", label: "Letter E", componentName: "LetterEIcon", motionSpec: "Frame draws then crossbar", category: "Batch 3I", Icon: LetterEIcon },
  { id: "letter-f", label: "Letter F", componentName: "LetterFIcon", motionSpec: "Stem draws then crossbar", category: "Batch 3I", Icon: LetterFIcon },
  { id: "letter-g", label: "Letter G", componentName: "LetterGIcon", motionSpec: "Arc and spur trace smoothly", category: "Batch 3I", Icon: LetterGIcon },
  { id: "letter-h", label: "Letter H", componentName: "LetterHIcon", motionSpec: "Pillars draw then bridge joins", category: "Batch 3I", Icon: LetterHIcon },
  { id: "letter-i", label: "Letter I", componentName: "LetterIIcon", motionSpec: "Vertical stem draws cleanly", category: "Batch 3I", Icon: LetterIIcon },
  { id: "letter-k", label: "Letter K", componentName: "LetterKIcon", motionSpec: "Spine then diagonals trace", category: "Batch 3I", Icon: LetterKIcon },
  { id: "letter-l", label: "Letter L", componentName: "LetterLIcon", motionSpec: "Stem traces into base foot", category: "Batch 3I", Icon: LetterLIcon },
  { id: "letter-m", label: "Letter M", componentName: "LetterMIcon", motionSpec: "Twin peaks trace smoothly", category: "Batch 3I", Icon: LetterMIcon },
  { id: "letter-n", label: "Letter N", componentName: "LetterNIcon", motionSpec: "Diagonal stroke traces cleanly", category: "Batch 3I", Icon: LetterNIcon },
  { id: "letter-o", label: "Letter O", componentName: "LetterOIcon", motionSpec: "Ring traces full circle", category: "Batch 3I", Icon: LetterOIcon },
  { id: "letter-p", label: "Letter P", componentName: "LetterPIcon", motionSpec: "Continuous pen-stroke draw-on", category: "Batch 3I", Icon: LetterPIcon },
  { id: "letter-q", label: "Letter Q", componentName: "LetterQIcon", motionSpec: "Sequential bowl then tail draw", category: "Batch 3I", Icon: LetterQIcon },
  { id: "letter-s", label: "Letter S", componentName: "LetterSIcon", motionSpec: "Fluid S-curve stroke trace", category: "Batch 3I", Icon: LetterSIcon },
  { id: "letter-spacing", label: "Letter Spacing", componentName: "LetterSpacingIcon", motionSpec: "Guide rails widen around A", category: "Batch 3I", Icon: LetterSpacingIcon },
  { id: "letter-t", label: "Letter T", componentName: "LetterTIcon", motionSpec: "Stem then crossbar draw", category: "Batch 3I", Icon: LetterTIcon },
  { id: "letter-u", label: "Letter U", componentName: "LetterUIcon", motionSpec: "Continuous U-bowl stroke trace", category: "Batch 3I", Icon: LetterUIcon },
  { id: "letter-v", label: "Letter V", componentName: "LetterVIcon", motionSpec: "Crisp apex stroke draw-on", category: "Batch 3I", Icon: LetterVIcon },
  { id: "letter-w", label: "Letter W", componentName: "LetterWIcon", motionSpec: "Rhythmic zigzag pen trace", category: "Batch 3I", Icon: LetterWIcon },
  { id: "letter-x", label: "Letter X", componentName: "LetterXIcon", motionSpec: "Two-stroke crossing draw", category: "Batch 3I", Icon: LetterXIcon },
  { id: "letter-z", label: "Letter Z", componentName: "LetterZIcon", motionSpec: "Sequential Z-order stroke trace", category: "Batch 3I", Icon: LetterZIcon },
  { id: "letters", label: "Letters", componentName: "LettersIcon", motionSpec: "A → B → C reading cascade", category: "Batch 3I", Icon: LettersIcon },
  { id: "library", label: "Library", componentName: "LibraryIcon", motionSpec: "Leaning spine settles upright", category: "Batch 3I", Icon: LibraryIcon },
  { id: "library-big", label: "Library Big", componentName: "LibraryBigIcon", motionSpec: "Leaning volume hinges open", category: "Batch 3I", Icon: LibraryBigIcon },
  { id: "life-buoy", label: "Life Buoy", componentName: "LifeBuoyIcon", motionSpec: "Bands turn 90° detent", category: "Batch 3I", Icon: LifeBuoyIcon },
  { id: "ligature", label: "Ligature", componentName: "LigatureIcon", motionSpec: "Arch bridge traces into i", category: "Batch 3I", Icon: LigatureIcon },
  { id: "lightbulb-off", label: "Lightbulb Off", componentName: "LightbulbOffIcon", motionSpec: "Bulb dims as slash draws", category: "Batch 3I", Icon: LightbulbOffIcon },
  { id: "lighthouse", label: "Lighthouse", componentName: "LighthouseIcon", motionSpec: "Clockwise rotating beacon rays", category: "Batch 3I", Icon: LighthouseIcon },
  { id: "line-dot-bottom-vertical", label: "Line Dot Bottom Vertical", componentName: "LineDotBottomVerticalIcon", motionSpec: "Stem traces down to node", category: "Batch 3I", Icon: LineDotBottomVerticalIcon },
  { id: "line-dot-left-horizontal", label: "Line Dot Left Horizontal", componentName: "LineDotLeftHorizontalIcon", motionSpec: "Node pulses as stem extends", category: "Batch 3I", Icon: LineDotLeftHorizontalIcon },
  { id: "line-dot-right-horizontal", label: "Line Dot Right Horizontal", componentName: "LineDotRightHorizontalIcon", motionSpec: "Stem draws right into node", category: "Batch 3I", Icon: LineDotRightHorizontalIcon },
  { id: "line-dot-top-vertical", label: "Line Dot Top Vertical", componentName: "LineDotTopVerticalIcon", motionSpec: "Node pulses as stem drops", category: "Batch 3I", Icon: LineDotTopVerticalIcon },
  { id: "line-height", label: "Line Height", componentName: "LineHeightIcon", motionSpec: "Guides expand vertically around A", category: "Batch 3I", Icon: LineHeightIcon },
  { id: "line-style", label: "Line Style", componentName: "LineStyleIcon", motionSpec: "Staggered dash and dot draw", category: "Batch 3I", Icon: LineStyleIcon },
  { id: "link-horizontal", label: "Link Horizontal", componentName: "LinkHorizontalIcon", motionSpec: "Chain loops cinch onto bar", category: "Batch 3I", Icon: LinkHorizontalIcon },
  { id: "link-horizontal-broken", label: "Link Horizontal Broken", componentName: "LinkHorizontalBrokenIcon", motionSpec: "Broken halves pull apart", category: "Batch 3I", Icon: LinkHorizontalBrokenIcon },
];
