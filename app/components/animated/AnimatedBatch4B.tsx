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

export interface AnimatedBatch4BItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 4B";
  Icon: (props: AnimatedIconProps) => ReactElement;
}

/* 1. PanelsLeftBottom — PanelsLeftBottomLu */
export function PanelsLeftBottomIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 3v18m0-6h12" />
      </motion.g>
    </IconSvg>
  );
}

/* 2. PanelsTopLeft — PanelsTopLeftLu */
export function PanelsTopLeftIcon({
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
        animate={active && !reduced ? { x: [0, -1.8, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <rect width="18" height="18" x="3" y="3" rx="2" /><path d="M3 9h18M9 21V9" />
      </motion.g>
    </IconSvg>
  );
}

/* 3. PaperBag — PaperBagLu */
export function PaperBagIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M5.364 3.848C4 6 3 9.652 3 12.652V19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5c0-2.334-1.816-4.668-2.622-7.002" /><path d="M7 3h11.379a2 2 0 0 1 1.789 1.106l.723 1.447A1 1 0 0 1 19.997 7h-8.525a2 2 0 0 1-1.789-1.106L8.79 4.105a2 2 0 1 0-3.579 1.789l2.261 4.522A5 5 0 0 1 8 12.652V21" />
      </motion.g>
    </IconSvg>
  );
}

/* 4. Parallelogram — ParallelogramLu */
export function ParallelogramIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M21 3a1 1 0 0 1 .95 1.314L16.9 19.627A2 2 0 0 1 15 21H3a1 1 0 0 1-.95-1.314L7.1 4.373A2 2 0 0 1 9 3z" />
      </motion.g>
    </IconSvg>
  );
}

/* 5. Parasol — ParasolLu */
export function ParasolIcon({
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
        animate={active && !reduced ? { rotate: [0, -8, 3, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12.5 11.134L18.196 21m2.229-15.701a10 10 0 0 0-16.941 9.78c.183.563.843.774 1.355.478L20.16 6.711c.512-.296.66-.973.264-1.413M21 21H3" />
      </motion.g>
    </IconSvg>
  );
}

/* 6. Parentheses — ParenthesesLu */
export function ParenthesesIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M8 21s-4-3-4-9s4-9 4-9m8 0s4 3 4 9s-4 9-4 9" />
      </motion.g>
    </IconSvg>
  );
}

/* 7. Park — ParkLu */
export function ParkIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 18h10m-8.752-8.002A4.5 4.5 0 0 0 11.75 8.6V8a1 1 0 0 0-7.5 0a4.9 4.9 0 0 0 2.25 9H8m7-3l-2 6m6-6l2 6m0-6h-8" /><path d="M8 20v-5.922a2 2 0 0 0-.586-1.414L6.5 11.75m2.705 1.045L8 14" /><circle cx="19" cy="6" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 8. ParkingMeter — ParkingMeterLu */
export function ParkingMeterIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M11 15h2m-1-3v3m0 4v3m3.282-3a1 1 0 0 0 .948-.68l2.37-6.988a7 7 0 1 0-13.2 0l2.37 6.988a1 1 0 0 0 .948.68z" /><path d="M9 9a3 3 0 1 1 6 0" />
      </motion.g>
    </IconSvg>
  );
}

/* 9. PawPrint — PawPrintLu */
export function PawPrintIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <circle cx="11" cy="4" r="2" /><circle cx="18" cy="8" r="2" /><circle cx="20" cy="16" r="2" /><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045q-.64-2.065-2.7-2.705A3.5 3.5 0 0 1 5.5 10Z" />
      </motion.g>
    </IconSvg>
  );
}

/* 10. PcCase — PcCaseLu */
export function PcCaseIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="14" height="20" x="5" y="2" rx="2" /><path d="M15 14h.01M9 6h6m-6 4h6" />
      </motion.g>
    </IconSvg>
  );
}

/* 11. PenLine — PenLineLu */
export function PenLineIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M13 21h8m.174-14.188a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
      </motion.g>
    </IconSvg>
  );
}

/* 12. Pen — PenLu */
export function PenIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
      </motion.g>
    </IconSvg>
  );
}

/* 13. PenOff — PenOffLu */
export function PenOffIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.6, 0], scale: [1, 1.04, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m10 10l-6.157 6.162a2 2 0 0 0-.5.833l-1.322 4.36a.5.5 0 0 0 .622.624l4.358-1.323a2 2 0 0 0 .83-.5L14 13.982m-1.171-6.81l4.359-4.346a1 1 0 1 1 3.986 3.986l-4.353 4.353M2 2l20 20" />
      </motion.g>
    </IconSvg>
  );
}

/* 14. PenTool — PenToolLu */
export function PenToolIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m18 13l-.654-4.736a4 4 0 0 0-2.756-3.266l-9.163-2.9a2 2 0 0 0-2.017.493l-.82.819a2 2 0 0 0-.492 2.017l2.9 9.163a4 4 0 0 0 3.266 2.756L13 18" /><path d="M18.648 12.352a1.205 1.205 0 0 1 1.704 0l1.296 1.296a1.205 1.205 0 0 1 0 1.704l-6.296 6.296a1.205 1.205 0 0 1-1.704 0l-1.296-1.296a1.205 1.205 0 0 1 0-1.704zM3 3l6.586 6.586" /><circle cx="11" cy="11" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 15. PencilLine — PencilLineLu */
export function PencilLineIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M13 21h8M15 5l4 4m2.174-2.188a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
      </motion.g>
    </IconSvg>
  );
}

/* 16. PencilRuler — PencilRulerLu */
export function PencilRulerIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M13 7L8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13m1-7l2-2m8 12l2-2m-3-3l4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497zM15 5l4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 17. PencilSparkles — PencilSparklesLu */
export function PencilSparklesIcon({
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
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10 3H8m7.007 2.008l3.987 3.986M20 15v4m1.174-12.187a2.82 2.82 0 0 0-3.986-3.987L3.842 16.175a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497zM22 17h-4M4 5v4m2-2H2m7-5v2" />
      </motion.g>
    </IconSvg>
  );
}

/* 18. Pentagon — PentagonLu */
export function PentagonIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10.83 2.38a2 2 0 0 1 2.34 0l8 5.74a2 2 0 0 1 .73 2.25l-3.04 9.26a2 2 0 0 1-1.9 1.37H7.04a2 2 0 0 1-1.9-1.37L2.1 10.37a2 2 0 0 1 .73-2.25z" />
      </motion.g>
    </IconSvg>
  );
}

