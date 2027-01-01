"use client";

import { motion, useReducedMotion } from "framer-motion";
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

/* 1. PanelsLeftBottom — PanelsLeftBottomIcon */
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
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path d="M9 3v18" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }} />
      <motion.path d="M9 15h12" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }} />
    </IconSvg>
  );
}

/* 2. PanelsTopLeft — PanelsTopLeftIcon */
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
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path d="M3 9h18" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }} />
      <motion.path d="M9 21V9" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }} />
    </IconSvg>
  );
}

/* 3. PaperBag — PaperBagIcon */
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
      <path d="M5.364 3.848C4 6 3 9.652 3 12.652V19a2 2 0 0 0 2 2h14a2 2 0 0 0 2 -2v-5c0 -2.334 -1.816 -4.668 -2.622 -7.002" />
      <motion.path
        d="M7 3h11.379a2 2 0 0 1 1.789 1.106l.723 1.447A1 1 0 0 1 19.997 7h-8.525a2 2 0 0 1 -1.789 -1.106L8.79 4.105a2 2 0 1 0 -3.579 1.789l2.261 4.522A5 5 0 0 1 8 12.652V21"
        initial={false}
        style={pivot(12, 5)}
        animate={active && !reduced ? { pathLength: [0.35, 1], y: [0, -0.8, 0] } : { pathLength: 1, y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 4. Parallelogram — ParallelogramIcon */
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
      <motion.path
        d="M21 3a1 1 0 0 1 .95 1.314L16.9 19.627A2 2 0 0 1 15 21H3a1 1 0 0 1 -.95 -1.314L7.1 4.373A2 2 0 0 1 9 3z"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { skewX: [0, -8, 0] } : { skewX: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 5. Parasol — ParasolIcon */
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
      <path d="M21 21H3" />
      <motion.g
        initial={false}
        style={pivot(18.2, 21)}
        animate={active && !reduced ? { rotate: [0, -8, 4, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 1.05, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12.5 11.134L18.196 21" />
        <path d="M20.425 5.299a10 10 0 0 0 -16.941 9.78c.183 .563 .843 .774 1.355 .478L20.16 6.711c.512 -.296 .66 -.973 .264 -1.413" />
      </motion.g>
    </IconSvg>
  );
}

/* 6. Parentheses — ParenthesesIcon */
export function ParenthesesIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const tr = reduced ? INSTANT : { duration: baseSec * 0.85, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE };
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M8 21s-4 -3 -4 -9s4 -9 4 -9" initial={false} animate={active && !reduced ? { x: [0, -1.6, 0] } : { x: 0 }} transition={tr} />
      <motion.path d="M16 3s4 3 4 9s-4 9 -4 9" initial={false} animate={active && !reduced ? { x: [0, 1.6, 0] } : { x: 0 }} transition={tr} />
    </IconSvg>
  );
}

/* 7. Park — ParkIcon */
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
      <path d="M12 18h10" />
      <path d="M15 14l-2 6" /><path d="M19 14l2 6" /><path d="M21 14h-8" />
      <path d="M8 20v-5.922a2 2 0 0 0 -.586 -1.414L6.5 11.75" />
      <path d="M9.205 12.795L8 14" />
      <motion.path
        d="M13.248 9.998A4.5 4.5 0 0 0 11.75 8.6V8a1 1 0 0 0 -7.5 0a4.9 4.9 0 0 0 2.25 9H8"
        initial={false}
        style={pivot(8, 17)}
        animate={active && !reduced ? { rotate: [0, -6, 4, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 1.05, ease: EASE_IN_OUT_CURVE }}
      />
      <motion.circle
        cx="19" cy="6" r="2"
        initial={false}
        style={pivot(19, 6)}
        animate={active && !reduced ? { scale: [1, 1.2, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 8. ParkingMeter — ParkingMeterIcon */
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
      <path d="M15.282 19a1 1 0 0 0 .948 -.68l2.37 -6.988a7 7 0 1 0 -13.2 0l2.37 6.988a1 1 0 0 0 .948 .68z" />
      <path d="M12 19v3" />
      <path d="M11 15h2" /><path d="M12 12v3" />
      <motion.path
        d="M9 9a3 3 0 1 1 6 0"
        initial={false}
        style={pivot(12, 9)}
        animate={active && !reduced ? { pathLength: [0.25, 1], scale: [1, 1.08, 1] } : { pathLength: 1, scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 9. PawPrint — PawPrintIcon */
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
      <motion.path
        d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1 -6.84 1.045q-.64 -2.065 -2.7 -2.705A3.5 3.5 0 0 1 5.5 10Z"
        initial={false}
        style={pivot(9.2, 14.8)}
        animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }}
      />
      <motion.circle cx="11" cy="4" r="2" initial={false} style={pivot(11, 4)} animate={active && !reduced ? { scale: [1, 1.25, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.65, ease: EASE_OUT_CURVE }} />
      <motion.circle cx="18" cy="8" r="2" initial={false} style={pivot(18, 8)} animate={active && !reduced ? { scale: [1, 1.25, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.65, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }} />
      <motion.circle cx="20" cy="16" r="2" initial={false} style={pivot(20, 16)} animate={active && !reduced ? { scale: [1, 1.25, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.65, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }} />
    </IconSvg>
  );
}

/* 10. PcCase — PcCaseIcon */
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
      <rect width="14" height="20" x="5" y="2" rx="2" />
      <motion.path d="M9 6h6" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.65, ease: EASE_OUT_CURVE }} />
      <motion.path d="M9 10h6" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.65, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }} />
      <motion.path d="M15 14h.01" initial={false} style={pivot(15, 14)} animate={active && !reduced ? { scale: [1, 1.5, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.6, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }} />
    </IconSvg>
  );
}

/* 11. PenLine — PenLineIcon */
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
      <motion.path
        d="M21.174 6.812a1 1 0 0 0 -3.986 -3.987L3.842 16.174a2 2 0 0 0 -.5 .83l-1.321 4.352a.5 .5 0 0 0 .623 .622l4.353 -1.32a2 2 0 0 0 .83 -.497z"
        initial={false}
        style={pivot(2.5, 21.5)}
        animate={active && !reduced ? { rotate: [0, -8, 5, 0], x: [0, 0.8, 0] } : { rotate: 0, x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      />
      <motion.path
        d="M13 21h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.78, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 12. Pen — PenIcon */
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
      <motion.path
        d="M21.174 6.812a1 1 0 0 0 -3.986 -3.987L3.842 16.174a2 2 0 0 0 -.5 .83l-1.321 4.352a.5 .5 0 0 0 .623 .622l4.353 -1.32a2 2 0 0 0 .83 -.497z"
        initial={false}
        style={pivot(2.5, 21.5)}
        animate={active && !reduced ? { rotate: [0, -10, 6, 0], x: [0, 0.8, 0] } : { rotate: 0, x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.36, 0.72, 1], ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 13. PenOff — PenOffIcon */
export function PenOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g initial={false} animate={{ opacity: active && !reduced ? 0.78 : 1 }} transition={easeOut}>
        <path d="M10 10l-6.157 6.162a2 2 0 0 0 -.5 .833l-1.322 4.36a.5 .5 0 0 0 .622 .624l4.358 -1.323a2 2 0 0 0 .83 -.5L14 13.982" />
        <path d="M12.829 7.172l4.359 -4.346a1 1 0 1 1 3.986 3.986l-4.353 4.353" />
      </motion.g>
      <motion.path d="M2 2l20 20" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={quick} />
    </IconSvg>
  );
}

/* 14. PenTool — PenToolIcon */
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
      <path d="M18.648 12.352a1.205 1.205 0 0 1 1.704 0l1.296 1.296a1.205 1.205 0 0 1 0 1.704l-6.296 6.296a1.205 1.205 0 0 1 -1.704 0l-1.296 -1.296a1.205 1.205 0 0 1 0 -1.704z" />
      <motion.g
        initial={false}
        style={pivot(15, 15)}
        animate={active && !reduced ? { rotate: [0, -7, 4, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M18 13l-.654 -4.736a4 4 0 0 0 -2.756 -3.266l-9.163 -2.9a2 2 0 0 0 -2.017 .493l-.82 .819a2 2 0 0 0 -.492 2.017l2.9 9.163a4 4 0 0 0 3.266 2.756L13 18" />
        <path d="M3 3l6.586 6.586" />
        <circle cx="11" cy="11" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 15. PencilLine — PencilLineIcon */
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
        style={pivot(2.5, 21.5)}
        animate={active && !reduced ? { rotate: [0, -8, 5, 0], x: [0, 0.8, 0] } : { rotate: 0, x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M21.174 6.812a1 1 0 0 0 -3.986 -3.987L3.842 16.174a2 2 0 0 0 -.5 .83l-1.321 4.352a.5 .5 0 0 0 .623 .622l4.353 -1.32a2 2 0 0 0 .83 -.497z" />
        <path d="M15 5l4 4" />
      </motion.g>
      <motion.path d="M13 21h8" initial={false} animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.78, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }} />
    </IconSvg>
  );
}

/* 16. PencilRuler — PencilRulerIcon */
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
      <path d="M13 7L8.7 2.7a2.41 2.41 0 0 0 -3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13" />
      <path d="M8 6l2 -2" />
      <path d="M18 16l2 -2" />
      <path d="M17 11l4.3 4.3c.94 .94 .94 2.46 0 3.4l-2.6 2.6c-.94 .94 -2.46 .94 -3.4 0L11 17" />
      <motion.g
        initial={false}
        style={pivot(2.5, 21.5)}
        animate={active && !reduced ? { rotate: [0, -8, 5, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M21.174 6.812a1 1 0 0 0 -3.986 -3.987L3.842 16.174a2 2 0 0 0 -.5 .83l-1.321 4.352a.5 .5 0 0 0 .623 .622l4.353 -1.32a2 2 0 0 0 .83 -.497z" />
        <path d="M15 5l4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 17. PencilSparkles — PencilSparklesIcon */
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
        style={pivot(2.5, 21.5)}
        animate={active && !reduced ? { rotate: [0, -8, 4, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M21.174 6.813a2.82 2.82 0 0 0 -3.986 -3.987L3.842 16.175a2 2 0 0 0 -.5 .83l-1.321 4.352a.5 .5 0 0 0 .623 .622l4.353 -1.32a2 2 0 0 0 .83 -.497z" />
        <path d="M15.007 5.008l3.987 3.986" />
      </motion.g>
      <motion.g initial={false} style={pivot(4, 7)} animate={active && !reduced ? { scale: [1, 1.28, 0.85, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.78, ease: EASE_IN_OUT_CURVE }}>
        <path d="M4 5v4" /><path d="M6 7H2" />
      </motion.g>
      <motion.g initial={false} style={pivot(20, 17)} animate={active && !reduced ? { scale: [1, 1.28, 0.85, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.78, delay: active ? baseSec * 0.14 : 0, ease: EASE_IN_OUT_CURVE }}>
        <path d="M20 15v4" /><path d="M22 17h-4" />
      </motion.g>
      <path d="M10 3H8" /><path d="M9 2v2" />
    </IconSvg>
  );
}

/* 18. Pentagon — PentagonIcon */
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
      <motion.path
        d="M10.83 2.38a2 2 0 0 1 2.34 0l8 5.74a2 2 0 0 1 .73 2.25l-3.04 9.26a2 2 0 0 1 -1.9 1.37H7.04a2 2 0 0 1 -1.9 -1.37L2.1 10.37a2 2 0 0 1 .73 -2.25z"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { pathLength: [0.3, 1], scale: [1, 1.06, 1] } : { pathLength: 1, scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 19. PerfumeBottle — PerfumeBottleIcon */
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
      <path d="M5 22h6.072" />
      <path d="M8.127 22A8 8 0 0 1 4 15a3 3 0 0 1 .879 -2.121C6.879 10.879 10 10 10 7" />
      <path d="M15 5c8 -1 8.328 7.676 5 9.536" />
      <path d="M15.802 10.308C14.776 9.465 14 8.496 14 7" />
      <rect width="6" height="5" x="9" y="2" rx="1" />
      <motion.circle cx="18" cy="18" r="4" initial={false} style={pivot(18, 18)} animate={active && !reduced ? { scale: [1, 1.09, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.8, ease: EASE_IN_OUT_CURVE }} />
      <motion.g initial={false} animate={active && !reduced ? { x: [0, -1.2, 0], opacity: [1, 0.35, 1] } : { x: 0, opacity: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }}>
        <path d="M2 2h.01" /><path d="M2 7h.01" /><path d="M5 4.5h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 20. PersonArmsSpread — PersonArmsSpreadIcon */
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
      <circle cx="12" cy="4" r="1" fill="currentColor" />
      <path d="M12 8v6" />
      <path d="M16 21l-.59 -1.27A32.6 32.6 0 0 0 12 14a32.6 32.6 0 0 0 -3.41 5.73L8 21" />
      <motion.path d="M5 6s3.5 2 7 2s7 -2 7 -2" initial={false} style={pivot(12, 8)} animate={active && !reduced ? { y: [0, -1.4, 0], scaleX: [1, 1.06, 1] } : { y: 0, scaleX: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_IN_OUT_CURVE }} />
    </IconSvg>
  );
}

/* 21. PersonCycling — PersonCyclingIcon */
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
      <motion.g initial={false} animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }} transition={reduced ? INSTANT : { duration: baseSec * 0.95, ease: EASE_IN_OUT_CURVE }}>
        <circle cx="18.5" cy="17.5" r="3.5" />
        <circle cx="5.5" cy="17.5" r="3.5" />
        <motion.g initial={false} style={pivot(12, 17.5)} animate={active && !reduced ? { rotate: [0, 6, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { duration: baseSec * 0.95, ease: EASE_IN_OUT_CURVE }}>
          <path d="M12 17.5v-2.672a2 2 0 0 0 -.586 -1.414l-2.006 -2.006a.5 .5 0 0 1 .053 -.754l3.116 -2.337a.5 .5 0 0 1 .716 .123l1.113 1.67a2 2 0 0 0 1.664 .89H17" />
          <circle cx="16" cy="5" r="1" fill="currentColor" />
        </motion.g>
      </motion.g>
    </IconSvg>
  );
}

/* 22. PersonHeight — PersonHeightIcon */
export function PersonHeightIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const a = active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 };
  const t = (f: number) => (reduced ? INSTANT : { duration: baseSec * 0.65, delay: active ? baseSec * f : 0, ease: EASE_OUT_CURVE });
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="8" cy="4" r="1" fill="currentColor" />
      <path d="M8 8v6" />
      <path d="M3 13s2.415 -5 5 -5s5 5 5 5" />
      <path d="M11 21l-.578 -1.734A26.6 26.6 0 0 0 8 14a26.6 26.6 0 0 0 -2.422 5.266L5 21" />
      <motion.path d="M21 20h-4" initial={false} animate={a} transition={t(0)} />
      <motion.path d="M21 16h-2" initial={false} animate={a} transition={t(0.06)} />
      <motion.path d="M21 12h-4" initial={false} animate={a} transition={t(0.12)} />
      <motion.path d="M21 8h-2" initial={false} animate={a} transition={t(0.18)} />
      <motion.path d="M21 4h-4" initial={false} animate={a} transition={t(0.24)} />
    </IconSvg>
  );
}

/* 23. Person — PersonIcon */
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
      <path d="M12 8v6" />
      <path d="M15 21l-.578 -1.734A26.6 26.6 0 0 0 12 14a26.6 26.6 0 0 0 -2.422 5.266L9 21" />
      <motion.path d="M7 13s2.415 -5 5 -5s5 5 5 5" initial={false} style={pivot(12, 8)} animate={active && !reduced ? { y: [0, -0.9, 0] } : { y: 0 }} transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_IN_OUT_CURVE }} />
      <motion.circle cx="12" cy="4" r="1" fill="currentColor" initial={false} style={pivot(12, 4)} animate={active && !reduced ? { y: [0, -1, 0], scale: [1, 1.15, 1] } : { y: 0, scale: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_IN_OUT_CURVE }} />
    </IconSvg>
  );
}

/* 24. PersonRunning — PersonRunningIcon */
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
        style={pivot(12, 16)}
        animate={active && !reduced ? { x: [0, 2.2, 0], y: [0, -1, 0], rotate: [0, 6, 0] } : { x: 0, y: 0, rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.95, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <circle cx="13" cy="4" r="1" fill="currentColor" />
        <path d="M14 21v-3.599a2 2 0 0 0 -.857 -1.64l-1.886 -1.314a2 2 0 0 1 -.74 -2.317L12 8" />
        <path d="M19 11h-2.173a1 1 0 0 1 -.835 -.45L14.904 8.9a2 2 0 0 0 -1.67 -.9H9.597a2 2 0 0 0 -1.485 .66L6 11" />
        <path d="M4 19h2.354a2 2 0 0 0 1.725 -.988l.58 -.988" />
      </motion.g>
    </IconSvg>
  );
}

/* 25. PersonSitting — PersonSittingIcon */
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
      <path d="M13 18h-2.959a3 3 0 0 1 -2.959 -2.507L6 9" />
      <motion.g
        initial={false}
        style={pivot(10, 15)}
        animate={active && !reduced ? { rotate: [0, 7, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M17 21v-6a1 1 0 0 0 -1 -1h-4.153a1 1 0 0 1 -.986 -.836L10 8" />
        <circle cx="10" cy="4" r="1" fill="currentColor" />
      </motion.g>
    </IconSvg>
  );
}

/* 26. PersonSwimming — PersonSwimmingIcon */
export function PersonSwimmingIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.g initial={false} animate={active && !reduced ? { x: [0, 1.4, 0], y: [0, -0.8, 0] } : { x: 0, y: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.15, ease: "easeInOut" }}>
        <path d="M11 10l-4 5" />
        <path d="M6 4s.17 4.706 5 6c.978 .262 2.092 .617 2.745 1C16.315 12.507 17 15 17 15" />
        <circle cx="14.914" cy="6.414" r="1" fill="currentColor" />
      </motion.g>
      <motion.path d="M2 15q2.5 2 5 0t5 0t5 0t5 0" initial={false} animate={active && !reduced ? { x: [0, -1.6, 0] } : { x: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.2, ease: "easeInOut" }} />
      <motion.path d="M2 20q2.5 2 5 0t5 0t5 0t5 0" initial={false} animate={active && !reduced ? { x: [0, 1.6, 0] } : { x: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.2, ease: "easeInOut", delay: t.baseSec * 0.08 }} />
    </svg>
  );
}

