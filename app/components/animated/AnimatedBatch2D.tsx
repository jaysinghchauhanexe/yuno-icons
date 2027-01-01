"use client";

import { motion } from "framer-motion";
import { useId, type ComponentType } from "react";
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

export interface AnimatedBatch2DItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Extended D";
  Icon: ComponentType<AnimatedIconProps>;
}

/* 1. MonitorPlay — MonitorPlayLu */
export function MonitorPlayIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M12 17v4m-4 0h8" />
      <motion.path
        d="M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z"
        initial={false}
        style={pivot(12, 10)}
        animate={{
          x: active && !reduced ? 1.5 : 0,
          scale: active && !reduced ? 1.1 : 1,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 2. Mop — MopLu */
export function MopIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(22, 2)}
        animate={{
          rotate: active && !reduced ? [0, 12, -10, 0] : 0,
        }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 1.45,
                times: [0, 0.32, 0.7, 1],
                ease: [EASE_OUT_CURVE, EASE_IN_OUT_CURVE, EASE_OUT_CURVE],
              }
        }
      >
        <path d="M10 22c2.761 0 5-1.79 5-4c-4.42 0-4.08-5-8.5-5a1 1 0 1 0 0 9za3 3 0 0 1-3-3m5.5-7.5L22 2" />
        <path d="m6.98 13.02l2.665-2.664a1.21 1.21 0 0 1 1.71 0l2.29 2.288a1.21 1.21 0 0 1 0 1.712l-2.088 2.087" />
      </motion.g>
    </IconSvg>
  );
}

/* 3. Mouse — MouseLu */
export function MouseIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="14" height="20" x="5" y="2" rx="7" />
      <motion.path
        d="M12 6v4"
        initial={false}
        animate={{
          y: active && !reduced ? [0, 2.4, 0] : 0,
        }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 1.2,
                times: [0, 0.5, 1],
                ease: [EASE_OUT_CURVE, EASE_IN_OUT_CURVE],
              }
        }
      />
    </IconSvg>
  );
}

/* 4. MouseRight — MouseRightLu */
export function MouseRightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M12 7.318V10m7 0v5a7 7 0 0 1-14 0V9c0-3.527 2.608-6.515 6-7" />
      <motion.circle
        cx="17"
        cy="4"
        r="2"
        initial={false}
        style={pivot(17, 4)}
        animate={{
          y: active && !reduced ? 1.4 : 0,
          scale: active && !reduced ? 1.12 : 1,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 5. MoveDownRight — MoveDownRightLu */
export function MoveDownRightIcon({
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
        d="M19 13v6h-6M5 5l14 14"
        initial={false}
        animate={{
          x: active && !reduced ? [0, 2.4, 0] : 0,
          y: active && !reduced ? [0, 2.4, 0] : 0,
        }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 1.15,
                times: [0, 0.45, 1],
                ease: [EASE_OUT_CURVE, EASE_IN_OUT_CURVE],
              }
        }
      />
    </IconSvg>
  );
}

/* 6. NepaliRupee — NepaliRupeeLu */
export function NepaliRupeeIcon({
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
        d="M6 4h12"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="m14 20l-8-8h4c5.333 0 5.333-8 0-8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.9,
                delay: active ? baseSec * 0.12 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M14 8c4.078 0 5.038 4.678 2.88 6.88"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.72,
                delay: active ? baseSec * 0.25 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 7. NotebookPen — NotebookPenLu */
export function NotebookPenIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4M2 6h4m-4 4h4m-4 4h4m-4 4h4" />
      <motion.path
        d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"
        initial={false}
        style={pivot(13, 11)}
        animate={{
          rotate: active && !reduced ? [0, -10, 8, 0] : 0,
          x: active && !reduced ? [0, -1.2, 0.8, 0] : 0,
        }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 1.4,
                times: [0, 0.35, 0.7, 1],
                ease: [EASE_OUT_CURVE, EASE_IN_OUT_CURVE, EASE_OUT_CURVE],
              }
        }
      />
    </IconSvg>
  );
}