/* 19. PerfumeBottle — PerfumeBottleLu */
export function PerfumeBottleIcon({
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
        animate={active && !reduced ? { rotate: [0, -8, 3, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M5 22h6.072M15 5c8-1 8.328 7.676 5 9.536m-4.198-4.228C14.776 9.465 14 8.496 14 7M2 2h.01M2 7h.01M5 4.5h.01M8.127 22A8 8 0 0 1 4 15a3 3 0 0 1 .879-2.121C6.879 10.879 10 10 10 7" /><circle cx="18" cy="18" r="4" /><rect width="6" height="5" x="9" y="2" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 20. PersonArmsSpread — PersonArmsSpreadLu */
export function PersonArmsSpreadIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 8v6m4 7l-.59-1.27A32.6 32.6 0 0 0 12 14a32.6 32.6 0 0 0-3.41 5.73L8 21M5 6s3.5 2 7 2s7-2 7-2" /><circle cx="12" cy="4" r="1" fill="currentColor" />
      </motion.g>
    </IconSvg>
  );
}

/* 21. PersonCycling — PersonCyclingLu */
export function PersonCyclingIcon({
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
        <path d="M12 17.5v-2.672a2 2 0 0 0-.586-1.414l-2.006-2.006a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17" /><circle cx="16" cy="5" r="1" fill="currentColor" /><circle cx="18.5" cy="17.5" r="3.5" /><circle cx="5.5" cy="17.5" r="3.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 22. PersonHeight — PersonHeightLu */
export function PersonHeightIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m11 21l-.578-1.734A26.6 26.6 0 0 0 8 14a26.6 26.6 0 0 0-2.422 5.266L5 21m16-9h-4m4 4h-2m2 4h-4m4-16h-4m4 4h-2M3 13s2.415-5 5-5s5 5 5 5M8 8v6" /><circle cx="8" cy="4" r="1" fill="currentColor" />
      </motion.g>
    </IconSvg>
  );
}

/* 23. Person — PersonLu */
export function PersonIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 8v6m3 7l-.578-1.734A26.6 26.6 0 0 0 12 14a26.6 26.6 0 0 0-2.422 5.266L9 21m-2-8s2.415-5 5-5s5 5 5 5" /><circle cx="12" cy="4" r="1" fill="currentColor" />
      </motion.g>
    </IconSvg>
  );
}

/* 24. PersonRunning — PersonRunningLu */
export function PersonRunningIcon({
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
        <path d="M14 21v-3.599a2 2 0 0 0-.857-1.64l-1.886-1.314a2 2 0 0 1-.74-2.317L12 8" /><path d="M19 11h-2.173a1 1 0 0 1-.835-.45L14.904 8.9a2 2 0 0 0-1.67-.9H9.597a2 2 0 0 0-1.485.66L6 11m-2 8h2.354a2 2 0 0 0 1.725-.988l.58-.988" /><circle cx="13" cy="4" r="1" fill="currentColor" />
      </motion.g>
    </IconSvg>
  );
}

/* 25. PersonSitting — PersonSittingLu */
export function PersonSittingIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M13 18h-2.959a3 3 0 0 1-2.959-2.507L6 9m11 12v-6a1 1 0 0 0-1-1h-4.153a1 1 0 0 1-.986-.836L10 8" /><circle cx="10" cy="4" r="1" fill="currentColor" />
      </motion.g>
    </IconSvg>
  );
}

/* 26. PersonSwimming — PersonSwimmingLu */
export function PersonSwimmingIcon({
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
        <path d="m11 10l-4 5m-5 0q2.5 2 5 0t5 0t5 0t5 0M2 20q2.5 2 5 0t5 0t5 0t5 0" /><path d="M6 4s.17 4.706 5 6c.978.262 2.092.617 2.745 1C16.315 12.507 17 15 17 15" /><circle cx="14.914" cy="6.414" r="1" fill="currentColor" />
      </motion.g>
    </IconSvg>
  );
}

/* 27. PersonWalkingCane — PersonWalkingCaneLu */
export function PersonWalkingCaneIcon({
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
        <path d="m12 21l-1.796-5.069a2 2 0 0 0-.693-.937l-1.56-1.16a1 1 0 0 1-.4-.893L8 8" /><path d="m21 21l-6-9h-1.392a2 2 0 0 1-1.696-.94l-1.325-2.12A2 2 0 0 0 8.893 8H7.385a2 2 0 0 0-.743.143l-1.436.575a2 2 0 0 0-1.046.962L3 12m0 9l2.035-1.645a2 2 0 0 0 .696-1.122l.384-1.733" /><circle cx="9" cy="4" r="1" fill="currentColor" />
      </motion.g>
    </IconSvg>
  );
}

/* 28. PersonWalking — PersonWalkingLu */
export function PersonWalkingIcon({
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
        <path d="m17 21l-1.774-4.119a2 2 0 0 0-.694-.85l-2.275-1.584a2 2 0 0 1-.74-2.317L13 8M6 21l2.429-1.62a2 2 0 0 0 .788-1.031l.442-1.325" /><path d="m7 12l1.16-2.32a2 2 0 0 1 1.046-.962l1.436-.575A2 2 0 0 1 11.385 8h2.174a2 2 0 0 1 1.897 1.367l.282.847a2 2 0 0 0 1.003 1.156L18 12" /><circle cx="14" cy="4" r="1" fill="currentColor" />
      </motion.g>
    </IconSvg>
  );
}

/* 29. PersonWheelchair — PersonWheelchairLu */
export function PersonWheelchairIcon({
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
        <path d="M5 13a5 5 0 0 0 8 6m-4-8h4M9 8v6a1 1 0 0 0 1 1h5.256a1 1 0 0 1 .958.713l1.072 3.574a1 1 0 0 0 .958.713H19" /><circle cx="9" cy="4" r="1" fill="currentColor" />
      </motion.g>
    </IconSvg>
  );
}

/* 30. PersonWheelchairMobility — PersonWheelchairMobilityLu */
export function PersonWheelchairMobilityIcon({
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
        <path d="M13.76 17.5a5 5 0 0 0-6.88-6" /><path d="M18 19v-5.78a1 1 0 0 0-1.196-.98L13 13m-8.76 1.5a5 5 0 0 0 6.88 6M5 8l2.527-2.527a1 1 0 0 1 1.091-.215l4.802 2a.5.5 0 0 1 .215.753L11.14 11.5" /><circle cx="16" cy="4" r="1" fill="currentColor" />
      </motion.g>
    </IconSvg>
  );
}

