"use client";

import { motion } from "framer-motion";
import { type ReactElement } from "react";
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

/* 1. Crosshair — CrosshairLu */
export function CrosshairIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 45 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="12" r="10"/>
        <path d="M22 12h-4M6 12H2m10-6V2m0 20v-4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 2. Cuboid — CuboidLu */
export function CuboidIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M10 22v-8M2.336 8.89L10 14l11.715-7.029"/>
        <path d="M22 14a2 2 0 0 1-.971 1.715l-10 6a2 2 0 0 1-2.138-.05l-6-4A2 2 0 0 1 2 16v-6a2 2 0 0 1 .971-1.715l10-6a2 2 0 0 1 2.138.05l6 4A2 2 0 0 1 22 8z"/>
      </motion.g>
    </IconSvg>
  );
}

/* 3. CupSoda — CupSodaLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, -11, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }}
      >
        <path d="m6 8l1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8M5 8h14"/>
        <path d="M7 15a6.47 6.47 0 0 1 5 0a6.47 6.47 0 0 0 5 0m-5-7l1-6h2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 4. Currency — CurrencyLu */
export function CurrencyIcon({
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
        <circle cx="12" cy="12" r="8"/>
        <path d="m3 3l3 3m15-3l-3 3M3 21l3-3m15 3l-3-3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 5. Cylinder — CylinderLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
        <path d="M3 5v14a9 3 0 0 0 18 0V5"/>
      </motion.g>
    </IconSvg>
  );
}

/* 6. Dam — DamLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M11 11.31c1.17.56 1.54 1.69 3.5 1.69c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1m-10.25 6c.35.5 1.45 1 2.75 1c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M2 10h4m-4 4h4m-4 4h4M2 6h4"/>
        <path d="M7 3a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1L10 4a1 1 0 0 0-1-1z"/>
      </motion.g>
    </IconSvg>
  );
}

/* 7. DatabaseArrowDown — DatabaseArrowDownLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 2.4, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="m16 19l3 3l3-3m-3-3v6m2-9.464V5M3 12a9 3 0 0 0 12.182 2.806"/>
        <path d="M3 5v14a9 3 0 0 0 10.318 2.968"/>
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 8. DatabaseArrowUp — DatabaseArrowUpLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2.4, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M19 22v-6m2-3.464V5m1 14l-3-3l-3 3M3 12a9 3 0 0 0 11.457 2.886"/>
        <path d="M3 5v14a9 3 0 0 0 10.318 2.968"/>
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 9. DatabaseBackup — DatabaseBackupLu */
export function DatabaseBackupIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
        <path d="M3 12a9 3 0 0 0 5 2.69M21 9.3V5"/>
        <path d="M3 5v14a9 3 0 0 0 6.47 2.88M12 12v4h4"/>
        <path d="M13 20a5 5 0 0 0 9-3a4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16"/>
      </motion.g>
    </IconSvg>
  );
}

/* 10. DatabaseCheck — DatabaseCheckLu */
export function DatabaseCheckIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="m16 19l2 2l4-4m-1-3.873V5M3 12a9 3 0 0 0 18 0"/>
        <path d="M3 5v14a9 3 0 0 0 10.318 2.968"/>
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 11. DatabaseMinus — DatabaseMinusLu */
export function DatabaseMinusIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M21 15V5m1 14h-6M3 12a9 3 0 0 0 18 0"/>
        <path d="M3 5v14a9 3 0 0 0 10.318 2.968"/>
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 12. DatabasePlus — DatabasePlusLu */
export function DatabasePlusIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M19 16v6m2-9.464V5m1 14h-6M3 12a9 3 0 0 0 12.182 2.806"/>
        <path d="M3 5v14a9 3 0 0 0 10.318 2.968"/>
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 13. DatabaseSearch — DatabaseSearchLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M21 11.693V5m1 17l-1.875-1.875M3 12a9 3 0 0 0 8.697 2.998"/>
        <path d="M3 5v14a9 3 0 0 0 9.28 2.999"/>
        <circle cx="18" cy="18" r="3"/>
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 14. DatabaseX — DatabaseXLu */
export function DatabaseXIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="m17 17l5 5m-2.677-8.256A9 3 0 0 0 21 12m0 1.127V5m1 12l-5 5M3 12a9 3 0 0 0 10.563 2.954"/>
        <path d="M3 5v14a9 3 0 0 0 10 2.981"/>
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 15. DatabaseZap — DatabaseZapLu */
export function DatabaseZapIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
        <path d="M3 5v14a9 3 0 0 0 12 2.84M21 5v3m0 4l-3 5h4l-3 5"/>
        <path d="M3 12a9 3 0 0 0 11.59 2.87"/>
      </motion.g>
    </IconSvg>
  );
}

