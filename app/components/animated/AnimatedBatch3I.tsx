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

export interface AnimatedBatch3IItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 3I";
  Icon: (props: AnimatedIconProps) => ReactElement;
}

/* 1. IceSkate — IceSkateLu */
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
        animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 3L6.45 4.585A2 2 0 0 0 5 6.51V16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2a3 3 0 0 0-1.8-2.8L12 11l-3 1m3-10v9m0-4L9 8m7 10v4M3 22h14c2.1 0 3.9-1.1 5-2.7M8 18v4" />
      </motion.g>
    </IconSvg>
  );
}

/* 2. IdCard — IdCardLu */
export function IdCardIcon({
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
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M13 19a4 4 0 0 0-8 0m11-9h2m-2 4h2" /><circle cx="9" cy="12" r="3" /><rect width="20" height="14" x="2" y="5" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 3. ImageDown — ImageDownLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21" /><path d="m14 19l3 3v-5.5m0 5.5l3-3" /><circle cx="9" cy="9" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 4. ImageExclamationPoint — ImageExclamationPointLu */
export function ImageExclamationPointIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M16.99 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4" /><path d="M17.286 11.49a2 2 0 0 0-2.2.424L6 21m14.99-8v4m0 4H21" /><circle cx="9" cy="9" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 5. ImageMinus — ImageMinusLu */
export function ImageMinusIcon({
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
        animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M21 9v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7m4 2h6" /><circle cx="9" cy="9" r="2" /><path d="m21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
      </motion.g>
    </IconSvg>
  );
}

/* 6. ImageOff — ImageOffLu */
export function ImageOffIcon({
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
        animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m2 2l20 20M10.41 10.41a2 2 0 1 1-2.83-2.83m5.92 5.92L6 21m12-9l3 3" /><path d="M3.59 3.59A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59M21 15V5a2 2 0 0 0-2-2H9" />
      </motion.g>
    </IconSvg>
  );
}

/* 7. ImagePlay — ImagePlayLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M15 15.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z" /><path d="M21 12.17V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6m-5 0l5-5" /><circle cx="9" cy="9" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 8. ImagePlus — ImagePlusLu */
export function ImagePlusIcon({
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
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M16 5h6m-3-3v6m2 3.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5" /><path d="m21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /><circle cx="9" cy="9" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 9. ImageSparkles — ImageSparklesLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M13 3h2m-1-1v2m4 2h4m-2-2v4m1 3.873V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="m6 21l9.086-9.086a2 2 0 0 1 2.828 0L21 15" /><circle cx="9" cy="9" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 10. ImageUpscale — ImageUpscaleLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M16 3h5v5m-4 13h2a2 2 0 0 0 2-2m0-7v3m0-12l-5 5M3 7V5a2 2 0 0 1 2-2m0 18l4.144-4.144a1.21 1.21 0 0 1 1.712 0L13 19M9 3h3" /><rect width="10" height="10" x="3" y="11" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 11. Images — ImagesLu */
export function ImagesIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m22 11l-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16" /><path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2" /><circle cx="13" cy="7" r="1" fill="currentColor" /><rect width="14" height="14" x="8" y="2" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 12. Import — ImportLu */
export function ImportIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 3v12m-4-4l4 4l4-4" /><path d="M8 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 13. IndianRupee — IndianRupeeLu */
export function IndianRupeeIcon({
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
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m14 20l-8-8h4c5.333 0 5.333-8 0-8M6 4h12M6 8h12" />
      </motion.g>
    </IconSvg>
  );
}

/* 14. Infinity — InfinityLu */
export function InfinityIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 15. InspectionPanel — InspectionPanelLu */
export function InspectionPanelIcon({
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
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="18" height="18" x="3" y="3" rx="2" /><path d="M7 7h.01M17 7h.01M7 17h.01M17 17h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 16. Italic — ItalicLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, 10, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M19 4h-9m4 16H5M15 4L9 20" />
      </motion.g>
    </IconSvg>
  );
}

/* 17. IterationCw — IterationCwLu */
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

/* 18. IvBag — IvBagLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 18v2a2 2 0 0 0 2 2h6M6 11c.72.5 1.44 1 3 1c3 0 3-2 6-2c1.56 0 2.28.5 3 1" /><path d="M9.293 3c.453 0 .887-.18 1.207-.5s.754-.5 1.207-.5h.586c.453 0 .887.18 1.207.5s.754.5 1.207.5H16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
      </motion.g>
    </IconSvg>
  );
}

/* 19. Jacket — JacketLu */
export function JacketIcon({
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
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M11 2a3 3 0 0 0-3 3c0 2.6 4 4.4 4 7c0-2.6 4-4.4 4-7a3 3 0 0 0-3-3m-1 10v10" /><path d="M18 10v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V10m12 7h-2" /><path d="M18 20h3a1 1 0 0 0 1-1V9a7 7 0 0 0-7-7H9a7 7 0 0 0-7 7v10a1 1 0 0 0 1 1h3m0-3h2" />
      </motion.g>
    </IconSvg>
  );
}

/* 20. JapaneseYen — JapaneseYenLu */
export function JapaneseYenIcon({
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
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 12v8M6 4l6 8l6-8M8 13h8m-8 4h8" />
      </motion.g>
    </IconSvg>
  );
}

/* 21. Joystick — JoystickLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, -10, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M21 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2zM6 15v-2m6 2V9" /><circle cx="12" cy="6" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 22. Kanban — KanbanLu */
export function KanbanIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M5 3v14m7-14v8m7-8v18" />
      </motion.g>
    </IconSvg>
  );
}

/* 23. KazakhTenge — KazakhTengeLu */
export function KazakhTengeIcon({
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
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 8v12M6 4h12M6 8h12" />
      </motion.g>
    </IconSvg>
  );
}

/* 24. KeySquare — KeySquareLu */
export function KeySquareIcon({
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
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12.4 2.7a2.5 2.5 0 0 1 3.4 0l5.5 5.5a2.5 2.5 0 0 1 0 3.4l-3.7 3.7a2.5 2.5 0 0 1-3.4 0L8.7 9.8a2.5 2.5 0 0 1 0-3.4zM14 7l3 3m-7.6.6l-6.814 6.814A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814" />
      </motion.g>
    </IconSvg>
  );
}

/* 25. Keyboard — KeyboardLu */
export function KeyboardIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10 8h.01M12 12h.01M14 8h.01M16 12h.01M18 8h.01M6 8h.01M7 16h10m-9-4h.01" /><rect width="20" height="16" x="2" y="4" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 26. KeyboardMusic — KeyboardMusicLu */
export function KeyboardMusicIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="20" height="16" x="2" y="4" rx="2" /><path d="M6 8h4m4 0h.01M18 8h.01M2 12h20M6 12v4m4-4v4m4-4v4m4-4v4" />
      </motion.g>
    </IconSvg>
  );
}