/* 31. PersonsHoldingHands — PersonsHoldingHandsLu */
export function PersonsHoldingHandsIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m10 21l-.578-1.734A26.6 26.6 0 0 0 7 14a26.6 26.6 0 0 0-2.422 5.266L4 21M17 8v6M2 13s2.415-5 5-5s5 5 5 5s2.415-5 5-5s5 5 5 5m-2 8l-.578-1.734A26.6 26.6 0 0 0 17 14a26.6 26.6 0 0 0-2.422 5.266L14 21M7 8v6" /><circle cx="17" cy="4" r="1" fill="currentColor" /><circle cx="7" cy="4" r="1" fill="currentColor" />
      </motion.g>
    </IconSvg>
  );
}

/* 32. Phi — PhiLu */
export function PhiIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 2v20" /><circle cx="12" cy="12" r="7" />
      </motion.g>
    </IconSvg>
  );
}

/* 33. PhilippinePeso — PhilippinePesoLu */
export function PhilippinePesoIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M4 12h16M4 8h16M6 20V5a1 1 0 0 1 1-1h5a6 6 0 0 1 0 12H6" />
      </motion.g>
    </IconSvg>
  );
}

/* 34. PhoneForwarded — PhoneForwardedLu */
export function PhoneForwardedIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M14 6h8m-4-4l4 4l-4 4m-4.168 6.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233a14 14 0 0 0 6.392 6.384" />
      </motion.g>
    </IconSvg>
  );
}

/* 35. PhoneIncoming — PhoneIncomingLu */
export function PhoneIncomingIcon({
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
        animate={active && !reduced ? { x: [0, -1.6, 0], y: [0, 1.6, 0] } : { x: 0, y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M16 2v6h6m0-6l-6 6m-2.168 8.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233a14 14 0 0 0 6.392 6.384" />
      </motion.g>
    </IconSvg>
  );
}

/* 36. PhoneMissed — PhoneMissedLu */
export function PhoneMissedIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.6, 0], scale: [1, 1.04, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m16 2l6 6m0-6l-6 6m-2.168 8.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233a14 14 0 0 0 6.392 6.384" />
      </motion.g>
    </IconSvg>
  );
}

/* 37. PhoneOutgoing — PhoneOutgoingLu */
export function PhoneOutgoingIcon({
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
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="m16 8l6-6m0 6V2h-6m-2.168 14.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233a14 14 0 0 0 6.392 6.384" />
      </motion.g>
    </IconSvg>
  );
}

/* 38. Pi — PiLu */
export function PiIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M9 4v16M4 7c0-1.7 1.3-3 3-3h13" /><path d="M18 20c-1.7 0-3-1.3-3-3V4" />
      </motion.g>
    </IconSvg>
  );
}

/* 39. Piano — PianoLu */
export function PianoIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10 13v4m4-4v4m4-4v4M2 13h20m0-1.5A3.5 3.5 0 0 0 18.5 8a3.52 3.52 0 0 1-3.173-2A7 7 0 0 0 2 9v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2zM6 13v4" />
      </motion.g>
    </IconSvg>
  );
}