/* 16. DecimalsArrowLeft — DecimalsArrowLeftLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, -2.2, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="m13 21l-3-3l3-3m7 3H10m-7-7h.01"/>
        <rect width="5" height="8" x="6" y="3" rx="2.5"/>
      </motion.g>
    </IconSvg>
  );
}

/* 17. Delete — DeleteLu */
export function DeleteIcon({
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
        animate={active && !reduced ? { x: [0, -2.2, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm2 4l6 6m0-6l-6 6"/>
      </motion.g>
    </IconSvg>
  );
}

/* 18. Dessert — DessertLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, -11, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }}
      >
        <path d="M10.162 3.167A10 10 0 0 0 2 13a2 2 0 0 0 4 0v-1a2 2 0 0 1 4 0v4a2 2 0 0 0 4 0v-4a2 2 0 0 1 4 0v1a2 2 0 0 0 4-.006a10 10 0 0 0-8.161-9.826"/>
        <path d="M20.804 14.869a9 9 0 0 1-17.608 0"/>
        <circle cx="12" cy="4" r="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 19. DiagramFlowHorizontal — DiagramFlowHorizontalLu */
export function DiagramFlowHorizontalIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M8 12h.5a3.5 3.5 0 0 1 3.5 3.5a3.5 3.5 0 0 0 3.5 3.5h.5m-7.5-7A3.5 3.5 0 0 0 12 8.5A3.5 3.5 0 0 1 15.5 5h.5"/>
        <rect width="6" height="6" x="16" y="16" rx="1"/>
        <rect width="6" height="6" x="16" y="2" rx="1"/>
        <rect width="6" height="6" x="2" y="9" rx="1"/>
      </motion.g>
    </IconSvg>
  );
}

/* 20. DiagramFlowVertical — DiagramFlowVerticalLu */
export function DiagramFlowVerticalIcon({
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
        animate={active && !reduced ? { y: [0, 2, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12 8.5a3.5 3.5 0 0 0 3.5 3.5a3.5 3.5 0 0 1 3.5 3.5v.5m-7-8v.5A3.5 3.5 0 0 1 8.5 12A3.5 3.5 0 0 0 5 15.5v.5"/>
        <rect width="6" height="6" x="16" y="16" rx="1"/>
        <rect width="6" height="6" x="2" y="16" rx="1"/>
        <rect width="6" height="6" x="9" y="2" rx="1"/>
      </motion.g>
    </IconSvg>
  );
}

/* 21. DiagramSankey — DiagramSankeyLu */
export function DiagramSankeyIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M21 12c-2.534 0-4.058-.492-5.093-1.08c-1.065-.606-1.823-1.425-2.736-2.52c-.85-1.02-1.97-2.472-3.557-3.557C7.914 3.68 5.814 3 3 3a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1c1.935 0 3.023.444 3.792.97c.881.602 1.512 1.4 2.537 2.63c.7.84 1.548 1.827 2.691 2.718"/>
        <path d="M3 16a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1c10 0 10-4 18-4a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1c-8 0-8 4-18 4M3 3h18a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-8.036"/>
      </motion.g>
    </IconSvg>
  );
}

/* 22. Diameter — DiameterLu */
export function DiameterIcon({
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
        cx="19" cy="19" r="2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
      <motion.circle
        cx="5" cy="5" r="2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
      <motion.path
        d="M6.48 3.66a10 10 0 0 1 13.86 13.86M6.41 6.41l11.18 11.18M3.66 6.48a10 10 0 0 0 13.86 13.86"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.12 }}
      />
    </IconSvg>
  );
}

/* 23. Diamond — DiamondLu */
export function DiamondIcon({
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
        <path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z"/>
      </motion.g>
    </IconSvg>
  );
}

/* 24. DiamondPercent — DiamondPercentLu */
export function DiamondPercentIcon({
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
        <path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Zm6.5-1.1h.01m5.29.3l-5 5m5.2.3h.01"/>
      </motion.g>
    </IconSvg>
  );
}

/* 25. DiamondPlus — DiamondPlusLu */
export function DiamondPlusIcon({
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
        <path d="M12 8v8m-9.3-5.7a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0zM8 12h8"/>
      </motion.g>
    </IconSvg>
  );
}

/* 26. Dice1 — Dice1Lu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
        <path d="M12 12h.01"/>
      </motion.g>
    </IconSvg>
  );
}

/* 27. Dice2 — Dice2Lu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
        <path d="M15 9h.01M9 15h.01"/>
      </motion.g>
    </IconSvg>
  );
}

/* 28. Dice3 — Dice3Lu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
        <path d="M16 8h.01M12 12h.01M8 16h.01"/>
      </motion.g>
    </IconSvg>
  );
}

/* 29. Dice4 — Dice4Lu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
        <path d="M16 8h.01M8 8h.01M8 16h.01M16 16h.01"/>
      </motion.g>
    </IconSvg>
  );
}

/* 30. Dice5 — Dice5Lu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
        <path d="M16 8h.01M8 8h.01M8 16h.01M16 16h.01M12 12h.01"/>
      </motion.g>
    </IconSvg>
  );
}

/* 31. Dices — DicesLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, 14, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }}
      >
        <rect width="12" height="12" x="2" y="10" rx="2" ry="2"/>
        <path d="m17.92 14l3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6M6 18h.01M10 14h.01M15 6h.01M18 9h.01"/>
      </motion.g>
    </IconSvg>
  );
}

/* 32. Diff — DiffLu */
export function DiffIcon({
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
        d="M12 3v14m-7-7h14M5 21h14"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 33. Disc — DiscLu */
export function DiscIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 120 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="12" r="10"/>
        <circle cx="12" cy="12" r="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 34. Disc2 — Disc2Lu */
export function Disc2Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 120 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="12" r="10"/>
        <circle cx="12" cy="12" r="4"/>
        <path d="M12 12h.01"/>
      </motion.g>
    </IconSvg>
  );
}

/* 35. Disc3 — Disc3Lu */
export function Disc3Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 120 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <circle cx="12" cy="12" r="10"/>
        <path d="M6 12c0-1.7.7-3.2 1.8-4.2"/>
        <circle cx="12" cy="12" r="2"/>
        <path d="M18 12c0 1.7-.7 3.2-1.8 4.2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 36. DiscAlbum — DiscAlbumLu */
export function DiscAlbumIcon({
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
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <circle cx="12" cy="12" r="5"/>
        <path d="M12 12h.01"/>
      </motion.g>
    </IconSvg>
  );
}