/* 27. PersonWalkingCane — PersonWalkingCaneIcon */
export function PersonWalkingCaneIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.g initial={false} animate={active && !reduced ? { x: [0, -1.2, 0], y: [0, -0.7, 0] } : { x: 0, y: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.15, ease: "easeInOut" }}>
        <path d="M21 21l-6 -9h-1.392a2 2 0 0 1 -1.696 -.94l-1.325 -2.12A2 2 0 0 0 8.893 8H7.385a2 2 0 0 0 -.743 .143l-1.436 .575a2 2 0 0 0 -1.046 .962L3 12" />
        <path d="M3 21l2.035 -1.645a2 2 0 0 0 .696 -1.122l.384 -1.733" />
        <circle cx="9" cy="4" r="1" fill="currentColor" />
      </motion.g>
      <motion.path d="M12 21l-1.796 -5.069a2 2 0 0 0 -.693 -.937l-1.56 -1.16a1 1 0 0 1 -.4 -.893L8 8" initial={false} style={pivot(8, 8)} animate={active && !reduced ? { rotate: [0, -9, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.15, ease: "easeInOut" }} />
    </svg>
  );
}

/* 28. PersonWalking — PersonWalkingIcon */
export function PersonWalkingIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.g initial={false} animate={active && !reduced ? { x: [0, 1.4, 0], y: [0, -0.9, 0] } : { x: 0, y: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.1, ease: "easeInOut" }}>
        <path d="M7 12l1.16 -2.32a2 2 0 0 1 1.046 -.962l1.436 -.575A2 2 0 0 1 11.385 8h2.174a2 2 0 0 1 1.897 1.367l.282 .847a2 2 0 0 0 1.003 1.156L18 12" />
        <circle cx="14" cy="4" r="1" fill="currentColor" />
      </motion.g>
      <motion.path d="M17 21l-1.774 -4.119a2 2 0 0 0 -.694 -.85l-2.275 -1.584a2 2 0 0 1 -.74 -2.317L13 8" initial={false} style={pivot(13, 8)} animate={active && !reduced ? { rotate: [0, 9, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.1, ease: "easeInOut" }} />
      <motion.path d="M6 21l2.429 -1.62a2 2 0 0 0 .788 -1.031l.442 -1.325" initial={false} style={pivot(9.66, 17.02)} animate={active && !reduced ? { rotate: [0, -10, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.1, ease: "easeInOut" }} />
    </svg>
  );
}

/* 29. PersonWheelchair — PersonWheelchairIcon */
export function PersonWheelchairIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.g initial={false} animate={active && !reduced ? { x: [0, 1.6, 0] } : { x: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.1, ease: "easeInOut" }}>
        <path d="M9 11h4" />
        <path d="M9 8v6a1 1 0 0 0 1 1h5.256a1 1 0 0 1 .958 .713l1.072 3.574a1 1 0 0 0 .958 .713H19" />
        <circle cx="9" cy="4" r="1" fill="currentColor" />
        <motion.path d="M5 13a5 5 0 0 0 8 6" initial={false} style={pivot(9, 16)} animate={active && !reduced ? { rotate: [0, 20, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.1, ease: "easeInOut" }} />
      </motion.g>
    </svg>
  );
}

/* 30. PersonWheelchairMobility — PersonWheelchairMobilityIcon */
export function PersonWheelchairMobilityIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.g initial={false} animate={active && !reduced ? { x: [0, 1.8, 0] } : { x: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.1, ease: "easeInOut" }}>
        <path d="M18 19v-5.78a1 1 0 0 0 -1.196 -.98L13 13" />
        <path d="M5 8l2.527 -2.527a1 1 0 0 1 1.091 -.215l4.802 2a.5 .5 0 0 1 .215 .753L11.14 11.5" />
        <circle cx="16" cy="4" r="1" fill="currentColor" />
        <motion.path d="M13.76 17.5a5 5 0 0 0 -6.88 -6" initial={false} style={pivot(9, 16)} animate={active && !reduced ? { rotate: [0, 18, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.1, ease: "easeInOut" }} />
        <motion.path d="M4.24 14.5a5 5 0 0 0 6.88 6" initial={false} style={pivot(9, 16)} animate={active && !reduced ? { rotate: [0, 18, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.1, ease: "easeInOut" }} />
      </motion.g>
    </svg>
  );
}