/* 27. KeyboardOff — KeyboardOffLu */
export function KeyboardOffIcon({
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
        animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M20 4a2 2 0 0 1 2 2m0 0v10.41M7 16h9M9.69 4H20m-6 4h.01M18 8h.01M2 2l20 20m-2-2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2m2 4h.01M8 12h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 28. Lambda — LambdaLu */
export function LambdaIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M11.38 10L5 20m14-2a2 2 0 0 1-2 2c-4.87-.003-5.052-16-10-16a2 2 0 0 0-2 2" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 29. Lamp — LampLu */
export function LampIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 12v6m-7.923-7.385A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23ZM8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z" />
      </motion.g>
    </IconSvg>
  );
}

/* 30. LampDesk — LampDeskLu */
export function LampDeskIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5l5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994l-2.5-2.5a1 1 0 0 1 0-1.414zm3.914 2.5l-3.414 3.414M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" /><path d="m9.086 6.5l-4.793 4.793a1 1 0 0 0-.18 1.17L7 18" />
      </motion.g>
    </IconSvg>
  );
}

/* 31. LampFloor — LampFloorLu */
export function LampFloorIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 10v12m5.929-14.371A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629zM9 22h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 32. LampWallDown — LampWallDownLu */
export function LampWallDownIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629zM6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm2 3h4a2 2 0 0 1 2 2v5" />
      </motion.g>
    </IconSvg>
  );
}

/* 33. LampWallUp — LampWallUpLu */
export function LampWallUpIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629zM6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z" /><path d="M8 18h4a2 2 0 0 0 2-2v-5" />
      </motion.g>
    </IconSvg>
  );
}

/* 34. LandPlot — LandPlotLu */
export function LandPlotIcon({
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
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m12 8l6-3l-6-3v10" /><path d="m8 11.99l-5.5 3.14a1 1 0 0 0 0 1.74l8.5 4.86a2 2 0 0 0 2 0l8.5-4.86a1 1 0 0 0 0-1.74L16 12m-9.51.85l11.02 6.3m0-6.3L6.5 19.15" />
      </motion.g>
    </IconSvg>
  );
}

/* 35. Landmark — LandmarkLu */
export function LandmarkIcon({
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
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10 18v-7m1.119-8.795a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949zM14 18v-7m4 7v-7M3 22h18M6 18v-7" />
      </motion.g>
    </IconSvg>
  );
}

/* 36. Languages — LanguagesLu */
export function LanguagesIcon({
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
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m5 8l6 6m-7 0l6-6l2-3M2 5h12M7 2h1m14 20l-5-10l-5 10m2-4h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 37. LaptopMinimal — LaptopMinimalLu */
export function LaptopMinimalIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="18" height="12" x="3" y="4" rx="2" ry="2" /><path d="M2 20h20" />
      </motion.g>
    </IconSvg>
  );
}

/* 38. LaptopMinimalCheck — LaptopMinimalCheckLu */
export function LaptopMinimalCheckIcon({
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
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M2 20h20M9 10l2 2l4-4" /><rect width="18" height="12" x="3" y="4" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 39. LaptopMinimalOff — LaptopMinimalOffLu */
export function LaptopMinimalOffIcon({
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
        animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M11 4h8a2 2 0 0 1 2 2v8m-5 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 1-1.742M2 2l20 20M2 20h18" />
      </motion.g>
    </IconSvg>
  );
}

/* 40. LaptopMinimalX — LaptopMinimalXLu */
export function LaptopMinimalXIcon({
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
        animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m10 8l4 4m0-4l-4 4m-8 8h20" /><rect width="18" height="12" x="3" y="4" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 41. Laser — LaserLu */
export function LaserIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m13 8l.95-.95m0 9.9L13 16m9-4h-9m-9 0H2m2.05 4.95L5 16m0-8l-.95-.95M9 12h.01M9 19v-2M9 7V5" />
      </motion.g>
    </IconSvg>
  );
}

/* 42. Lasso — LassoLu */
export function LassoIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M3.704 14.467a10 8 0 1 1 3.115 2.375M7 22a5 5 0 0 1-2-3.994" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.circle cx="5" cy="16" r="2" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 43. LassoSelect — LassoSelectLu */
export function LassoSelectIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M7 22a5 5 0 0 1-2-4m2-1.07c.96.43 1.96.74 2.99.91M3.34 14A6.8 6.8 0 0 1 2 10c0-4.42 4.48-8 10-8s10 3.58 10 8a7.2 7.2 0 0 1-.33 2" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path d="M5 18a2 2 0 1 0 0-4a2 2 0 0 0 0 4m9.33 4h-.09a.35.35 0 0 1-.24-.32v-10a.34.34 0 0 1 .33-.34c.08 0 .15.03.21.08l7.34 6a.33.33 0 0 1-.21.59h-4.49l-2.57 3.85a.35.35 0 0 1-.28.14" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 44. LayerArrowUp — LayerArrowUpLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 14V4m-4.326 6.774L2.58 13.09a1 1 0 0 0 0 1.822l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 .59-.92a1 1 0 0 0-.59-.922l-5.078-2.308M9 7l3-3l3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 45. Layers2 — Layers2Lu */
export function Layers2Icon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M13 13.74a2 2 0 0 1-2 0L2.5 8.87a1 1 0 0 1 0-1.74L11 2.26a2 2 0 0 1 2 0l8.5 4.87a1 1 0 0 1 0 1.74zm7 .545l1.5.845a1 1 0 0 1 0 1.74L13 21.74a2 2 0 0 1-2 0l-8.5-4.87a1 1 0 0 1 0-1.74l1.5-.845" />
      </motion.g>
    </IconSvg>
  );
}