/* 37. DisplayPort — DisplayPortLu */
export function DisplayPortIcon({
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
        d="M2 12.167a2 2 0 0 0 .59 1.421m.118.118l1.588 1.588m.118.118a2 2 0 0 0 1.42.588M6 16h15a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v3m5 0h10"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 38. Dna — DnaLu */
export function DnaIcon({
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
        d="m10 16l1.5 1.5M14 8l-1.5-1.5M15 2c-1.798 1.998-2.518 3.995-2.807 5.993M16.5 10.5l1 1M17 6l-2.891-2.891M2 15c6.667-6 13.333 0 20-6m-2 0l.891.891M3.109 14.109L4 15m2.5-2.5l1 1M7 18l2.891 2.891M9 22c1.798-1.998 2.518-3.995 2.807-5.993"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 39. DnaOff — DnaOffLu */
export function DnaOffIcon({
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
        d="M15 2c-1.35 1.5-2.092 3-2.5 4.5L14 8m3-2l-2.891-2.891M2 15c3.333-3 6.667-3 10-3M2 2l20 20M20 9l.891.891M22 9c-1.5 1.35-3 2.092-4.5 2.5l-1-1M3.109 14.109L4 15m2.5-2.5l1 1M7 18l2.891 2.891M9 22c1.35-1.5 2.092-3 2.5-4.5L10 16"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 40. Dock — DockLu */
export function DockIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M2 8h20"/>
        <rect width="20" height="16" x="2" y="4" rx="2"/>
        <path d="M6 16h12"/>
      </motion.g>
    </IconSvg>
  );
}

/* 41. Dog — DogLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, -11, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }}
      >
        <path d="M11.25 16.25h1.5L12 17zM16 14v.5"/>
        <path d="M4.42 11.247A13.2 13.2 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.7 11.7 0 0 0-.493-3.309M8 14v.5"/>
        <path d="M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5c-1.931.722-3.576-.297-3.656-1c-.113-.994 1.177-6.53 4-7c1.923-.321 3.651.845 3.651 2.235A7.5 7.5 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277c2.823.47 4.113 6.006 4 7c-.08.703-1.725 1.722-3.656 1c-1.261-.472-1.855-1.45-2.239-2.5"/>
      </motion.g>
    </IconSvg>
  );
}

/* 42. Doghouse — DoghouseLu */
export function DoghouseIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="m2 9.718l8.82-6.333a2 2 0 0 1 2.36 0L22 9.718"/>
        <path d="m20 8.282l-1.007 10.902A2 2 0 0 1 17 21H7a2 2 0 0 1-1.992-1.816L4 8.282"/>
        <path d="M8.5 9.938a7 7 0 0 1 7 0M9 21v-5a3 3 0 0 1 6 0v5"/>
      </motion.g>
    </IconSvg>
  );
}

/* 43. Dome — DomeLu */
export function DomeIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M10 21v-3a2 2 0 0 1 4 0v3M12 2v2m6 8v9"/>
        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1zM4 12a8 8 0 0 1 16 0M6 12v9"/>
      </motion.g>
    </IconSvg>
  );
}

/* 44. Donut — DonutLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, -11, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }}
      >
        <path d="M20.5 10a2.5 2.5 0 0 1-2.4-3H18a2.95 2.95 0 0 1-2.6-4.4a10 10 0 1 0 6.3 7.1c-.3.2-.8.3-1.2.3"/>
        <circle cx="12" cy="12" r="3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 45. DoorClosedCog — DoorClosedCogLu */
export function DoorClosedCogIcon({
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
        <path d="m14.305 19.53l.923-.382m.001-2.296l-.924-.383m2.547-1.241l-.383-.923m.383 6.468l-.383.924M19 10.35V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16m14.148-5.772l.383-.923m-.001 7.392l-.382-.924M2 21h8.58m10.193-4.148l.922-.383m-.922 2.679l.922.383M9 12h.01"/>
        <circle cx="18" cy="18" r="3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 46. DoorClosedLocked — DoorClosedLockedLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M19 8V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16m-3 0h8m10-5v-2a2 2 0 0 0-4 0v2m-7-4h.01"/>
        <rect width="8" height="5" x="14" y="16" rx="1"/>
      </motion.g>
    </IconSvg>
  );
}

/* 47. DoorClosedPackage — DoorClosedPackageLu */
export function DoorClosedPackageIcon({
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
        <path d="M18 13v3m1-7V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16m-3 0h8m-1-9h.01"/>
        <rect width="8" height="8" x="14" y="13" rx="1"/>
      </motion.g>
    </IconSvg>
  );
}

/* 48. DoorStairwell — DoorStairwellLu */
export function DoorStairwellIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12 17v-3a1 1 0 0 1 1-1h6m0 4h-9a1 1 0 0 0-1 1v3"/>
        <path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16"/>
        <path d="M19 9h-3a1 1 0 0 0-1 1v3m7 8H2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 49. Dot — DotLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <circle cx="12" cy="12" r="1"/>
      </motion.g>
    </IconSvg>
  );
}

/* 50. DraftingCompass — DraftingCompassLu */
export function DraftingCompassIcon({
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
        animate={active && !reduced ? { rotate: [0, -11, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }}
      >
        <path d="m12.99 6.74l1.93 3.44M19.136 12a10 10 0 0 1-14.271 0M21 21l-2.16-3.84M3 21l8.02-14.26"/>
        <circle cx="12" cy="5" r="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 51. Drill — DrillLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, -11, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }}
      >
        <path d="M10 18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3a1 1 0 0 1 1-1zm3-8H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1l-.81 3.242a1 1 0 0 1-.97.758H8m6-10h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-3m4-2h4M5 10l-2 8m4 0l2-8"/>
      </motion.g>
    </IconSvg>
  );
}

/* 52. Drone — DroneLu */
export function DroneIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M10 10L7 7m3 7l-3 3m7-7l3-3m-3 7l3 3M14.205 4.139a4 4 0 1 1 5.439 5.863M19.637 14a4 4 0 1 1-5.432 5.868M4.367 10a4 4 0 1 1 5.438-5.862m-.01 15.724a4 4 0 1 1-5.429-5.873"/>
        <rect width="4" height="8" x="10" y="8" rx="1"/>
      </motion.g>
    </IconSvg>
  );
}