/* 8. Octagon — OctagonLu */
export function OctagonIcon({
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
        d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 9. Orbit — OrbitLu */
export function OrbitIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="3" />
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      >
        <path d="M20.341 6.484A10 10 0 0 1 10.266 21.85m-6.607-4.334A10 10 0 0 1 13.74 2.152" />
        <circle cx="19" cy="5" r="2" />
        <circle cx="5" cy="19" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 10. PackagePlus — PackagePlusLu */
export function PackagePlusIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M12 22V12M21 10.535V8a2 2 0 0 0 -1 -1.73l-7 -4a2 2 0 0 0 -2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.675 -.955" />
      <path d="M3.29 7L12 12l8.71-5M7.5 4.27l8.997 5.148" />
      <motion.path
        d="M16 17h6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.6, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M19 14v6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.6,
                delay: active ? baseSec * 0.14 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 11. Panda — PandaLu */
export function PandaIcon({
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
        style={pivot(12, 16)}
        animate={{
          rotate: active && !reduced ? -9 : 0,
          y: active && !reduced ? -1.4 : 0,
        }}
        transition={easeOut}
      >
        <path d="M11.25 17.25h1.5L12 18zM15 12l2 2m.902-7.401a8 8 0 0 0-.5-.5" />
        <path d="M2 14.5C2 19.47 6.48 22 12 22s10-2.53 10-7.5a10 10 0 0 0-1.3-4.83a4.5 4.5 0 1 0-7.05-5.5a8 8 0 0 0-3.3 0a4.5 4.5 0 1 0-7.04 5.5A10 10 0 0 0 2 14.5" />
        <path d="M6.099 6.599a8 8 0 0 1 .5-.5M9 12l-2 2" />
      </motion.g>
    </IconSvg>
  );
}

/* 12. PanelRightClose — PanelRightCloseLu */
export function PanelRightCloseIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M15 3v18"
        initial={false}
        animate={{ x: active && !reduced ? 2.0 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M8 9l3 3l-3 3"
        initial={false}
        animate={{ x: active && !reduced ? 2.2 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 13. PanelsRightBottom — PanelsRightBottomLu */
export function PanelsRightBottomIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M3 15h12"
        initial={false}
        animate={{ y: active && !reduced ? 1.8 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M15 3v18"
        initial={false}
        animate={{ x: active && !reduced ? 1.8 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 14. PartyPopper — PartyPopperLu */
export function PartyPopperIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M3.828 15.828L8.13 20.13m-2.67-8.668l7.001 7M6.54 8.579a1 1 0 0 1 1.585-.249l7.595 7.454a1 1 0 0 1-.341 1.646l-12.134 4.68A1 1 0 0 1 2 20.713z"
        initial={false}
        style={pivot(2, 21)}
        animate={{
          rotate: active && !reduced ? -8 : 0,
          x: active && !reduced ? -1.4 : 0,
          y: active && !reduced ? 1.2 : 0,
        }}
        transition={easeOut}
      />
      <motion.path
        d="M10 2.015a3 3 0 0 1 .836 3.216m3.694 3.618c0-.798.37-1.596 1.755-1.596c1.126 0 1.855-.515 1.855-1.684C18.153 2.948 20.6 2 22 2m-7 0h.01M21 16h.01m.99-4.236a3 3 0 0 0-4.246.247M22 7h.01M6 3h.01"
        initial={false}
        animate={{
          x: active && !reduced ? 2.0 : 0,
          y: active && !reduced ? -2.0 : 0,
          scale: active && !reduced ? 1.06 : 1,
        }}
        style={pivot(16, 8)}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.95, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 15. PencilOff — PencilOffLu */
export function PencilOffIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="m10 10l-6.157 6.162a2 2 0 0 0-.5.833l-1.322 4.36a.5.5 0 0 0 .622.624l4.358-1.323a2 2 0 0 0 .83-.5L14 13.982m-1.171-6.81l4.359-4.346a1 1 0 1 1 3.986 3.986l-4.353 4.353M15 5l4 4" />
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 16. PersonEllipse — PersonEllipseLu */
export function PersonEllipseIcon({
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
        d="M6.43 14.678C3.758 15.396 2 16.616 2 18c0 2.21 4.477 4 10 4s10-1.79 10-4c0-1.384-1.758-2.604-4.43-3.322"
        initial={false}
        style={pivot(12, 18)}
        animate={{ scaleX: active && !reduced ? 1.07 : 1 }}
        transition={easeOut}
      />
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -2.0 : 0 }}
        transition={easeOut}
      >
        <path d="M12 7v5.077M14 18l-.097-.679A13.6 13.6 0 0 0 12 12.077a13.6 13.6 0 0 0-1.903 5.244L10 18M8 11s1.932-4 4-4s4 4 4 4" />
        <circle cx="12" cy="3" r="1" fill="currentColor" />
      </motion.g>
    </IconSvg>
  );
}

/* 17. PersonWalkingStick — PersonWalkingStickLu */
export function PersonWalkingStickIcon({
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
        style={pivot(12, 20)}
        animate={{
          rotate: active && !reduced ? 8 : 0,
          x: active && !reduced ? 1.4 : 0,
        }}
        transition={easeOut}
      >
        <path d="m15 21l-1.774-4.119a2 2 0 0 0-.694-.85l-2.275-1.584a2 2 0 0 1-.74-2.317L11 8m8 13v-9M4 21l2.429-1.62a2 2 0 0 0 .788-1.031l.442-1.325" />
        <path d="m5 12l1.16-2.32a2 2 0 0 1 1.046-.962l1.436-.575A2 2 0 0 1 9.385 8h2.379a2 2 0 0 1 1.789 1.106l1.036 2.071a2 2 0 0 0 1.303 1.046L19 13" />
        <circle cx="12" cy="4" r="1" fill="currentColor" />
      </motion.g>
    </IconSvg>
  );
}

/* 18. PhoneLog — PhoneLogLu */
export function PhoneLogIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233a14 14 0 0 0 6.392 6.384" />
      <motion.path
        d="M14.396 4.171h7.171"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M17.343 8.17h4.224"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.65,
                delay: active ? baseSec * 0.16 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 19. PiggyBank — PiggyBankLu */
export function PiggyBankIcon({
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
        d="M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1zm5-7h.01M2 8v1a2 2 0 0 0 2 2h1"
        initial={false}
        style={pivot(12, 20)}
        animate={{
          y: active && !reduced ? 1.8 : 0,
          scaleY: active && !reduced ? 0.94 : 1,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 20. PlaneLanding — PlaneLandingLu */
export function PlaneLandingIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 22h20" />
      <motion.path
        d="M3.77 10.77L2 9l2-4.5l1.1.55c.55.28.9.84.9 1.45s.35 1.17.9 1.45L8 8.5l3-6l1.05.53a2 2 0 0 1 1.09 1.52l.72 5.4a2 2 0 0 0 1.09 1.52l4.4 2.2c.42.22.78.55 1.01.96l.6 1.03c.49.88-.06 1.98-1.06 2.1l-1.18.15c-.47.06-.95-.02-1.37-.24L4.29 11.15a2 2 0 0 1-.52-.38"
        initial={false}
        style={pivot(16, 17)}
        animate={
          active && !reduced
            ? {
                x: [0, 1.4, 0],
                y: [0, 1.5, 0],
                rotate: [0, 5, 0],
              }
            : { x: 0, y: 0, rotate: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.15, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 21. Plug — PlugLu */
export function PlugIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M12 22v-5" />
      <motion.path
        d="M15 8V2m2 6a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1zM9 8V2"
        initial={false}
        animate={{ y: active && !reduced ? 2.2 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 22. Popcorn — PopcornLu */
export function PopcornIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M18 8a2 2 0 0 0 0-4a2 2 0 0 0-4 0a2 2 0 0 0-4 0a2 2 0 0 0-4 0a2 2 0 0 0 0 4"
        initial={false}
        style={pivot(12, 6)}
        animate={{
          y: active && !reduced ? -2.2 : 0,
          scale: active && !reduced ? 1.07 : 1,
        }}
        transition={easeOut}
      />
      <path d="M10 22L9 8m5 14l1-14M20 8c.5 0 .9.4.8 1l-2.6 12c-.1.5-.7 1-1.2 1H7c-.6 0-1.1-.4-1.2-1L3.2 9c-.1-.6.3-1 .8-1Z" />
    </IconSvg>
  );
}

/* 23. PrinterX — PrinterXLu */
export function PrinterXIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1.5M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
      <motion.path
        d="M12.531 22H7a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h6.377"
        initial={false}
        animate={{ y: active && !reduced ? 1.5 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="m16.5 16.5l5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.6, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="m16.5 21.5l5-5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.6,
                delay: active ? baseSec * 0.14 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 24. Radar — RadarLu */
export function RadarIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M19.07 4.93A10 10 0 0 0 6.99 3.34M4 6h.01M2.29 9.62a10 10 0 1 0 19.02-1.27" />
      <path d="M16.24 7.76a6 6 0 1 0-8.01 8.91M12 18h.01m5.98-6.34a6 6 0 0 1-2.22 5.01" />
      <circle cx="12" cy="12" r="2" />
      <motion.path
        d="m13.41 10.59l5.66-5.66"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 90 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 25. Rat — RatLu */
export function RatIcon({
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
        style={pivot(12, 18)}
        animate={{
          rotate: active && !reduced ? -8 : 0,
          x: active && !reduced ? 1.5 : 0,
        }}
        transition={easeOut}
      >
        <path d="M13 22H4a2 2 0 0 1 0-4h12m-2.764 0a3 3 0 0 0-2.2-5M16 9h.01" />
        <path d="M16.82 3.94a3 3 0 1 1 3.237 4.868l1.815 2.587a1.5 1.5 0 0 1-1.5 2.1l-2.872-.453a3 3 0 0 0-3.5 3" />
        <path d="M17 4.988a3 3 0 1 0-5.2 2.052A7 7 0 0 0 4 14.015A4 4 0 0 0 8 18" />
      </motion.g>
    </IconSvg>
  );
}

/* 26. ReceiptSwissFranc — ReceiptSwissFrancLu */
export function ReceiptSwissFrancIcon({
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
        d="M4 3a1 1 0 0 1 1-1a1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1a1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2a1 1 0 0 1-1-1z"
        initial={false}
        style={pivot(12, 2)}
        animate={{ y: active && !reduced ? 1.5 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M10 11h4m-4 6V7h5M8 15h5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.85,
                delay: active ? baseSec * 0.1 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 27. RectangleHorizontalPlay — RectangleHorizontalPlayLu */
export function RectangleHorizontalPlayIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <motion.path
        d="M15.033 11.44a.65.65 0 0 1 0 1.12l-4.065 2.352a.65.65 0 0 1-.968-.56V9.648a.65.65 0 0 1 .967-.56z"
        initial={false}
        style={pivot(12, 12)}
        animate={{
          x: active && !reduced ? 1.6 : 0,
          scale: active && !reduced ? 1.1 : 1,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 28. RefreshCcwDot — RefreshCcwDotLu */
export function RefreshCcwDotIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? -120 : 0 }}
        transition={easeInOut}
      >
        <path d="M21 12a9 9 0 0 0-9-9a9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5m-5 4a9 9 0 0 0 9 9a9.75 9.75 0 0 0 6.74-2.74L21 16" />
        <path d="M16 16h5v5" />
      </motion.g>
      <motion.circle
        cx="12"
        cy="12"
        r="1"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 1.15 : 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 29. Replace — ReplaceLu */
export function ReplaceIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M14 4a1 1 0 0 1 1-1m0 7a1 1 0 0 1-1-1m7-5a1 1 0 0 0-1-1m1 6a1 1 0 0 1-1 1" />
      <motion.path
        d="M3 7l3 3l3-3M6 10V5a2 2 0 0 1 2-2h2"
        initial={false}
        animate={{ y: active && !reduced ? 2.0 : 0 }}
        transition={easeOut}
      />
      <rect width="7" height="7" x="3" y="14" rx="1" />
    </IconSvg>
  );
}

/* 30. RockingChair — RockingChairLu */
export function RockingChairIcon({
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
        d="m15 13l3.708 7.416M3 19a15 15 0 0 0 18 0M3 2l3.21 9.633A2 2 0 0 0 8.109 13H18m-9 0l-3.708 7.416"
        initial={false}
        style={pivot(12, 20)}
        animate={{
          rotate: active && !reduced ? [0, -10, 8, 0] : 0,
        }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 1.5,
                times: [0, 0.32, 0.7, 1],
                ease: [EASE_OUT_CURVE, EASE_IN_OUT_CURVE, EASE_OUT_CURVE],
              }
        }
      />
    </IconSvg>
  );
}

/* 31. RotateCwFadingClock — RotateCwFadingClockLu */
export function RotateCwFadingClockIcon({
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
        d="M12 3a9.75 9.75 0 0 1 6.74 2.74M18.74 5.74L21 8M21 8V3M7.5 19.794c-6 -3.464 -6 -12.124 0 -15.588M7.5 4.206A9 9 0 0 1 12 3M14 20.775A9 9 0 0 1 12 21M19 17.656a9 9 0 0 1 -1.5 1.456M21 12a9 9 0 0 1 -.228 2M21 8h-5"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={easeInOut}
      />
      <motion.path
        d="M12 7v5l4 2"
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 90 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 32. Rows3 — Rows3Lu */
export function Rows3Icon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M21 9H3"
        initial={false}
        animate={{ y: active && !reduced ? -1.6 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M21 15H3"
        initial={false}
        animate={{ y: active && !reduced ? 1.6 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 33. Sandwich — SandwichLu */
export function SandwichIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="m2.37 11.223l8.372-6.777a2 2 0 0 1 2.516 0l8.371 6.777"
        initial={false}
        animate={{ y: active && !reduced ? -2.2 : 0 }}
        transition={easeOut}
      />
      <rect width="20" height="4" x="2" y="11" rx="1" />
      <path d="M21 15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5.25M3 15a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h9m-5.33-4l6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2" />
    </IconSvg>
  );
}

/* 34. SavePlus — SavePlusLu */
export function SavePlusIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M12.5 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10.2a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V12" />
      <path d="M16 13H8a1 1 0 0 0-1 1v7" />
      <motion.path
        d="M7 3v4a1 1 0 0 0 1 1h7"
        initial={false}
        animate={{ y: active && !reduced ? 1.6 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M19 22v-6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.6, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M22 19h-6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.6,
                delay: active ? baseSec * 0.14 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 35. ScanHeart — ScanHeartLu */
export function ScanHeartIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M17 3h2a2 2 0 0 1 2 2v2m0 10v2a2 2 0 0 1-2 2h-2M3 7V5a2 2 0 0 1 2-2h2m0 18H5a2 2 0 0 1-2-2v-2"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 1.07 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 4.172 4.306l-3.447 3.62a1 1 0 0 1-1.449 0z"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 1.12 : 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 36. Scooter — ScooterLu */
export function ScooterIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 2.2 : 0 }}
        transition={easeInOut}
      >
        <path d="M21 4h-3.5l2 11.05M6.95 17h5.142c.523 0 .95-.406 1.063-.916a6.5 6.5 0 0 1 5.345-5.009" />
        <motion.circle
          cx="19.5"
          cy="17.5"
          r="2.5"
          initial={false}
          style={pivot(19.5, 17.5)}
          animate={{ rotate: active && !reduced ? 90 : 0 }}
          transition={easeInOut}
        />
        <motion.circle
          cx="4.5"
          cy="17.5"
          r="2.5"
          initial={false}
          style={pivot(4.5, 17.5)}
          animate={{ rotate: active && !reduced ? 90 : 0 }}
          transition={easeInOut}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 37. ScrollText — ScrollTextLu */
export function ScrollTextIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M19 17V5a2 2 0 0 0-2-2H4" />
      <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
      <motion.path
        d="M15 8h-5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M15 12h-5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.65,
                delay: active ? baseSec * 0.16 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 38. Section — SectionLu */
export function SectionIcon({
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
        d="M16 5a4 3 0 0 0-8 0c0 4 8 3 8 7a4 3 0 0 1-8 0"
        initial={false}
        animate={{ y: active && !reduced ? -1.4 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M8 19a4 3 0 0 0 8 0c0-4-8-3-8-7a4 3 0 0 1 8 0"
        initial={false}
        animate={{ y: active && !reduced ? 1.4 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 39. ServerOff — ServerOffLu */
export function ServerOffIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M7 2h13a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-5m-5 0L2.5 2.5C2 2 2 2.5 2 5v3a2 2 0 0 0 2 2zm12 7v-1a2 2 0 0 0-2-2h-1M4 14a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16.5l1-.5l.5.5l-8-8zm2 4h.01" />
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 40. ShieldArrowRightEnter — ShieldArrowRightEnterLu */
export function ShieldArrowRightEnterIcon({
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
          <rect x="2" y="2" width="18" height="20" />
        </clipPath>
      </defs>
      <path d="M4 8V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01c-3.231-1.116-6.06-2.868-7.17-5.927" />
      <g clipPath={`url(#${clipId})`}>
        <motion.g
          initial={false}
          animate={{ x: active && !reduced ? 2.4 : 0 }}
          transition={easeOut}
        >
          <path d="M4 12h8" />
          <path d="m9 15l3-3l-3-3" />
        </motion.g>
      </g>
    </IconSvg>
  );
}

/* 41. ShieldLock — ShieldLockLu */
export function ShieldLockIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M20 9.807V6a1 1 0 0 0-1-1c-2 0-4.49-1.19-6.24-2.72a1.17 1.17 0 0 0-1.52 0C9.5 3.8 7 5 5 5a1 1 0 0 0-1 1v7c0 3.88 2.107 6.254 5 7.796" />
      <motion.path
        d="M19 17v-2a2 2 0 0 0-4 0v2"
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      />
      <rect width="8" height="5" x="13" y="17" rx="1" />
    </IconSvg>
  );
}

/* 42. Ship — ShipLu */
export function ShipIcon({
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
        style={pivot(12, 16)}
        animate={{
          rotate: active && !reduced ? [0, -8, 6, 0] : 0,
        }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 1.45,
                times: [0, 0.35, 0.72, 1],
                ease: [EASE_OUT_CURVE, EASE_IN_OUT_CURVE, EASE_OUT_CURVE],
              }
        }
      >
        <path d="M12 2v2m0 5.189V13m7-1V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6" />
        <path d="M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76" />
      </motion.g>
      <motion.path
        d="M2 20c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1"
        initial={false}
        animate={{ x: active && !reduced ? [0, 1.5, 0] : 0 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 1.45,
                times: [0, 0.5, 1],
                ease: [EASE_OUT_CURVE, EASE_IN_OUT_CURVE],
              }
        }
      />
    </IconSvg>
  );
}

/* 43. ShowerHead — ShowerHeadLu */
export function ShowerHeadIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="m4 4l2.5 2.5m7 0a4.95 4.95 0 0 0-7 7M15 5L5 15" />
      <motion.path
        d="M14 17v.01M10 16v.01M13 13v.01M16 10v.01M11 20v.01M17 14v.01M20 11v.01"
        initial={false}
        animate={{
          x: active && !reduced ? [0, 1.8, 0] : 0,
          y: active && !reduced ? [0, 1.8, 0] : 0,
          opacity: active && !reduced ? [1, 0.45, 1] : 1,
        }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 1.25,
                times: [0, 0.55, 1],
                ease: [EASE_OUT_CURVE, EASE_IN_OUT_CURVE],
              }
        }
      />
    </IconSvg>
  );
}

/* 44. SignalHigh — SignalHighLu */
export function SignalHighIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M2 20h.01" />
      <motion.path
        d="M7 20v-4"
        initial={false}
        style={pivot(7, 20)}
        animate={{ scaleY: active && !reduced ? [0.25, 1] : 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.55, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M12 20v-8"
        initial={false}
        style={pivot(12, 20)}
        animate={{ scaleY: active && !reduced ? [0.25, 1] : 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.62,
                delay: active ? baseSec * 0.12 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M17 20V8"
        initial={false}
        style={pivot(17, 20)}
        animate={{ scaleY: active && !reduced ? [0.25, 1] : 1 }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 0.7,
                delay: active ? baseSec * 0.24 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 45. SixteenthNotes — SixteenthNotesLu */
export function SixteenthNotesIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(14, 6)}
        animate={{
          rotate: active && !reduced ? [0, -10, 6, 0] : 0,
          y: active && !reduced ? [0, -1.5, 0] : 0,
        }}
        transition={
          reduced
            ? INSTANT
            : {
                duration: baseSec * 1.35,
                times: [0, 0.35, 0.72, 1],
                ease: [EASE_OUT_CURVE, EASE_IN_OUT_CURVE, EASE_OUT_CURVE],
              }
        }
      >
        <path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19M21 6L9 9.5" />
        <circle cx="18" cy="16" r="3" />
        <circle cx="6" cy="19" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 46. Snail — SnailLu */
export function SnailIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 2.0 : 0 }}
        transition={easeInOut}
      >
        <motion.g
          initial={false}
          style={pivot(10, 13)}
          animate={{ rotate: active && !reduced ? 12 : 0 }}
          transition={easeInOut}
        >
          <path d="M2 13a6 6 0 1 0 12 0a4 4 0 1 0-8 0a2 2 0 0 0 4 0" />
          <circle cx="10" cy="13" r="8" />
        </motion.g>
        <path d="M2 21h12c4.4 0 8-3.6 8-8V7a2 2 0 1 0-4 0v6m0-10l1.1 2.2M22 3l-1.1 2.2" />
      </motion.g>
    </IconSvg>
  );
}

/* 47. Sparkle — SparkleLu */
export function SparkleIcon({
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
        d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"
        initial={false}
        style={pivot(12, 12)}
        animate={{
          rotate: active && !reduced ? 45 : 0,
          scale: active && !reduced ? 1.1 : 1,
        }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 48. Spotlight — SpotlightLu */
export function SpotlightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M8 9V2" />
      <motion.g
        initial={false}
        style={pivot(8, 9)}
        animate={{ rotate: active && !reduced ? -10 : 0 }}
        transition={easeOut}
      >
        <path d="M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z" />
        <motion.path
          d="M15.295 19.562L16 22m1-6l3.758 2.098M19 12.5l3.026-.598"
          initial={false}
          animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.78, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 49. SquareArrowDownLeftEnter — SquareArrowDownLeftEnterLu */
export function SquareArrowDownLeftEnterIcon({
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
          <rect x="3" y="3" width="18" height="18" rx="2" />
        </clipPath>
      </defs>
      <path d="M21 8.67V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10.33" />
      <g clipPath={`url(#${clipId})`}>
        <motion.path
          d="M11 7v6h6m3-9l-9 9"
          initial={false}
          animate={{
            x: active && !reduced ? -2.0 : 0,
            y: active && !reduced ? 2.0 : 0,
          }}
          transition={easeOut}
        />
      </g>
    </IconSvg>
  );
}

/* 50. SquareArrowRight — SquareArrowRightLu */
export function SquareArrowRightIcon({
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
          <rect x="4" y="4" width="16" height="16" rx="1.5" />
        </clipPath>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g clipPath={`url(#${clipId})`}>
        <motion.path
          d="M8 12h8m-4 4l4-4l-4-4"
          initial={false}
          animate={{ x: active && !reduced ? 2.4 : 0 }}
          transition={easeOut}
        />
      </g>
    </IconSvg>
  );
}

export const ANIMATED_BATCH_2D_ITEMS: AnimatedBatch2DItem[] = [
  { id: "monitor-play", label: "Monitor Play", componentName: "MonitorPlayIcon", motionSpec: "Play presses right & scales 1.1x inside MonitorPlayLu.", category: "Extended D", Icon: MonitorPlayIcon },
  { id: "mop", label: "Mop", componentName: "MopIcon", motionSpec: "Mop sweeps side-to-side around handle pivot (22,2).", category: "Extended D", Icon: MopIcon },
  { id: "mouse", label: "Mouse", componentName: "MouseIcon", motionSpec: "Scroll wheel ticks smoothly down inside MouseLu.", category: "Extended D", Icon: MouseIcon },
  { id: "mouse-right", label: "Mouse Right", componentName: "MouseRightIcon", motionSpec: "Right-click dot presses down & scales 1.12x.", category: "Extended D", Icon: MouseRightIcon },
  { id: "move-down-right", label: "Move Down Right", componentName: "MoveDownRightIcon", motionSpec: "Arrow glides 2.4px down-right and returns.", category: "Extended D", Icon: MoveDownRightIcon },
  { id: "nepali-rupee", label: "Nepali Rupee", componentName: "NepaliRupeeIcon", motionSpec: "Top bar, stem, and curve draw in sequence.", category: "Extended D", Icon: NepaliRupeeIcon },
  { id: "notebook-pen", label: "Notebook Pen", componentName: "NotebookPenIcon", motionSpec: "Pen rocks cleanly across the notebook corner.", category: "Extended D", Icon: NotebookPenIcon },
  { id: "octagon", label: "Octagon", componentName: "OctagonIcon", motionSpec: "Single 45° detent around center pivot (12,12).", category: "Extended D", Icon: OctagonIcon },
  { id: "orbit", label: "Orbit", componentName: "OrbitIcon", motionSpec: "Outer arcs and planets orbit 45° around core.", category: "Extended D", Icon: OrbitIcon },
  { id: "package-plus", label: "Package Plus", componentName: "PackagePlusIcon", motionSpec: "Plus strokes draw cleanly beside anchored box.", category: "Extended D", Icon: PackagePlusIcon },
  { id: "panda", label: "Panda", componentName: "PandaIcon", motionSpec: "Head tilts playfully -9° with gentle lift.", category: "Extended D", Icon: PandaIcon },
  { id: "panel-right-close", label: "Panel Right Close", componentName: "PanelRightCloseIcon", motionSpec: "Divider and chevron slide right to close panel.", category: "Extended D", Icon: PanelRightCloseIcon },
  { id: "panels-right-bottom", label: "Panels Right Bottom", componentName: "PanelsRightBottomIcon", motionSpec: "Split rails shift right and down symmetrically.", category: "Extended D", Icon: PanelsRightBottomIcon },
  { id: "party-popper", label: "Party Popper", componentName: "PartyPopperIcon", motionSpec: "Cone kicks back while confetti arcs lift up-right.", category: "Extended D", Icon: PartyPopperIcon },
  { id: "pencil-off", label: "Pencil Off", componentName: "PencilOffIcon", motionSpec: "Diagonal slash draws across static PencilOffLu.", category: "Extended D", Icon: PencilOffIcon },
  { id: "person-ellipse", label: "Person Ellipse", componentName: "PersonEllipseIcon", motionSpec: "Figure lifts cleanly as floor ellipse widens.", category: "Extended D", Icon: PersonEllipseIcon },
  { id: "person-walking-stick", label: "Person Walking Stick", componentName: "PersonWalkingStickIcon", motionSpec: "Figure leans forward 8° along stride axis.", category: "Extended D", Icon: PersonWalkingStickIcon },
  { id: "phone-log", label: "Phone Log", componentName: "PhoneLogIcon", motionSpec: "Two log bars draw left-to-right with stagger.", category: "Extended D", Icon: PhoneLogIcon },
  { id: "piggy-bank", label: "Piggy Bank", componentName: "PiggyBankIcon", motionSpec: "Body presses gently down on legs pivot (12,20).", category: "Extended D", Icon: PiggyBankIcon },
  { id: "plane-landing", label: "Plane Landing", componentName: "PlaneLandingIcon", motionSpec: "Plane glides down onto anchored runway line.", category: "Extended D", Icon: PlaneLandingIcon },
  { id: "plug", label: "Plug", componentName: "PlugIcon", motionSpec: "Plug body pushes down 2.2px onto anchored cord.", category: "Extended D", Icon: PlugIcon },
  { id: "popcorn", label: "Popcorn", componentName: "PopcornIcon", motionSpec: "Popcorn crown lifts -2.2px and expands 1.07x.", category: "Extended D", Icon: PopcornIcon },
  { id: "printer-x", label: "Printer X", componentName: "PrinterXIcon", motionSpec: "Sheet nudges down as cancel cross draws in.", category: "Extended D", Icon: PrinterXIcon },
  { id: "radar", label: "Radar", componentName: "RadarIcon", motionSpec: "Sweep arm turns 90° around center pivot (12,12).", category: "Extended D", Icon: RadarIcon },
  { id: "rat", label: "Rat", componentName: "RatIcon", motionSpec: "Body shifts forward with playful -8° tilt.", category: "Extended D", Icon: RatIcon },
  { id: "receipt-swiss-franc", label: "Receipt Swiss Franc", componentName: "ReceiptSwissFrancIcon", motionSpec: "Receipt drops 1.5px as franc symbol draws.", category: "Extended D", Icon: ReceiptSwissFrancIcon },
  { id: "rectangle-horizontal-play", label: "Rectangle Horizontal Play", componentName: "RectangleHorizontalPlayIcon", motionSpec: "Play triangle advances 1.6px & scales 1.1x.", category: "Extended D", Icon: RectangleHorizontalPlayIcon },
  { id: "refresh-ccw-dot", label: "Refresh CCW Dot", componentName: "RefreshCcwDotIcon", motionSpec: "Arrows turn -120° CCW detent around center dot.", category: "Extended D", Icon: RefreshCcwDotIcon },
  { id: "replace", label: "Replace", componentName: "ReplaceIcon", motionSpec: "Arrow drops 2px toward target square below.", category: "Extended D", Icon: ReplaceIcon },
  { id: "rocking-chair", label: "Rocking Chair", componentName: "RockingChairIcon", motionSpec: "Chair rocks smoothly along base pivot (12,20).", category: "Extended D", Icon: RockingChairIcon },
  { id: "rotate-cw-fading-clock", label: "Rotate CW Fading Clock", componentName: "RotateCwFadingClockIcon", motionSpec: "Arc rotates 45° CW as hands advance 90°.", category: "Extended D", Icon: RotateCwFadingClockIcon },
  { id: "rows-3", label: "Rows 3", componentName: "Rows3Icon", motionSpec: "Row dividers expand symmetrically by ±1.6px.", category: "Extended D", Icon: Rows3Icon },
  { id: "sandwich", label: "Sandwich", componentName: "SandwichIcon", motionSpec: "Top bun lifts -2.2px above grounded layers.", category: "Extended D", Icon: SandwichIcon },
  { id: "save-plus", label: "Save Plus", componentName: "SavePlusIcon", motionSpec: "Shutter presses down as plus strokes draw in.", category: "Extended D", Icon: SavePlusIcon },
  { id: "scan-heart", label: "Scan Heart", componentName: "ScanHeartIcon", motionSpec: "Scan frame widens 1.07x as heart pulses 1.12x.", category: "Extended D", Icon: ScanHeartIcon },
  { id: "scooter", label: "Scooter", componentName: "ScooterIcon", motionSpec: "Scooter glides 2.2px forward as wheels spin 90°.", category: "Extended D", Icon: ScooterIcon },
  { id: "scroll-text", label: "Scroll Text", componentName: "ScrollTextIcon", motionSpec: "Scroll lines draw cleanly left-to-right.", category: "Extended D", Icon: ScrollTextIcon },
  { id: "section", label: "Section", componentName: "SectionIcon", motionSpec: "Interlocked S-curves part gently by ±1.4px.", category: "Extended D", Icon: SectionIcon },
  { id: "server-off", label: "Server Off", componentName: "ServerOffIcon", motionSpec: "Diagonal slash draws across anchored chassis.", category: "Extended D", Icon: ServerOffIcon },
  { id: "shield-arrow-right-enter", label: "Shield Arrow Right Enter", componentName: "ShieldArrowRightEnterIcon", motionSpec: "Arrow enters 2.4px inside clipped shield.", category: "Extended D", Icon: ShieldArrowRightEnterIcon },
  { id: "shield-lock", label: "Shield Lock", componentName: "ShieldLockIcon", motionSpec: "Padlock shackle lifts cleanly above shield body.", category: "Extended D", Icon: ShieldLockIcon },
  { id: "ship", label: "Ship", componentName: "ShipIcon", motionSpec: "Hull rocks gently over drifting wave line.", category: "Extended D", Icon: ShipIcon },
  { id: "shower-head", label: "Shower Head", componentName: "ShowerHeadIcon", motionSpec: "Droplets travel along spray vector with soft fade.", category: "Extended D", Icon: ShowerHeadIcon },
  { id: "signal-high", label: "Signal High", componentName: "SignalHighIcon", motionSpec: "Bars rise sequentially from baseline y=20.", category: "Extended D", Icon: SignalHighIcon },
  { id: "sixteenth-notes", label: "Sixteenth Notes", componentName: "SixteenthNotesIcon", motionSpec: "Beamed notes sway rhythmically from top bar.", category: "Extended D", Icon: SixteenthNotesIcon },
  { id: "snail", label: "Snail", componentName: "SnailIcon", motionSpec: "Snail slides forward 2px with turning shell.", category: "Extended D", Icon: SnailIcon },
  { id: "sparkle", label: "Sparkle", componentName: "SparkleIcon", motionSpec: "Star turns 45° detent and brightens to 1.1x.", category: "Extended D", Icon: SparkleIcon },
  { id: "spotlight", label: "Spotlight", componentName: "SpotlightIcon", motionSpec: "Fixture tilts -10° as light rays draw outward.", category: "Extended D", Icon: SpotlightIcon },
  { id: "square-arrow-down-left-enter", label: "Square Arrow Down Left Enter", componentName: "SquareArrowDownLeftEnterIcon", motionSpec: "Arrow enters down-left inside clipped frame.", category: "Extended D", Icon: SquareArrowDownLeftEnterIcon },
  { id: "square-arrow-right", label: "Square Arrow Right", componentName: "SquareArrowRightIcon", motionSpec: "Arrow glides 2.4px right inside clipped frame.", category: "Extended D", Icon: SquareArrowRightIcon },
];