/* 40. Pickaxe — PickaxeLu */
export function PickaxeIcon({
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
        animate={active && !reduced ? { rotate: [0, -8, 3, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="m14 13l-8.381 8.38a1 1 0 0 1-3.001-3L11 9.999m4.973-5.972A13 13 0 0 0 5.902 2.373c-1.398.342-1.092 2.158.277 2.601a19.9 19.9 0 0 1 5.822 3.024m4 4.001a19.9 19.9 0 0 1 3.024 5.824c.444 1.369 2.26 1.676 2.603.278A13 13 0 0 0 20 8.069" /><path d="M18.352 3.352a1.205 1.205 0 0 0-1.704 0l-5.296 5.296a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l5.296-5.296a1.205 1.205 0 0 0 0-1.704z" />
      </motion.g>
    </IconSvg>
  );
}

/* 41. PictureInPicture2 — PictureInPicture2Lu */
export function PictureInPicture2Icon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4" /><rect width="10" height="7" x="12" y="13" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 42. PictureInPicture — PictureInPictureLu */
export function PictureInPictureIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M2 10h6V4M2 4l6 6m13 0V7a2 2 0 0 0-2-2h-7m-9 9v2a2 2 0 0 0 2 2h3" /><rect width="10" height="7" x="12" y="14" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 43. PilcrowLeft — PilcrowLeftLu */
export function PilcrowLeftIcon({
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
        animate={active && !reduced ? { x: [0, -1.8, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M14 3v11m0-5h-3a3 3 0 0 1 0-6h9m-2 0v11m4 4H2l4-4m0 8l-4-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 44. Pilcrow — PilcrowLu */
export function PilcrowIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M13 4v16m4-16v16m2-16H9.5a4.5 4.5 0 0 0 0 9H13" />
      </motion.g>
    </IconSvg>
  );
}

/* 45. PilcrowRight — PilcrowRightLu */
export function PilcrowRightIcon({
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M10 3v11m0-5H7a1 1 0 0 1 0-6h8m-1 0v11m4 0l4 4H2m20 0l-4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 46. PillBottle — PillBottleLu */
export function PillBottleIcon({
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
        animate={active && !reduced ? { rotate: [0, -8, 3, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M18 11h-4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h4" /><path d="M6 7v13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7" /><rect width="16" height="5" x="4" y="2" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 47. Pill — PillLu */
export function PillIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m10.5 20.5l10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7m-2-12l7 7" />
      </motion.g>
    </IconSvg>
  );
}

/* 48. Pizza — PizzaLu */
export function PizzaIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m12 14l-1 1m2.75 3.25l-1.25 1.42m5.275-14.016a15.68 15.68 0 0 0-12.121 12.12M18.8 9.3a1 1 0 0 0 2.1 7.7" /><path d="M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z" />
      </motion.g>
    </IconSvg>
  );
}

/* 49. Plane — PlaneLu */
export function PlaneIcon({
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
        <path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8L4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1l3 2l2 3l1-1v-3l3-2l3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2" />
      </motion.g>
    </IconSvg>
  );
}

/* 50. PlaneOff — PlaneOffLu */
export function PlaneOffIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.6, 0], scale: [1, 1.04, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M16.328 10.672L19.5 7.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5l-3.172 3.172M2 2l20 20M6.594 6.594L4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1l3 2l2 3l1-1v-3l3-2l3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2l-.394-1.794" />
      </motion.g>
    </IconSvg>
  );
}

/* 51. PlaneTakeoff — PlaneTakeoffLu */
export function PlaneTakeoffIcon({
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
        animate={active && !reduced ? { x: [0, 2.2, 0], y: [0, -1.6, 0] } : { x: 0, y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M2 22h20M6.36 17.4L4 17l-2-4l1.1-.55a2 2 0 0 1 1.8 0l.17.1a2 2 0 0 0 1.8 0L8 12L5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.4 2.4 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18Z" />
      </motion.g>
    </IconSvg>
  );
}

/* 52. PlantPot — PlantPotLu */
export function PlantPotIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M14 8.536V6a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V4a4 4 0 0 1-4 4a4 4 0 0 0-4 4a5 5 0 0 1-8-4a5 5 0 0 1 8 4c0 2 1 3 1 5m5 0l-1.085 3.58A2 2 0 0 1 15 22H9.002a2 2 0 0 1-1.913-1.418L6 17m-1 0h14" />
      </motion.g>
    </IconSvg>
  );
}

/* 53. PlayOff — PlayOffLu */
export function PlayOffIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.6, 0], scale: [1, 1.04, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m10.215 4.56l9.79 5.71a2 2 0 0 1 .003 3.458l-.393.23m-3.573 2.084l-8.034 4.686A2 2 0 0 1 5 19V5M2 2l20 20" />
      </motion.g>
    </IconSvg>
  );
}

/* 54. PlayingCard — PlayingCardLu */
export function PlayingCardIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12.832 8.445a1 1 0 0 0-1.589-.098l-2.075 3.098a1 1 0 0 0 0 1.11l2 3a1 1 0 0 0 1.664 0l2-3a1 1 0 0 0 0-1.11z" /><rect width="14" height="20" x="5" y="2" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 55. PlayingCardsFan — PlayingCardsFanLu */
export function PlayingCardsFanIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12.65 7.65a2 2 0 0 1 2.629-1.046l5.51 2.374a2 2 0 0 1 1.046 2.628l-3.957 9.184a2 2 0 0 1-2.628 1.046l-5.51-2.374a2 2 0 0 1-1.046-2.628z" /><path d="M18 7.777V4a2 2 0 0 0-2-2h-6a2 2 0 0 0-2 2v10a2 2 0 0 0 1.137 1.805" /><path d="m8 4.389l-4.364.809a2 2 0 0 0-1.602 2.33l1.822 9.833a2 2 0 0 0 2.331 1.602l2.542-.47" />
      </motion.g>
    </IconSvg>
  );
}

/* 56. PlayingCards — PlayingCardsLu */
export function PlayingCardsIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M14.832 8.445a1 1 0 0 0-1.589-.098l-2.075 3.098a1 1 0 0 0 0 1.11l2 3a1 1 0 0 0 1.664 0l2-3a1 1 0 0 0 0-1.11zM7.18 20.827l-5-11a2 2 0 0 1 .993-2.647L7 5.44" /><rect width="14" height="20" x="7" y="2" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 57. Plug2 — Plug2Lu */
export function Plug2Icon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M9 2v6m6-6v6m-3 9v5M5 8h14M6 11V8h12v3a6 6 0 1 1-12 0" />
      </motion.g>
    </IconSvg>
  );
}

/* 58. PlugZap — PlugZapLu */
export function PlugZapIcon({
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
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6l-2.3 2.3a2.4 2.4 0 0 0 0 3.4ZM2 22l3-3m2.5-5.5L10 11m.5 5.5L13 14m5-11l-4 4h6l-4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 59. PocketKnife — PocketKnifeLu */
export function PocketKnifeIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M3 2v1c0 1 2 1 2 2S3 6 3 7s2 1 2 2s-2 1-2 2s2 1 2 2m13-7h.01M6 18h.01m14.82-9.17a4 4 0 0 0-5.66-5.66l-12 12a4 4 0 1 0 5.66 5.66Z" /><path d="M18 11.66V22a4 4 0 0 0 4-4V6" />
      </motion.g>
    </IconSvg>
  );
}

/* 60. Podium — PodiumLu */
export function PodiumIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 6V2h-1M9 15a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1" /><path d="M9 21V11a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v10" />
      </motion.g>
    </IconSvg>
  );
}

/* 61. Pointer — PointerLu */
export function PointerIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M22 14a8 8 0 0 1-8 8m4-11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2m0 0V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1m0-.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10" /><path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
      </motion.g>
    </IconSvg>
  );
}

/* 62. PointerOff — PointerOffLu */
export function PointerOffIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.6, 0], scale: [1, 1.04, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10 4.5V4a2 2 0 0 0-2.41-1.957M13.9 8.4a2 2 0 0 0-1.26-1.295M21.7 16.2A8 8 0 0 0 22 14v-3a2 2 0 1 0-4 0v-1a2 2 0 0 0-3.63-1.158M7 15l-1.8-1.8a2 2 0 0 0-2.79 2.86L6 19.7a7.74 7.74 0 0 0 6 2.3h2a8 8 0 0 0 5.657-2.343M6 6v8M2 2l20 20" />
      </motion.g>
    </IconSvg>
  );
}

/* 63. Popsicle — PopsicleLu */
export function PopsicleIcon({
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
        animate={active && !reduced ? { rotate: [0, -8, 3, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M18.6 14.4c.8-.8.8-2 0-2.8l-8.1-8.1a4.95 4.95 0 1 0-7.1 7.1l8.1 8.1c.9.7 2.1.7 2.9-.1ZM22 22l-5.5-5.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 64. PoundSterling — PoundSterlingLu */
export function PoundSterlingIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M17 18a2 2 0 0 1-2 2H5a3 3 0 0 0 3-3V8a4 4 0 0 1 8 0M6 12h7" />
      </motion.g>
    </IconSvg>
  );
}

/* 65. Power — PowerLu */
export function PowerIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 2v10m6.4-5.4a9 9 0 1 1-12.77.04" />
      </motion.g>
    </IconSvg>
  );
}

/* 66. PowerOff — PowerOffLu */
export function PowerOffIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.6, 0], scale: [1, 1.04, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M18.36 6.64A9 9 0 0 1 20.77 15M6.16 6.16a9 9 0 1 0 12.68 12.68M12 2v4M2 2l20 20" />
      </motion.g>
    </IconSvg>
  );
}

/* 67. Presentation — PresentationLu */
export function PresentationIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M2 3h20m-1 0v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3m4 18l5-5l5 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 68. Printer3d — Printer3dLu */
export function Printer3dIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10 11v1m2-4h8m-5 12v-3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3m-4 0h16" /><path d="M4 22V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v18M4 8h4" /><path d="M8.635 10.093A2 2 0 0 1 8 8.631V7a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-.293.707l-1 1a1 1 0 0 1-1.414 0z" />
      </motion.g>
    </IconSvg>
  );
}