/* 53. Droplet — DropletLu */
export function DropletIcon({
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
        animate={active && !reduced ? { y: [0, 2, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7"/>
      </motion.g>
    </IconSvg>
  );
}

/* 54. DropletOff — DropletOffLu */
export function DropletOffIcon({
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
        animate={active && !reduced ? { y: [0, 2, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M18.715 13.186C18.29 11.858 17.384 10.607 16 9.5c-2-1.6-3.5-4-4-6.5a10.7 10.7 0 0 1-.884 2.586M2 2l20 20M8.795 8.797A11 11 0 0 1 8 9.5C6 11.1 5 13 5 15a7 7 0 0 0 13.222 3.208"/>
      </motion.g>
    </IconSvg>
  );
}

/* 55. Droplets — DropletsLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 2, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M7 16.3c2.2 0 4-1.83 4-4.05c0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05"/>
        <path d="M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/>
      </motion.g>
    </IconSvg>
  );
}

/* 56. Drum — DrumLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, -11, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }}
      >
        <path d="m2 2l8 8m12-8l-8 8"/>
        <ellipse cx="12" cy="9" rx="10" ry="5"/>
        <path d="M7 13.4v7.9m5-7.3v8m5-8.6v7.9M2 9v8a10 5 0 0 0 20 0V9"/>
      </motion.g>
    </IconSvg>
  );
}

/* 57. Drumstick — DrumstickLu */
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, -11, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }}
      >
        <path d="M15.4 15.63a7.875 6 135 1 1 6.23-6.23a4.5 3.43 135 0 0-6.23 6.23"/>
        <path d="m8.29 12.71l-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59"/>
      </motion.g>
    </IconSvg>
  );
}

/* 58. Dumbbell — DumbbellLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, -11, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }}
      >
        <path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829zM2.5 21.5l1.4-1.4M20.1 3.9l1.4-1.4M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829zM9.6 14.4l4.8-4.8"/>
      </motion.g>
    </IconSvg>
  );
}

/* 59. Ear — EarLu */
export function EarIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"/>
        <path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 60. EarOff — EarOffLu */
export function EarOffIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M6 18.5a3.5 3.5 0 1 0 7 0c0-1.57.92-2.52 2.04-3.46M6 8.5c0-.75.13-1.47.36-2.14M8.8 3.15A6.5 6.5 0 0 1 19 8.5c0 1.63-.44 2.81-1.09 3.76"/>
        <path d="M12.5 6A2.5 2.5 0 0 1 15 8.5M10 13a2 2 0 0 0 1.82-1.18M2 2l20 20"/>
      </motion.g>
    </IconSvg>
  );
}

/* 61. Earbuds — EarbudsLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M18 3a4 4 90 0 0-4 4v12a2 2 90 0 0 4 0v-8a5 5 90 0 0 3.75-1.693a1 1 90 0 0 .25-.661V5.354a1 1 90 0 0-.25-.661A5 5 90 0 0 18 3M6 3a4 4 0 0 1 4 4v12a2 2 0 0 1-4 0v-8a5 5 0 0 1-3.75-1.693A1 1 0 0 1 2 8.646V5.354a1 1 0 0 1 .25-.661A5 5 0 0 1 6 3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 62. EarbudsOff — EarbudsOffLu */
export function EarbudsOffIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M10 10v9a2 2 0 0 1-4 0v-8a5 5 0 0 1-3.75-1.693A1 1 0 0 1 2 8.646V5.354a1 1 0 0 1 .25-.661a5 5 0 0 1 1.359-1.084M14 14v5a2 2 90 0 0 4 0v-1m0-5.657V11a5 5 90 0 0 3.75-1.693a1 1 90 0 0 .25-.661V5.354a1 1 90 0 0-.25-.661A5 5 90 0 0 18 3a4 4 90 0 0-4 4v1.343M2 2l20 20"/>
      </motion.g>
    </IconSvg>
  );
}

/* 63. Earth — EarthLu */
export function EarthIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 24 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M21.54 15H17a2 2 0 0 0-2 2v4.54M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"/>
        <circle cx="12" cy="12" r="10"/>
      </motion.g>
    </IconSvg>
  );
}

/* 64. EarthLock — EarthLockLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M7 3.34V5a3 3 0 0 0 3 3m1 13.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05m19.49 4H17a2 2 0 0 0-2 2v4.54"/>
        <path d="M12 2a10 10 0 1 0 9.54 13M20 6V4a2 2 0 1 0-4 0v2"/>
        <rect width="8" height="5" x="14" y="6" rx="1"/>
      </motion.g>
    </IconSvg>
  );
}

/* 65. Egg — EggLu */
export function EggIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12"/>
      </motion.g>
    </IconSvg>
  );
}

/* 66. EggCrack — EggCrackLu */
export function EggCrackIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="m12 2l-.902 2.707a.5.5 0 0 0 .121.512l1.928 1.927a.5.5 0 0 1 0 .707l-2.293 2.293a.5.5 0 0 0 0 .707L12 12"/>
        <path d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12"/>
      </motion.g>
    </IconSvg>
  );
}

/* 67. EggFried — EggFriedLu */
export function EggFriedIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <circle cx="11.5" cy="12.5" r="3.5"/>
        <path d="M3 8c0-3.5 2.5-6 6.5-6c5 0 4.83 3 7.5 5s5 2 5 6c0 4.5-2.5 6.5-7 6.5c-2.5 0-2.5 2.5-6 2.5s-7-2-7-5.5c0-3 1.5-3 1.5-5C3.5 10 3 9 3 8"/>
      </motion.g>
    </IconSvg>
  );
}

/* 68. EggOff — EggOffLu */
export function EggOffIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="m2 2l20 20m-2-7.653V14c0-6-4-12-8-12c-1.078 0-2.157.436-3.157 1.19M6.206 6.21C4.871 8.4 4 11.2 4 14a8 8 0 0 0 14.568 4.568"/>
      </motion.g>
    </IconSvg>
  );
}

/* 69. EighthNote — EighthNoteLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, -11, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }}
      >
        <path d="m19 6l-5.2-3.9a.5.5 0 0 0-.8.4V18"/>
        <circle cx="9" cy="18" r="4"/>
      </motion.g>
    </IconSvg>
  );
}

/* 70. Eject — EjectLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2.2, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M4 13a1 1 0 0 1-.72-1.695l7.257-7.668a2 2 0 0 1 2.926 0l7.256 7.668A1 1 0 0 1 20 13z"/>
        <rect width="18" height="4" x="3" y="17" rx="1"/>
      </motion.g>
    </IconSvg>
  );
}

/* 71. Elevator — ElevatorLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="m18 10l2-2l2 2m-4 4l2 2l2-2M2 19h14M4 19V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v12M9 5v14"/>
      </motion.g>
    </IconSvg>
  );
}

/* 72. EmiratiDirham — EmiratiDirhamLu */
export function EmiratiDirhamIcon({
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
        <path d="M11 4a8 8 0 0 1 0 16H6.406A.4.4 0 0 1 6 19.594V4.406A.4.4 0 0 1 6.406 4zm-7 6h17M4 14h17"/>
      </motion.g>
    </IconSvg>
  );
}