/* 46. LayersArrowDown — LayersArrowDownLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 7v15M2 12a1 1 0 0 0 .58.91l5.093 2.316M22 12a1 1 0 0 1-.59.92l-5.077 2.308M8 10.37L2.6 7.91a1 1 0 0 1 0-1.831l8.57-3.9a2 2 0 0 1 1.66.001l8.59 3.91a1 1 0 0 1 0 1.831l-5.392 2.45M9 19l3 3l3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 47. LayersArrowUp — LayersArrowUpLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 12V2M2 17.002a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 .59-.92" /><path d="M7.674 8.774L2.58 11.09a1 1 0 0 0 0 1.822l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 .59-.92a1 1 0 0 0-.59-.922l-5.078-2.308M9 5l3-3l3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 48. LayersMinus — LayersMinusLu */
export function LayersMinusIcon({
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
        animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 .83.18a2 2 0 0 0 .83-.18l8.58-3.9a1 1 0 0 0 0-1.832zM16 17h6M2.003 11.995a1 1 0 0 0 .597.915l8.58 3.91a2 2 0 0 0 .83.18m-10.007-.005a1 1 0 0 0 .597.915l8.58 3.91a2 2 0 0 0 .83.18a2 2 0 0 0 .83-.18l2.11-.96m7.068-8.856a1 1 0 0 1-.598.916l-.177.08" />
      </motion.g>
    </IconSvg>
  );
}

/* 49. LayersPlus — LayersPlusLu */
export function LayersPlusIcon({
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
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 .83.18a2 2 0 0 0 .83-.18l8.58-3.9a1 1 0 0 0 0-1.831zM16 17h6m-3-3v6M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 .825.178M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l2.116-.962" />
      </motion.g>
    </IconSvg>
  );
}