/* 69. PrinterCheck — PrinterCheckLu */
export function PrinterCheckIcon({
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
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M13.5 22H7a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v.5M16 19l2 2l4-4" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 70. Projector — ProjectorLu */
export function ProjectorIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M5 7L3 5m6 1V3m4 4l2-2" /><circle cx="9" cy="13" r="3" /><path d="M11.83 12H20a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h2.17M16 16h2" />
      </motion.g>
    </IconSvg>
  );
}

/* 71. Proportions — ProportionsLu */
export function ProportionsIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="20" height="16" x="2" y="4" rx="2" /><path d="M12 9v11M2 9h13a2 2 0 0 1 2 2v9" />
      </motion.g>
    </IconSvg>
  );
}

/* 72. Puzzle — PuzzleLu */
export function PuzzleIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M15.39 4.39a1 1 0 0 0 1.68-.474a2.5 2.5 0 1 1 3.014 3.015a1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474a2.5 2.5 0 1 0-3.014 3.015a1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474a2.5 2.5 0 1 1-3.014-3.015a1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474a2.5 2.5 0 1 0 3.014-3.015a1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z" />
      </motion.g>
    </IconSvg>
  );
}

/* 73. Pyramid — PyramidLu */
export function PyramidIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M2.5 16.88a1 1 0 0 1-.32-1.43l9-13.02a1 1 0 0 1 1.64 0l9 13.01a1 1 0 0 1-.32 1.44l-8.51 4.86a2 2 0 0 1-1.98 0ZM12 2v20" />
      </motion.g>
    </IconSvg>
  );
}

/* 74. QrCode — QrCodeLu */
export function QrCodeIcon({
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
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="5" height="5" x="3" y="3" rx="1" /><rect width="5" height="5" x="16" y="3" rx="1" /><rect width="5" height="5" x="3" y="16" rx="1" /><path d="M21 16h-3a2 2 0 0 0-2 2v3m5 0v.01M12 7v3a2 2 0 0 1-2 2H7m-4 0h.01M12 3h.01M12 16v.01M16 12h1m4 0v.01M12 21v-1" />
      </motion.g>
    </IconSvg>
  );
}

/* 75. QuestionMark — QuestionMarkLu */
export function QuestionMarkIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 15c0-2.48 5-2.99 5-6.5a5 4.5 0 0 0-10 0M12 20h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 76. Rabbit — RabbitLu */
export function RabbitIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M13 16a3 3 0 0 1 2.24 5M18 12h.01" /><path d="M18 21h-8a4 4 0 0 1-4-4a7 7 0 0 1 7-7h.2L9.6 6.4a1 1 0 1 1 2.8-2.8L15.8 7h.2c3.3 0 6 2.7 6 6v1a2 2 0 0 1-2 2h-1a3 3 0 0 0-3 3" /><path d="M20 8.54V4a2 2 0 1 0-4 0v3m-8.388 5.524a3 3 0 1 0-1.6 4.3" />
      </motion.g>
    </IconSvg>
  );
}

/* 77. Radiation — RadiationLu */
export function RadiationIcon({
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
        <path d="M12 12h.01M14 15.464a4 4 0 0 1-4 0l-2.472 4.282a1 1 0 0 0 .465 1.416a10 10 0 0 0 8.014 0a1 1 0 0 0 .465-1.416zM16 12a4 4 0 0 0-2-3.464l2.472-4.282a1 1 0 0 1 1.46-.305a10 10 0 0 1 4.006 6.94A1 1 0 0 1 21 12zm-8 0a4 4 0 0 1 2-3.464L7.528 4.254a1 1 0 0 0-1.46-.305a10 10 0 0 0-4.006 6.94A1 1 0 0 0 3 12z" />
      </motion.g>
    </IconSvg>
  );
}

/* 78. Radical — RadicalLu */
export function RadicalIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M3 12h3.28a1 1 0 0 1 .948.684l2.298 7.934a.5.5 0 0 0 .96-.044L13.82 4.771A1 1 0 0 1 14.792 4H21" />
      </motion.g>
    </IconSvg>
  );
}

/* 79. RadioOff — RadioOffLu */
export function RadioOffIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.6, 0], scale: [1, 1.04, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M13.414 13.414a2 2 0 1 1-2.828-2.828m5.661-2.825a6 6 0 0 1 1.744 4.572m1.084-7.4a10 10 0 0 1 2.234 10.72M2 2l20 20M4.925 19.067a10 10 0 0 1 0-14.134m2.828 11.306a6 6 0 0 1 0-8.478" />
      </motion.g>
    </IconSvg>
  );
}

/* 80. RadioReceiver — RadioReceiverLu */
export function RadioReceiverIcon({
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
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M5 16v2m14-2v2" /><rect width="20" height="8" x="2" y="8" rx="2" /><path d="M18 12h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 81. RadioTower — RadioTowerLu */
export function RadioTowerIcon({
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
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M4.9 16.1C1 12.2 1 5.8 4.9 1.9m2.9 2.8a6.14 6.14 0 0 0-.8 7.5" /><circle cx="12" cy="9" r="2" /><path d="M16.2 4.8c2 2 2.26 5.11.8 7.47M19.1 1.9a9.96 9.96 0 0 1 0 14.1m-9.6 2h5M8 22l4-11l4 11" />
      </motion.g>
    </IconSvg>
  );
}

/* 82. Radius — RadiusLu */
export function RadiusIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M20.34 17.52a10 10 0 1 0-2.82 2.82" /><circle cx="19" cy="19" r="2" /><path d="m13.41 13.41l4.18 4.18" /><circle cx="12" cy="12" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 83. Rainbow — RainbowLu */
export function RainbowIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M22 17a10 10 0 0 0-20 0" /><path d="M6 17a6 6 0 0 1 12 0" /><path d="M10 17a2 2 0 0 1 4 0" />
      </motion.g>
    </IconSvg>
  );
}

/* 84. Ratio — RatioLu */
export function RatioIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="12" height="20" x="6" y="2" rx="2" /><rect width="20" height="12" x="2" y="6" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 85. ReceiptCent — ReceiptCentLu */
export function ReceiptCentIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 7v10m2.828-2.171a4 4 0 0 1-5.656 0a4 4 0 0 1 0-5.657a4 4 0 0 1 5.656 0" /><path d="M4 3a1 1 0 0 1 1-1a1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1a1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2a1 1 0 0 1-1-1z" />
      </motion.g>
    </IconSvg>
  );
}