/* 73. Engine — EngineLu */
export function EngineIcon({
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
        <path d="M10 3h6m-3 0v4M2 10v6m0-3h4m0 3a2 2 0 0 0 2 2h1a2 2 0 0 1 1.6.8l.3.4a2 2 0 0 0 1.6.8h2.264a2 2 0 0 0 1.789-1.106l1.67-3.341a1 1 0 0 1 .895-.553H21a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-3.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 7h-4a1 1 0 0 0-.8.4l-.9 1.2a1 1 0 0 1-.8.4H7a1 1 0 0 0-1 1z"/>
      </motion.g>
    </IconSvg>
  );
}

/* 74. Equal — EqualLu */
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
        d="M5 9h14M5 15h14"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 75. EqualApproximately — EqualApproximatelyLu */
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
        d="M5 15a6.5 6.5 0 0 1 7 0a6.5 6.5 0 0 0 7 0M5 9a6.5 6.5 0 0 1 7 0a6.5 6.5 0 0 0 7 0"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 76. EqualApproximatelyNot — EqualApproximatelyNotLu */
export function EqualApproximatelyNotIcon({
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
        d="M5 15a6.5 6.5 0 0 1 7 0a6.5 6.5 0 0 0 7 0M5 9a6.5 6.5 0 0 1 7 0a6.5 6.5 0 0 0 7 0m0-4L5 19"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 77. EqualNot — EqualNotLu */
export function EqualNotIcon({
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
        d="M5 9h14M5 15h14m0-10L5 19"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 78. EthernetPort — EthernetPortLu */
export function EthernetPortIcon({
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
        d="M10 8v1m4-1v1m4-1v1m1 8a2 2 0 0 0-1.765 1.059l-.47.882A2 2 0 0 1 15 20H9a2 2 0 0 1-1.765-1.059l-.47-.882A2 2 0 0 0 5 17H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2zM6 8v1"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 79. EvCharger — EvChargerLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5m-4 16V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16m-1 0h13M3 7h11"/>
        <path d="m9 11l-2 3h3l-2 3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 80. ExclamationMark — ExclamationMarkLu */
export function ExclamationMarkIcon({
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
        d="M12 15V4m0 16h.01"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 81. EyeClosed — EyeClosedLu */
export function EyeClosedIcon({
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
        d="m15 18l-.722-3.25M2 8a10.645 10.645 0 0 0 20 0m-2 7l-1.726-2.05M4 15l1.726-2.05M9 18l.722-3.25"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 82. EyeDashed — EyeDashedLu */
export function EyeDashedIcon({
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
        d="M13.054 18.946a11 11 0 0 1-2.11 0m2.11-13.892a11 11 0 0 0-2.11-.001m6.128 1.221a11 11 0 0 1 1.753 1.173m0 9.105a11 11 0 0 1-1.753 1.174M2.514 13.303a11 11 0 0 1-.452-.954a1 1 0 0 1 0-.697a11 11 0 0 1 .45-.955m18.973 0a11 11 0 0 1 .453.955a1 1 0 0 1 0 .697a11 11 0 0 1-.453.954M5.173 7.448a11 11 0 0 1 1.753-1.174m0 11.452a11 11 0 0 1-1.753-1.174"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
      <motion.circle
        cx="12" cy="12" r="3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
    </IconSvg>
  );
}

/* 83. FaceAngry — FaceAngryLu */
export function FaceAngryIcon({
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
        <path d="M15 12v-1.584M17 10a5 5 0 0 0-3 1m-7-1a5 5 0 0 1 3 1m-1 1v-1.584M9 17a5 5 0 0 1 6.001 0"/>
        <circle cx="12" cy="12" r="10"/>
      </motion.g>
    </IconSvg>
  );
}

/* 84. FaceExpressionless — FaceExpressionlessLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M14 10h2m-8 0h2m-2 6h8"/>
        <circle cx="12" cy="12" r="10"/>
      </motion.g>
    </IconSvg>
  );
}

/* 85. FaceNeutral — FaceNeutralLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M15 10V9m-7 7h8m-7-6V9"/>
        <circle cx="12" cy="12" r="10"/>
      </motion.g>
    </IconSvg>
  );
}

/* 86. FaceSlightlyFrowning — FaceSlightlyFrowningLu */
export function FaceSlightlyFrowningIcon({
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
        <path d="M15 10V9m-6 1V9m0 7a5 5 0 0 1 6 0"/>
        <circle cx="12" cy="12" r="10"/>
      </motion.g>
    </IconSvg>
  );
}

/* 87. FaceSlightlySmilingPlus — FaceSlightlySmilingPlusLu */
export function FaceSlightlySmilingPlusIcon({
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
        <path d="M13.267 2.08a10 10 0 1 0 8.653 8.653M15 10V9m1-4h6"/>
        <path d="M16.472 15a6 6 0 0 1-8.943 0M19 2v6M9 10V9"/>
      </motion.g>
    </IconSvg>
  );
}

/* 88. Factory — FactoryLu */
export function FactoryIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12 16h.01M16 16h.01M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2zm5-3h.01"/>
      </motion.g>
    </IconSvg>
  );
}

/* 89. Fan — FanLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 120 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618zM12 12v.01"/>
      </motion.g>
    </IconSvg>
  );
}

/* 90. Faucet — FaucetLu */
export function FaucetIcon({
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
        <path d="M10.083 5.428L5.57 4.083a2 2 0 1 0 .001 3.834l4.512-1.345M12 8v3m1.917-5.572l4.511-1.345a2 2 0 1 1 0 3.834l-4.51-1.345M18 17v-4.006M22 11v8m0-7h-3a1 1 0 0 0-1 .994h-2.539a4 4 0 0 0-6.915-.012L7 13a5 5 0 0 0-5 5v1a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-1a1 1 0 0 1 .995-1l1.552.018a4 4 0 0 0 6.907 0L18 17a1 1 0 0 0 1 1h3"/>
        <circle cx="12" cy="6" r="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 91. Feather — FeatherLu */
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, -11, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }}
      >
        <path d="M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49zM16 8L2 22m15.488-7H9"/>
      </motion.g>
    </IconSvg>
  );
}

/* 92. FerrisWheel — FerrisWheelLu */
export function FerrisWheelIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <circle cx="12" cy="12" r="2"/>
        <path d="M12 2v4m-5.2 9l-3.5 2M20.7 7l-3.5 2M6.8 9L3.3 7m17.4 10l-3.5-2M9 22l3-8l3 8m-7 0h8"/>
        <path d="M18 18.7a9 9 0 1 0-12 0"/>
      </motion.g>
    </IconSvg>
  );
}

/* 93. FileArchive — FileArchiveLu */
export function FileArchiveIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M13.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v11.5"/>
        <path d="M14 2v5a1 1 0 0 0 1 1h5M8 12v-1m0 7v-2m0-9V6"/>
        <circle cx="8" cy="20" r="2"/>
      </motion.g>
    </IconSvg>
  );
}

/* 94. FileAxis3d — FileAxis3dLu */
export function FileAxis3dIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/>
        <path d="M14 2v5a1 1 0 0 0 1 1h5M8 18l4-4m-4-4v8h8"/>
      </motion.g>
    </IconSvg>
  );
}