/* 31. PersonsHoldingHands — PersonsHoldingHandsIcon */
export function PersonsHoldingHandsIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M10 21l-.578 -1.734A26.6 26.6 0 0 0 7 14a26.6 26.6 0 0 0 -2.422 5.266L4 21" />
      <path d="M17 8v6" />
      <path d="M20 21l-.578 -1.734A26.6 26.6 0 0 0 17 14a26.6 26.6 0 0 0 -2.422 5.266L14 21" />
      <path d="M7 8v6" />
      <motion.path d="M2 13s2.415 -5 5 -5s5 5 5 5s2.415 -5 5 -5s5 5 5 5" initial={false} animate={active && !reduced ? { y: [0, -1.2, 0] } : { y: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec, ease: "easeInOut" }} />
      <motion.circle cx="7" cy="4" r="1" fill="currentColor" initial={false} animate={active && !reduced ? { y: [0, -1.2, 0] } : { y: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec, ease: "easeInOut" }} />
      <motion.circle cx="17" cy="4" r="1" fill="currentColor" initial={false} animate={active && !reduced ? { y: [0, -1.2, 0] } : { y: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec, ease: "easeInOut", delay: t.baseSec * 0.08 }} />
    </svg>
  );
}

/* 32. Phi — PhiIcon */
export function PhiIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.circle cx="12" cy="12" r="7" initial={false} style={pivot(12, 12)} animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <motion.path d="M12 2v20" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 33. PhilippinePeso — PhilippinePesoIcon */
export function PhilippinePesoIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6 20V5a1 1 0 0 1 1 -1h5a6 6 0 0 1 0 12H6" />
      <motion.path d="M4 8h16" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.quick} />
      <motion.path d="M4 12h16" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.1 }} />
    </svg>
  );
}

/* 34. PhoneForwarded — PhoneForwardedIcon */
export function PhoneForwardedIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M13.832 16.568a1 1 0 0 0 1.213 -.303l.355 -.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2A18 18 0 0 1 2 4a2 2 0 0 1 2 -2h3a2 2 0 0 1 2 2v3a2 2 0 0 1 -.8 1.6l-.468 .351a1 1 0 0 0 -.292 1.233a14 14 0 0 0 6.392 6.384" />
      <motion.g initial={false} animate={active && !reduced ? { x: [0, 2.2, 0] } : { x: 0 }} transition={reduced ? INSTANT : t.easeInOut}>
        <path d="M14 6h8" />
        <path d="M18 2l4 4l-4 4" />
      </motion.g>
    </svg>
  );
}

/* 35. PhoneIncoming — PhoneIncomingIcon */
export function PhoneIncomingIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M13.832 16.568a1 1 0 0 0 1.213 -.303l.355 -.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2A18 18 0 0 1 2 4a2 2 0 0 1 2 -2h3a2 2 0 0 1 2 2v3a2 2 0 0 1 -.8 1.6l-.468 .351a1 1 0 0 0 -.292 1.233a14 14 0 0 0 6.392 6.384" />
      <motion.g initial={false} animate={active && !reduced ? { x: [0, -1.8, 0], y: [0, 1.8, 0] } : { x: 0, y: 0 }} transition={reduced ? INSTANT : t.easeInOut}>
        <path d="M16 2v6h6" />
        <path d="M22 2l-6 6" />
      </motion.g>
    </svg>
  );
}

/* 36. PhoneMissed — PhoneMissedIcon */
export function PhoneMissedIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M13.832 16.568a1 1 0 0 0 1.213 -.303l.355 -.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2A18 18 0 0 1 2 4a2 2 0 0 1 2 -2h3a2 2 0 0 1 2 2v3a2 2 0 0 1 -.8 1.6l-.468 .351a1 1 0 0 0 -.292 1.233a14 14 0 0 0 6.392 6.384" />
      <motion.path d="M16 2l6 6" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.quick} />
      <motion.path d="M22 2l-6 6" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.1 }} />
    </svg>
  );
}

/* 37. PhoneOutgoing — PhoneOutgoingIcon */
export function PhoneOutgoingIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M13.832 16.568a1 1 0 0 0 1.213 -.303l.355 -.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2A18 18 0 0 1 2 4a2 2 0 0 1 2 -2h3a2 2 0 0 1 2 2v3a2 2 0 0 1 -.8 1.6l-.468 .351a1 1 0 0 0 -.292 1.233a14 14 0 0 0 6.392 6.384" />
      <motion.g initial={false} animate={active && !reduced ? { x: [0, 1.8, 0], y: [0, -1.8, 0] } : { x: 0, y: 0 }} transition={reduced ? INSTANT : t.easeInOut}>
        <path d="M16 8l6 -6" />
        <path d="M22 8V2h-6" />
      </motion.g>
    </svg>
  );
}

/* 38. Pi — PiIcon */
export function PiIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.path d="M4 7c0 -1.7 1.3 -3 3 -3h13" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.quick} />
      <motion.path d="M9 4v16" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.08 }} />
      <motion.path d="M18 20c-1.7 0 -3 -1.3 -3 -3V4" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.14 }} />
    </svg>
  );
}

/* 39. Piano — PianoIcon */
export function PianoIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2 13h20" />
      <path d="M22 11.5A3.5 3.5 0 0 0 18.5 8a3.52 3.52 0 0 1 -3.173 -2A7 7 0 0 0 2 9v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2 -2z" />
      <motion.path d="M6 13v4" initial={false} animate={active && !reduced ? { y: [0, 1.5, 0] } : { y: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 0.6, ease: "easeInOut" }} />
      <motion.path d="M10 13v4" initial={false} animate={active && !reduced ? { y: [0, 1.5, 0] } : { y: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 0.6, ease: "easeInOut", delay: t.baseSec * 0.08 }} />
      <motion.path d="M14 13v4" initial={false} animate={active && !reduced ? { y: [0, 1.5, 0] } : { y: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 0.6, ease: "easeInOut", delay: t.baseSec * 0.16 }} />
      <motion.path d="M18 13v4" initial={false} animate={active && !reduced ? { y: [0, 1.5, 0] } : { y: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 0.6, ease: "easeInOut", delay: t.baseSec * 0.24 }} />
    </svg>
  );
}

/* 40. Pickaxe — PickaxeIcon */
export function PickaxeIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} style={pivot(4, 20)} animate={active && !reduced ? { rotate: [0, -14, 6, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.15, ease: "easeInOut" }}>
        <path d="M14 13l-8.381 8.38a1 1 0 0 1 -3.001 -3L11 9.999" />
        <path d="M15.973 4.027A13 13 0 0 0 5.902 2.373c-1.398 .342 -1.092 2.158 .277 2.601a19.9 19.9 0 0 1 5.822 3.024" />
        <path d="M16.001 11.999a19.9 19.9 0 0 1 3.024 5.824c.444 1.369 2.26 1.676 2.603 .278A13 13 0 0 0 20 8.069" />
        <path d="M18.352 3.352a1.205 1.205 0 0 0 -1.704 0l-5.296 5.296a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l5.296 -5.296a1.205 1.205 0 0 0 0 -1.704z" />
      </motion.g>
    </svg>
  );
}

/* 41. PictureInPicture2 — PictureInPicture2Icon */
export function PictureInPicture2Icon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M21 9V6a2 2 0 0 0 -2 -2H4a2 2 0 0 0 -2 2v10c0 1.1 .9 2 2 2h4" />
      <motion.rect width="10" height="7" x="12" y="13" rx="2" initial={false} style={pivot(17, 16.5)} animate={active && !reduced ? { scale: [1, 1.1, 1] } : { scale: 1 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 42. PictureInPicture — PictureInPictureIcon */
export function PictureInPictureIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M21 10V7a2 2 0 0 0 -2 -2h-7" />
      <path d="M3 14v2a2 2 0 0 0 2 2h3" />
      <motion.g initial={false} animate={active && !reduced ? { x: [0, 1.4, 0], y: [0, 1.4, 0] } : { x: 0, y: 0 }} transition={reduced ? INSTANT : t.easeInOut}>
        <path d="M2 10h6V4" />
        <path d="M2 4l6 6" />
      </motion.g>
      <motion.rect width="10" height="7" x="12" y="14" rx="1" initial={false} style={pivot(17, 17.5)} animate={active && !reduced ? { scale: [1, 1.09, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...t.easeOut, delay: t.baseSec * 0.08 }} />
    </svg>
  );
}

/* 43. PilcrowLeft — PilcrowLeftIcon */
export function PilcrowLeftIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M14 3v11" />
      <path d="M14 9h-3a3 3 0 0 1 0 -6h9" />
      <path d="M18 3v11" />
      <motion.g initial={false} animate={active && !reduced ? { x: [0, -2.0, 0] } : { x: 0 }} transition={reduced ? INSTANT : t.easeInOut}>
        <path d="M22 18H2l4 -4" />
        <path d="M6 22l-4 -4" />
      </motion.g>
    </svg>
  );
}

/* 44. Pilcrow — PilcrowIcon */
export function PilcrowIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.path d="M19 4H9.5a4.5 4.5 0 0 0 0 9H13" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.quick} />
      <motion.path d="M13 4v16" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.08 }} />
      <motion.path d="M17 4v16" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.14 }} />
    </svg>
  );
}

/* 45. PilcrowRight — PilcrowRightIcon */
export function PilcrowRightIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M10 3v11" />
      <path d="M10 9H7a1 1 0 0 1 0 -6h8" />
      <path d="M14 3v11" />
      <motion.g initial={false} animate={active && !reduced ? { x: [0, 2.0, 0] } : { x: 0 }} transition={reduced ? INSTANT : t.easeInOut}>
        <path d="M18 14l4 4H2" />
        <path d="M22 18l-4 4" />
      </motion.g>
    </svg>
  );
}

/* 46. PillBottle — PillBottleIcon */
export function PillBottleIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M18 11h-4a1 1 0 0 0 -1 1v5a1 1 0 0 0 1 1h4" />
      <path d="M6 7v13a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2V7" />
      <motion.rect width="16" height="5" x="4" y="2" rx="1" initial={false} animate={active && !reduced ? { y: [0, -2.0, 0] } : { y: 0 }} transition={reduced ? INSTANT : t.easeInOut} />
    </svg>
  );
}

/* 47. Pill — PillIcon */
export function PillIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.g initial={false} style={pivot(12, 12)} animate={active && !reduced ? { rotate: [0, -14, 6, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.1, ease: "easeInOut" }}>
        <path d="M10.5 20.5l10 -10a4.95 4.95 0 1 0 -7 -7l-10 10a4.95 4.95 0 1 0 7 7" />
        <path d="M8.5 8.5l7 7" />
      </motion.g>
    </svg>
  );
}

/* 48. Pizza — PizzaIcon */
export function PizzaIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.g initial={false} style={pivot(21.5, 21.5)} animate={active && !reduced ? { rotate: [0, -7, 4, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.1, ease: "easeInOut" }}>
        <path d="M21.964 20.732a1 1 0 0 1 -1.232 1.232l-18 -5a1 1 0 0 1 -.695 -1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232 .695z" />
        <path d="M17.775 5.654a15.68 15.68 0 0 0 -12.121 12.12" />
        <path d="M18.8 9.3a1 1 0 0 0 2.1 7.7" />
        <motion.path d="M12 14l-1 1" initial={false} style={pivot(11.5, 14.5)} animate={active && !reduced ? { scale: [1, 1.25, 1] } : { scale: 1 }} transition={reduced ? INSTANT : t.quick} />
        <motion.path d="M13.75 18.25l-1.25 1.42" initial={false} style={pivot(13.13, 18.96)} animate={active && !reduced ? { scale: [1, 1.25, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.1 }} />
      </motion.g>
    </svg>
  );
}