/* 50. LayoutArrowDown — LayoutArrowDownLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <rect width="7" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" /><path d="M18 3v18m3-3l-3 3l-3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 51. LayoutFreeform — LayoutFreeformLu */
export function LayoutFreeformIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="7" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="14" y="4" rx="1" /><rect width="7" height="7" x="4" y="14" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 52. LayoutGridCircles — LayoutGridCirclesLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <circle cx="17.5" cy="17.5" r="3.5" /><circle cx="17.5" cy="6.5" r="3.5" /><circle cx="6.5" cy="17.5" r="3.5" /><circle cx="6.5" cy="6.5" r="3.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 53. LayoutGridPlus — LayoutGridPlusLu */
export function LayoutGridPlusIcon({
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
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M15 18h6m-3-3v6" /><rect width="7" height="7" x="14" y="3" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" /><rect width="7" height="7" x="3" y="3" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 54. LayoutPanelLeft — LayoutPanelLeftLu */
export function LayoutPanelLeftIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="7" height="18" x="3" y="3" rx="1" /><rect width="7" height="7" x="14" y="3" rx="1" /><rect width="7" height="7" x="14" y="14" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 55. LayoutPanelTop — LayoutPanelTopLu */
export function LayoutPanelTopIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="18" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" /><rect width="7" height="7" x="14" y="14" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 56. LayoutTemplate — LayoutTemplateLu */
export function LayoutTemplateIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="18" height="7" x="3" y="3" rx="1" /><rect width="9" height="7" x="3" y="14" rx="1" /><rect width="5" height="7" x="16" y="14" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 57. LeafyGreen — LeafyGreenLu */
export function LeafyGreenIcon({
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
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M2 22c1.25-.987 2.27-1.975 3.9-2.2a5.56 5.56 0 0 1 3.8 1.5a4 4 0 0 0 6.187-2.353a3.5 3.5 0 0 0 3.69-5.116A3.5 3.5 0 0 0 20.95 8A3.5 3.5 0 1 0 16 3.05a3.5 3.5 0 0 0-5.831 1.373a3.5 3.5 0 0 0-5.116 3.69a4 4 0 0 0-2.348 6.155C3.499 15.42 4.409 16.712 4.2 18.1C3.926 19.743 3.014 20.732 2 22m0 0L17 7" />
      </motion.g>
    </IconSvg>
  );
}

/* 58. Leather — LeatherLu */
export function LeatherIcon({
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
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M17.924 4.852a3 3 0 0 1-3.756-1.87C13.987 2.46 13.554 2 13.002 2h-2.004c-.552 0-.985.46-1.166.982a3 3 0 0 1-3.755 1.871c-.642-.21-1.463-.082-1.764.522l-.63 1.26c-.246.494-.038 1.087.396 1.427a5 5 0 0 1 0 7.875c-.434.34-.642.934-.396 1.427l.799 1.598c.309.618 1.152.74 1.774.438a4 4 0 0 1 5.584 2.479a.17.17 0 0 0 .319 0a4 4 0 0 1 5.586-2.479c.621.303 1.464.181 1.773-.437l.8-1.598c.246-.493.038-1.087-.397-1.427a5 5 0 0 1 0-7.877c.435-.34.643-.934.396-1.428l-.63-1.259c-.301-.603-1.122-.731-1.763-.522" />
      </motion.g>
    </IconSvg>
  );
}

/* 59. LeatherOff — LeatherOffLu */
export function LeatherOffIcon({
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
        animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M18.014 12.357a5 5 0 0 1 1.907-4.296c.435-.34.643-.934.396-1.428l-.63-1.259c-.301-.603-1.122-.731-1.763-.522a3 3 0 0 1-3.756-1.87C13.987 2.46 13.554 2 13.002 2h-2.004c-.552 0-.985.46-1.166.982a3 3 0 0 1-.41.783M2 2l20 20M4.897 4.863a1 1 0 0 0-.584.512l-.63 1.26c-.246.494-.038 1.087.396 1.427a5 5 0 0 1 0 7.875c-.434.34-.642.934-.396 1.427l.799 1.598c.309.618 1.152.74 1.774.438a4 4 0 0 1 5.584 2.479a.17.17 0 0 0 .319 0a4 4 0 0 1 5.586-2.479c.496.242 1.134.213 1.528-.124" />
      </motion.g>
    </IconSvg>
  );
}

/* 60. Lectern — LecternLu */
export function LecternIcon({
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
        animate={active && !reduced ? { rotate: [0, -10, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M15 13h4a2 2 0 0 0 1.901-1.38l1.057-4.333A1 1 0 0 0 21 6H3a1 1 0 0 0-.958 1.287L3.1 11.621A2 2 0 0 0 5.001 13h4" /><path d="M15 22V11a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11m9 0H6M18 6V3a1 1 0 0 0-1-1h-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 61. Lens — LensLu */
export function LensIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M15.725 7.296h.01M6 12a6 6 0 0 1 6-6" /><circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 62. LensConcave — LensConcaveLu */
export function LensConcaveIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M7 2a1 1 0 0 0-.8 1.6a14 14 0 0 1 0 16.8A1 1 0 0 0 7 22h10a1 1 0 0 0 .8-1.6a14 14 0 0 1 0-16.8A1 1 0 0 0 17 2z" />
      </motion.g>
    </IconSvg>
  );
}

/* 63. LensConvex — LensConvexLu */
export function LensConvexIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M13.433 2a1 1 0 0 1 .824.448a18 18 0 0 1 0 19.104a1 1 0 0 1-.824.448h-2.866a1 1 0 0 1-.824-.448a18 18 0 0 1 0-19.104A1 1 0 0 1 10.567 2z" />
      </motion.g>
    </IconSvg>
  );
}

/* 64. LetterC — LetterCLu */
export function LetterCIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M19 6.708a8 8 0 1 0 0 10.584" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 65. LetterD — LetterDLu */
export function LetterDIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M11 4a8 8 0 0 1 0 16H6.406A.406.406 0 0 1 6 19.594V4.406A.406.406 0 0 1 6.406 4z" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 66. LetterE — LetterELu */
export function LetterEIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M18 4H7a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h11M6 12h8" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 67. LetterF — LetterFLu */
export function LetterFIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M6 12h8m-8 8V5a1 1 0 0 1 1-1h11" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 68. LetterG — LetterGLu */
export function LetterGIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M19 6.708a8 8 0 1 0-.526 11.126c.355-.333.526-.811.526-1.299V13a1 1 0 0 0-1-1h-4" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 69. LetterH — LetterHLu */
export function LetterHIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M18 20V4M6 12h12M6 20V4" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 70. LetterI — LetterILu */
export function LetterIIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M12 20V4" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 71. LetterK — LetterKLu */
export function LetterKIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M17 4L6 15m0 5V4m3 8l8 8" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 72. LetterL — LetterLLu */
export function LetterLIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M6 4v15a1 1 0 0 0 1 1h11" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 73. LetterM — LetterMLu */
export function LetterMIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M4 20V4.253a.25.25 0 0 1 .454-.144l6.727 9.467a1 1 0 0 0 1.63 0l6.735-9.468a.25.25 0 0 1 .454.145V20" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 74. LetterN — LetterNLu */
export function LetterNIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M6 20V4.25a.25.25 0 0 1 .455-.143l11.09 15.786a.25.25 0 0 0 .455-.144V4" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 75. LetterO — LetterOLu */
export function LetterOIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.circle cx="12" cy="12" r="8" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 76. LetterP — LetterPLu */
export function LetterPIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M6 12h8a4 4 0 0 0 0-8H7a1 1 0 0 0-1 1v15" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 77. LetterQ — LetterQLu */
export function LetterQIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.circle cx="12" cy="12" r="8" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path d="m20 20l-5-5" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 78. LetterS — LetterSLu */
export function LetterSIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M17 4h-7a4 4 0 0 0 0 8h4a4 4 0 0 1 0 8H6" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 79. LetterSpacing — LetterSpacingLu */
export function LetterSpacingIcon({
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
        animate={active && !reduced ? { scaleX: [1, 1.09, 1] } : { scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M15 14H9M21 3v18M3 3v18m5-5l3.453-7.648a.6.6 0 0 1 1.094.001L16 16" />
      </motion.g>
    </IconSvg>
  );
}

/* 80. LetterT — LetterTLu */
export function LetterTIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M12 20V4M5 4h14" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 81. LetterU — LetterULu */
export function LetterUIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M6 4v10a6 6 0 0 0 12 0V4" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 82. LetterV — LetterVLu */
export function LetterVIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="m6 4l5.765 15.835a.25.25 0 0 0 .47 0L18 4" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 83. LetterW — LetterWLu */
export function LetterWIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="m21 4l-4.794 15.821a.25.25 0 0 1-.471.021l-3.503-8.685a.25.25 0 0 0-.464 0l-3.503 8.685a.25.25 0 0 1-.47-.021L3 4" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 84. LetterX — LetterXLu */
export function LetterXIcon({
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
        animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M18 4L6 20M6 4l12 16" />
      </motion.g>
    </IconSvg>
  );
}

/* 85. LetterZ — LetterZLu */
export function LetterZIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M6 4h11.5a.5.5 0 0 1 .387.817L6.114 19.183a.5.5 0 0 0 .387.817H18" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 86. Letters — LettersLu */
export function LettersIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M15 8H9m12 7.354a4 4 0 1 0 0 5.292M3 18h4a2 2 0 0 1 0 4H3.5a.5.5 0 0 1-.5-.5v-7a.5.5 0 0 1 .5-.5H6a2 2 0 0 1 0 4m2-8l3.453-7.648a.6.6 0 0 1 1.094 0L16 10" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 87. Library — LibraryLu */
export function LibraryIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m16 6l4 14M12 6v14M8 8v12M4 4v16" />
      </motion.g>
    </IconSvg>
  );
}

/* 88. LibraryBig — LibraryBigLu */
export function LibraryBigIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="8" height="18" x="3" y="3" rx="1" /><path d="M7 3v18m13.4-2.1c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z" />
      </motion.g>
    </IconSvg>
  );
}

/* 89. LifeBuoy — LifeBuoyLu */
export function LifeBuoyIcon({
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
        animate={active && !reduced ? { rotate: 45 } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      >
        <circle cx="12" cy="12" r="10" /><path d="m4.93 4.93l4.24 4.24m5.66 0l4.24-4.24m-4.24 9.9l4.24 4.24m-9.9-4.24l-4.24 4.24" /><circle cx="12" cy="12" r="4" />
      </motion.g>
    </IconSvg>
  );
}

/* 90. Ligature — LigatureLu */
export function LigatureIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M14 12h2v8m-2 0h4M6 12h4m-4 8h4m-2 0V8a4 4 0 0 1 7.464-2" 
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 91. LightbulbOff — LightbulbOffLu */
export function LightbulbOffIcon({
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
        animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M16.8 11.2c.8-.9 1.2-2 1.2-3.2a6 6 0 0 0-9.3-5M2 2l20 20M6.3 6.3a4.67 4.67 0 0 0 1.2 5.2c.7.7 1.3 1.5 1.5 2.5m0 4h6m-5 4h4" />
      </motion.g>
    </IconSvg>
  );
}

/* 92. Lighthouse — LighthouseLu */
export function LighthouseIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 3V2m4.066 14.865L7 22l2-11V6a3 3 0 0 1 6 0v5l2 11m2.792-17.5l.866-.5m-.861 9.5l.866.5M21 9h1M3 9H2m2.203 4.5l-.866.5m.871-9.5L3.342 4M5.5 22h13M7.932 16.875l7.377-4.178M8 11h8M8 7h8" />
      </motion.g>
    </IconSvg>
  );
}