/* 95. FileBadge — FileBadgeLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M13 22h5a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.3"/>
        <path d="M14 2v5a1 1 0 0 0 1 1h5M7.69 16.479l1.29 4.88a.5.5 0 0 1-.698.591l-1.843-.849a1 1 0 0 0-.879.001l-1.846.85a.5.5 0 0 1-.692-.593l1.29-4.88"/>
        <circle cx="6" cy="14" r="3"/>
      </motion.g>
    </IconSvg>
  );
}

/* 96. FileBox — FileBoxLu */
export function FileBoxIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M14 2v5a1 1 0 0 0 1 1h5"/>
        <path d="M14.692 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.804"/>
        <path d="M2.264 13.752L7 16.5l4.737-2.748"/>
        <path d="M2.995 13.014A2 2 0 0 0 2 14.744v3.516a2 2 0 0 0 .996 1.73l3 1.74a2 2 0 0 0 2.008 0l3-1.74A2 2 0 0 0 12 18.26v-3.517a2 2 0 0 0-.995-1.73l-3-1.742a2 2 0 0 0-1.892-.064zM7 16.5V22"/>
      </motion.g>
    </IconSvg>
  );
}

/* 97. FileBraces — FileBracesLu */
export function FileBracesIcon({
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
        d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M14 2v5a1 1 0 0 0 1 1h5m-10 4a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1a1 1 0 0 1 1 1v1a1 1 0 0 0 1 1m4 0a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1a1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
    </IconSvg>
  );
}

/* 98. FileBracesCorner — FileBracesCornerLu */
export function FileBracesCornerIcon({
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
        d="M14 22h4a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M14 2v5a1 1 0 0 0 1 1h5M5 14a1 1 0 0 0-1 1v2a1 1 0 0 1-1 1a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1m4 0a1 1 0 0 0 1-1v-2a1 1 0 0 1 1-1a1 1 0 0 1-1-1v-2a1 1 0 0 0-1-1"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
    </IconSvg>
  );
}

/* 99. FileChartColumnIncreasing — FileChartColumnIncreasingLu */
export function FileChartColumnIncreasingIcon({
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
        d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M14 2v5a1 1 0 0 0 1 1h5M8 18v-2m4 2v-4m4 4v-6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
    </IconSvg>
  );
}

/* 100. FileChartLine — FileChartLineLu */
export function FileChartLineIcon({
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
        d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M14 2v5a1 1 0 0 0 1 1h5m-4 5l-3.5 3.5l-2-2L8 17"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE, delay: baseSec * 0.06 }}
      />
    </IconSvg>
  );
}