/* 49. Plane — PlaneIcon */
export function PlaneIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path d="M17.8 19.2L16 11l3.5 -3.5C21 6 21.5 4 21 3c-1 -.5 -3 0 -4.5 1.5L13 8L4.8 6.2c-.5 -.1 -.9 .1 -1.1 .5l-.3 .5c-.2 .5 -.1 1 .3 1.3L9 12l-2 3H4l-1 1l3 2l2 3l1 -1v-3l3 -2l3.5 5.3c.3 .4 .8 .5 1.3 .3l.5 -.2c.4 -.3 .6 -.7 .5 -1.2" initial={false} animate={active && !reduced ? { x: [0, 2.2, 0], y: [0, -2.2, 0] } : { x: 0, y: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.15, ease: "easeInOut" }} />
    </svg>
  );
}

/* 50. PlaneOff — PlaneOffIcon */
export function PlaneOffIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M16.328 10.672L19.5 7.5C21 6 21.5 4 21 3c-1 -.5 -3 0 -4.5 1.5l-3.172 3.172" />
      <path d="M6.594 6.594L4.8 6.2c-.5 -.1 -.9 .1 -1.1 .5l-.3 .5c-.2 .5 -.1 1 .3 1.3L9 12l-2 3H4l-1 1l3 2l2 3l1 -1v-3l3 -2l3.5 5.3c.3 .4 .8 .5 1.3 .3l.5 -.2c.4 -.3 .6 -.7 .5 -1.2l-.394 -1.794" />
      <motion.path d="M2 2l20 20" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 51. PlaneTakeoff — PlaneTakeoffIcon */
export function PlaneTakeoffIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M2 22h20" />
      <motion.path d="M6.36 17.4L4 17l-2 -4l1.1 -.55a2 2 0 0 1 1.8 0l.17 .1a2 2 0 0 0 1.8 0L8 12L5 6l.9 -.45a2 2 0 0 1 2.09 .2l4.02 3a2 2 0 0 0 2.1 .2l4.19 -2.06a2.4 2.4 0 0 1 1.73 -.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38 .76c-.23 .46 -.6 .84 -1.07 1.08L7.58 17.2a2 2 0 0 1 -1.22 .18Z" initial={false} style={pivot(12, 12)} animate={active && !reduced ? { x: [0, 2.2, 0], y: [0, -2.0, 0], rotate: [0, -6, 0] } : { x: 0, y: 0, rotate: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.2, ease: "easeInOut" }} />
    </svg>
  );
}

/* 52. PlantPot — PlantPotIcon */
export function PlantPotIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M18 17l-1.085 3.58A2 2 0 0 1 15 22H9.002a2 2 0 0 1 -1.913 -1.418L6 17" />
      <path d="M5 17h14" />
      <motion.path d="M14 8.536V6a4 4 0 0 1 4 -4h1.5a.5 .5 0 0 1 .5 .5V4a4 4 0 0 1 -4 4a4 4 0 0 0 -4 4a5 5 0 0 1 -8 -4a5 5 0 0 1 8 4c0 2 1 3 1 5" initial={false} style={pivot(12, 17)} animate={active && !reduced ? { rotate: [0, -6, 4, 0], scaleY: [1, 1.07, 1] } : { rotate: 0, scaleY: 1 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.15, ease: "easeInOut" }} />
    </svg>
  );
}

/* 53. PlayOff — PlayOffIcon */
export function PlayOffIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M10.215 4.56l9.79 5.71a2 2 0 0 1 .003 3.458l-.393 .23" />
      <path d="M16.042 16.042l-8.034 4.686A2 2 0 0 1 5 19V5" />
      <motion.path d="M2 2l20 20" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 54. PlayingCard — PlayingCardIcon */
export function PlayingCardIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="14" height="20" x="5" y="2" rx="2" />
      <motion.path d="M12.832 8.445a1 1 0 0 0 -1.589 -.098l-2.075 3.098a1 1 0 0 0 0 1.11l2 3a1 1 0 0 0 1.664 0l2 -3a1 1 0 0 0 0 -1.11z" initial={false} style={pivot(12, 12)} animate={active && !reduced ? { scale: [1, 1.16, 1] } : { scale: 1 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 55. PlayingCardsFan — PlayingCardsFanIcon */
export function PlayingCardsFanIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M18 7.777V4a2 2 0 0 0 -2 -2h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 1.137 1.805" />
      <motion.path d="M8 4.389l-4.364 .809a2 2 0 0 0 -1.602 2.33l1.822 9.833a2 2 0 0 0 2.331 1.602l2.542 -.47" initial={false} style={pivot(10, 18)} animate={active && !reduced ? { rotate: [0, -8, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : t.easeInOut} />
      <motion.path d="M12.65 7.65a2 2 0 0 1 2.629 -1.046l5.51 2.374a2 2 0 0 1 1.046 2.628l-3.957 9.184a2 2 0 0 1 -2.628 1.046l-5.51 -2.374a2 2 0 0 1 -1.046 -2.628z" initial={false} style={pivot(12, 18)} animate={active && !reduced ? { rotate: [0, 8, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : t.easeInOut} />
    </svg>
  );
}

/* 56. PlayingCards — PlayingCardsIcon */
export function PlayingCardsIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path d="M7.18 20.827l-5 -11a2 2 0 0 1 .993 -2.647L7 5.44" initial={false} style={pivot(7, 20)} animate={active && !reduced ? { rotate: [0, -8, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : t.easeInOut} />
      <rect width="14" height="20" x="7" y="2" rx="2" />
      <motion.path d="M14.832 8.445a1 1 0 0 0 -1.589 -.098l-2.075 3.098a1 1 0 0 0 0 1.11l2 3a1 1 0 0 0 1.664 0l2 -3a1 1 0 0 0 0 -1.11z" initial={false} style={pivot(14, 12)} animate={active && !reduced ? { scale: [1, 1.14, 1] } : { scale: 1 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 57. Plug2 — Plug2Icon */
export function Plug2Icon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.g initial={false} animate={active && !reduced ? { y: [0, 1.8, 0] } : { y: 0 }} transition={reduced ? INSTANT : t.easeInOut}>
        <path d="M9 2v6" />
        <path d="M15 2v6" />
      </motion.g>
      <path d="M5 8h14" />
      <path d="M6 11V8h12v3a6 6 0 1 1 -12 0" />
      <path d="M12 17v5" />
    </svg>
  );
}

/* 58. PlugZap — PlugZapIcon */
export function PlugZapIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6 -6l-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z" />
      <path d="M2 22l3 -3" />
      <path d="M7.5 13.5L10 11" />
      <path d="M10.5 16.5L13 14" />
      <motion.path d="M18 3l-4 4h6l-4 4" initial={false} style={pivot(17, 7)} animate={active && !reduced ? { pathLength: [0.15, 1], scale: [1, 1.12, 1] } : { pathLength: 1, scale: 1 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 59. PocketKnife — PocketKnifeIcon */
export function PocketKnifeIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M3 2v1c0 1 2 1 2 2S3 6 3 7s2 1 2 2s-2 1 -2 2s2 1 2 2" />
      <path d="M18 6h.01" />
      <path d="M6 18h.01" />
      <path d="M20.83 8.83a4 4 0 0 0 -5.66 -5.66l-12 12a4 4 0 1 0 5.66 5.66Z" />
      <motion.path d="M18 11.66V22a4 4 0 0 0 4 -4V6" initial={false} style={pivot(19, 11)} animate={active && !reduced ? { rotate: [0, -8, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : t.easeInOut} />
    </svg>
  );
}

/* 60. Podium — PodiumIcon */
export function PodiumIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M9 15a1 1 0 0 0 -1 -1H4a1 1 0 0 0 -1 1v5a1 1 0 0 0 1 1h16a1 1 0 0 0 1 -1v-3a1 1 0 0 0 -1 -1h-4a1 1 0 0 0 -1 1" />
      <motion.path d="M9 21V11a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10" initial={false} style={pivot(12, 21)} animate={active && !reduced ? { scaleY: [1, 1.08, 1] } : { scaleY: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <motion.path d="M12 6V2h-1" initial={false} animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 61. Pointer — PointerIcon */
export function PointerIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.g initial={false} style={pivot(12, 14)} animate={active && !reduced ? { y: [0, 1.6, 0], scale: [1, 0.94, 1] } : { y: 0, scale: 1 }} transition={reduced ? INSTANT : t.easeOut}>
        <path d="M22 14a8 8 0 0 1 -8 8" />
        <path d="M18 11v-1a2 2 0 0 0 -2 -2a2 2 0 0 0 -2 2" />
        <path d="M14 10V9a2 2 0 0 0 -2 -2a2 2 0 0 0 -2 2v1" />
        <path d="M10 9.5V4a2 2 0 0 0 -2 -2a2 2 0 0 0 -2 2v10" />
        <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1 -8 8h-2c-2.8 0 -4.5 -.86 -5.99 -2.34l-3.6 -3.6a2 2 0 0 1 2.83 -2.82L7 15" />
      </motion.g>
    </svg>
  );
}

/* 62. PointerOff — PointerOffIcon */
export function PointerOffIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M10 4.5V4a2 2 0 0 0 -2.41 -1.957" />
      <path d="M13.9 8.4a2 2 0 0 0 -1.26 -1.295" />
      <path d="M21.7 16.2A8 8 0 0 0 22 14v-3a2 2 0 1 0 -4 0v-1a2 2 0 0 0 -3.63 -1.158" />
      <path d="M7 15l-1.8 -1.8a2 2 0 0 0 -2.79 2.86L6 19.7a7.74 7.74 0 0 0 6 2.3h2a8 8 0 0 0 5.657 -2.343" />
      <path d="M6 6v8" />
      <motion.path d="M2 2l20 20" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 63. Popsicle — PopsicleIcon */
export function PopsicleIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} style={pivot(22, 22)} animate={active && !reduced ? { rotate: [0, -9, 5, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.15, ease: "easeInOut" }}>
        <path d="M18.6 14.4c.8 -.8 .8 -2 0 -2.8l-8.1 -8.1a4.95 4.95 0 1 0 -7.1 7.1l8.1 8.1c.9 .7 2.1 .7 2.9 -.1Z" />
        <path d="M22 22l-5.5 -5.5" />
      </motion.g>
    </svg>
  );
}

/* 64. PoundSterling — PoundSterlingIcon */
export function PoundSterlingIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.path d="M17 18a2 2 0 0 1 -2 2H5a3 3 0 0 0 3 -3V8a4 4 0 0 1 8 0" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <motion.path d="M6 12h7" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.1 }} />
    </svg>
  );
}

/* 65. Power — PowerIcon */
export function PowerIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.path d="M18.4 6.6a9 9 0 1 1 -12.77 .04" initial={false} style={pivot(12, 12)} animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <motion.path d="M12 2v10" initial={false} animate={active && !reduced ? { y: [0, 1.8, 0] } : { y: 0 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 66. PowerOff — PowerOffIcon */
export function PowerOffIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M18.36 6.64A9 9 0 0 1 20.77 15" />
      <path d="M6.16 6.16a9 9 0 1 0 12.68 12.68" />
      <path d="M12 2v4" />
      <motion.path d="M2 2l20 20" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 67. Presentation — PresentationIcon */
export function PresentationIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2 3h20" />
      <motion.path d="M21 3v11a2 2 0 0 1 -2 2H5a2 2 0 0 1 -2 -2V3" initial={false} style={pivot(12, 3)} animate={active && !reduced ? { scaleY: [0.65, 1] } : { scaleY: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <path d="M7 21l5 -5l5 5" />
    </svg>
  );
}

/* 68. Printer3d — Printer3dIcon */
export function Printer3dIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 22V4a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v18" />
      <path d="M4 20h16" />
      <path d="M15 20v-3a1 1 0 0 0 -1 -1H9a1 1 0 0 0 -1 1v3" />
      <path d="M4 8h4" />
      <path d="M12 8h8" />
      <motion.g initial={false} animate={active && !reduced ? { x: [0, 3.0, 0] } : { x: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.25, ease: "easeInOut" }}>
        <path d="M8.635 10.093A2 2 0 0 1 8 8.631V7a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -.293 .707l-1 1a1 1 0 0 1 -1.414 0z" />
        <path d="M10 11v1" />
      </motion.g>
    </svg>
  );
}

/* 69. PrinterCheck — PrinterCheckIcon */
export function PrinterCheckIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M13.5 22H7a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1h10a1 1 0 0 1 1 1v.5" />
      <path d="M6 18H4a2 2 0 0 1 -2 -2v-5a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2v2" />
      <path d="M6 9V3a1 1 0 0 1 1 -1h10a1 1 0 0 1 1 1v6" />
      <motion.path d="M16 19l2 2l4 -4" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 70. Projector — ProjectorIcon */
export function ProjectorIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="9" cy="13" r="3" />
      <path d="M11.83 12H20a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2h2.17" />
      <path d="M16 16h2" />
      <motion.path d="M5 7L3 5" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.quick} />
      <motion.path d="M9 6V3" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.08 }} />
      <motion.path d="M13 7l2 -2" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.16 }} />
    </svg>
  );
}