/* 93. LineDotBottomVertical — LineDotBottomVerticalLu */
export function LineDotBottomVerticalIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 3v12" /><circle cx="12" cy="18" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 94. LineDotLeftHorizontal — LineDotLeftHorizontalLu */
export function LineDotLeftHorizontalIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M9 12h12" /><circle cx="6" cy="12" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 95. LineDotRightHorizontal — LineDotRightHorizontalLu */
export function LineDotRightHorizontalIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M3 12h12" /><circle cx="18" cy="12" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 96. LineDotTopVertical — LineDotTopVerticalLu */
export function LineDotTopVerticalIcon({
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
        animate={active && !reduced ? { scaleY: [1, 1.09, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 9v12" /><circle cx="12" cy="6" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 97. LineHeight — LineHeightLu */
export function LineHeightIcon({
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
        animate={active && !reduced ? { scaleY: [1, 1.09, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M15 14H9m12 7H3M21 3H3m5 13l3.453-7.648a.6.6 0 0 1 1.094.001L16 16" />
      </motion.g>
    </IconSvg>
  );
}

/* 98. LineStyle — LineStyleLu */
export function LineStyleIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M11 5h2m2 7h6m-2-7h2M3 12h6m-6 7h18M3 5h2" />
      </motion.g>
    </IconSvg>
  );
}

/* 99. LinkHorizontal — LinkHorizontalLu */
export function LinkHorizontalIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M9 17H7A5 5 0 0 1 7 7h2m6 0h2a5 5 0 1 1 0 10h-2m-7-5h8" />
      </motion.g>
    </IconSvg>
  );
}

/* 100. LinkHorizontalBroken — LinkHorizontalBrokenLu */
export function LinkHorizontalBrokenIcon({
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
        animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M15 7h2a5 5 0 0 1 0 10h-2m-6 0H7A5 5 0 0 1 7 7h2" />
      </motion.g>
    </IconSvg>
  );
}

export const ANIMATED_BATCH_3I_ITEMS: AnimatedBatch3IItem[] = [
  { id: "ice-skate", label: "Ice Skate", componentName: "IceSkateIcon", motionSpec: "Skate glides forward +2.2px", category: "Batch 3I", Icon: IceSkateIcon },
  { id: "id-card", label: "Id Card", componentName: "IdCardIcon", motionSpec: "Cohesive -1.8px lift and settle", category: "Batch 3I", Icon: IdCardIcon },
  { id: "image-down", label: "Image Down", componentName: "ImageDownIcon", motionSpec: "Clean downward glide +2.2px", category: "Batch 3I", Icon: ImageDownIcon },
  { id: "image-exclamation-point", label: "Image Exclamation Point", componentName: "ImageExclamationPointIcon", motionSpec: "Cohesive -1.6px lift keeping geometry intact", category: "Batch 3I", Icon: ImageExclamationPointIcon },
  { id: "image-minus", label: "Image Minus", componentName: "ImageMinusIcon", motionSpec: "Subtle 1.06 acknowledgement pulse", category: "Batch 3I", Icon: ImageMinusIcon },
  { id: "image-off", label: "Image Off", componentName: "ImageOffIcon", motionSpec: "Subtle 1.06 acknowledgement pulse", category: "Batch 3I", Icon: ImageOffIcon },
  { id: "image-play", label: "Image Play", componentName: "ImagePlayIcon", motionSpec: "Cohesive -1.8px lift keeping badge locked", category: "Batch 3I", Icon: ImagePlayIcon },
  { id: "image-plus", label: "Image Plus", componentName: "ImagePlusIcon", motionSpec: "Cohesive -1.8px lift keeping badge locked", category: "Batch 3I", Icon: ImagePlusIcon },
  { id: "image-sparkles", label: "Image Sparkles", componentName: "ImageSparklesIcon", motionSpec: "Cohesive -1.8px lift keeping badge locked", category: "Batch 3I", Icon: ImageSparklesIcon },
  { id: "image-upscale", label: "Image Upscale", componentName: "ImageUpscaleIcon", motionSpec: "Cohesive -1.6px lift keeping geometry intact", category: "Batch 3I", Icon: ImageUpscaleIcon },
  { id: "images", label: "Images", componentName: "ImagesIcon", motionSpec: "Cohesive -1.6px lift keeping geometry intact", category: "Batch 3I", Icon: ImagesIcon },
  { id: "import", label: "Import", componentName: "ImportIcon", motionSpec: "Clean downward glide +2.2px", category: "Batch 3I", Icon: ImportIcon },
  { id: "indian-rupee", label: "Indian Rupee", componentName: "IndianRupeeIcon", motionSpec: "Currency mark lifts -1.8px cleanly", category: "Batch 3I", Icon: IndianRupeeIcon },
  { id: "infinity", label: "Infinity", componentName: "InfinityIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: InfinityIcon },
  { id: "inspection-panel", label: "Inspection Panel", componentName: "InspectionPanelIcon", motionSpec: "Cohesive -1.8px lift and settle", category: "Batch 3I", Icon: InspectionPanelIcon },
  { id: "italic", label: "Italic", componentName: "ItalicIcon", motionSpec: "Glyph leans 10° along italic slant", category: "Batch 3I", Icon: ItalicIcon },
  { id: "iteration-cw", label: "Iteration Cw", componentName: "IterationCwIcon", motionSpec: "Iteration loop advances 30° detent", category: "Batch 3I", Icon: IterationCwIcon },
  { id: "iv-bag", label: "Iv Bag", componentName: "IvBagIcon", motionSpec: "Cohesive -1.8px lift and settle", category: "Batch 3I", Icon: IvBagIcon },
  { id: "jacket", label: "Jacket", componentName: "JacketIcon", motionSpec: "Cohesive -1.8px lift and settle", category: "Batch 3I", Icon: JacketIcon },
  { id: "japanese-yen", label: "Japanese Yen", componentName: "JapaneseYenIcon", motionSpec: "Currency mark lifts -1.8px cleanly", category: "Batch 3I", Icon: JapaneseYenIcon },
  { id: "joystick", label: "Joystick", componentName: "JoystickIcon", motionSpec: "Object tilts -10° from center pivot", category: "Batch 3I", Icon: JoystickIcon },
  { id: "kanban", label: "Kanban", componentName: "KanbanIcon", motionSpec: "Cohesive -1.6px lift with smooth settle", category: "Batch 3I", Icon: KanbanIcon },
  { id: "kazakh-tenge", label: "Kazakh Tenge", componentName: "KazakhTengeIcon", motionSpec: "Currency mark lifts -1.8px cleanly", category: "Batch 3I", Icon: KazakhTengeIcon },
  { id: "key-square", label: "Key Square", componentName: "KeySquareIcon", motionSpec: "Cohesive -1.8px lift and settle", category: "Batch 3I", Icon: KeySquareIcon },
  { id: "keyboard", label: "Keyboard", componentName: "KeyboardIcon", motionSpec: "Cohesive -1.6px lift with smooth settle", category: "Batch 3I", Icon: KeyboardIcon },
  { id: "keyboard-music", label: "Keyboard Music", componentName: "KeyboardMusicIcon", motionSpec: "Cohesive -1.6px lift keeping geometry intact", category: "Batch 3I", Icon: KeyboardMusicIcon },
  { id: "keyboard-off", label: "Keyboard Off", componentName: "KeyboardOffIcon", motionSpec: "Subtle 1.06 acknowledgement pulse", category: "Batch 3I", Icon: KeyboardOffIcon },
  { id: "lambda", label: "Lambda", componentName: "LambdaIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: LambdaIcon },
  { id: "lamp", label: "Lamp", componentName: "LampIcon", motionSpec: "Lamp gently lifts -1.6px with settle", category: "Batch 3I", Icon: LampIcon },
  { id: "lamp-desk", label: "Lamp Desk", componentName: "LampDeskIcon", motionSpec: "Lamp gently lifts -1.6px with settle", category: "Batch 3I", Icon: LampDeskIcon },
  { id: "lamp-floor", label: "Lamp Floor", componentName: "LampFloorIcon", motionSpec: "Lamp gently lifts -1.6px with settle", category: "Batch 3I", Icon: LampFloorIcon },
  { id: "lamp-wall-down", label: "Lamp Wall Down", componentName: "LampWallDownIcon", motionSpec: "Clean downward glide +2.2px", category: "Batch 3I", Icon: LampWallDownIcon },
  { id: "lamp-wall-up", label: "Lamp Wall Up", componentName: "LampWallUpIcon", motionSpec: "Clean upward glide -2.2px", category: "Batch 3I", Icon: LampWallUpIcon },
  { id: "land-plot", label: "Land Plot", componentName: "LandPlotIcon", motionSpec: "Cohesive -1.8px lift and settle", category: "Batch 3I", Icon: LandPlotIcon },
  { id: "landmark", label: "Landmark", componentName: "LandmarkIcon", motionSpec: "Cohesive -1.8px lift and settle", category: "Batch 3I", Icon: LandmarkIcon },
  { id: "languages", label: "Languages", componentName: "LanguagesIcon", motionSpec: "Cohesive -1.8px lift and settle", category: "Batch 3I", Icon: LanguagesIcon },
  { id: "laptop-minimal", label: "Laptop Minimal", componentName: "LaptopMinimalIcon", motionSpec: "Cohesive -1.6px lift keeping geometry intact", category: "Batch 3I", Icon: LaptopMinimalIcon },
  { id: "laptop-minimal-check", label: "Laptop Minimal Check", componentName: "LaptopMinimalCheckIcon", motionSpec: "Cohesive -1.8px lift keeping badge locked", category: "Batch 3I", Icon: LaptopMinimalCheckIcon },
  { id: "laptop-minimal-off", label: "Laptop Minimal Off", componentName: "LaptopMinimalOffIcon", motionSpec: "Subtle 1.06 acknowledgement pulse", category: "Batch 3I", Icon: LaptopMinimalOffIcon },
  { id: "laptop-minimal-x", label: "Laptop Minimal X", componentName: "LaptopMinimalXIcon", motionSpec: "Subtle 1.06 acknowledgement pulse", category: "Batch 3I", Icon: LaptopMinimalXIcon },
  { id: "laser", label: "Laser", componentName: "LaserIcon", motionSpec: "Lamp gently lifts -1.6px with settle", category: "Batch 3I", Icon: LaserIcon },
  { id: "lasso", label: "Lasso", componentName: "LassoIcon", motionSpec: "Lasso outline draws via pathLength", category: "Batch 3I", Icon: LassoIcon },
  { id: "lasso-select", label: "Lasso Select", componentName: "LassoSelectIcon", motionSpec: "Lasso outline draws via pathLength", category: "Batch 3I", Icon: LassoSelectIcon },
  { id: "layer-arrow-up", label: "Layer Arrow Up", componentName: "LayerArrowUpIcon", motionSpec: "Clean upward glide -2.2px", category: "Batch 3I", Icon: LayerArrowUpIcon },
  { id: "layers2", label: "Layers2", componentName: "Layers2Icon", motionSpec: "Cohesive -1.6px lift keeping geometry intact", category: "Batch 3I", Icon: Layers2Icon },
  { id: "layers-arrow-down", label: "Layers Arrow Down", componentName: "LayersArrowDownIcon", motionSpec: "Clean downward glide +2.2px", category: "Batch 3I", Icon: LayersArrowDownIcon },
  { id: "layers-arrow-up", label: "Layers Arrow Up", componentName: "LayersArrowUpIcon", motionSpec: "Clean upward glide -2.2px", category: "Batch 3I", Icon: LayersArrowUpIcon },
  { id: "layers-minus", label: "Layers Minus", componentName: "LayersMinusIcon", motionSpec: "Subtle 1.06 acknowledgement pulse", category: "Batch 3I", Icon: LayersMinusIcon },
  { id: "layers-plus", label: "Layers Plus", componentName: "LayersPlusIcon", motionSpec: "Cohesive -1.8px lift keeping badge locked", category: "Batch 3I", Icon: LayersPlusIcon },
  { id: "layout-arrow-down", label: "Layout Arrow Down", componentName: "LayoutArrowDownIcon", motionSpec: "Clean downward glide +2.2px", category: "Batch 3I", Icon: LayoutArrowDownIcon },
  { id: "layout-freeform", label: "Layout Freeform", componentName: "LayoutFreeformIcon", motionSpec: "Cohesive -1.6px lift keeping geometry intact", category: "Batch 3I", Icon: LayoutFreeformIcon },
  { id: "layout-grid-circles", label: "Layout Grid Circles", componentName: "LayoutGridCirclesIcon", motionSpec: "Cohesive -1.6px lift keeping geometry intact", category: "Batch 3I", Icon: LayoutGridCirclesIcon },
  { id: "layout-grid-plus", label: "Layout Grid Plus", componentName: "LayoutGridPlusIcon", motionSpec: "Cohesive -1.8px lift keeping badge locked", category: "Batch 3I", Icon: LayoutGridPlusIcon },
  { id: "layout-panel-left", label: "Layout Panel Left", componentName: "LayoutPanelLeftIcon", motionSpec: "Cohesive -1.6px lift keeping geometry intact", category: "Batch 3I", Icon: LayoutPanelLeftIcon },
  { id: "layout-panel-top", label: "Layout Panel Top", componentName: "LayoutPanelTopIcon", motionSpec: "Cohesive -1.6px lift keeping geometry intact", category: "Batch 3I", Icon: LayoutPanelTopIcon },
  { id: "layout-template", label: "Layout Template", componentName: "LayoutTemplateIcon", motionSpec: "Cohesive -1.6px lift keeping geometry intact", category: "Batch 3I", Icon: LayoutTemplateIcon },
  { id: "leafy-green", label: "Leafy Green", componentName: "LeafyGreenIcon", motionSpec: "Cohesive -1.8px lift and settle", category: "Batch 3I", Icon: LeafyGreenIcon },
  { id: "leather", label: "Leather", componentName: "LeatherIcon", motionSpec: "Cohesive -1.8px lift and settle", category: "Batch 3I", Icon: LeatherIcon },
  { id: "leather-off", label: "Leather Off", componentName: "LeatherOffIcon", motionSpec: "Subtle 1.06 acknowledgement pulse", category: "Batch 3I", Icon: LeatherOffIcon },
  { id: "lectern", label: "Lectern", componentName: "LecternIcon", motionSpec: "Object tilts -10° from center pivot", category: "Batch 3I", Icon: LecternIcon },
  { id: "lens", label: "Lens", componentName: "LensIcon", motionSpec: "Gentle 1.07 inspection pulse", category: "Batch 3I", Icon: LensIcon },
  { id: "lens-concave", label: "Lens Concave", componentName: "LensConcaveIcon", motionSpec: "Gentle 1.07 inspection pulse", category: "Batch 3I", Icon: LensConcaveIcon },
  { id: "lens-convex", label: "Lens Convex", componentName: "LensConvexIcon", motionSpec: "Gentle 1.07 inspection pulse", category: "Batch 3I", Icon: LensConvexIcon },
  { id: "letter-c", label: "Letter C", componentName: "LetterCIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: LetterCIcon },
  { id: "letter-d", label: "Letter D", componentName: "LetterDIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: LetterDIcon },
  { id: "letter-e", label: "Letter E", componentName: "LetterEIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: LetterEIcon },
  { id: "letter-f", label: "Letter F", componentName: "LetterFIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: LetterFIcon },
  { id: "letter-g", label: "Letter G", componentName: "LetterGIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: LetterGIcon },
  { id: "letter-h", label: "Letter H", componentName: "LetterHIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: LetterHIcon },
  { id: "letter-i", label: "Letter I", componentName: "LetterIIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: LetterIIcon },
  { id: "letter-k", label: "Letter K", componentName: "LetterKIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: LetterKIcon },
  { id: "letter-l", label: "Letter L", componentName: "LetterLIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: LetterLIcon },
  { id: "letter-m", label: "Letter M", componentName: "LetterMIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: LetterMIcon },
  { id: "letter-n", label: "Letter N", componentName: "LetterNIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: LetterNIcon },
  { id: "letter-o", label: "Letter O", componentName: "LetterOIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: LetterOIcon },
  { id: "letter-p", label: "Letter P", componentName: "LetterPIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: LetterPIcon },
  { id: "letter-q", label: "Letter Q", componentName: "LetterQIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: LetterQIcon },
  { id: "letter-s", label: "Letter S", componentName: "LetterSIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: LetterSIcon },
  { id: "letter-spacing", label: "Letter Spacing", componentName: "LetterSpacingIcon", motionSpec: "Gentle horizontal breathing pulse", category: "Batch 3I", Icon: LetterSpacingIcon },
  { id: "letter-t", label: "Letter T", componentName: "LetterTIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: LetterTIcon },
  { id: "letter-u", label: "Letter U", componentName: "LetterUIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: LetterUIcon },
  { id: "letter-v", label: "Letter V", componentName: "LetterVIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: LetterVIcon },
  { id: "letter-w", label: "Letter W", componentName: "LetterWIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: LetterWIcon },
  { id: "letter-x", label: "Letter X", componentName: "LetterXIcon", motionSpec: "Subtle 1.06 acknowledgement pulse", category: "Batch 3I", Icon: LetterXIcon },
  { id: "letter-z", label: "Letter Z", componentName: "LetterZIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: LetterZIcon },
  { id: "letters", label: "Letters", componentName: "LettersIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: LettersIcon },
  { id: "library", label: "Library", componentName: "LibraryIcon", motionSpec: "Cohesive -1.6px lift with smooth settle", category: "Batch 3I", Icon: LibraryIcon },
  { id: "library-big", label: "Library Big", componentName: "LibraryBigIcon", motionSpec: "Cohesive -1.6px lift with smooth settle", category: "Batch 3I", Icon: LibraryBigIcon },
  { id: "life-buoy", label: "Life Buoy", componentName: "LifeBuoyIcon", motionSpec: "Life buoy turns one 45° detent", category: "Batch 3I", Icon: LifeBuoyIcon },
  { id: "ligature", label: "Ligature", componentName: "LigatureIcon", motionSpec: "Stroke draws smoothly via pathLength", category: "Batch 3I", Icon: LigatureIcon },
  { id: "lightbulb-off", label: "Lightbulb Off", componentName: "LightbulbOffIcon", motionSpec: "Subtle 1.06 acknowledgement pulse", category: "Batch 3I", Icon: LightbulbOffIcon },
  { id: "lighthouse", label: "Lighthouse", componentName: "LighthouseIcon", motionSpec: "Lamp gently lifts -1.6px with settle", category: "Batch 3I", Icon: LighthouseIcon },
  { id: "line-dot-bottom-vertical", label: "Line Dot Bottom Vertical", componentName: "LineDotBottomVerticalIcon", motionSpec: "Clean downward glide +2.2px", category: "Batch 3I", Icon: LineDotBottomVerticalIcon },
  { id: "line-dot-left-horizontal", label: "Line Dot Left Horizontal", componentName: "LineDotLeftHorizontalIcon", motionSpec: "Clean leftward glide -2.0px", category: "Batch 3I", Icon: LineDotLeftHorizontalIcon },
  { id: "line-dot-right-horizontal", label: "Line Dot Right Horizontal", componentName: "LineDotRightHorizontalIcon", motionSpec: "Clean rightward glide +2.0px", category: "Batch 3I", Icon: LineDotRightHorizontalIcon },
  { id: "line-dot-top-vertical", label: "Line Dot Top Vertical", componentName: "LineDotTopVerticalIcon", motionSpec: "Gentle vertical breathing pulse", category: "Batch 3I", Icon: LineDotTopVerticalIcon },
  { id: "line-height", label: "Line Height", componentName: "LineHeightIcon", motionSpec: "Gentle vertical breathing pulse", category: "Batch 3I", Icon: LineHeightIcon },
  { id: "line-style", label: "Line Style", componentName: "LineStyleIcon", motionSpec: "Cohesive -1.6px lift with smooth settle", category: "Batch 3I", Icon: LineStyleIcon },
  { id: "link-horizontal", label: "Link Horizontal", componentName: "LinkHorizontalIcon", motionSpec: "Links pulse smoothly at center", category: "Batch 3I", Icon: LinkHorizontalIcon },
  { id: "link-horizontal-broken", label: "Link Horizontal Broken", componentName: "LinkHorizontalBrokenIcon", motionSpec: "Subtle 1.06 acknowledgement pulse", category: "Batch 3I", Icon: LinkHorizontalBrokenIcon },
];
