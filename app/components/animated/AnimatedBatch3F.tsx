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

export interface AnimatedBatch3FItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 3F";
  Icon: (props: AnimatedIconProps) => ReactElement;
}

/* 1. Crosshair — CrosshairIcon */
export function CrosshairIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const reticleTransition = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE };
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M22 12h-4"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.8, 0] } : { x: 0 }}
        transition={reticleTransition}
      />
      <motion.path
        d="M6 12H2"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.8, 0] } : { x: 0 }}
        transition={reticleTransition}
      />
      <motion.path
        d="M12 6V2"
        initial={false}
        animate={active && !reduced ? { y: [0, 1.8, 0] } : { y: 0 }}
        transition={reticleTransition}
      />
      <motion.path
        d="M12 22v-4"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reticleTransition}
      />
    </IconSvg>
  );
}

/* 2. Cuboid — CuboidIcon */
export function CuboidIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M22 14a2 2 0 0 1-.971 1.715l-10 6a2 2 0 0 1-2.138-.05l-6-4A2 2 0 0 1 2 16v-6a2 2 0 0 1 .971-1.715l10-6a2 2 0 0 1 2.138.05l6 4A2 2 0 0 1 22 8z" />
      <motion.path
        d="M2.336 8.89L10 14l11.715-7.029"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M10 22v-8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 3. CupSoda — CupSodaIcon */
export function CupSodaIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="m6 8l1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8M5 8h14" />
      <motion.path
        d="M7 15a6.47 6.47 0 0 1 5 0a6.47 6.47 0 0 0 5 0"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 8l1-6h2"
        initial={false}
        style={pivot(12, 8)}
        animate={active && !reduced ? { rotate: [0, -11, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 4. Currency — CurrencyIcon */
export function CurrencyIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const prongTransition = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE };
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="8" />
      <motion.path
        d="M3 3l3 3"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.6, 0], y: [0, -1.6, 0] } : { x: 0, y: 0 }}
        transition={prongTransition}
      />
      <motion.path
        d="M21 3l-3 3"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.6, 0], y: [0, -1.6, 0] } : { x: 0, y: 0 }}
        transition={prongTransition}
      />
      <motion.path
        d="M3 21l3-3"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.6, 0], y: [0, 1.6, 0] } : { x: 0, y: 0 }}
        transition={prongTransition}
      />
      <motion.path
        d="M21 21l-3-3"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.6, 0], y: [0, 1.6, 0] } : { x: 0, y: 0 }}
        transition={prongTransition}
      />
    </IconSvg>
  );
}

/* 5. Cylinder — CylinderIcon */
export function CylinderIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 5v14a9 3 0 0 0 18 0V5" />
      <motion.ellipse
        cx="12"
        cy="5"
        rx="9"
        ry="3"
        initial={false}
        style={pivot(12, 5)}
        animate={active && !reduced ? { scaleY: [1, 0.45, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 6. Dam — DamIcon */
export function DamIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M7 3a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1L10 4a1 1 0 0 0-1-1z" />
      <path d="M2 10h4M2 14h4M2 18h4M2 6h4" />
      <motion.path
        d="M11 11.31c1.17.56 1.54 1.69 3.5 1.69c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.18, 1], y: [0, -1.2, 0] }
            : { pathLength: 1, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M11.75 18c.35.5 1.45 1 2.75 1c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.18, 1], y: [0, -1.2, 0] }
            : { pathLength: 1, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.1 : 0,
                times: [0, 0.48, 1],
                ease: EASE_IN_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 7. DatabaseArrowDown — DatabaseArrowDownIcon */
export function DatabaseArrowDownIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12.536V5" />
      <path d="M3 12a9 3 0 0 0 12.182 2.806" />
      <path d="M3 5v14a9 3 0 0 0 10.318 2.968" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 2.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M16 19l3 3l3-3" />
        <path d="M19 16v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 8. DatabaseArrowUp — DatabaseArrowUpIcon */
export function DatabaseArrowUpIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12.536V5" />
      <path d="M3 12a9 3 0 0 0 11.457 2.886" />
      <path d="M3 5v14a9 3 0 0 0 10.318 2.968" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M19 22v-6" />
        <path d="M22 19l-3-3l-3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 9. DatabaseBackup — DatabaseBackupIcon */
export function DatabaseBackupIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 12a9 3 0 0 0 5 2.69M21 9.3V5" />
      <path d="M3 5v14a9 3 0 0 0 6.47 2.88" />
      <motion.g
        initial={false}
        style={pivot(17, 16.5)}
        animate={active && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_OUT_CURVE }
        }
      >
        <motion.path
          d="M13 20a5 5 0 0 0 9-3a4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
          transition={quick}
        />
        <motion.path
          d="M12 12v4h4"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.65, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 10. DatabaseCheck — DatabaseCheckIcon */
export function DatabaseCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 13.127V5" />
      <path d="M3 12a9 3 0 0 0 18 0" />
      <path d="M3 5v14a9 3 0 0 0 10.318 2.968" />
      <motion.path
        d="M16 19l2 2l4-4"
        initial={false}
        style={pivot(19, 19)}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], scale: [0.94, 1.08, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                pathLength: quick,
                scale: { duration: baseSec, times: [0, 0.5, 1], ease: EASE_OUT_CURVE },
              }
        }
      />
    </IconSvg>
  );
}

/* 11. DatabaseMinus — DatabaseMinusIcon */
export function DatabaseMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 15V5" />
      <path d="M3 12a9 3 0 0 0 18 0" />
      <path d="M3 5v14a9 3 0 0 0 10.318 2.968" />
      <motion.path
        d="M22 19h-6"
        initial={false}
        style={pivot(19, 19)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], scaleX: [1, 1.16, 1] }
            : { pathLength: 1, scaleX: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                pathLength: quick,
                scaleX: { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE },
              }
        }
      />
    </IconSvg>
  );
}

/* 12. DatabasePlus — DatabasePlusIcon */
export function DatabasePlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12.536V5" />
      <path d="M3 12a9 3 0 0 0 12.182 2.806" />
      <path d="M3 5v14a9 3 0 0 0 10.318 2.968" />
      <motion.g
        initial={false}
        style={pivot(19, 19)}
        animate={active && !reduced ? { scale: [1, 1.1, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_OUT_CURVE }
        }
      >
        <motion.path
          d="M19 16v6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={quick}
        />
        <motion.path
          d="M22 19h-6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 13. DatabaseSearch — DatabaseSearchIcon */
export function DatabaseSearchIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 11.693V5" />
      <path d="M3 12a9 3 0 0 0 8.697 2.998" />
      <path d="M3 5v14a9 3 0 0 0 9.28 2.999" />
      <motion.g
        initial={false}
        style={pivot(19, 19)}
        animate={
          active && !reduced
            ? { x: [0, 1.1, -0.8, 0], y: [0, -1.1, 0.4, 0], rotate: [0, -10, 6, 0] }
            : { x: 0, y: 0, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.36, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <circle cx="18" cy="18" r="3" />
        <path d="M22 22l-1.875-1.875" />
      </motion.g>
    </IconSvg>
  );
}

/* 14. DatabaseX — DatabaseXIcon */
export function DatabaseXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M19.323 13.744A9 3 0 0 0 21 12" />
      <path d="M21 13.127V5" />
      <path d="M3 12a9 3 0 0 0 10.563 2.954" />
      <path d="M3 5v14a9 3 0 0 0 10 2.981" />
      <motion.path
        d="M17 17l5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M22 17l-5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 15. DatabaseZap — DatabaseZapIcon */
export function DatabaseZapIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14a9 3 0 0 0 12 2.84" />
      <path d="M21 5v3" />
      <path d="M3 12a9 3 0 0 0 11.59 2.87" />
      <motion.path
        d="M21 12l-3 5h4l-3 5"
        initial={false}
        style={pivot(20, 17)}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], scale: [1, 1.12, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                pathLength: quick,
                scale: { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE },
              }
        }
      />
    </IconSvg>
  );
}