/* 71. Proportions — ProportionsIcon */
export function ProportionsIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <motion.path d="M2 9h13a2 2 0 0 1 2 2v9" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <motion.path d="M12 9v11" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.12 }} />
    </svg>
  );
}

/* 72. Puzzle — PuzzleIcon */
export function PuzzleIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path d="M15.39 4.39a1 1 0 0 0 1.68 -.474a2.5 2.5 0 1 1 3.014 3.015a1 1 0 0 0 -.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1 -1.68 -.474a2.5 2.5 0 1 0 -3.014 3.015a1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1 -3.414 0L8.61 19.61a1 1 0 0 0 -1.68 .474a2.5 2.5 0 1 1 -3.014 -3.015a1 1 0 0 0 .474 -1.68l-1.683 -1.682a2.414 2.414 0 0 1 0 -3.414L4.39 8.61a1 1 0 0 1 1.68 .474a2.5 2.5 0 1 0 3.014 -3.015a1 1 0 0 1 -.474 -1.68l1.683 -1.682a2.414 2.414 0 0 1 3.414 0z" initial={false} style={pivot(12, 12)} animate={active && !reduced ? { rotate: [0, -10, 4, 0], scale: [1, 1.07, 1] } : { rotate: 0, scale: 1 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.1, ease: "easeInOut" }} />
    </svg>
  );
}

/* 73. Pyramid — PyramidIcon */
export function PyramidIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2.5 16.88a1 1 0 0 1 -.32 -1.43l9 -13.02a1 1 0 0 1 1.64 0l9 13.01a1 1 0 0 1 -.32 1.44l-8.51 4.86a2 2 0 0 1 -1.98 0Z" />
      <motion.path d="M12 2v20" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 74. QrCode — QrCodeIcon */
export function QrCodeIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.rect width="5" height="5" x="3" y="3" rx="1" initial={false} style={pivot(5.5, 5.5)} animate={active && !reduced ? { scale: [1, 1.14, 1] } : { scale: 1 }} transition={reduced ? INSTANT : t.quick} />
      <motion.rect width="5" height="5" x="16" y="3" rx="1" initial={false} style={pivot(18.5, 5.5)} animate={active && !reduced ? { scale: [1, 1.14, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.09 }} />
      <motion.rect width="5" height="5" x="3" y="16" rx="1" initial={false} style={pivot(5.5, 18.5)} animate={active && !reduced ? { scale: [1, 1.14, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.18 }} />
      <path d="M21 16h-3a2 2 0 0 0 -2 2v3" />
      <path d="M21 21v.01" />
      <path d="M12 7v3a2 2 0 0 1 -2 2H7" />
      <path d="M3 12h.01" />
      <path d="M12 3h.01" />
      <path d="M12 16v.01" />
      <path d="M16 12h1" />
      <path d="M21 12v.01" />
      <path d="M12 21v-1" />
    </svg>
  );
}

/* 75. QuestionMark — QuestionMarkIcon */
export function QuestionMarkIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.path d="M12 15c0 -2.48 5 -2.99 5 -6.5a5 4.5 0 0 0 -10 0" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <motion.path d="M12 20h.01" initial={false} animate={active && !reduced ? { y: [0, -1.5, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.14 }} />
    </svg>
  );
}

/* 76. Rabbit — RabbitIcon */
export function RabbitIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} style={pivot(12, 21)} animate={active && !reduced ? { y: [0, -2.4, 0], rotate: [0, -4, 0] } : { y: 0, rotate: 0 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.1, ease: "easeInOut" }}>
        <path d="M13 16a3 3 0 0 1 2.24 5" />
        <path d="M18 12h.01" />
        <path d="M18 21h-8a4 4 0 0 1 -4 -4a7 7 0 0 1 7 -7h.2L9.6 6.4a1 1 0 1 1 2.8 -2.8L15.8 7h.2c3.3 0 6 2.7 6 6v1a2 2 0 0 1 -2 2h-1a3 3 0 0 0 -3 3" />
        <path d="M20 8.54V4a2 2 0 1 0 -4 0v3" />
        <path d="M7.612 12.524a3 3 0 1 0 -1.6 4.3" />
      </motion.g>
    </svg>
  );
}

/* 77. Radiation — RadiationIcon */
export function RadiationIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 12h.01" />
      <motion.g initial={false} style={pivot(12, 12)} animate={active && !reduced ? { rotate: 60 } : { rotate: 0 }} transition={reduced ? INSTANT : t.easeInOut}>
        <path d="M14 15.464a4 4 0 0 1 -4 0l-2.472 4.282a1 1 0 0 0 .465 1.416a10 10 0 0 0 8.014 0a1 1 0 0 0 .465 -1.416z" />
        <path d="M16 12a4 4 0 0 0 -2 -3.464l2.472 -4.282a1 1 0 0 1 1.46 -.305a10 10 0 0 1 4.006 6.94A1 1 0 0 1 21 12z" />
        <path d="M8 12a4 4 0 0 1 2 -3.464L7.528 4.254a1 1 0 0 0 -1.46 -.305a10 10 0 0 0 -4.006 6.94A1 1 0 0 0 3 12z" />
      </motion.g>
    </svg>
  );
}

/* 78. Radical — RadicalIcon */
export function RadicalIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.path d="M3 12h3.28a1 1 0 0 1 .948 .684l2.298 7.934a.5 .5 0 0 0 .96 -.044L13.82 4.771A1 1 0 0 1 14.792 4H21" initial={false} animate={active && !reduced ? { pathLength: [0.12, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 79. RadioOff — RadioOffIcon */
export function RadioOffIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M13.414 13.414a2 2 0 1 1 -2.828 -2.828" />
      <path d="M16.247 7.761a6 6 0 0 1 1.744 4.572" />
      <path d="M19.075 4.933a10 10 0 0 1 2.234 10.72" />
      <path d="M4.925 19.067a10 10 0 0 1 0 -14.134" />
      <path d="M7.753 16.239a6 6 0 0 1 0 -8.478" />
      <motion.path d="M2 2l20 20" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 80. RadioReceiver — RadioReceiverIcon */
export function RadioReceiverIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 16v2" />
      <path d="M19 16v2" />
      <rect width="20" height="8" x="2" y="8" rx="2" />
      <motion.path d="M18 12h.01" initial={false} style={pivot(18, 12)} animate={active && !reduced ? { scale: [1, 1.5, 1], opacity: [1, 0.45, 1] } : { scale: 1, opacity: 1 }} transition={reduced ? INSTANT : t.easeInOut} />
    </svg>
  );
}

/* 81. RadioTower — RadioTowerIcon */
export function RadioTowerIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M9.5 18h5" />
      <path d="M8 22l4 -11l4 11" />
      <motion.circle cx="12" cy="9" r="2" initial={false} style={pivot(12, 9)} animate={active && !reduced ? { scale: [1, 1.15, 1] } : { scale: 1 }} transition={reduced ? INSTANT : t.quick} />
      <motion.g initial={false} animate={active && !reduced ? { opacity: [0.35, 1, 0.35, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.15, ease: "easeInOut" }}>
        <path d="M7.8 4.7a6.14 6.14 0 0 0 -.8 7.5" />
        <path d="M16.2 4.8c2 2 2.26 5.11 .8 7.47" />
      </motion.g>
      <motion.g initial={false} animate={active && !reduced ? { opacity: [0.25, 1, 0.25, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { duration: t.baseSec * 1.15, ease: "easeInOut", delay: t.baseSec * 0.14 }}>
        <path d="M4.9 16.1C1 12.2 1 5.8 4.9 1.9" />
        <path d="M19.1 1.9a9.96 9.96 0 0 1 0 14.1" />
      </motion.g>
    </svg>
  );
}

/* 82. Radius — RadiusIcon */
export function RadiusIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20.34 17.52a10 10 0 1 0 -2.82 2.82" />
      <circle cx="12" cy="12" r="2" />
      <motion.path d="M13.41 13.41l4.18 4.18" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <motion.circle cx="19" cy="19" r="2" initial={false} style={pivot(19, 19)} animate={active && !reduced ? { scale: [1, 1.2, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.12 }} />
    </svg>
  );
}

/* 83. Rainbow — RainbowIcon */
export function RainbowIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.path d="M10 17a2 2 0 0 1 4 0" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.quick} />
      <motion.path d="M6 17a6 6 0 0 1 12 0" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.easeOut, delay: t.baseSec * 0.08 }} />
      <motion.path d="M22 17a10 10 0 0 0 -20 0" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.easeOut, delay: t.baseSec * 0.16 }} />
    </svg>
  );
}

/* 84. Ratio — RatioIcon */
export function RatioIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.rect width="12" height="20" x="6" y="2" rx="2" initial={false} style={pivot(12, 12)} animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }} transition={reduced ? INSTANT : t.easeInOut} />
      <motion.rect width="20" height="12" x="2" y="6" rx="2" initial={false} style={pivot(12, 12)} animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...t.easeInOut, delay: t.baseSec * 0.14 }} />
    </svg>
  );
}

/* 85. ReceiptCent — ReceiptCentIcon */
export function ReceiptCentIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 3a1 1 0 0 1 1 -1a1.3 1.3 0 0 1 .7 .2l.933 .6a1.3 1.3 0 0 0 1.4 0l.934 -.6a1.3 1.3 0 0 1 1.4 0l.933 .6a1.3 1.3 0 0 0 1.4 0l.933 -.6a1.3 1.3 0 0 1 1.4 0l.934 .6a1.3 1.3 0 0 0 1.4 0l.933 -.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1 -1 1a1.3 1.3 0 0 1 -.7 -.2l-.933 -.6a1.3 1.3 0 0 0 -1.4 0l-.934 .6a1.3 1.3 0 0 1 -1.4 0l-.933 -.6a1.3 1.3 0 0 0 -1.4 0l-.933 .6a1.3 1.3 0 0 1 -1.4 0l-.934 -.6a1.3 1.3 0 0 0 -1.4 0l-.933 .6a1.3 1.3 0 0 1 -.7 .2a1 1 0 0 1 -1 -1z" />
      <motion.path d="M14.828 14.829a4 4 0 0 1 -5.656 0a4 4 0 0 1 0 -5.657a4 4 0 0 1 5.656 0" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <motion.path d="M12 7v10" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.1 }} />
    </svg>
  );
}