/* 86. ReceiptEuro — ReceiptEuroLu */
export function ReceiptEuroIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M15.828 14.829a4 4 0 0 1-5.656 0a4 4 0 0 1 0-5.657a4 4 0 0 1 5.656 0" /><path d="M4 3a1 1 0 0 1 1-1a1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1a1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2a1 1 0 0 1-1-1zm4 9h5" />
      </motion.g>
    </IconSvg>
  );
}

/* 87. ReceiptIndianRupee — ReceiptIndianRupeeLu */
export function ReceiptIndianRupeeIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M4 3a1 1 0 0 1 1-1a1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1a1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2a1 1 0 0 1-1-1zm4 8h8M8 7h8" /><path d="M9 7a4 4 0 0 1 0 8H8l3 2" />
      </motion.g>
    </IconSvg>
  );
}

/* 88. ReceiptJapaneseYen — ReceiptJapaneseYenLu */
export function ReceiptJapaneseYenIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m12 10l3-3M4 3a1 1 0 0 1 1-1a1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1a1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2a1 1 0 0 1-1-1zm5 8h6m-6 4h6" /><path d="m9 7l3 3v7" />
      </motion.g>
    </IconSvg>
  );
}

/* 89. ReceiptPoundSterling — ReceiptPoundSterlingLu */
export function ReceiptPoundSterlingIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10 17V9.5a1 1 0 0 1 5 0" /><path d="M4 3a1 1 0 0 1 1-1a1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1a1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2a1 1 0 0 1-1-1zm4 10h5m-5 4h7" />
      </motion.g>
    </IconSvg>
  );
}

/* 90. ReceiptRussianRuble — ReceiptRussianRubleLu */
export function ReceiptRussianRubleIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M4 3a1 1 0 0 1 1-1a1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1a1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2a1 1 0 0 1-1-1z" /><path d="M8 11h5a2 2 0 0 0 0-4h-3v10m-2-2h5" />
      </motion.g>
    </IconSvg>
  );
}

/* 91. ReceiptText — ReceiptTextLu */
export function ReceiptTextIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M13 16H8m6-8H8m8 4H8M4 3a1 1 0 0 1 1-1a1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1a1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2a1 1 0 0 1-1-1z" />
      </motion.g>
    </IconSvg>
  );
}

/* 92. ReceiptTurkishLira — ReceiptTurkishLiraLu */
export function ReceiptTurkishLiraIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10 7v10a5 5 0 0 0 5-5m-1-4l-6 3" /><path d="M4 3a1 1 0 0 1 1-1a1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1a1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2a1 1 0 0 1-1-1z" />
      </motion.g>
    </IconSvg>
  );
}

/* 93. RectangleCircle — RectangleCircleLu */
export function RectangleCircleIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M14 4v16H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z" /><circle cx="14" cy="12" r="8" />
      </motion.g>
    </IconSvg>
  );
}

/* 94. RectangleEllipsis — RectangleEllipsisLu */
export function RectangleEllipsisIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="20" height="12" x="2" y="6" rx="2" /><path d="M12 12h.01M17 12h.01M7 12h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 95. RectangleGoggles — RectangleGogglesLu */
export function RectangleGogglesIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M20 6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-1.6-.8l-1.6-2.13a1 1 0 0 0-1.6 0L9.6 17.2A2 2 0 0 1 8 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
      </motion.g>
    </IconSvg>
  );
}