/* 16. DecimalsArrowLeft — DecimalsArrowLeftIcon */
export function DecimalsArrowLeftIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 11h.01" />
      <motion.rect
        width="5"
        height="8"
        x="6"
        y="3"
        rx="2.5"
        initial={false}
        animate={active && !reduced ? { x: [0, -1.5, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, -2.4, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M13 21l-3-3l3-3" />
        <path d="M20 18H10" />
      </motion.g>
    </IconSvg>
  );
}

/* 17. Delete — DeleteIcon */
export function DeleteIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, -1.5, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <motion.path
          d="M12 9l6 6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={quick}
        />
        <motion.path
          d="M18 9l-6 6"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 18. Dessert — DessertIcon */
export function DessertIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M20.804 14.869a9 9 0 0 1-17.608 0" />
      <motion.path
        d="M10.162 3.167A10 10 0 0 0 2 13a2 2 0 0 0 4 0v-1a2 2 0 0 1 4 0v4a2 2 0 0 0 4 0v-4a2 2 0 0 1 4 0v1a2 2 0 0 0 4-.006a10 10 0 0 0-8.161-9.826"
        initial={false}
        style={pivot(12, 15)}
        animate={active && !reduced ? { scaleY: [1, 0.95, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.52, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.circle
        cx="12"
        cy="4"
        r="2"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.4, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 19. DiagramFlowHorizontal — DiagramFlowHorizontalIcon */
export function DiagramFlowHorizontalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="6" height="6" x="2" y="9" rx="1" />
      <motion.path
        d="M8.5 12A3.5 3.5 0 0 0 12 8.5A3.5 3.5 0 0 1 15.5 5h.5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M8 12h.5a3.5 3.5 0 0 1 3.5 3.5a3.5 3.5 0 0 0 3.5 3.5h.5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.rect
        width="6"
        height="6"
        x="16"
        y="2"
        rx="1"
        initial={false}
        style={pivot(19, 5)}
        animate={active && !reduced ? { scale: [1, 1.1, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.75, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.rect
        width="6"
        height="6"
        x="16"
        y="16"
        rx="1"
        initial={false}
        style={pivot(19, 19)}
        animate={active && !reduced ? { scale: [1, 1.1, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.75, delay: active ? baseSec * 0.24 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 20. DiagramFlowVertical — DiagramFlowVerticalIcon */
export function DiagramFlowVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="6" height="6" x="9" y="2" rx="1" />
      <motion.path
        d="M12 8v.5A3.5 3.5 0 0 1 8.5 12A3.5 3.5 0 0 0 5 15.5v.5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M12 8.5a3.5 3.5 0 0 0 3.5 3.5a3.5 3.5 0 0 1 3.5 3.5v.5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.rect
        width="6"
        height="6"
        x="2"
        y="16"
        rx="1"
        initial={false}
        style={pivot(5, 19)}
        animate={active && !reduced ? { scale: [1, 1.1, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.75, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.rect
        width="6"
        height="6"
        x="16"
        y="16"
        rx="1"
        initial={false}
        style={pivot(19, 19)}
        animate={active && !reduced ? { scale: [1, 1.1, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.75, delay: active ? baseSec * 0.24 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 21. DiagramSankey — DiagramSankeyIcon */
export function DiagramSankeyIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M3 3h18a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-8.036" />
      <motion.path
        d="M21 12c-2.534 0-4.058-.492-5.093-1.08c-1.065-.606-1.823-1.425-2.736-2.52c-.85-1.02-1.97-2.472-3.557-3.557C7.914 3.68 5.814 3 3 3a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1c1.935 0 3.023.444 3.792.97c.881.602 1.512 1.4 2.537 2.63c.7.84 1.548 1.827 2.691 2.718"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M3 16a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1c10 0 10-4 18-4a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1c-8 0-8 4-18 4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 22. Diameter — DiameterIcon */
export function DiameterIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6.48 3.66a10 10 0 0 1 13.86 13.86" />
      <path d="M3.66 6.48a10 10 0 0 0 13.86 13.86" />
      <motion.circle
        cx="5"
        cy="5"
        r="2"
        initial={false}
        style={pivot(5, 5)}
        animate={active && !reduced ? { scale: [1, 1.22, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, times: [0, 0.5, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M6.41 6.41l11.18 11.18"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.circle
        cx="19"
        cy="19"
        r="2"
        initial={false}
        style={pivot(19, 19)}
        animate={active && !reduced ? { scale: [1, 1.22, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.16 : 0,
                times: [0, 0.5, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 23. Diamond — DiamondIcon */
export function DiamondIcon({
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
        d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 24. DiamondPercent — DiamondPercentIcon */
export function DiamondPercentIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z" />
      <motion.path
        d="M9.2 9.2h.01"
        initial={false}
        style={pivot(9.2, 9.2)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, times: [0, 0.5, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M14.5 9.5l-5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M14.7 14.8h.01"
        initial={false}
        style={pivot(14.7, 14.8)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.14 : 0,
                times: [0, 0.5, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 25. DiamondPlus — DiamondPlusIcon */
export function DiamondPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 90 : 0 }}
        transition={easeOut}
      >
        <path d="M12 8v8" />
        <path d="M8 12h8" />
      </motion.g>
    </IconSvg>
  );
}

/* 26. Dice1 — Dice1Icon */
export function Dice1Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <motion.path
        d="M12 12h.01"
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { scale: [1, 1.8, 1], opacity: [1, 0.45, 1] }
            : { scale: 1, opacity: 1 }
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

/* 27. Dice2 — Dice2Icon */
export function Dice2Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <motion.path
        d="M15 9h.01"
        initial={false}
        style={pivot(15, 9)}
        animate={
          active && !reduced
            ? { scale: [1, 1.75, 1], opacity: [1, 0.45, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M9 15h.01"
        initial={false}
        style={pivot(9, 15)}
        animate={
          active && !reduced
            ? { scale: [1, 1.75, 1], opacity: [1, 0.45, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.12 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 28. Dice3 — Dice3Icon */
export function Dice3Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <motion.path
        d="M16 8h.01"
        initial={false}
        style={pivot(16, 8)}
        animate={
          active && !reduced
            ? { scale: [1, 1.75, 1], opacity: [1, 0.45, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 12h.01"
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { scale: [1, 1.75, 1], opacity: [1, 0.45, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.1 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M8 16h.01"
        initial={false}
        style={pivot(8, 16)}
        animate={
          active && !reduced
            ? { scale: [1, 1.75, 1], opacity: [1, 0.45, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.2 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 29. Dice4 — Dice4Icon */
export function Dice4Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <motion.path
        d="M8 8h.01"
        initial={false}
        style={pivot(8, 8)}
        animate={
          active && !reduced
            ? { scale: [1, 1.75, 1], opacity: [1, 0.45, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 8h.01"
        initial={false}
        style={pivot(16, 8)}
        animate={
          active && !reduced
            ? { scale: [1, 1.75, 1], opacity: [1, 0.45, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.07 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M16 16h.01"
        initial={false}
        style={pivot(16, 16)}
        animate={
          active && !reduced
            ? { scale: [1, 1.75, 1], opacity: [1, 0.45, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.14 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M8 16h.01"
        initial={false}
        style={pivot(8, 16)}
        animate={
          active && !reduced
            ? { scale: [1, 1.75, 1], opacity: [1, 0.45, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.21 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 30. Dice5 — Dice5Icon */
export function Dice5Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <motion.path
        d="M8 8h.01"
        initial={false}
        style={pivot(8, 8)}
        animate={
          active && !reduced
            ? { scale: [1, 1.7, 1], opacity: [1, 0.45, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 8h.01"
        initial={false}
        style={pivot(16, 8)}
        animate={
          active && !reduced
            ? { scale: [1, 1.7, 1], opacity: [1, 0.45, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.06 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M16 16h.01"
        initial={false}
        style={pivot(16, 16)}
        animate={
          active && !reduced
            ? { scale: [1, 1.7, 1], opacity: [1, 0.45, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.12 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M8 16h.01"
        initial={false}
        style={pivot(8, 16)}
        animate={
          active && !reduced
            ? { scale: [1, 1.7, 1], opacity: [1, 0.45, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.18 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M12 12h.01"
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { scale: [1, 1.7, 1], opacity: [1, 0.45, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.24 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 31. Dices — DicesIcon */
export function DicesIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="12" height="12" x="2" y="10" rx="2" ry="2" />
      <motion.path
        d="M6 18h.01"
        initial={false}
        style={pivot(6, 18)}
        animate={
          active && !reduced
            ? { scale: [1, 1.7, 1], opacity: [1, 0.45, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M10 14h.01"
        initial={false}
        style={pivot(10, 14)}
        animate={
          active && !reduced
            ? { scale: [1, 1.7, 1], opacity: [1, 0.45, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.1 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.g
        initial={false}
        style={pivot(15.71, 8.29)}
        animate={
          active && !reduced
            ? { rotate: [0, 14, 0], x: [0, 1.2, 0], y: [0, -1.2, 0] }
            : { rotate: 0, x: 0, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M17.92 14l3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6" />
        <path d="M15 6h.01" />
        <path d="M18 9h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 32. Diff — DiffIcon */
export function DiffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M5 21h14" />
      <motion.path
        d="M12 3v14"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M5 10h14"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.12 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 33. Disc — DiscIcon */
export function DiscIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.circle
        cx="12"
        cy="12"
        r="10"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { pathLength: [0.28, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
      <motion.circle
        cx="12"
        cy="12"
        r="2"
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced ? { scale: [1, 1.32, 1] } : { scale: 1 }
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

/* 34. Disc2 — Disc2Icon */
export function Disc2Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.circle
        cx="12"
        cy="12"
        r="4"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
      <motion.path
        d="M12 12h.01"
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced ? { scale: [1, 1.6, 1] } : { scale: 1 }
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

/* 35. Disc3 — Disc3Icon */
export function Disc3Icon({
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
      <circle cx="12" cy="12" r="2" />
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 120 : 0 }}
        transition={easeInOut}
      >
        <path d="M6 12c0-1.7.7-3.2 1.8-4.2" />
        <path d="M18 12c0 1.7-.7 3.2-1.8 4.2" />
      </motion.g>
    </IconSvg>
  );
}

/* 36. DiscAlbum — DiscAlbumIcon */
export function DiscAlbumIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.circle
        cx="12"
        cy="12"
        r="5"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={easeInOut}
      />
      <motion.path
        d="M12 12h.01"
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced ? { scale: [1, 1.6, 1] } : { scale: 1 }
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

/* 37. DisplayPort — DisplayPortIcon */
export function DisplayPortIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 12.167a2 2 0 0 0 .59 1.421m.118.118l1.588 1.588m.118.118a2 2 0 0 0 1.42.588M6 16h15a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v3" />
      <motion.path
        d="M7 12h10"
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], scaleX: [1, 1.08, 1] }
            : { pathLength: 1, scaleX: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 38. Dna — DnaIcon */
export function DnaIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 15c6.667-6 13.333 0 20-6" />
      <path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993" />
      <path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993" />
      <motion.path
        d="M3.109 14.109L4 15"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M7 18l2.891 2.891"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M6.5 12.5l1 1"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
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
      <motion.path
        d="M10 16l1.5 1.5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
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
      <motion.path
        d="M14 8l-1.5-1.5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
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
      <motion.path
        d="M16.5 10.5l1 1"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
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
      <motion.path
        d="M17 6l-2.891-2.891"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.24 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M20 9l.891.891"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.24 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 39. DnaOff — DnaOffIcon */
export function DnaOffIcon({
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
        <path d="M15 2c-1.35 1.5-2.092 3-2.5 4.5L14 8" />
        <path d="M17 6l-2.891-2.891" />
        <path d="M2 15c3.333-3 6.667-3 10-3" />
        <path d="M20 9l.891.891" />
        <path d="M22 9c-1.5 1.35-3 2.092-4.5 2.5l-1-1" />
        <path d="M3.109 14.109L4 15" />
        <path d="M6.5 12.5l1 1" />
        <path d="M7 18l2.891 2.891" />
        <path d="M9 22c1.35-1.5 2.092-3 2.5-4.5L10 16" />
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

/* 40. Dock — DockIcon */
export function DockIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="M2 8h20" />
      <motion.path
        d="M6 16h12"
        initial={false}
        style={pivot(12, 16)}
        animate={
          active && !reduced
            ? { y: -1.6, scaleX: 1.12 }
            : { y: 0, scaleX: 1 }
        }
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 41. Dog — DogIcon */
export function DogIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4.42 11.247A13.2 13.2 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.7 11.7 0 0 0-.493-3.309" />
      <motion.path
        d="M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5c-1.931.722-3.576-.297-3.656-1c-.113-.994 1.177-6.53 4-7c1.923-.321 3.651.845 3.651 2.235A7.5 7.5 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277c2.823.47 4.113 6.006 4 7c-.08.703-1.725 1.722-3.656 1c-1.261-.472-1.855-1.45-2.239-2.5"
        initial={false}
        style={pivot(12, 8.5)}
        animate={
          active && !reduced
            ? { rotate: [0, -6, 5, 0], y: [0, -0.8, 0] }
            : { rotate: 0, y: 0 }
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
        d="M8 14v.5"
        initial={false}
        style={pivot(8, 14.25)}
        animate={
          active && !reduced
            ? { opacity: [1, 0.25, 1], scaleY: [1, 0.2, 1] }
            : { opacity: 1, scaleY: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M16 14v.5"
        initial={false}
        style={pivot(16, 14.25)}
        animate={
          active && !reduced
            ? { opacity: [1, 0.25, 1], scaleY: [1, 0.2, 1] }
            : { opacity: 1, scaleY: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M11.25 16.25h1.5L12 17z"
        initial={false}
        style={pivot(12, 16.63)}
        animate={active && !reduced ? { y: [0, -0.7, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 42. Doghouse — DoghouseIcon */
export function DoghouseIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="m2 9.718l8.82-6.333a2 2 0 0 1 2.36 0L22 9.718" />
      <path d="m20 8.282l-1.007 10.902A2 2 0 0 1 17 21H7a2 2 0 0 1-1.992-1.816L4 8.282" />
      <path d="M8.5 9.938a7 7 0 0 1 7 0" />
      <motion.path
        d="M9 21v-5a3 3 0 0 1 6 0v5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 43. Dome — DomeIcon */
export function DomeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1z" />
      <path d="M6 12v9" />
      <path d="M18 12v9" />
      <motion.path
        d="M4 12a8 8 0 0 1 16 0"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M12 2v2"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.4, 0] } : { y: 0 }}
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
      <motion.path
        d="M10 21v-3a2 2 0 0 1 4 0v3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.12 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 44. Donut — DonutIcon */
export function DonutIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="3" />
      <motion.path
        d="M20.5 10a2.5 2.5 0 0 1-2.4-3H18a2.95 2.95 0 0 1-2.6-4.4a10 10 0 1 0 6.3 7.1c-.3.2-.8.3-1.2.3"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, -18, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 45. DoorClosedCog — DoorClosedCogIcon */
export function DoorClosedCogIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M19 10.35V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" />
      <path d="M2 21h8.58" />
      <path d="M9 12h.01" />
      <motion.g
        initial={false}
        style={pivot(18, 18)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      >
        <circle cx="18" cy="18" r="3" />
        <path d="M14.305 19.53l.923-.382" />
        <path d="M15.229 16.852l-.924-.383" />
        <path d="M16.852 15.228l-.383-.923" />
        <path d="M16.852 20.773l-.383.924" />
        <path d="M19.148 15.228l.383-.923" />
        <path d="M19.53 21.697l-.382-.924" />
        <path d="M20.773 16.852l.922-.383" />
        <path d="M20.773 19.148l.922.383" />
      </motion.g>
    </IconSvg>
  );
}

/* 46. DoorClosedLocked — DoorClosedLockedIcon */
export function DoorClosedLockedIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M19 8V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" />
      <path d="M2 21h8" />
      <path d="M9 12h.01" />
      <motion.path
        d="M20 16v-2a2 2 0 0 0-4 0v2"
        initial={false}
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.rect
        width="8"
        height="5"
        x="14"
        y="16"
        rx="1"
        initial={false}
        animate={active && !reduced ? { y: [0, 0.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 47. DoorClosedPackage — DoorClosedPackageIcon */
export function DoorClosedPackageIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M19 9V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" />
      <path d="M2 21h8" />
      <path d="M9 12h.01" />
      <motion.g
        initial={false}
        style={pivot(18, 21)}
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="8" height="8" x="14" y="13" rx="1" />
        <motion.path
          d="M18 13v3"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={quick}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 48. DoorStairwell — DoorStairwellIcon */
export function DoorStairwellIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" />
      <path d="M22 21H2" />
      <motion.path
        d="M19 17h-9a1 1 0 0 0-1 1v3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M12 17v-3a1 1 0 0 1 1-1h6"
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
        d="M19 9h-3a1 1 0 0 0-1 1v3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.2 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 49. Dot — DotIcon */
export function DotIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.circle
        cx="12"
        cy="12"
        r="1"
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { scale: [1, 1.75, 1], opacity: [1, 0.5, 1] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 50. DraftingCompass — DraftingCompassIcon */
export function DraftingCompassIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="5" r="2" />
      <motion.path
        d="M3 21l8.02-14.26"
        initial={false}
        style={pivot(12, 5)}
        animate={active && !reduced ? { rotate: [0, 9, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.g
        initial={false}
        style={pivot(12, 5)}
        animate={active && !reduced ? { rotate: [0, -9, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12.99 6.74l1.93 3.44" />
        <path d="M21 21l-2.16-3.84" />
      </motion.g>
      <motion.path
        d="M19.136 12a10 10 0 0 1-14.271 0"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 51. Drill — DrillIcon */
export function DrillIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10 18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3a1 1 0 0 1 1-1zm3-8H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1l-.81 3.242a1 1 0 0 1-.97.758H8M5 10l-2 8M7 18l2-8" />
      <motion.path
        d="M14 4h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-3"
        initial={false}
        style={pivot(16, 6)}
        animate={active && !reduced ? { scaleY: [1, 0.82, 1, 0.82, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.25, 0.5, 0.75, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M18 6h4"
        initial={false}
        style={pivot(18, 6)}
        animate={active && !reduced ? { scaleX: [1, 1.45, 1] } : { scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 52. Drone — DroneIcon */
export function DroneIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const spinTransition = reduced
    ? INSTANT
    : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE };
  const rearSpinTransition = reduced
    ? INSTANT
    : { duration: baseSec, delay: baseSec * 0.06, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE };
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10 10L7 7M10 14l-3 3M14 10l3-3M14 14l3 3" />
      <rect width="4" height="8" x="10" y="8" rx="1" />
      <motion.path
        d="M4.367 10a4 4 0 1 1 5.438-5.862"
        initial={false}
        style={pivot(7, 7)}
        animate={active && !reduced ? { rotate: [0, 120, 0] } : { rotate: 0 }}
        transition={spinTransition}
      />
      <motion.path
        d="M14.205 4.139a4 4 0 1 1 5.439 5.863"
        initial={false}
        style={pivot(17, 7)}
        animate={active && !reduced ? { rotate: [0, -120, 0] } : { rotate: 0 }}
        transition={spinTransition}
      />
      <motion.path
        d="M9.795 19.862a4 4 0 1 1-5.429-5.873"
        initial={false}
        style={pivot(7, 17)}
        animate={active && !reduced ? { rotate: [0, -120, 0] } : { rotate: 0 }}
        transition={rearSpinTransition}
      />
      <motion.path
        d="M19.637 14a4 4 0 1 1-5.432 5.868"
        initial={false}
        style={pivot(17, 17)}
        animate={active && !reduced ? { rotate: [0, 120, 0] } : { rotate: 0 }}
        transition={rearSpinTransition}
      />
    </IconSvg>
  );
}

/* 53. Droplet — DropletIcon */
export function DropletIcon({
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
        d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 54. DropletOff — DropletOffIcon */
export function DropletOffIcon({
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
        animate={{ opacity: active ? 0.78 : 1 }}
        transition={easeOut}
      >
        <path d="M18.715 13.186C18.29 11.858 17.384 10.607 16 9.5c-2-1.6-3.5-4-4-6.5a10.7 10.7 0 0 1-.884 2.586" />
        <path d="M8.795 8.797A11 11 0 0 1 8 9.5C6 11.1 5 13 5 15a7 7 0 0 0 13.222 3.208" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 55. Droplets — DropletsIcon */
export function DropletsIcon({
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
        d="M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"
        initial={false}
        style={pivot(15, 20)}
        animate={active && !reduced ? { scaleY: [1, 1.08, 0.96, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.4, 0.75, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M7 16.3c2.2 0 4-1.83 4-4.05c0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05"
        initial={false}
        animate={active && !reduced ? { y: [0, 2.2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.08, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 56. Drum — DrumIcon */
export function DrumIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M7 13.4v7.9M12 14v8M17 13.4v7.9M2 9v8a10 5 0 0 0 20 0V9" />
      <motion.ellipse
        cx="12"
        cy="9"
        rx="10"
        ry="5"
        initial={false}
        style={pivot(12, 9)}
        animate={active && !reduced ? { scaleY: [1, 0.86, 1.04, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 0.75, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M2 2l8 8"
        initial={false}
        style={pivot(2, 2)}
        animate={active && !reduced ? { rotate: [0, -14, 6, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.3, 0.6, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M22 2l-8 8"
        initial={false}
        style={pivot(22, 2)}
        animate={active && !reduced ? { rotate: [0, 14, -6, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.12, times: [0, 0.3, 0.6, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 57. Drumstick — DrumstickIcon */
export function DrumstickIcon({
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
        style={pivot(6, 18)}
        animate={active && !reduced ? { rotate: [0, -15, 4, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.42, 0.76, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M15.4 15.63a7.875 6 135 1 1 6.23-6.23a4.5 3.43 135 0 0-6.23 6.23" />
        <path d="M8.29 12.71l-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59" />
      </motion.g>
    </IconSvg>
  );
}

/* 58. Dumbbell — DumbbellIcon */
export function DumbbellIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M9.6 14.4l4.8-4.8" />
      <motion.g
        initial={false}
        style={pivot(14.4, 9.6)}
        animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z" />
        <path d="M20.1 3.9l1.4-1.4" />
      </motion.g>
      <motion.g
        initial={false}
        style={pivot(9.6, 14.4)}
        animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.08, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z" />
        <path d="M2.5 21.5l1.4-1.4" />
      </motion.g>
    </IconSvg>
  );
}

/* 59. Ear — EarIcon */
export function EarIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0" />
      <motion.path
        d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"
        initial={false}
        style={pivot(12.5, 10.5)}
        animate={
          active && !reduced
            ? { pathLength: [0.25, 1], scale: [1, 1.08, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.55, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 60. EarOff — EarOffIcon */
export function EarOffIcon({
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
        animate={{ opacity: active ? 0.78 : 1 }}
        transition={easeOut}
      >
        <path d="M6 18.5a3.5 3.5 0 1 0 7 0c0-1.57.92-2.52 2.04-3.46M6 8.5c0-.75.13-1.47.36-2.14M8.8 3.15A6.5 6.5 0 0 1 19 8.5c0 1.63-.44 2.81-1.09 3.76" />
        <path d="M12.5 6A2.5 2.5 0 0 1 15 8.5M10 13a2 2 0 0 0 1.82-1.18" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 61. Earbuds — EarbudsIcon */
export function EarbudsIcon({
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
        d="M6 3a4 4 0 0 1 4 4v12a2 2 0 0 1-4 0v-8a5 5 0 0 1-3.75-1.693A1 1 0 0 1 2 8.646V5.354a1 1 0 0 1 .25-.661A5 5 0 0 1 6 3"
        initial={false}
        style={pivot(6, 11)}
        animate={active && !reduced ? { y: [0, -2, 0], rotate: [0, -6, 0] } : { y: 0, rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M18 3a4 4 90 0 0-4 4v12a2 2 90 0 0 4 0v-8a5 5 90 0 0 3.75-1.693a1 1 90 0 0 .25-.661V5.354a1 1 90 0 0-.25-.661A5 5 90 0 0 18 3"
        initial={false}
        style={pivot(18, 11)}
        animate={active && !reduced ? { y: [0, -2, 0], rotate: [0, 6, 0] } : { y: 0, rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.14, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 62. EarbudsOff — EarbudsOffIcon */
export function EarbudsOffIcon({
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
        animate={{ opacity: active ? 0.78 : 1 }}
        transition={easeOut}
      >
        <path d="M10 10v9a2 2 0 0 1-4 0v-8a5 5 0 0 1-3.75-1.693A1 1 0 0 1 2 8.646V5.354a1 1 0 0 1 .25-.661a5 5 0 0 1 1.359-1.084M14 14v5a2 2 90 0 0 4 0v-1m0-5.657V11a5 5 90 0 0 3.75-1.693a1 1 90 0 0 .25-.661V5.354a1 1 90 0 0-.25-.661A5 5 90 0 0 18 3a4 4 90 0 0-4 4v1.343" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 63. Earth — EarthIcon */
export function EarthIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const clipId = useId();
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <defs>
        <clipPath id={clipId}>
          <circle cx="12" cy="12" r="10" />
        </clipPath>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g clipPath={`url(#${clipId})`}>
        <motion.path
          d="M21.54 15H17a2 2 0 0 0-2 2v4.54M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"
          initial={false}
          style={pivot(12, 12)}
          animate={active && !reduced ? { rotate: [0, 24, 0] } : { rotate: 0 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_IN_OUT_CURVE }
          }
        />
      </g>
    </IconSvg>
  );
}

/* 64. EarthLock — EarthLockIcon */
export function EarthLockIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M7 3.34V5a3 3 0 0 0 3 3m1 13.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05m19.49 4H17a2 2 0 0 0-2 2v4.54" />
      <path d="M12 2a10 10 0 1 0 9.54 13" />
      <motion.path
        d="M20 6V4a2 2 0 1 0-4 0v2"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.rect
        width="8"
        height="5"
        x="14"
        y="6"
        rx="1"
        initial={false}
        style={pivot(18, 8.5)}
        animate={active && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.1, times: [0, 0.5, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 65. Egg — EggIcon */
export function EggIcon({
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
        d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 66. EggCrack — EggCrackIcon */
export function EggCrackIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12" />
      <motion.path
        d="M12 2l-.902 2.707a.5.5 0 0 0 .121.512l1.928 1.927a.5.5 0 0 1 0 .707l-2.293 2.293a.5.5 0 0 0 0 .707L12 12"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 67. EggFried — EggFriedIcon */
export function EggFriedIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M3 8c0-3.5 2.5-6 6.5-6c5 0 4.83 3 7.5 5s5 2 5 6c0 4.5-2.5 6.5-7 6.5c-2.5 0-2.5 2.5-6 2.5s-7-2-7-5.5c0-3 1.5-3 1.5-5C3.5 10 3 9 3 8" />
      <motion.circle
        cx="11.5"
        cy="12.5"
        r="3.5"
        initial={false}
        style={pivot(11.5, 12.5)}
        animate={active && !reduced ? { scale: [1, 1.14, 0.96, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.4, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 68. EggOff — EggOffIcon */
export function EggOffIcon({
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
        animate={{ opacity: active ? 0.78 : 1 }}
        transition={easeOut}
      >
        <path d="M20 14.347V14c0-6-4-12-8-12c-1.078 0-2.157.436-3.157 1.19" />
        <path d="M6.206 6.21C4.871 8.4 4 11.2 4 14a8 8 0 0 0 14.568 4.568" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 69. EighthNote — EighthNoteIcon */
export function EighthNoteIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="9" cy="18" r="4" />
      <motion.path
        d="M19 6l-5.2-3.9a.5.5 0 0 0-.8.4V18"
        initial={false}
        style={pivot(9, 18)}
        animate={active && !reduced ? { rotate: [0, -12, 5, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.4, 0.75, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 70. Eject — EjectIcon */
export function EjectIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="18" height="4" x="3" y="17" rx="1" />
      <motion.path
        d="M4 13a1 1 0 0 1-.72-1.695l7.257-7.668a2 2 0 0 1 2.926 0l7.256 7.668A1 1 0 0 1 20 13z"
        initial={false}
        animate={active && !reduced ? { y: [0, -2.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 71. Elevator — ElevatorIcon */
export function ElevatorIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 19h14M4 19V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v12M9 5v14" />
      <motion.path
        d="M18 10l2-2l2 2"
        initial={false}
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M18 14l2 2l2-2"
        initial={false}
        animate={active && !reduced ? { y: [0, 2, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.12, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 72. EmiratiDirham — EmiratiDirhamIcon */
export function EmiratiDirhamIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M11 4a8 8 0 0 1 0 16H6.406A.4.4 0 0 1 6 19.594V4.406A.4.4 0 0 1 6.406 4z" />
      <motion.path
        d="M4 10h17"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.8, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M4 14h17"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: baseSec * 0.14, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 73. Engine — EngineIcon */
export function EngineIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M6 16a2 2 0 0 0 2 2h1a2 2 0 0 1 1.6.8l.3.4a2 2 0 0 0 1.6.8h2.264a2 2 0 0 0 1.789-1.106l1.67-3.341a1 1 0 0 1 .895-.553H21a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-3.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 7h-4a1 1 0 0 0-.8.4l-.9 1.2a1 1 0 0 1-.8.4H7a1 1 0 0 0-1 1z" />
      <motion.path
        d="M13 3v4"
        initial={false}
        style={pivot(13, 7)}
        animate={active && !reduced ? { scaleY: [1, 0.6, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M10 3h6"
        initial={false}
        animate={active && !reduced ? { y: [0, 1.6, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M2 13h4"
        initial={false}
        style={pivot(6, 13)}
        animate={active && !reduced ? { scaleX: [1, 0.6, 1] } : { scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.16, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M2 10v6"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, delay: baseSec * 0.16, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 74. Equal — EqualIcon */
export function EqualIcon({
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
        d="M5 9h14"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.8, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M5 15h14"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: baseSec * 0.14, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 75. EqualApproximately — EqualApproximatelyIcon */
export function EqualApproximatelyIcon({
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
        d="M5 9a6.5 6.5 0 0 1 7 0a6.5 6.5 0 0 0 7 0"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced ? INSTANT : { duration: baseSec * 0.8, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M5 15a6.5 6.5 0 0 1 7 0a6.5 6.5 0 0 0 7 0"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, delay: baseSec * 0.14, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 76. EqualApproximatelyNot — EqualApproximatelyNotIcon */
export function EqualApproximatelyNotIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M5 9a6.5 6.5 0 0 1 7 0a6.5 6.5 0 0 0 7 0"
        initial={false}
        animate={active && !reduced ? { opacity: 0.72 } : { opacity: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M5 15a6.5 6.5 0 0 1 7 0a6.5 6.5 0 0 0 7 0"
        initial={false}
        animate={active && !reduced ? { opacity: 0.72 } : { opacity: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M19 5L5 19"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 77. EqualNot — EqualNotIcon */
export function EqualNotIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M5 9h14"
        initial={false}
        animate={active && !reduced ? { opacity: 0.72 } : { opacity: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M5 15h14"
        initial={false}
        animate={active && !reduced ? { opacity: 0.72 } : { opacity: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M19 5L5 19"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 78. EthernetPort — EthernetPortIcon */
export function EthernetPortIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const pins = [
    { d: "M6 8v1", x: 6, delay: 0 },
    { d: "M10 8v1", x: 10, delay: baseSec * 0.06 },
    { d: "M14 8v1", x: 14, delay: baseSec * 0.12 },
    { d: "M18 8v1", x: 18, delay: baseSec * 0.18 },
  ];
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M19 17a2 2 0 0 0-1.765 1.059l-.47.882A2 2 0 0 1 15 20H9a2 2 0 0 1-1.765-1.059l-.47-.882A2 2 0 0 0 5 17H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2z" />
      {pins.map((pin) => (
        <motion.path
          key={pin.x}
          d={pin.d}
          initial={false}
          style={pivot(pin.x, 8)}
          animate={
            active && !reduced
              ? { scaleY: [1, 1.8, 1], y: [0, 0.8, 0] }
              : { scaleY: 1, y: 0 }
          }
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.72,
                  delay: active ? pin.delay : 0,
                  times: [0, 0.45, 1],
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      ))}
    </IconSvg>
  );
}

/* 79. EvCharger — EvChargerIcon */
export function EvChargerIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16" />
      <path d="M2 21h13" />
      <path d="M3 7h11" />
      <motion.path
        d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"
        initial={false}
        style={pivot(14, 13)}
        animate={
          active && !reduced
            ? { rotate: [0, -6, 0], x: [0, 0.8, 0] }
            : { rotate: 0, x: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M9 11l-2 3h3l-2 3"
        initial={false}
        style={pivot(8.5, 14)}
        animate={
          active && !reduced
            ? { pathLength: [0.2, 1], scale: [1, 1.12, 1] }
            : { pathLength: 1, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.85,
                delay: active ? baseSec * 0.08 : 0,
                times: [0, 0.5, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 80. ExclamationMark — ExclamationMarkIcon */
export function ExclamationMarkIcon({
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
        d="M12 15V4"
        initial={false}
        style={pivot(12, 15)}
        animate={
          active && !reduced
            ? { y: [0, -2, 0], pathLength: [0.25, 1] }
            : { y: 0, pathLength: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.88, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 20h.01"
        initial={false}
        style={pivot(12, 20)}
        animate={active && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.78,
                delay: active ? baseSec * 0.08 : 0,
                times: [0, 0.45, 1],
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 81. EyeClosed — EyeClosedIcon */
export function EyeClosedIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const lashes = [
    { d: "M4 15l1.726-2.05", x: 5.73, y: 12.95, delay: 0 },
    { d: "M9 18l.722-3.25", x: 9.72, y: 14.75, delay: baseSec * 0.05 },
    { d: "M15 18l-.722-3.25", x: 14.28, y: 14.75, delay: baseSec * 0.1 },
    { d: "M20 15l-1.726-2.05", x: 18.27, y: 12.95, delay: baseSec * 0.15 },
  ];
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M2 8a10.645 10.645 0 0 0 20 0"
        initial={false}
        style={pivot(12, 8)}
        animate={
          active && !reduced
            ? { y: [0, 1.2, 0], scaleY: [1, 1.14, 1] }
            : { y: 0, scaleY: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      {lashes.map((lash) => (
        <motion.path
          key={lash.d}
          d={lash.d}
          initial={false}
          style={pivot(lash.x, lash.y)}
          animate={
            active && !reduced
              ? { y: [0, 1.4, 0], scaleY: [1, 1.1, 1] }
              : { y: 0, scaleY: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.85,
                  delay: active ? lash.delay : 0,
                  times: [0, 0.48, 1],
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      ))}
    </IconSvg>
  );
}

/* 82. EyeDashed — EyeDashedIcon */
export function EyeDashedIcon({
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
        d="M13.054 18.946a11 11 0 0 1-2.11 0m2.11-13.892a11 11 0 0 0-2.11-.001m6.128 1.221a11 11 0 0 1 1.753 1.173m0 9.105a11 11 0 0 1-1.753 1.174M2.514 13.303a11 11 0 0 1-.452-.954a1 1 0 0 1 0-.697a11 11 0 0 1 .45-.955m18.973 0a11 11 0 0 1 .453.955a1 1 0 0 1 0 .697a11 11 0 0 1-.453.954M5.173 7.448a11 11 0 0 1 1.753-1.174m0 11.452a11 11 0 0 1-1.753-1.174"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scaleY: [1, 0.34, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.circle
        cx="12"
        cy="12"
        r="3"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scaleY: [1, 0.22, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 83. FaceAngry — FaceAngryIcon */
export function FaceAngryIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M7 10a5 5 0 0 1 3 1"
        initial={false}
        style={pivot(10, 11)}
        animate={active && !reduced ? { rotate: 10, y: 0.7 } : { rotate: 0, y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M17 10a5 5 0 0 0-3 1"
        initial={false}
        style={pivot(14, 11)}
        animate={active && !reduced ? { rotate: -10, y: 0.7 } : { rotate: 0, y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M9 12v-1.584"
        initial={false}
        animate={active && !reduced ? { y: 0.5 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M15 12v-1.584"
        initial={false}
        animate={active && !reduced ? { y: 0.5 } : { y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M9 17a5 5 0 0 1 6.001 0"
        initial={false}
        style={pivot(12, 17)}
        animate={active && !reduced ? { scaleX: 0.9, y: -0.6 } : { scaleX: 1, y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 84. FaceExpressionless — FaceExpressionlessIcon */
export function FaceExpressionlessIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M8 10h2"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.4, -0.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M14 10h2"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.4, -0.6, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M8 16h8"
        initial={false}
        style={pivot(12, 16)}
        animate={active && !reduced ? { scaleX: [1, 0.88, 1] } : { scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 85. FaceNeutral — FaceNeutralIcon */
export function FaceNeutralIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M9 10V9"
        initial={false}
        style={pivot(9, 9.5)}
        animate={active && !reduced ? { scaleY: [1, 0.15, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M15 10V9"
        initial={false}
        style={pivot(15, 9.5)}
        animate={active && !reduced ? { scaleY: [1, 0.15, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M8 16h8"
        initial={false}
        style={pivot(12, 16)}
        animate={active && !reduced ? { scaleX: [1, 0.92, 1] } : { scaleX: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 86. FaceSlightlyFrowning — FaceSlightlyFrowningIcon */
export function FaceSlightlyFrowningIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M9 10V9"
        initial={false}
        style={pivot(9, 9.5)}
        animate={active && !reduced ? { y: 0.8, scaleY: [1, 0.3, 1] } : { y: 0, scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M15 10V9"
        initial={false}
        style={pivot(15, 9.5)}
        animate={active && !reduced ? { y: 0.8, scaleY: [1, 0.3, 1] } : { y: 0, scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M9 16a5 5 0 0 1 6 0"
        initial={false}
        style={pivot(12, 16)}
        animate={active && !reduced ? { y: 1, scaleY: 1.15 } : { y: 0, scaleY: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 87. FaceSlightlySmilingPlus — FaceSlightlySmilingPlusIcon */
export function FaceSlightlySmilingPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M13.267 2.08a10 10 0 1 0 8.653 8.653" />
      <motion.path
        d="M9 10V9"
        initial={false}
        style={pivot(9, 9.5)}
        animate={active && !reduced ? { y: -0.4, scaleY: [1, 0.3, 1] } : { y: 0, scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.9, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M15 10V9"
        initial={false}
        style={pivot(15, 9.5)}
        animate={active && !reduced ? { y: -0.4, scaleY: [1, 0.3, 1] } : { y: 0, scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.9, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.path
        d="M16.472 15a6 6 0 0 1-8.943 0"
        initial={false}
        style={pivot(12, 15)}
        animate={active && !reduced ? { scale: 1.07, y: -0.3 } : { scale: 1, y: 0 }}
        transition={easeOut}
      />
      <motion.g
        initial={false}
        style={pivot(19, 5)}
        animate={
          active && !reduced
            ? { rotate: 90, scale: [1, 1.12, 1] }
            : { rotate: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      >
        <path d="M16 5h6" />
        <path d="M19 2v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 88. Factory — FactoryIcon */
export function FactoryIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const windows = [
    { d: "M8 16h.01", x: 8, delay: 0 },
    { d: "M12 16h.01", x: 12, delay: baseSec * 0.09 },
    { d: "M16 16h.01", x: 16, delay: baseSec * 0.18 },
  ];
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z" />
      {windows.map((win) => (
        <motion.path
          key={win.x}
          d={win.d}
          initial={false}
          style={pivot(win.x, 16)}
          animate={
            active && !reduced
              ? { y: [0, -1.2, 0], scale: [1, 1.35, 1] }
              : { y: 0, scale: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.72,
                  delay: active ? win.delay : 0,
                  times: [0, 0.45, 1],
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      ))}
    </IconSvg>
  );
}

/* 89. Fan — FanIcon */
export function FanIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 12v.01" />
      <motion.path
        d="M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618z"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 90 } : { rotate: 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 90. Faucet — FaucetIcon */
export function FaucetIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12 8v3" />
      <path d="M18 17v-4.006" />
      <path d="M22 11v8" />
      <path d="M22 12h-3a1 1 0 0 0-1 .994h-2.539a4 4 0 0 0-6.915-.012L7 13a5 5 0 0 0-5 5v1a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-1a1 1 0 0 1 .995-1l1.552.018a4 4 0 0 0 6.907 0L18 17a1 1 0 0 0 1 1h3" />
      <motion.g
        initial={false}
        style={pivot(12, 6)}
        animate={active && !reduced ? { rotate: -14 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M10.083 5.428L5.57 4.083a2 2 0 1 0 .001 3.834l4.512-1.345" />
        <path d="M13.917 5.428l4.511-1.345a2 2 0 1 1 0 3.834l-4.51-1.345" />
        <circle cx="12" cy="6" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 91. Feather — FeatherIcon */
export function FeatherIcon({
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
        style={pivot(2, 22)}
        animate={
          active && !reduced
            ? { rotate: [0, -9, 3, 0], x: [0, 1.4, 0] }
            : { rotate: 0, x: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.42, 0.74, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z" />
        <path d="M16 8L2 22" />
        <path d="M17.488 15H9" />
      </motion.g>
    </IconSvg>
  );
}

/* 92. FerrisWheel — FerrisWheelIcon */
export function FerrisWheelIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="12" r="2" />
      <path d="M9 22l3-8l3 8" />
      <path d="M8 22h8" />
      <path d="M18 18.7a9 9 0 1 0-12 0" />
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 60 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M12 2v4M6.8 15l-3.5 2M20.7 7l-3.5 2M6.8 9L3.3 7M20.7 17l-3.5-2" />
      </motion.g>
    </IconSvg>
  );
}

/* 93. FileArchive — FileArchiveIcon */
export function FileArchiveIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const teeth = [
    { d: "M8 18v-2", y: 17, delay: 0 },
    { d: "M8 12v-1", y: 11.5, delay: baseSec * 0.08 },
    { d: "M8 7V6", y: 6.5, delay: baseSec * 0.16 },
  ];
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M13.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v11.5" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      {teeth.map((tooth) => (
        <motion.path
          key={tooth.y}
          d={tooth.d}
          initial={false}
          style={pivot(8, tooth.y)}
          animate={
            active && !reduced
              ? { scaleY: [1, 1.35, 1] }
              : { scaleY: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.72,
                  delay: active ? tooth.delay : 0,
                  times: [0, 0.45, 1],
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      ))}
      <motion.circle
        cx="8"
        cy="20"
        r="2"
        initial={false}
        style={pivot(8, 20)}
        animate={
          active && !reduced
            ? { y: [0, -2.2, 0] }
            : { y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 94. FileAxis3d — FileAxis3dIcon */
export function FileAxis3dIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M8 10v8h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={quick}
      />
      <motion.path
        d="M8 18l4-4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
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

/* 95. FileBadge — FileBadgeIcon */
export function FileBadgeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M13 22h5a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.3" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M7.69 16.479l1.29 4.88a.5.5 0 0 1-.698.591l-1.843-.849a1 1 0 0 0-.879.001l-1.846.85a.5.5 0 0 1-.692-.593l1.29-4.88"
        initial={false}
        style={pivot(6, 14)}
        animate={active && !reduced ? { rotate: [0, -8, 4, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.circle
        cx="6"
        cy="14"
        r="3"
        initial={false}
        style={pivot(6, 14)}
        animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.8, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 96. FileBox — FileBoxIcon */
export function FileBoxIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, quick, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M14.692 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.804" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.g
        initial={false}
        style={pivot(7, 16.5)}
        animate={
          active && !reduced
            ? { scale: [1, 1.09, 1], y: [0, -1.2, 0] }
            : { scale: 1, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.88, times: [0, 0.45, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M2.995 13.014A2 2 0 0 0 2 14.744v3.516a2 2 0 0 0 .996 1.73l3 1.74a2 2 0 0 0 2.008 0l3-1.74A2 2 0 0 0 12 18.26v-3.517a2 2 0 0 0-.995-1.73l-3-1.742a2 2 0 0 0-1.892-.064z" />
        <motion.path
          d="M2.264 13.752L7 16.5l4.737-2.748"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
          transition={quick}
        />
        <motion.path
          d="M7 16.5V22"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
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

/* 97. FileBraces — FileBracesIcon */
export function FileBracesIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1a1 1 0 0 1 1 1v1a1 1 0 0 0 1 1"
        initial={false}
        animate={active && !reduced ? { x: -1.3 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1a1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1"
        initial={false}
        animate={active && !reduced ? { x: 1.3 } : { x: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 98. FileBracesCorner — FileBracesCornerIcon */
export function FileBracesCornerIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M14 22h4a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v6" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M5 14a1 1 0 0 0-1 1v2a1 1 0 0 1-1 1a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1"
        initial={false}
        animate={active && !reduced ? { x: -1.2 } : { x: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M9 22a1 1 0 0 0 1-1v-2a1 1 0 0 1 1-1a1 1 0 0 1-1-1v-2a1 1 0 0 0-1-1"
        initial={false}
        animate={active && !reduced ? { x: 1.2 } : { x: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 99. FileChartColumnIncreasing — FileChartColumnIncreasingIcon */
export function FileChartColumnIncreasingIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const bars = [
    { d: "M8 18v-2", x: 8, delay: 0 },
    { d: "M12 18v-4", x: 12, delay: baseSec * 0.08 },
    { d: "M16 18v-6", x: 16, delay: baseSec * 0.16 },
  ];
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      {bars.map((bar) => (
        <motion.path
          key={bar.x}
          d={bar.d}
          initial={false}
          style={pivot(bar.x, 18)}
          animate={
            active && !reduced
              ? { scaleY: [0.25, 1.08, 1] }
              : { scaleY: 1 }
          }
          transition={
            reduced
              ? INSTANT
              : {
                  duration: baseSec * 0.78,
                  delay: active ? bar.delay : 0,
                  times: [0, 0.55, 1],
                  ease: EASE_OUT_CURVE,
                }
          }
        />
      ))}
    </IconSvg>
  );
}

/* 100. FileChartLine — FileChartLineIcon */
export function FileChartLineIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <motion.path
        d="M16 13l-3.5 3.5l-2-2L8 17"
        initial={false}
        animate={
          active && !reduced
            ? { pathLength: [0.15, 1], y: [0, -0.8, 0] }
            : { pathLength: 1, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.5, 1], ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

export const ANIMATED_BATCH_3F_ITEMS: AnimatedBatch3FItem[] = [
  { id: "crosshair", label: "Crosshair", componentName: "CrosshairIcon", motionSpec: "Crosshair ticks pinch inward", category: "Batch 3F", Icon: CrosshairIcon },
  { id: "cuboid", label: "Cuboid", componentName: "CuboidIcon", motionSpec: "3D interior edges trace", category: "Batch 3F", Icon: CuboidIcon },
  { id: "cup-soda", label: "Cup Soda", componentName: "CupSodaIcon", motionSpec: "Straw tilts, wave bobs", category: "Batch 3F", Icon: CupSodaIcon },
  { id: "currency", label: "Currency", componentName: "CurrencyIcon", motionSpec: "Four corner prongs flare outward", category: "Batch 3F", Icon: CurrencyIcon },
  { id: "cylinder", label: "Cylinder", componentName: "CylinderIcon", motionSpec: "Top cap tilts in perspective", category: "Batch 3F", Icon: CylinderIcon },
  { id: "dam", label: "Dam", componentName: "DamIcon", motionSpec: "Outflow waves surge sequentially", category: "Batch 3F", Icon: DamIcon },
  { id: "database-arrow-down", label: "Database Arrow Down", componentName: "DatabaseArrowDownIcon", motionSpec: "Corner arrow glides downward", category: "Batch 3F", Icon: DatabaseArrowDownIcon },
  { id: "database-arrow-up", label: "Database Arrow Up", componentName: "DatabaseArrowUpIcon", motionSpec: "Corner arrow glides upward", category: "Batch 3F", Icon: DatabaseArrowUpIcon },
  { id: "database-backup", label: "Database Backup", componentName: "DatabaseBackupIcon", motionSpec: "Backup arrow arc traces smoothly", category: "Batch 3F", Icon: DatabaseBackupIcon },
  { id: "database-check", label: "Database Check", componentName: "DatabaseCheckIcon", motionSpec: "Corner checkmark draws cleanly", category: "Batch 3F", Icon: DatabaseCheckIcon },
  { id: "database-minus", label: "Database Minus", componentName: "DatabaseMinusIcon", motionSpec: "Corner minus bar draws", category: "Batch 3F", Icon: DatabaseMinusIcon },
  { id: "database-plus", label: "Database Plus", componentName: "DatabasePlusIcon", motionSpec: "Corner plus strokes draw", category: "Batch 3F", Icon: DatabasePlusIcon },
  { id: "database-search", label: "Database Search", componentName: "DatabaseSearchIcon", motionSpec: "Corner magnifier sweeps", category: "Batch 3F", Icon: DatabaseSearchIcon },
  { id: "database-x", label: "Database X", componentName: "DatabaseXIcon", motionSpec: "Corner X strokes draw sequentially", category: "Batch 3F", Icon: DatabaseXIcon },
  { id: "database-zap", label: "Database Zap", componentName: "DatabaseZapIcon", motionSpec: "Corner lightning bolt traces", category: "Batch 3F", Icon: DatabaseZapIcon },
  { id: "decimals-arrow-left", label: "Decimals Arrow Left", componentName: "DecimalsArrowLeftIcon", motionSpec: "Digit and arrow shift left", category: "Batch 3F", Icon: DecimalsArrowLeftIcon },
  { id: "delete", label: "Delete", componentName: "DeleteIcon", motionSpec: "Inner X draws and nudges left", category: "Batch 3F", Icon: DeleteIcon },
  { id: "dessert", label: "Dessert", componentName: "DessertIcon", motionSpec: "Cherry hops onto frosting", category: "Batch 3F", Icon: DessertIcon },
  { id: "diagram-flow-horizontal", label: "Diagram Flow Horizontal", componentName: "DiagramFlowHorizontalIcon", motionSpec: "Branches trace to target nodes", category: "Batch 3F", Icon: DiagramFlowHorizontalIcon },
  { id: "diagram-flow-vertical", label: "Diagram Flow Vertical", componentName: "DiagramFlowVerticalIcon", motionSpec: "Branches trace downward to nodes", category: "Batch 3F", Icon: DiagramFlowVerticalIcon },
  { id: "diagram-sankey", label: "Diagram Sankey", componentName: "DiagramSankeyIcon", motionSpec: "Sankey flow ribbons trace", category: "Batch 3F", Icon: DiagramSankeyIcon },
  { id: "diameter", label: "Diameter", componentName: "DiameterIcon", motionSpec: "Diameter chord traces between nodes", category: "Batch 3F", Icon: DiameterIcon },
  { id: "diamond", label: "Diamond", componentName: "DiamondIcon", motionSpec: "Diamond perimeter traces smoothly", category: "Batch 3F", Icon: DiamondIcon },
  { id: "diamond-percent", label: "Diamond Percent", componentName: "DiamondPercentIcon", motionSpec: "Percent slash draws, dots pop", category: "Batch 3F", Icon: DiamondPercentIcon },
  { id: "diamond-plus", label: "Diamond Plus", componentName: "DiamondPlusIcon", motionSpec: "Inner plus turns 90° detent", category: "Batch 3F", Icon: DiamondPlusIcon },
  { id: "dice-1", label: "Dice 1", componentName: "Dice1Icon", motionSpec: "Die grounded; center pip pulses", category: "Batch 3F", Icon: Dice1Icon },
  { id: "dice-2", label: "Dice 2", componentName: "Dice2Icon", motionSpec: "Die grounded; 2 pips stagger", category: "Batch 3F", Icon: Dice2Icon },
  { id: "dice-3", label: "Dice 3", componentName: "Dice3Icon", motionSpec: "Die grounded; 3 pips cascade", category: "Batch 3F", Icon: Dice3Icon },
  { id: "dice-4", label: "Dice 4", componentName: "Dice4Icon", motionSpec: "Die grounded; 4 pips clockwise", category: "Batch 3F", Icon: Dice4Icon },
  { id: "dice-5", label: "Dice 5", componentName: "Dice5Icon", motionSpec: "Die grounded; 5 pips cascade", category: "Batch 3F", Icon: Dice5Icon },
  { id: "dices", label: "Dices", componentName: "DicesIcon", motionSpec: "Front die still; back die tumbles", category: "Batch 3F", Icon: DicesIcon },
  { id: "diff", label: "Diff", componentName: "DiffIcon", motionSpec: "Minus anchored; plus draws in", category: "Batch 3F", Icon: DiffIcon },
  { id: "disc", label: "Disc", componentName: "DiscIcon", motionSpec: "Rim traces; center spindle pulses", category: "Batch 3F", Icon: DiscIcon },
  { id: "disc-2", label: "Disc 2", componentName: "Disc2Icon", motionSpec: "Outer still; track traces around hub", category: "Batch 3F", Icon: Disc2Icon },
  { id: "disc-3", label: "Disc 3", componentName: "Disc3Icon", motionSpec: "Rim still; sheen arcs turn 120°", category: "Batch 3F", Icon: Disc3Icon },
  { id: "disc-album", label: "Disc Album", componentName: "DiscAlbumIcon", motionSpec: "Jacket still; disc ring traces", category: "Batch 3F", Icon: DiscAlbumIcon },
  { id: "display-port", label: "Display Port", componentName: "DisplayPortIcon", motionSpec: "Housing still; pin tongue traces", category: "Batch 3F", Icon: DisplayPortIcon },
  { id: "dna", label: "Dna", componentName: "DnaIcon", motionSpec: "Helix anchored; base rungs sequence", category: "Batch 3F", Icon: DnaIcon },
  { id: "dna-off", label: "Dna Off", componentName: "DnaOffIcon", motionSpec: "Helix dims; slash draws across", category: "Batch 3F", Icon: DnaOffIcon },
  { id: "dock", label: "Dock", componentName: "DockIcon", motionSpec: "Frame still; dock pill rises & widens", category: "Batch 3F", Icon: DockIcon },
  { id: "dog", label: "Dog", componentName: "DogIcon", motionSpec: "Ears tilt, eyes blink, nose sniffs", category: "Batch 3F", Icon: DogIcon },
  { id: "doghouse", label: "Doghouse", componentName: "DoghouseIcon", motionSpec: "Frame still; doorway draws in", category: "Batch 3F", Icon: DoghouseIcon },
  { id: "dome", label: "Dome", componentName: "DomeIcon", motionSpec: "Base still; cupola & door draw in", category: "Batch 3F", Icon: DomeIcon },
  { id: "donut", label: "Donut", componentName: "DonutIcon", motionSpec: "Center hole still; ring turns -18°", category: "Batch 3F", Icon: DonutIcon },
  { id: "door-closed-cog", label: "Door Closed Cog", componentName: "DoorClosedCogIcon", motionSpec: "Door still; corner cog turns 45°", category: "Batch 3F", Icon: DoorClosedCogIcon },
  { id: "door-closed-locked", label: "Door Closed Locked", componentName: "DoorClosedLockedIcon", motionSpec: "Door still; padlock shackle latches", category: "Batch 3F", Icon: DoorClosedLockedIcon },
  { id: "door-closed-package", label: "Door Closed Package", componentName: "DoorClosedPackageIcon", motionSpec: "Door still; doorstep parcel drops in", category: "Batch 3F", Icon: DoorClosedPackageIcon },
  { id: "door-stairwell", label: "Door Stairwell", componentName: "DoorStairwellIcon", motionSpec: "Frame still; stairs ascend in steps", category: "Batch 3F", Icon: DoorStairwellIcon },
  { id: "dot", label: "Dot", componentName: "DotIcon", motionSpec: "Center dot pulses cleanly", category: "Batch 3F", Icon: DotIcon },
  { id: "drafting-compass", label: "Drafting Compass", componentName: "DraftingCompassIcon", motionSpec: "Crown pinned; legs open & arc draws", category: "Batch 3F", Icon: DraftingCompassIcon },
  { id: "drill", label: "Drill", componentName: "DrillIcon", motionSpec: "Chuck spins as bit thrusts +1.8px", category: "Batch 3F", Icon: DrillIcon },
  { id: "drone", label: "Drone", componentName: "DroneIcon", motionSpec: "Rotors counter-spin ±120° on hubs", category: "Batch 3F", Icon: DroneIcon },
  { id: "droplet", label: "Droplet", componentName: "DropletIcon", motionSpec: "Droplet contour draws cleanly", category: "Batch 3F", Icon: DropletIcon },
  { id: "droplet-off", label: "Droplet Off", componentName: "DropletOffIcon", motionSpec: "Slash draws as droplet dims", category: "Batch 3F", Icon: DropletOffIcon },
  { id: "droplets", label: "Droplets", componentName: "DropletsIcon", motionSpec: "Small drop drips beside swelling drop", category: "Batch 3F", Icon: DropletsIcon },
  { id: "drum", label: "Drum", componentName: "DrumIcon", motionSpec: "Sticks strike alternately on drumhead", category: "Batch 3F", Icon: DrumIcon },
  { id: "drumstick", label: "Drumstick", componentName: "DrumstickIcon", motionSpec: "Swings -15° from bone knuckle", category: "Batch 3F", Icon: DrumstickIcon },
  { id: "dumbbell", label: "Dumbbell", componentName: "DumbbellIcon", motionSpec: "Weight plates flex outward on bar", category: "Batch 3F", Icon: DumbbellIcon },
  { id: "ear", label: "Ear", componentName: "EarIcon", motionSpec: "Inner canal traces and pulses", category: "Batch 3F", Icon: EarIcon },
  { id: "ear-off", label: "Ear Off", componentName: "EarOffIcon", motionSpec: "Slash draws as ear dims", category: "Batch 3F", Icon: EarOffIcon },
  { id: "earbuds", label: "Earbuds", componentName: "EarbudsIcon", motionSpec: "Buds lift and tilt in stereo", category: "Batch 3F", Icon: EarbudsIcon },
  { id: "earbuds-off", label: "Earbuds Off", componentName: "EarbudsOffIcon", motionSpec: "Slash draws as earbuds dim", category: "Batch 3F", Icon: EarbudsOffIcon },
  { id: "earth", label: "Earth", componentName: "EarthIcon", motionSpec: "Landmasses turn 24° inside globe", category: "Batch 3F", Icon: EarthIcon },
  { id: "earth-lock", label: "Earth Lock", componentName: "EarthLockIcon", motionSpec: "Corner lock shackle latches on body", category: "Batch 3F", Icon: EarthLockIcon },
  { id: "egg", label: "Egg", componentName: "EggIcon", motionSpec: "Shell contour draws cleanly", category: "Batch 3F", Icon: EggIcon },
  { id: "egg-crack", label: "Egg Crack", componentName: "EggCrackIcon", motionSpec: "Fracture line draws down shell", category: "Batch 3F", Icon: EggCrackIcon },
  { id: "egg-fried", label: "Egg Fried", componentName: "EggFriedIcon", motionSpec: "Yolk pulses softly inside white", category: "Batch 3F", Icon: EggFriedIcon },
  { id: "egg-off", label: "Egg Off", componentName: "EggOffIcon", motionSpec: "Slash draws as shell dims", category: "Batch 3F", Icon: EggOffIcon },
  { id: "eighth-note", label: "Eighth Note", componentName: "EighthNoteIcon", motionSpec: "Stem sways -12° around notehead", category: "Batch 3F", Icon: EighthNoteIcon },
  { id: "eject", label: "Eject", componentName: "EjectIcon", motionSpec: "Triangle ejects -2.6px above tray", category: "Batch 3F", Icon: EjectIcon },
  { id: "elevator", label: "Elevator", componentName: "ElevatorIcon", motionSpec: "Up/down chevrons travel ±2px", category: "Batch 3F", Icon: ElevatorIcon },
  { id: "emirati-dirham", label: "Emirati Dirham", componentName: "EmiratiDirhamIcon", motionSpec: "Currency bars draw staggered", category: "Batch 3F", Icon: EmiratiDirhamIcon },
  { id: "engine", label: "Engine", componentName: "EngineIcon", motionSpec: "Top and side pistons stroke in cycle", category: "Batch 3F", Icon: EngineIcon },
  { id: "equal", label: "Equal", componentName: "EqualIcon", motionSpec: "Parallel bars draw staggered", category: "Batch 3F", Icon: EqualIcon },
  { id: "equal-approximately", label: "Equal Approximately", componentName: "EqualApproximatelyIcon", motionSpec: "Wavy bars draw staggered", category: "Batch 3F", Icon: EqualApproximatelyIcon },
  { id: "equal-approximately-not", label: "Equal Approximately Not", componentName: "EqualApproximatelyNotIcon", motionSpec: "Slash draws across dimmed waves", category: "Batch 3F", Icon: EqualApproximatelyNotIcon },
  { id: "equal-not", label: "Equal Not", componentName: "EqualNotIcon", motionSpec: "Slash draws across dimmed bars", category: "Batch 3F", Icon: EqualNotIcon },
  { id: "ethernet-port", label: "Ethernet Port", componentName: "EthernetPortIcon", motionSpec: "Contact pins seat staggered", category: "Batch 3F", Icon: EthernetPortIcon },
  { id: "ev-charger", label: "Ev Charger", componentName: "EvChargerIcon", motionSpec: "Bolt charges as cable flexes", category: "Batch 3F", Icon: EvChargerIcon },
  { id: "exclamation-mark", label: "Exclamation Mark", componentName: "ExclamationMarkIcon", motionSpec: "Stem lifts as dot pulses", category: "Batch 3F", Icon: ExclamationMarkIcon },
  { id: "eye-closed", label: "Eye Closed", componentName: "EyeClosedIcon", motionSpec: "Lid squeezes as lashes flutter", category: "Batch 3F", Icon: EyeClosedIcon },
  { id: "eye-dashed", label: "Eye Dashed", componentName: "EyeDashedIcon", motionSpec: "Dashed lid and iris blink", category: "Batch 3F", Icon: EyeDashedIcon },
  { id: "face-angry", label: "Face Angry", componentName: "FaceAngryIcon", motionSpec: "Brows furrow as frown tightens", category: "Batch 3F", Icon: FaceAngryIcon },
  { id: "face-expressionless", label: "Face Expressionless", componentName: "FaceExpressionlessIcon", motionSpec: "Eyes glance sideways deadpan", category: "Batch 3F", Icon: FaceExpressionlessIcon },
  { id: "face-neutral", label: "Face Neutral", componentName: "FaceNeutralIcon", motionSpec: "Eyes blink calmly in frame", category: "Batch 3F", Icon: FaceNeutralIcon },
  { id: "face-slightly-frowning", label: "Face Slightly Frowning", componentName: "FaceSlightlyFrowningIcon", motionSpec: "Eyes droop as frown dips", category: "Batch 3F", Icon: FaceSlightlyFrowningIcon },
  { id: "face-slightly-smiling-plus", label: "Face Slightly Smiling Plus", componentName: "FaceSlightlySmilingPlusIcon", motionSpec: "Smile widens as corner plus turns", category: "Batch 3F", Icon: FaceSlightlySmilingPlusIcon },
  { id: "factory", label: "Factory", componentName: "FactoryIcon", motionSpec: "Floor windows pulse staggered", category: "Batch 3F", Icon: FactoryIcon },
  { id: "fan", label: "Fan", componentName: "FanIcon", motionSpec: "Blades turn 90° around axle", category: "Batch 3F", Icon: FanIcon },
  { id: "faucet", label: "Faucet", componentName: "FaucetIcon", motionSpec: "Top valve handle turns -14°", category: "Batch 3F", Icon: FaucetIcon },
  { id: "feather", label: "Feather", componentName: "FeatherIcon", motionSpec: "Quill sweeps from nib tip", category: "Batch 3F", Icon: FeatherIcon },
  { id: "ferris-wheel", label: "Ferris Wheel", componentName: "FerrisWheelIcon", motionSpec: "Spokes turn 60° inside rim", category: "Batch 3F", Icon: FerrisWheelIcon },
  { id: "file-archive", label: "File Archive", componentName: "FileArchiveIcon", motionSpec: "Zipper pull slides up track", category: "Batch 3F", Icon: FileArchiveIcon },
  { id: "file-axis-3d", label: "File Axis 3d", componentName: "FileAxis3dIcon", motionSpec: "3D axes draw from origin", category: "Batch 3F", Icon: FileAxis3dIcon },
  { id: "file-badge", label: "File Badge", componentName: "FileBadgeIcon", motionSpec: "Seal pulses as ribbon sways", category: "Batch 3F", Icon: FileBadgeIcon },
  { id: "file-box", label: "File Box", componentName: "FileBoxIcon", motionSpec: "Corner box pops as seams draw", category: "Batch 3F", Icon: FileBoxIcon },
  { id: "file-braces", label: "File Braces", componentName: "FileBracesIcon", motionSpec: "Braces expand outward ±1.3px", category: "Batch 3F", Icon: FileBracesIcon },
  { id: "file-braces-corner", label: "File Braces Corner", componentName: "FileBracesCornerIcon", motionSpec: "Corner braces separate ±1.2px", category: "Batch 3F", Icon: FileBracesCornerIcon },
  { id: "file-chart-column-increasing", label: "File Chart Column Increasing", componentName: "FileChartColumnIncreasingIcon", motionSpec: "Column bars rise staggered", category: "Batch 3F", Icon: FileChartColumnIncreasingIcon },
  { id: "file-chart-line", label: "File Chart Line", componentName: "FileChartLineIcon", motionSpec: "Trend sparkline draws across", category: "Batch 3F", Icon: FileChartLineIcon },
];