/* 86. ReceiptEuro — ReceiptEuroIcon */
export function ReceiptEuroIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 3a1 1 0 0 1 1 -1a1.3 1.3 0 0 1 .7 .2l.933 .6a1.3 1.3 0 0 0 1.4 0l.934 -.6a1.3 1.3 0 0 1 1.4 0l.933 .6a1.3 1.3 0 0 0 1.4 0l.933 -.6a1.3 1.3 0 0 1 1.4 0l.934 .6a1.3 1.3 0 0 0 1.4 0l.933 -.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1 -1 1a1.3 1.3 0 0 1 -.7 -.2l-.933 -.6a1.3 1.3 0 0 0 -1.4 0l-.934 .6a1.3 1.3 0 0 1 -1.4 0l-.933 -.6a1.3 1.3 0 0 0 -1.4 0l-.933 .6a1.3 1.3 0 0 1 -1.4 0l-.934 -.6a1.3 1.3 0 0 0 -1.4 0l-.933 .6a1.3 1.3 0 0 1 -.7 .2a1 1 0 0 1 -1 -1z" />
      <motion.path d="M15.828 14.829a4 4 0 0 1 -5.656 0a4 4 0 0 1 0 -5.657a4 4 0 0 1 5.656 0" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <motion.path d="M8 12h5" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.1 }} />
    </svg>
  );
}

/* 87. ReceiptIndianRupee — ReceiptIndianRupeeIcon */
export function ReceiptIndianRupeeIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 3a1 1 0 0 1 1 -1a1.3 1.3 0 0 1 .7 .2l.933 .6a1.3 1.3 0 0 0 1.4 0l.934 -.6a1.3 1.3 0 0 1 1.4 0l.933 .6a1.3 1.3 0 0 0 1.4 0l.933 -.6a1.3 1.3 0 0 1 1.4 0l.934 .6a1.3 1.3 0 0 0 1.4 0l.933 -.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1 -1 1a1.3 1.3 0 0 1 -.7 -.2l-.933 -.6a1.3 1.3 0 0 0 -1.4 0l-.934 .6a1.3 1.3 0 0 1 -1.4 0l-.933 -.6a1.3 1.3 0 0 0 -1.4 0l-.933 .6a1.3 1.3 0 0 1 -1.4 0l-.934 -.6a1.3 1.3 0 0 0 -1.4 0l-.933 .6a1.3 1.3 0 0 1 -.7 .2a1 1 0 0 1 -1 -1z" />
      <motion.path d="M8 7h8" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.quick} />
      <motion.path d="M8 11h8" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.08 }} />
      <motion.path d="M9 7a4 4 0 0 1 0 8H8l3 2" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.easeOut, delay: t.baseSec * 0.14 }} />
    </svg>
  );
}

/* 88. ReceiptJapaneseYen — ReceiptJapaneseYenIcon */
export function ReceiptJapaneseYenIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 3a1 1 0 0 1 1 -1a1.3 1.3 0 0 1 .7 .2l.933 .6a1.3 1.3 0 0 0 1.4 0l.934 -.6a1.3 1.3 0 0 1 1.4 0l.933 .6a1.3 1.3 0 0 0 1.4 0l.933 -.6a1.3 1.3 0 0 1 1.4 0l.934 .6a1.3 1.3 0 0 0 1.4 0l.933 -.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1 -1 1a1.3 1.3 0 0 1 -.7 -.2l-.933 -.6a1.3 1.3 0 0 0 -1.4 0l-.934 .6a1.3 1.3 0 0 1 -1.4 0l-.933 -.6a1.3 1.3 0 0 0 -1.4 0l-.933 .6a1.3 1.3 0 0 1 -1.4 0l-.934 -.6a1.3 1.3 0 0 0 -1.4 0l-.933 .6a1.3 1.3 0 0 1 -.7 .2a1 1 0 0 1 -1 -1z" />
      <motion.path d="M9 7l3 3v7" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.quick} />
      <motion.path d="M12 10l3 -3" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.06 }} />
      <motion.path d="M9 11h6" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.12 }} />
      <motion.path d="M9 15h6" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.18 }} />
    </svg>
  );
}

/* 89. ReceiptPoundSterling — ReceiptPoundSterlingIcon */
export function ReceiptPoundSterlingIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 3a1 1 0 0 1 1 -1a1.3 1.3 0 0 1 .7 .2l.933 .6a1.3 1.3 0 0 0 1.4 0l.934 -.6a1.3 1.3 0 0 1 1.4 0l.933 .6a1.3 1.3 0 0 0 1.4 0l.933 -.6a1.3 1.3 0 0 1 1.4 0l.934 .6a1.3 1.3 0 0 0 1.4 0l.933 -.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1 -1 1a1.3 1.3 0 0 1 -.7 -.2l-.933 -.6a1.3 1.3 0 0 0 -1.4 0l-.934 .6a1.3 1.3 0 0 1 -1.4 0l-.933 -.6a1.3 1.3 0 0 0 -1.4 0l-.933 .6a1.3 1.3 0 0 1 -1.4 0l-.934 -.6a1.3 1.3 0 0 0 -1.4 0l-.933 .6a1.3 1.3 0 0 1 -.7 .2a1 1 0 0 1 -1 -1z" />
      <motion.path d="M10 17V9.5a1 1 0 0 1 5 0" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <motion.path d="M8 13h5" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.09 }} />
      <motion.path d="M8 17h7" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.16 }} />
    </svg>
  );
}

/* 90. ReceiptRussianRuble — ReceiptRussianRubleIcon */
export function ReceiptRussianRubleIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 3a1 1 0 0 1 1 -1a1.3 1.3 0 0 1 .7 .2l.933 .6a1.3 1.3 0 0 0 1.4 0l.934 -.6a1.3 1.3 0 0 1 1.4 0l.933 .6a1.3 1.3 0 0 0 1.4 0l.933 -.6a1.3 1.3 0 0 1 1.4 0l.934 .6a1.3 1.3 0 0 0 1.4 0l.933 -.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1 -1 1a1.3 1.3 0 0 1 -.7 -.2l-.933 -.6a1.3 1.3 0 0 0 -1.4 0l-.934 .6a1.3 1.3 0 0 1 -1.4 0l-.933 -.6a1.3 1.3 0 0 0 -1.4 0l-.933 .6a1.3 1.3 0 0 1 -1.4 0l-.934 -.6a1.3 1.3 0 0 0 -1.4 0l-.933 .6a1.3 1.3 0 0 1 -.7 .2a1 1 0 0 1 -1 -1z" />
      <motion.path d="M8 11h5a2 2 0 0 0 0 -4h-3v10" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <motion.path d="M8 15h5" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.12 }} />
    </svg>
  );
}

/* 91. ReceiptText — ReceiptTextIcon */
export function ReceiptTextIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 3a1 1 0 0 1 1 -1a1.3 1.3 0 0 1 .7 .2l.933 .6a1.3 1.3 0 0 0 1.4 0l.934 -.6a1.3 1.3 0 0 1 1.4 0l.933 .6a1.3 1.3 0 0 0 1.4 0l.933 -.6a1.3 1.3 0 0 1 1.4 0l.934 .6a1.3 1.3 0 0 0 1.4 0l.933 -.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1 -1 1a1.3 1.3 0 0 1 -.7 -.2l-.933 -.6a1.3 1.3 0 0 0 -1.4 0l-.934 .6a1.3 1.3 0 0 1 -1.4 0l-.933 -.6a1.3 1.3 0 0 0 -1.4 0l-.933 .6a1.3 1.3 0 0 1 -1.4 0l-.934 -.6a1.3 1.3 0 0 0 -1.4 0l-.933 .6a1.3 1.3 0 0 1 -.7 .2a1 1 0 0 1 -1 -1z" />
      <motion.path d="M14 8H8" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.quick} />
      <motion.path d="M16 12H8" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.09 }} />
      <motion.path d="M13 16H8" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.18 }} />
    </svg>
  );
}

/* 92. ReceiptTurkishLira — ReceiptTurkishLiraIcon */
export function ReceiptTurkishLiraIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 3a1 1 0 0 1 1 -1a1.3 1.3 0 0 1 .7 .2l.933 .6a1.3 1.3 0 0 0 1.4 0l.934 -.6a1.3 1.3 0 0 1 1.4 0l.933 .6a1.3 1.3 0 0 0 1.4 0l.933 -.6a1.3 1.3 0 0 1 1.4 0l.934 .6a1.3 1.3 0 0 0 1.4 0l.933 -.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1 -1 1a1.3 1.3 0 0 1 -.7 -.2l-.933 -.6a1.3 1.3 0 0 0 -1.4 0l-.934 .6a1.3 1.3 0 0 1 -1.4 0l-.933 -.6a1.3 1.3 0 0 0 -1.4 0l-.933 .6a1.3 1.3 0 0 1 -1.4 0l-.934 -.6a1.3 1.3 0 0 0 -1.4 0l-.933 .6a1.3 1.3 0 0 1 -.7 .2a1 1 0 0 1 -1 -1z" />
      <motion.path d="M10 7v10a5 5 0 0 0 5 -5" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.easeOut} />
      <motion.path d="M14 8l-6 3" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.12 }} />
    </svg>
  );
}

/* 93. RectangleCircle — RectangleCircleIcon */
export function RectangleCircleIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M14 4v16H3a1 1 0 0 1 -1 -1V5a1 1 0 0 1 1 -1z" />
      <motion.circle cx="14" cy="12" r="8" initial={false} style={pivot(14, 12)} animate={active && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }} transition={reduced ? INSTANT : t.easeOut} />
    </svg>
  );
}

/* 94. RectangleEllipsis — RectangleEllipsisIcon */
export function RectangleEllipsisIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="12" x="2" y="6" rx="2" />
      <motion.path d="M7 12h.01" initial={false} animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }} transition={reduced ? INSTANT : t.quick} />
      <motion.path d="M12 12h.01" initial={false} animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.09 }} />
      <motion.path d="M17 12h.01" initial={false} animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.18 }} />
    </svg>
  );
}

/* 95. RectangleGoggles — RectangleGogglesIcon */
export function RectangleGogglesIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.path d="M20 6a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -1.6 -.8l-1.6 -2.13a1 1 0 0 0 -1.6 0L9.6 17.2A2 2 0 0 1 8 18H4a2 2 0 0 1 -2 -2V8a2 2 0 0 1 2 -2z" initial={false} style={pivot(12, 12)} animate={active && !reduced ? { scale: [1, 1.07, 1], y: [0, -1.2, 0] } : { scale: 1, y: 0 }} transition={reduced ? INSTANT : t.easeInOut} />
    </svg>
  );
}

/* 96. RectangleHorizontal — RectangleHorizontalIcon */
export function RectangleHorizontalIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.rect width="20" height="14" x="2" y="5" rx="2" initial={false} style={pivot(12, 12)} animate={active && !reduced ? { scaleX: [1, 1.08, 1] } : { scaleX: 1 }} transition={reduced ? INSTANT : t.easeInOut} />
    </svg>
  );
}