/* 96. RectangleHorizontal — RectangleHorizontalLu */
export function RectangleHorizontalIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="20" height="14" x="2" y="5" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 97. RectangleHorizontalPlus — RectangleHorizontalPlusLu */
export function RectangleHorizontalPlusIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 9v6m-3-3h6" /><rect width="20" height="14" x="2" y="5" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 98. RectangleVerticalArrowDown — RectangleVerticalArrowDownLu */
export function RectangleVerticalArrowDownIcon({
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
        animate={active && !reduced ? { y: [0, 1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <rect width="14" height="20" x="5" y="2" rx="2" ry="2" /><path d="M12 15V9m3 3l-3 3l-3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 99. RectangleVertical — RectangleVerticalLu */
export function RectangleVerticalIcon({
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
        animate={
          active && !reduced
            ? { y: [0, -1.8, 0], scale: [1, 1.06, 1] }
            : { y: 0, scale: 1 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <rect width="14" height="20" x="5" y="2" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 100. Recycle — RecycleLu */
export function RecycleIcon({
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
        <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881a1.79 1.79 0 0 1-.004-1.784L7.196 9.5M11 19h8.203a1.83 1.83 0 0 0 1.556-.89a1.78 1.78 0 0 0 0-1.775l-1.226-2.12" /><path d="m14 16l-3 3l3 3m-5.707-8.404L7.196 9.5L3.1 10.598m6.244-4.787l1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.78 1.78 0 0 1 1.546.888l3.943 6.843" /><path d="m13.378 9.633l4.096 1.098l1.097-4.096" />
      </motion.g>
    </IconSvg>
  );
}

export const ANIMATED_BATCH_4B_ITEMS: AnimatedBatch4BItem[] = [
  { id: "panels-left-bottom", label: "Panels Left Bottom", componentName: "PanelsLeftBottomIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PanelsLeftBottomIcon },
  { id: "panels-top-left", label: "Panels Top Left", componentName: "PanelsTopLeftIcon", motionSpec: "Cohesive leftward nudge -1.8px keeping badge anchored", category: "Batch 4B", Icon: PanelsTopLeftIcon },
  { id: "paper-bag", label: "Paper Bag", componentName: "PaperBagIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PaperBagIcon },
  { id: "parallelogram", label: "Parallelogram", componentName: "ParallelogramIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: ParallelogramIcon },
  { id: "parasol", label: "Parasol", componentName: "ParasolIcon", motionSpec: "Gentle physical sway -8° around (12, 12)", category: "Batch 4B", Icon: ParasolIcon },
  { id: "parentheses", label: "Parentheses", componentName: "ParenthesesIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: ParenthesesIcon },
  { id: "park", label: "Park", componentName: "ParkIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: ParkIcon },
  { id: "parking-meter", label: "Parking Meter", componentName: "ParkingMeterIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: ParkingMeterIcon },
  { id: "paw-print", label: "Paw Print", componentName: "PawPrintIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PawPrintIcon },
  { id: "pc-case", label: "Pc Case", componentName: "PcCaseIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PcCaseIcon },
  { id: "pen-line", label: "Pen Line", componentName: "PenLineIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4B", Icon: PenLineIcon },
  { id: "pen", label: "Pen", componentName: "PenIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4B", Icon: PenIcon },
  { id: "pen-off", label: "Pen Off", componentName: "PenOffIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 4B", Icon: PenOffIcon },
  { id: "pen-tool", label: "Pen Tool", componentName: "PenToolIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PenToolIcon },
  { id: "pencil-line", label: "Pencil Line", componentName: "PencilLineIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4B", Icon: PencilLineIcon },
  { id: "pencil-ruler", label: "Pencil Ruler", componentName: "PencilRulerIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4B", Icon: PencilRulerIcon },
  { id: "pencil-sparkles", label: "Pencil Sparkles", componentName: "PencilSparklesIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 4B", Icon: PencilSparklesIcon },
  { id: "pentagon", label: "Pentagon", componentName: "PentagonIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PentagonIcon },
  { id: "perfume-bottle", label: "Perfume Bottle", componentName: "PerfumeBottleIcon", motionSpec: "Gentle physical sway -8° around (12, 12)", category: "Batch 4B", Icon: PerfumeBottleIcon },
  { id: "person-arms-spread", label: "Person Arms Spread", componentName: "PersonArmsSpreadIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PersonArmsSpreadIcon },
  { id: "person-cycling", label: "Person Cycling", componentName: "PersonCyclingIcon", motionSpec: "Forward glide +2.0px", category: "Batch 4B", Icon: PersonCyclingIcon },
  { id: "person-height", label: "Person Height", componentName: "PersonHeightIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PersonHeightIcon },
  { id: "person", label: "Person", componentName: "PersonIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PersonIcon },
  { id: "person-running", label: "Person Running", componentName: "PersonRunningIcon", motionSpec: "Forward glide +2.0px", category: "Batch 4B", Icon: PersonRunningIcon },
  { id: "person-sitting", label: "Person Sitting", componentName: "PersonSittingIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PersonSittingIcon },
  { id: "person-swimming", label: "Person Swimming", componentName: "PersonSwimmingIcon", motionSpec: "Forward glide +2.0px", category: "Batch 4B", Icon: PersonSwimmingIcon },
  { id: "person-walking-cane", label: "Person Walking Cane", componentName: "PersonWalkingCaneIcon", motionSpec: "Forward glide +2.0px", category: "Batch 4B", Icon: PersonWalkingCaneIcon },
  { id: "person-walking", label: "Person Walking", componentName: "PersonWalkingIcon", motionSpec: "Forward glide +2.0px", category: "Batch 4B", Icon: PersonWalkingIcon },
  { id: "person-wheelchair", label: "Person Wheelchair", componentName: "PersonWheelchairIcon", motionSpec: "Forward glide +2.0px", category: "Batch 4B", Icon: PersonWheelchairIcon },
  { id: "person-wheelchair-mobility", label: "Person Wheelchair Mobility", componentName: "PersonWheelchairMobilityIcon", motionSpec: "Forward glide +2.0px", category: "Batch 4B", Icon: PersonWheelchairMobilityIcon },
  { id: "persons-holding-hands", label: "Persons Holding Hands", componentName: "PersonsHoldingHandsIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PersonsHoldingHandsIcon },
  { id: "phi", label: "Phi", componentName: "PhiIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PhiIcon },
  { id: "philippine-peso", label: "Philippine Peso", componentName: "PhilippinePesoIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PhilippinePesoIcon },
  { id: "phone-forwarded", label: "Phone Forwarded", componentName: "PhoneForwardedIcon", motionSpec: "Cohesive rightward nudge +1.8px keeping badge anchored", category: "Batch 4B", Icon: PhoneForwardedIcon },
  { id: "phone-incoming", label: "Phone Incoming", componentName: "PhoneIncomingIcon", motionSpec: "Cohesive incoming glide (-1.6, +1.6)", category: "Batch 4B", Icon: PhoneIncomingIcon },
  { id: "phone-missed", label: "Phone Missed", componentName: "PhoneMissedIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 4B", Icon: PhoneMissedIcon },
  { id: "phone-outgoing", label: "Phone Outgoing", componentName: "PhoneOutgoingIcon", motionSpec: "Cohesive upward nudge -1.8px keeping badge anchored", category: "Batch 4B", Icon: PhoneOutgoingIcon },
  { id: "pi", label: "Pi", componentName: "PiIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PiIcon },
  { id: "piano", label: "Piano", componentName: "PianoIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PianoIcon },
  { id: "pickaxe", label: "Pickaxe", componentName: "PickaxeIcon", motionSpec: "Gentle physical sway -8° around (12, 12)", category: "Batch 4B", Icon: PickaxeIcon },
  { id: "picture-in-picture-2", label: "Picture In Picture 2", componentName: "PictureInPicture2Icon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PictureInPicture2Icon },
  { id: "picture-in-picture", label: "Picture In Picture", componentName: "PictureInPictureIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PictureInPictureIcon },
  { id: "pilcrow-left", label: "Pilcrow Left", componentName: "PilcrowLeftIcon", motionSpec: "Cohesive leftward nudge -1.8px keeping badge anchored", category: "Batch 4B", Icon: PilcrowLeftIcon },
  { id: "pilcrow", label: "Pilcrow", componentName: "PilcrowIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PilcrowIcon },
  { id: "pilcrow-right", label: "Pilcrow Right", componentName: "PilcrowRightIcon", motionSpec: "Cohesive rightward nudge +1.8px keeping badge anchored", category: "Batch 4B", Icon: PilcrowRightIcon },
  { id: "pill-bottle", label: "Pill Bottle", componentName: "PillBottleIcon", motionSpec: "Gentle physical sway -8° around (12, 12)", category: "Batch 4B", Icon: PillBottleIcon },
  { id: "pill", label: "Pill", componentName: "PillIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PillIcon },
  { id: "pizza", label: "Pizza", componentName: "PizzaIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PizzaIcon },
  { id: "plane", label: "Plane", componentName: "PlaneIcon", motionSpec: "Forward glide +2.0px", category: "Batch 4B", Icon: PlaneIcon },
  { id: "plane-off", label: "Plane Off", componentName: "PlaneOffIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 4B", Icon: PlaneOffIcon },
  { id: "plane-takeoff", label: "Plane Takeoff", componentName: "PlaneTakeoffIcon", motionSpec: "Takeoff glide (+2.2, -1.6)", category: "Batch 4B", Icon: PlaneTakeoffIcon },
  { id: "plant-pot", label: "Plant Pot", componentName: "PlantPotIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PlantPotIcon },
  { id: "play-off", label: "Play Off", componentName: "PlayOffIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 4B", Icon: PlayOffIcon },
  { id: "playing-card", label: "Playing Card", componentName: "PlayingCardIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PlayingCardIcon },
  { id: "playing-cards-fan", label: "Playing Cards Fan", componentName: "PlayingCardsFanIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PlayingCardsFanIcon },
  { id: "playing-cards", label: "Playing Cards", componentName: "PlayingCardsIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PlayingCardsIcon },
  { id: "plug-2", label: "Plug 2", componentName: "Plug2Icon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: Plug2Icon },
  { id: "plug-zap", label: "Plug Zap", componentName: "PlugZapIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 4B", Icon: PlugZapIcon },
  { id: "pocket-knife", label: "Pocket Knife", componentName: "PocketKnifeIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PocketKnifeIcon },
  { id: "podium", label: "Podium", componentName: "PodiumIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PodiumIcon },
  { id: "pointer", label: "Pointer", componentName: "PointerIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PointerIcon },
  { id: "pointer-off", label: "Pointer Off", componentName: "PointerOffIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 4B", Icon: PointerOffIcon },
  { id: "popsicle", label: "Popsicle", componentName: "PopsicleIcon", motionSpec: "Gentle physical sway -8° around (12, 12)", category: "Batch 4B", Icon: PopsicleIcon },
  { id: "pound-sterling", label: "Pound Sterling", componentName: "PoundSterlingIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PoundSterlingIcon },
  { id: "power", label: "Power", componentName: "PowerIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PowerIcon },
  { id: "power-off", label: "Power Off", componentName: "PowerOffIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 4B", Icon: PowerOffIcon },
  { id: "presentation", label: "Presentation", componentName: "PresentationIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PresentationIcon },
  { id: "printer-3-d", label: "Printer 3 d", componentName: "Printer3dIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: Printer3dIcon },
  { id: "printer-check", label: "Printer Check", componentName: "PrinterCheckIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 4B", Icon: PrinterCheckIcon },
  { id: "projector", label: "Projector", componentName: "ProjectorIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: ProjectorIcon },
  { id: "proportions", label: "Proportions", componentName: "ProportionsIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: ProportionsIcon },
  { id: "puzzle", label: "Puzzle", componentName: "PuzzleIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PuzzleIcon },
  { id: "pyramid", label: "Pyramid", componentName: "PyramidIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: PyramidIcon },
  { id: "qr-code", label: "Qr Code", componentName: "QrCodeIcon", motionSpec: "Signal pulse 1.07 around (12, 12)", category: "Batch 4B", Icon: QrCodeIcon },
  { id: "question-mark", label: "Question Mark", componentName: "QuestionMarkIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: QuestionMarkIcon },
  { id: "rabbit", label: "Rabbit", componentName: "RabbitIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: RabbitIcon },
  { id: "radiation", label: "Radiation", componentName: "RadiationIcon", motionSpec: "Symmetric 45° detent around (12, 12)", category: "Batch 4B", Icon: RadiationIcon },
  { id: "radical", label: "Radical", componentName: "RadicalIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: RadicalIcon },
  { id: "radio-off", label: "Radio Off", componentName: "RadioOffIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 4B", Icon: RadioOffIcon },
  { id: "radio-receiver", label: "Radio Receiver", componentName: "RadioReceiverIcon", motionSpec: "Signal pulse 1.07 around (12, 12)", category: "Batch 4B", Icon: RadioReceiverIcon },
  { id: "radio-tower", label: "Radio Tower", componentName: "RadioTowerIcon", motionSpec: "Signal pulse 1.07 around (12, 12)", category: "Batch 4B", Icon: RadioTowerIcon },
  { id: "radius", label: "Radius", componentName: "RadiusIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: RadiusIcon },
  { id: "rainbow", label: "Rainbow", componentName: "RainbowIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: RainbowIcon },
  { id: "ratio", label: "Ratio", componentName: "RatioIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: RatioIcon },
  { id: "receipt-cent", label: "Receipt Cent", componentName: "ReceiptCentIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4B", Icon: ReceiptCentIcon },
  { id: "receipt-euro", label: "Receipt Euro", componentName: "ReceiptEuroIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4B", Icon: ReceiptEuroIcon },
  { id: "receipt-indian-rupee", label: "Receipt Indian Rupee", componentName: "ReceiptIndianRupeeIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4B", Icon: ReceiptIndianRupeeIcon },
  { id: "receipt-japanese-yen", label: "Receipt Japanese Yen", componentName: "ReceiptJapaneseYenIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4B", Icon: ReceiptJapaneseYenIcon },
  { id: "receipt-pound-sterling", label: "Receipt Pound Sterling", componentName: "ReceiptPoundSterlingIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4B", Icon: ReceiptPoundSterlingIcon },
  { id: "receipt-russian-ruble", label: "Receipt Russian Ruble", componentName: "ReceiptRussianRubleIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4B", Icon: ReceiptRussianRubleIcon },
  { id: "receipt-text", label: "Receipt Text", componentName: "ReceiptTextIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4B", Icon: ReceiptTextIcon },
  { id: "receipt-turkish-lira", label: "Receipt Turkish Lira", componentName: "ReceiptTurkishLiraIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4B", Icon: ReceiptTurkishLiraIcon },
  { id: "rectangle-circle", label: "Rectangle Circle", componentName: "RectangleCircleIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: RectangleCircleIcon },
  { id: "rectangle-ellipsis", label: "Rectangle Ellipsis", componentName: "RectangleEllipsisIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: RectangleEllipsisIcon },
  { id: "rectangle-goggles", label: "Rectangle Goggles", componentName: "RectangleGogglesIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: RectangleGogglesIcon },
  { id: "rectangle-horizontal", label: "Rectangle Horizontal", componentName: "RectangleHorizontalIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: RectangleHorizontalIcon },
  { id: "rectangle-horizontal-plus", label: "Rectangle Horizontal Plus", componentName: "RectangleHorizontalPlusIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4B", Icon: RectangleHorizontalPlusIcon },
  { id: "rectangle-vertical-arrow-down", label: "Rectangle Vertical Arrow Down", componentName: "RectangleVerticalArrowDownIcon", motionSpec: "Cohesive downward nudge +1.8px keeping badge anchored", category: "Batch 4B", Icon: RectangleVerticalArrowDownIcon },
  { id: "rectangle-vertical", label: "Rectangle Vertical", componentName: "RectangleVerticalIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4B", Icon: RectangleVerticalIcon },
  { id: "recycle", label: "Recycle", componentName: "RecycleIcon", motionSpec: "Symmetric 120° detent around (12, 12)", category: "Batch 4B", Icon: RecycleIcon },
];