export const ANIMATED_BATCH_3F_ITEMS: AnimatedBatch3FItem[] = [
  { id: "crosshair", label: "Crosshair", componentName: "CrosshairIcon", motionSpec: "Rotates 45° detent around reticle", category: "Batch 3F", Icon: CrosshairIcon },
  { id: "cuboid", label: "Cuboid", componentName: "CuboidIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: CuboidIcon },
  { id: "cup-soda", label: "Cup Soda", componentName: "CupSodaIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 3F", Icon: CupSodaIcon },
  { id: "currency", label: "Currency", componentName: "CurrencyIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3F", Icon: CurrencyIcon },
  { id: "cylinder", label: "Cylinder", componentName: "CylinderIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: CylinderIcon },
  { id: "dam", label: "Dam", componentName: "DamIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: DamIcon },
  { id: "database-arrow-down", label: "Database Arrow Down", componentName: "DatabaseArrowDownIcon", motionSpec: "Glides downward +2.4px and settles", category: "Batch 3F", Icon: DatabaseArrowDownIcon },
  { id: "database-arrow-up", label: "Database Arrow Up", componentName: "DatabaseArrowUpIcon", motionSpec: "Glides upward -2.4px and settles", category: "Batch 3F", Icon: DatabaseArrowUpIcon },
  { id: "database-backup", label: "Database Backup", componentName: "DatabaseBackupIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: DatabaseBackupIcon },
  { id: "database-check", label: "Database Check", componentName: "DatabaseCheckIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: DatabaseCheckIcon },
  { id: "database-minus", label: "Database Minus", componentName: "DatabaseMinusIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: DatabaseMinusIcon },
  { id: "database-plus", label: "Database Plus", componentName: "DatabasePlusIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: DatabasePlusIcon },
  { id: "database-search", label: "Database Search", componentName: "DatabaseSearchIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: DatabaseSearchIcon },
  { id: "database-x", label: "Database X", componentName: "DatabaseXIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: DatabaseXIcon },
  { id: "database-zap", label: "Database Zap", componentName: "DatabaseZapIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: DatabaseZapIcon },
  { id: "decimals-arrow-left", label: "Decimals Arrow Left", componentName: "DecimalsArrowLeftIcon", motionSpec: "Shifts left -2.2px and settles", category: "Batch 3F", Icon: DecimalsArrowLeftIcon },
  { id: "delete", label: "Delete", componentName: "DeleteIcon", motionSpec: "Pulls back left -2.2px and settles", category: "Batch 3F", Icon: DeleteIcon },
  { id: "dessert", label: "Dessert", componentName: "DessertIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 3F", Icon: DessertIcon },
  { id: "diagram-flow-horizontal", label: "Diagram Flow Horizontal", componentName: "DiagramFlowHorizontalIcon", motionSpec: "Flows right +2px and settles", category: "Batch 3F", Icon: DiagramFlowHorizontalIcon },
  { id: "diagram-flow-vertical", label: "Diagram Flow Vertical", componentName: "DiagramFlowVerticalIcon", motionSpec: "Flows downward +2px and settles", category: "Batch 3F", Icon: DiagramFlowVerticalIcon },
  { id: "diagram-sankey", label: "Diagram Sankey", componentName: "DiagramSankeyIcon", motionSpec: "Streams right +2px and settles", category: "Batch 3F", Icon: DiagramSankeyIcon },
  { id: "diameter", label: "Diameter", componentName: "DiameterIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3F", Icon: DiameterIcon },
  { id: "diamond", label: "Diamond", componentName: "DiamondIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3F", Icon: DiamondIcon },
  { id: "diamond-percent", label: "Diamond Percent", componentName: "DiamondPercentIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3F", Icon: DiamondPercentIcon },
  { id: "diamond-plus", label: "Diamond Plus", componentName: "DiamondPlusIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3F", Icon: DiamondPlusIcon },
  { id: "dice-1", label: "Dice 1", componentName: "Dice1Icon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3F", Icon: Dice1Icon },
  { id: "dice-2", label: "Dice 2", componentName: "Dice2Icon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3F", Icon: Dice2Icon },
  { id: "dice-3", label: "Dice 3", componentName: "Dice3Icon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3F", Icon: Dice3Icon },
  { id: "dice-4", label: "Dice 4", componentName: "Dice4Icon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3F", Icon: Dice4Icon },
  { id: "dice-5", label: "Dice 5", componentName: "Dice5Icon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3F", Icon: Dice5Icon },
  { id: "dices", label: "Dices", componentName: "DicesIcon", motionSpec: "Tilts +14° softly and settles", category: "Batch 3F", Icon: DicesIcon },
  { id: "diff", label: "Diff", componentName: "DiffIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3F", Icon: DiffIcon },
  { id: "disc", label: "Disc", componentName: "DiscIcon", motionSpec: "Spins one 120° detent around hub", category: "Batch 3F", Icon: DiscIcon },
  { id: "disc-2", label: "Disc 2", componentName: "Disc2Icon", motionSpec: "Spins one 120° detent around hub", category: "Batch 3F", Icon: Disc2Icon },
  { id: "disc-3", label: "Disc 3", componentName: "Disc3Icon", motionSpec: "Spins one 120° detent around hub", category: "Batch 3F", Icon: Disc3Icon },
  { id: "disc-album", label: "Disc Album", componentName: "DiscAlbumIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3F", Icon: DiscAlbumIcon },
  { id: "display-port", label: "Display Port", componentName: "DisplayPortIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3F", Icon: DisplayPortIcon },
  { id: "dna", label: "Dna", componentName: "DnaIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3F", Icon: DnaIcon },
  { id: "dna-off", label: "Dna Off", componentName: "DnaOffIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3F", Icon: DnaOffIcon },
  { id: "dock", label: "Dock", componentName: "DockIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: DockIcon },
  { id: "dog", label: "Dog", componentName: "DogIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 3F", Icon: DogIcon },
  { id: "doghouse", label: "Doghouse", componentName: "DoghouseIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: DoghouseIcon },
  { id: "dome", label: "Dome", componentName: "DomeIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: DomeIcon },
  { id: "donut", label: "Donut", componentName: "DonutIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 3F", Icon: DonutIcon },
  { id: "door-closed-cog", label: "Door Closed Cog", componentName: "DoorClosedCogIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3F", Icon: DoorClosedCogIcon },
  { id: "door-closed-locked", label: "Door Closed Locked", componentName: "DoorClosedLockedIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3F", Icon: DoorClosedLockedIcon },
  { id: "door-closed-package", label: "Door Closed Package", componentName: "DoorClosedPackageIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3F", Icon: DoorClosedPackageIcon },
  { id: "door-stairwell", label: "Door Stairwell", componentName: "DoorStairwellIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: DoorStairwellIcon },
  { id: "dot", label: "Dot", componentName: "DotIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3F", Icon: DotIcon },
  { id: "drafting-compass", label: "Drafting Compass", componentName: "DraftingCompassIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 3F", Icon: DraftingCompassIcon },
  { id: "drill", label: "Drill", componentName: "DrillIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 3F", Icon: DrillIcon },
  { id: "drone", label: "Drone", componentName: "DroneIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: DroneIcon },
  { id: "droplet", label: "Droplet", componentName: "DropletIcon", motionSpec: "Drops +2.0px softly and settles", category: "Batch 3F", Icon: DropletIcon },
  { id: "droplet-off", label: "Droplet Off", componentName: "DropletOffIcon", motionSpec: "Drops +2.0px softly and settles", category: "Batch 3F", Icon: DropletOffIcon },
  { id: "droplets", label: "Droplets", componentName: "DropletsIcon", motionSpec: "Drops +2.0px softly and settles", category: "Batch 3F", Icon: DropletsIcon },
  { id: "drum", label: "Drum", componentName: "DrumIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 3F", Icon: DrumIcon },
  { id: "drumstick", label: "Drumstick", componentName: "DrumstickIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 3F", Icon: DrumstickIcon },
  { id: "dumbbell", label: "Dumbbell", componentName: "DumbbellIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 3F", Icon: DumbbellIcon },
  { id: "ear", label: "Ear", componentName: "EarIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: EarIcon },
  { id: "ear-off", label: "Ear Off", componentName: "EarOffIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: EarOffIcon },
  { id: "earbuds", label: "Earbuds", componentName: "EarbudsIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: EarbudsIcon },
  { id: "earbuds-off", label: "Earbuds Off", componentName: "EarbudsOffIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: EarbudsOffIcon },
  { id: "earth", label: "Earth", componentName: "EarthIcon", motionSpec: "Turns 24° detent around center", category: "Batch 3F", Icon: EarthIcon },
  { id: "earth-lock", label: "Earth Lock", componentName: "EarthLockIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: EarthLockIcon },
  { id: "egg", label: "Egg", componentName: "EggIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: EggIcon },
  { id: "egg-crack", label: "Egg Crack", componentName: "EggCrackIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: EggCrackIcon },
  { id: "egg-fried", label: "Egg Fried", componentName: "EggFriedIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: EggFriedIcon },
  { id: "egg-off", label: "Egg Off", componentName: "EggOffIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: EggOffIcon },
  { id: "eighth-note", label: "Eighth Note", componentName: "EighthNoteIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 3F", Icon: EighthNoteIcon },
  { id: "eject", label: "Eject", componentName: "EjectIcon", motionSpec: "Ejects upward -2.2px and settles", category: "Batch 3F", Icon: EjectIcon },
  { id: "elevator", label: "Elevator", componentName: "ElevatorIcon", motionSpec: "Rises -2px cleanly and settles", category: "Batch 3F", Icon: ElevatorIcon },
  { id: "emirati-dirham", label: "Emirati Dirham", componentName: "EmiratiDirhamIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3F", Icon: EmiratiDirhamIcon },
  { id: "engine", label: "Engine", componentName: "EngineIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3F", Icon: EngineIcon },
  { id: "equal", label: "Equal", componentName: "EqualIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3F", Icon: EqualIcon },
  { id: "equal-approximately", label: "Equal Approximately", componentName: "EqualApproximatelyIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3F", Icon: EqualApproximatelyIcon },
  { id: "equal-approximately-not", label: "Equal Approximately Not", componentName: "EqualApproximatelyNotIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3F", Icon: EqualApproximatelyNotIcon },
  { id: "equal-not", label: "Equal Not", componentName: "EqualNotIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3F", Icon: EqualNotIcon },
  { id: "ethernet-port", label: "Ethernet Port", componentName: "EthernetPortIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3F", Icon: EthernetPortIcon },
  { id: "ev-charger", label: "Ev Charger", componentName: "EvChargerIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: EvChargerIcon },
  { id: "exclamation-mark", label: "Exclamation Mark", componentName: "ExclamationMarkIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3F", Icon: ExclamationMarkIcon },
  { id: "eye-closed", label: "Eye Closed", componentName: "EyeClosedIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3F", Icon: EyeClosedIcon },
  { id: "eye-dashed", label: "Eye Dashed", componentName: "EyeDashedIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3F", Icon: EyeDashedIcon },
  { id: "face-angry", label: "Face Angry", componentName: "FaceAngryIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3F", Icon: FaceAngryIcon },
  { id: "face-expressionless", label: "Face Expressionless", componentName: "FaceExpressionlessIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3F", Icon: FaceExpressionlessIcon },
  { id: "face-neutral", label: "Face Neutral", componentName: "FaceNeutralIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3F", Icon: FaceNeutralIcon },
  { id: "face-slightly-frowning", label: "Face Slightly Frowning", componentName: "FaceSlightlyFrowningIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3F", Icon: FaceSlightlyFrowningIcon },
  { id: "face-slightly-smiling-plus", label: "Face Slightly Smiling Plus", componentName: "FaceSlightlySmilingPlusIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3F", Icon: FaceSlightlySmilingPlusIcon },
  { id: "factory", label: "Factory", componentName: "FactoryIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: FactoryIcon },
  { id: "fan", label: "Fan", componentName: "FanIcon", motionSpec: "Spins one 120° blade detent", category: "Batch 3F", Icon: FanIcon },
  { id: "faucet", label: "Faucet", componentName: "FaucetIcon", motionSpec: "Pulses 1.07 cohesively around center", category: "Batch 3F", Icon: FaucetIcon },
  { id: "feather", label: "Feather", componentName: "FeatherIcon", motionSpec: "Tilts -11° softly and settles", category: "Batch 3F", Icon: FeatherIcon },
  { id: "ferris-wheel", label: "Ferris Wheel", componentName: "FerrisWheelIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: FerrisWheelIcon },
  { id: "file-archive", label: "File Archive", componentName: "FileArchiveIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: FileArchiveIcon },
  { id: "file-axis-3d", label: "File Axis 3d", componentName: "FileAxis3dIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: FileAxis3dIcon },
  { id: "file-badge", label: "File Badge", componentName: "FileBadgeIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: FileBadgeIcon },
  { id: "file-box", label: "File Box", componentName: "FileBoxIcon", motionSpec: "Lifts -1.8px cohesively", category: "Batch 3F", Icon: FileBoxIcon },
  { id: "file-braces", label: "File Braces", componentName: "FileBracesIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3F", Icon: FileBracesIcon },
  { id: "file-braces-corner", label: "File Braces Corner", componentName: "FileBracesCornerIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3F", Icon: FileBracesCornerIcon },
  { id: "file-chart-column-increasing", label: "File Chart Column Increasing", componentName: "FileChartColumnIncreasingIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3F", Icon: FileChartColumnIncreasingIcon },
  { id: "file-chart-line", label: "File Chart Line", componentName: "FileChartLineIcon", motionSpec: "Draws strokes smoothly in place", category: "Batch 3F", Icon: FileChartLineIcon },
];