/* 97. RectangleHorizontalPlus — RectangleHorizontalPlusIcon */
export function RectangleHorizontalPlusIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <motion.g initial={false} style={pivot(12, 12)} animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }} transition={reduced ? INSTANT : t.easeOut}>
        <motion.path d="M12 9v6" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : t.quick} />
        <motion.path d="M9 12h6" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...t.quick, delay: t.baseSec * 0.09 }} />
      </motion.g>
    </svg>
  );
}

/* 98. RectangleVerticalArrowDown — RectangleVerticalArrowDownIcon */
export function RectangleVerticalArrowDownIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
      <motion.g initial={false} animate={active && !reduced ? { y: [0, 1.9, 0] } : { y: 0 }} transition={reduced ? INSTANT : t.easeInOut}>
        <path d="M12 15V9" />
        <path d="M15 12l-3 3l-3 -3" />
      </motion.g>
    </svg>
  );
}

/* 99. RectangleVertical — RectangleVerticalIcon */
export function RectangleVerticalIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.rect width="14" height="20" x="5" y="2" rx="2" initial={false} style={pivot(12, 12)} animate={active && !reduced ? { scaleY: [1, 1.08, 1] } : { scaleY: 1 }} transition={reduced ? INSTANT : t.easeInOut} />
    </svg>
  );
}

/* 100. Recycle — RecycleIcon */
export function RecycleIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const t = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.g initial={false} style={pivot(12, 12)} animate={active && !reduced ? { rotate: 120 } : { rotate: 0 }} transition={reduced ? INSTANT : t.easeInOut}>
        <path d="M7 19H4.815a1.83 1.83 0 0 1 -1.57 -.881a1.79 1.79 0 0 1 -.004 -1.784L7.196 9.5" />
        <path d="M11 19h8.203a1.83 1.83 0 0 0 1.556 -.89a1.78 1.78 0 0 0 0 -1.775l-1.226 -2.12" />
        <path d="M14 16l-3 3l3 3" />
        <path d="M8.293 13.596L7.196 9.5L3.1 10.598" />
        <path d="M9.344 5.811l1.093 -1.892A1.83 1.83 0 0 1 11.985 3a1.78 1.78 0 0 1 1.546 .888l3.943 6.843" />
        <path d="M13.378 9.633l4.096 1.098l1.097 -4.096" />
      </motion.g>
    </svg>
  );
}

export const ANIMATED_BATCH_4B_ITEMS: AnimatedBatch4BItem[] = [
  { id: "panels-left-bottom", label: "Panels Left Bottom", componentName: "PanelsLeftBottomIcon", motionSpec: "Left & bottom dividers draw", category: "Batch 4B", Icon: PanelsLeftBottomIcon },
  { id: "panels-top-left", label: "Panels Top Left", componentName: "PanelsTopLeftIcon", motionSpec: "Top & left dividers draw", category: "Batch 4B", Icon: PanelsTopLeftIcon },
  { id: "paper-bag", label: "Paper Bag", componentName: "PaperBagIcon", motionSpec: "Bag cuff folds open gently", category: "Batch 4B", Icon: PaperBagIcon },
  { id: "parallelogram", label: "Parallelogram", componentName: "ParallelogramIcon", motionSpec: "Shape shears subtly in place", category: "Batch 4B", Icon: ParallelogramIcon },
  { id: "parasol", label: "Parasol", componentName: "ParasolIcon", motionSpec: "Parasol sways on ground base", category: "Batch 4B", Icon: ParasolIcon },
  { id: "parentheses", label: "Parentheses", componentName: "ParenthesesIcon", motionSpec: "Brackets expand outward", category: "Batch 4B", Icon: ParenthesesIcon },
  { id: "park", label: "Park", componentName: "ParkIcon", motionSpec: "Tree sways, sun pulses", category: "Batch 4B", Icon: ParkIcon },
  { id: "parking-meter", label: "Parking Meter", componentName: "ParkingMeterIcon", motionSpec: "Meter dial sweeps gently", category: "Batch 4B", Icon: ParkingMeterIcon },
  { id: "paw-print", label: "Paw Print", componentName: "PawPrintIcon", motionSpec: "Toe pads pop in sequence", category: "Batch 4B", Icon: PawPrintIcon },
  { id: "pc-case", label: "Pc Case", componentName: "PcCaseIcon", motionSpec: "Drive bays draw, LED pops", category: "Batch 4B", Icon: PcCaseIcon },
  { id: "pen-line", label: "Pen Line", componentName: "PenLineIcon", motionSpec: "Pen writes, underline draws", category: "Batch 4B", Icon: PenLineIcon },
  { id: "pen", label: "Pen", componentName: "PenIcon", motionSpec: "Pen nib writes in place", category: "Batch 4B", Icon: PenIcon },
  { id: "pen-off", label: "Pen Off", componentName: "PenOffIcon", motionSpec: "Pen dims, slash draws", category: "Batch 4B", Icon: PenOffIcon },
  { id: "pen-tool", label: "Pen Tool", componentName: "PenToolIcon", motionSpec: "Nib rocks, ink slit draws", category: "Batch 4B", Icon: PenToolIcon },
  { id: "pencil-line", label: "Pencil Line", componentName: "PencilLineIcon", motionSpec: "Pencil writes, line draws", category: "Batch 4B", Icon: PencilLineIcon },
  { id: "pencil-ruler", label: "Pencil Ruler", componentName: "PencilRulerIcon", motionSpec: "Pencil writes over ruler", category: "Batch 4B", Icon: PencilRulerIcon },
  { id: "pencil-sparkles", label: "Pencil Sparkles", componentName: "PencilSparklesIcon", motionSpec: "Pencil writes, sparkles pop", category: "Batch 4B", Icon: PencilSparklesIcon },
  { id: "pentagon", label: "Pentagon", componentName: "PentagonIcon", motionSpec: "Pentagon traces & settles", category: "Batch 4B", Icon: PentagonIcon },
  { id: "perfume-bottle", label: "Perfume Bottle", componentName: "PerfumeBottleIcon", motionSpec: "Perfume mist puffs leftward", category: "Batch 4B", Icon: PerfumeBottleIcon },
  { id: "person-arms-spread", label: "Person Arms Spread", componentName: "PersonArmsSpreadIcon", motionSpec: "Arms lift warmly upward", category: "Batch 4B", Icon: PersonArmsSpreadIcon },
  { id: "person-cycling", label: "Person Cycling", componentName: "PersonCyclingIcon", motionSpec: "Cyclist glides forward", category: "Batch 4B", Icon: PersonCyclingIcon },
  { id: "person-height", label: "Person Height", componentName: "PersonHeightIcon", motionSpec: "Ruler ticks pulse upward", category: "Batch 4B", Icon: PersonHeightIcon },
  { id: "person", label: "Person", componentName: "PersonIcon", motionSpec: "Figure gives a calm nod", category: "Batch 4B", Icon: PersonIcon },
  { id: "person-running", label: "Person Running", componentName: "PersonRunningIcon", motionSpec: "Runner surges forward", category: "Batch 4B", Icon: PersonRunningIcon },
  { id: "person-sitting", label: "Person Sitting", componentName: "PersonSittingIcon", motionSpec: "Seated figure leans gently", category: "Batch 4B", Icon: PersonSittingIcon },
  { id: "person-swimming", label: "Person Swimming", componentName: "PersonSwimmingIcon", motionSpec: "Swimmer x/y glide + wave ripple", category: "Batch 4B", Icon: PersonSwimmingIcon },
  { id: "person-walking-cane", label: "Person Walking Cane", componentName: "PersonWalkingCaneIcon", motionSpec: "Stride lean + cane pivot", category: "Batch 4B", Icon: PersonWalkingCaneIcon },
  { id: "person-walking", label: "Person Walking", componentName: "PersonWalkingIcon", motionSpec: "Hip pivot stride + forward bob", category: "Batch 4B", Icon: PersonWalkingIcon },
  { id: "person-wheelchair", label: "Person Wheelchair", componentName: "PersonWheelchairIcon", motionSpec: "Wheel roll + forward glide +1.6px", category: "Batch 4B", Icon: PersonWheelchairIcon },
  { id: "person-wheelchair-mobility", label: "Person Wheelchair Mobility", componentName: "PersonWheelchairMobilityIcon", motionSpec: "Dual wheel roll + forward glide", category: "Batch 4B", Icon: PersonWheelchairMobilityIcon },
  { id: "persons-holding-hands", label: "Persons Holding Hands", componentName: "PersonsHoldingHandsIcon", motionSpec: "Joined arms lift + paired head nod", category: "Batch 4B", Icon: PersonsHoldingHandsIcon },
  { id: "phi", label: "Phi", componentName: "PhiIcon", motionSpec: "Circle scale settle + vertical stem draw", category: "Batch 4B", Icon: PhiIcon },
  { id: "philippine-peso", label: "Philippine Peso", componentName: "PhilippinePesoIcon", motionSpec: "Stem hold + dual bar draw", category: "Batch 4B", Icon: PhilippinePesoIcon },
  { id: "phone-forwarded", label: "Phone Forwarded", componentName: "PhoneForwardedIcon", motionSpec: "Handset anchored + arrow slide +2.2px", category: "Batch 4B", Icon: PhoneForwardedIcon },
  { id: "phone-incoming", label: "Phone Incoming", componentName: "PhoneIncomingIcon", motionSpec: "Handset anchored + arrow glide (-2, +2)", category: "Batch 4B", Icon: PhoneIncomingIcon },
  { id: "phone-missed", label: "Phone Missed", componentName: "PhoneMissedIcon", motionSpec: "Handset anchored + sequential X draw", category: "Batch 4B", Icon: PhoneMissedIcon },
  { id: "phone-outgoing", label: "Phone Outgoing", componentName: "PhoneOutgoingIcon", motionSpec: "Handset anchored + arrow glide (+1.8, -1.8)", category: "Batch 4B", Icon: PhoneOutgoingIcon },
  { id: "pi", label: "Pi", componentName: "PiIcon", motionSpec: "Top bar + dual stem draw", category: "Batch 4B", Icon: PiIcon },
  { id: "piano", label: "Piano", componentName: "PianoIcon", motionSpec: "Cabinet anchored + 4-key arpeggio press", category: "Batch 4B", Icon: PianoIcon },
  { id: "pickaxe", label: "Pickaxe", componentName: "PickaxeIcon", motionSpec: "Grip pivot swing +16° at (4, 20)", category: "Batch 4B", Icon: PickaxeIcon },
  { id: "picture-in-picture-2", label: "Picture In Picture 2", componentName: "PictureInPicture2Icon", motionSpec: "Frame anchored + inset scale 1.09", category: "Batch 4B", Icon: PictureInPicture2Icon },
  { id: "picture-in-picture", label: "Picture In Picture", componentName: "PictureInPictureIcon", motionSpec: "Arrow nudge (+1.5, +1.5) + inset settle", category: "Batch 4B", Icon: PictureInPictureIcon },
  { id: "pilcrow-left", label: "Pilcrow Left", componentName: "PilcrowLeftIcon", motionSpec: "Pilcrow anchored + arrow slide -2.0px", category: "Batch 4B", Icon: PilcrowLeftIcon },
  { id: "pilcrow", label: "Pilcrow", componentName: "PilcrowIcon", motionSpec: "Bowl draw + staggered stem draw", category: "Batch 4B", Icon: PilcrowIcon },
  { id: "pilcrow-right", label: "Pilcrow Right", componentName: "PilcrowRightIcon", motionSpec: "Pilcrow anchored + arrow slide +2.0px", category: "Batch 4B", Icon: PilcrowRightIcon },
  { id: "pill-bottle", label: "Pill Bottle", componentName: "PillBottleIcon", motionSpec: "Body anchored + cap lift -2.0px", category: "Batch 4B", Icon: PillBottleIcon },
  { id: "pill", label: "Pill", componentName: "PillIcon", motionSpec: "Capsule tilt +12° around (12, 12)", category: "Batch 4B", Icon: PillIcon },
  { id: "pizza", label: "Pizza", componentName: "PizzaIcon", motionSpec: "Tip pivot rock + toppings pop", category: "Batch 4B", Icon: PizzaIcon },
  { id: "plane", label: "Plane", componentName: "PlaneIcon", motionSpec: "Nose vector glide (+2.2, -2.2)", category: "Batch 4B", Icon: PlaneIcon },
  { id: "plane-off", label: "Plane Off", componentName: "PlaneOffIcon", motionSpec: "Plane anchored + diagonal slash draw", category: "Batch 4B", Icon: PlaneOffIcon },
  { id: "plane-takeoff", label: "Plane Takeoff", componentName: "PlaneTakeoffIcon", motionSpec: "Runway anchored + climb (+2.2, -2.0) pitch -6°", category: "Batch 4B", Icon: PlaneTakeoffIcon },
  { id: "plant-pot", label: "Plant Pot", componentName: "PlantPotIcon", motionSpec: "Pot anchored + sprout sway around (12, 17)", category: "Batch 4B", Icon: PlantPotIcon },
  { id: "play-off", label: "Play Off", componentName: "PlayOffIcon", motionSpec: "Triangle anchored + slash draw", category: "Batch 4B", Icon: PlayOffIcon },
  { id: "playing-card", label: "Playing Card", componentName: "PlayingCardIcon", motionSpec: "Card anchored + diamond pip scale 1.16", category: "Batch 4B", Icon: PlayingCardIcon },
  { id: "playing-cards-fan", label: "Playing Cards Fan", componentName: "PlayingCardsFanIcon", motionSpec: "Left card -8° + right card +8° fan", category: "Batch 4B", Icon: PlayingCardsFanIcon },
  { id: "playing-cards", label: "Playing Cards", componentName: "PlayingCardsIcon", motionSpec: "Back card fan -8° + pip pulse 1.14", category: "Batch 4B", Icon: PlayingCardsIcon },
  { id: "plug-2", label: "Plug 2", componentName: "Plug2Icon", motionSpec: "Prongs plunge +1.8px into body", category: "Batch 4B", Icon: Plug2Icon },
  { id: "plug-zap", label: "Plug Zap", componentName: "PlugZapIcon", motionSpec: "Plug anchored + bolt pathLength draw", category: "Batch 4B", Icon: PlugZapIcon },
  { id: "pocket-knife", label: "Pocket Knife", componentName: "PocketKnifeIcon", motionSpec: "Handle anchored + blade pivot +8°", category: "Batch 4B", Icon: PocketKnifeIcon },
  { id: "podium", label: "Podium", componentName: "PodiumIcon", motionSpec: "Side tiers anchored + #1 tier rise -1.4px", category: "Batch 4B", Icon: PodiumIcon },
  { id: "pointer", label: "Pointer", componentName: "PointerIcon", motionSpec: "Tactile click press (+0.8, +1.8)", category: "Batch 4B", Icon: PointerIcon },
  { id: "pointer-off", label: "Pointer Off", componentName: "PointerOffIcon", motionSpec: "Pointer anchored + diagonal slash draw", category: "Batch 4B", Icon: PointerOffIcon },
  { id: "popsicle", label: "Popsicle", componentName: "PopsicleIcon", motionSpec: "Stick base pivot sway -10°/+6°", category: "Batch 4B", Icon: PopsicleIcon },
  { id: "pound-sterling", label: "Pound Sterling", componentName: "PoundSterlingIcon", motionSpec: "Curve draw + crossbar draw", category: "Batch 4B", Icon: PoundSterlingIcon },
  { id: "power", label: "Power", componentName: "PowerIcon", motionSpec: "Ring pulse 1.07 + stem press +1.8px", category: "Batch 4B", Icon: PowerIcon },
  { id: "power-off", label: "Power Off", componentName: "PowerOffIcon", motionSpec: "Ring anchored + slash draw", category: "Batch 4B", Icon: PowerOffIcon },
  { id: "presentation", label: "Presentation", componentName: "PresentationIcon", motionSpec: "Rail anchored + board scaleY unroll", category: "Batch 4B", Icon: PresentationIcon },
  { id: "printer-3-d", label: "Printer 3 d", componentName: "Printer3dIcon", motionSpec: "Frame anchored + head glide +3.0px", category: "Batch 4B", Icon: Printer3dIcon },
  { id: "printer-check", label: "Printer Check", componentName: "PrinterCheckIcon", motionSpec: "Printer anchored + check pathLength draw", category: "Batch 4B", Icon: PrinterCheckIcon },
  { id: "projector", label: "Projector", componentName: "ProjectorIcon", motionSpec: "Body anchored + staggered beam rays draw", category: "Batch 4B", Icon: ProjectorIcon },
  { id: "proportions", label: "Proportions", componentName: "ProportionsIcon", motionSpec: "Frame anchored + inner divider draw", category: "Batch 4B", Icon: ProportionsIcon },
  { id: "puzzle", label: "Puzzle", componentName: "PuzzleIcon", motionSpec: "Piece seat rotate -10°/+4° + scale 1.07", category: "Batch 4B", Icon: PuzzleIcon },
  { id: "pyramid", label: "Pyramid", componentName: "PyramidIcon", motionSpec: "Pyramid anchored + center ridge draw", category: "Batch 4B", Icon: PyramidIcon },
  { id: "qr-code", label: "Qr Code", componentName: "QrCodeIcon", motionSpec: "Staggered 3-finder pulse 1.12", category: "Batch 4B", Icon: QrCodeIcon },
  { id: "question-mark", label: "Question Mark", componentName: "QuestionMarkIcon", motionSpec: "Curve draw + dot pop 1.3", category: "Batch 4B", Icon: QuestionMarkIcon },
  { id: "rabbit", label: "Rabbit", componentName: "RabbitIcon", motionSpec: "Hop y -2.2px + subtle settle", category: "Batch 4B", Icon: RabbitIcon },
  { id: "radiation", label: "Radiation", componentName: "RadiationIcon", motionSpec: "Trefoil detent rotate 60° around (12, 12)", category: "Batch 4B", Icon: RadiationIcon },
  { id: "radical", label: "Radical", componentName: "RadicalIcon", motionSpec: "Continuous pathLength draw", category: "Batch 4B", Icon: RadicalIcon },
  { id: "radio-off", label: "Radio Off", componentName: "RadioOffIcon", motionSpec: "Waves anchored + slash draw", category: "Batch 4B", Icon: RadioOffIcon },
  { id: "radio-receiver", label: "Radio Receiver", componentName: "RadioReceiverIcon", motionSpec: "Chassis anchored + LED scale pulse", category: "Batch 4B", Icon: RadioReceiverIcon },
  { id: "radio-tower", label: "Radio Tower", componentName: "RadioTowerIcon", motionSpec: "Tower anchored + staggered inner/outer waves", category: "Batch 4B", Icon: RadioTowerIcon },
  { id: "radius", label: "Radius", componentName: "RadiusIcon", motionSpec: "Circle anchored + radius line draw", category: "Batch 4B", Icon: RadiusIcon },
  { id: "rainbow", label: "Rainbow", componentName: "RainbowIcon", motionSpec: "Staggered inner-to-outer arc draw", category: "Batch 4B", Icon: RainbowIcon },
  { id: "ratio", label: "Ratio", componentName: "RatioIcon", motionSpec: "Alternating rect scale around (12, 12)", category: "Batch 4B", Icon: RatioIcon },
  { id: "receipt-cent", label: "Receipt Cent", componentName: "ReceiptCentIcon", motionSpec: "Receipt anchored + cent draw", category: "Batch 4B", Icon: ReceiptCentIcon },
  { id: "receipt-euro", label: "Receipt Euro", componentName: "ReceiptEuroIcon", motionSpec: "Receipt anchored + euro draw", category: "Batch 4B", Icon: ReceiptEuroIcon },
  { id: "receipt-indian-rupee", label: "Receipt Indian Rupee", componentName: "ReceiptIndianRupeeIcon", motionSpec: "Receipt anchored + rupee draw", category: "Batch 4B", Icon: ReceiptIndianRupeeIcon },
  { id: "receipt-japanese-yen", label: "Receipt Japanese Yen", componentName: "ReceiptJapaneseYenIcon", motionSpec: "Receipt anchored + yen draw", category: "Batch 4B", Icon: ReceiptJapaneseYenIcon },
  { id: "receipt-pound-sterling", label: "Receipt Pound Sterling", componentName: "ReceiptPoundSterlingIcon", motionSpec: "Receipt anchored + pound draw", category: "Batch 4B", Icon: ReceiptPoundSterlingIcon },
  { id: "receipt-russian-ruble", label: "Receipt Russian Ruble", componentName: "ReceiptRussianRubleIcon", motionSpec: "Receipt anchored + ruble draw", category: "Batch 4B", Icon: ReceiptRussianRubleIcon },
  { id: "receipt-text", label: "Receipt Text", componentName: "ReceiptTextIcon", motionSpec: "Receipt anchored + staggered 3-line draw", category: "Batch 4B", Icon: ReceiptTextIcon },
  { id: "receipt-turkish-lira", label: "Receipt Turkish Lira", componentName: "ReceiptTurkishLiraIcon", motionSpec: "Receipt anchored + lira draw", category: "Batch 4B", Icon: ReceiptTurkishLiraIcon },
  { id: "rectangle-circle", label: "Rectangle Circle", componentName: "RectangleCircleIcon", motionSpec: "Rect anchored + circle pulse 1.08", category: "Batch 4B", Icon: RectangleCircleIcon },
  { id: "rectangle-ellipsis", label: "Rectangle Ellipsis", componentName: "RectangleEllipsisIcon", motionSpec: "Frame anchored + 3-dot wave", category: "Batch 4B", Icon: RectangleEllipsisIcon },
  { id: "rectangle-goggles", label: "Rectangle Goggles", componentName: "RectangleGogglesIcon", motionSpec: "Frame scale 1.07 + settle y +1.2px", category: "Batch 4B", Icon: RectangleGogglesIcon },
  { id: "rectangle-horizontal", label: "Rectangle Horizontal", componentName: "RectangleHorizontalIcon", motionSpec: "Horizontal scaleX 1.08 around (12, 12)", category: "Batch 4B", Icon: RectangleHorizontalIcon },
  { id: "rectangle-horizontal-plus", label: "Rectangle Horizontal Plus", componentName: "RectangleHorizontalPlusIcon", motionSpec: "Frame anchored + upright + cross-draw", category: "Batch 4B", Icon: RectangleHorizontalPlusIcon },
  { id: "rectangle-vertical-arrow-down", label: "Rectangle Vertical Arrow Down", componentName: "RectangleVerticalArrowDownIcon", motionSpec: "Frame anchored + arrow y +1.8px", category: "Batch 4B", Icon: RectangleVerticalArrowDownIcon },
  { id: "rectangle-vertical", label: "Rectangle Vertical", componentName: "RectangleVerticalIcon", motionSpec: "Vertical scaleY 1.08 around (12, 12)", category: "Batch 4B", Icon: RectangleVerticalIcon },
  { id: "recycle", label: "Recycle", componentName: "RecycleIcon", motionSpec: "Cohesive 120° detent around (12, 12)", category: "Batch 4B", Icon: RecycleIcon },
];
