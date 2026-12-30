"use client";

import { motion } from "framer-motion";
import {
  EASE_IN_OUT_CURVE,
  EASE_OUT_CURVE,
  IconSvg,
  pivot,
  useMotionTokens,
  type AnimatedIconProps,
} from "../AnimatedIcons";

/* 1. ChevronUpIcon — ChevronUpLu */
export function ChevronUpIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="m18 15l-6-6l-6 6"
        initial={false}
        animate={{ y: active && !reduced ? -2.2 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 2. ChevronLeftIcon — ChevronLeftLu */
export function ChevronLeftIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="m15 18l-6-6l6-6"
        initial={false}
        animate={{ x: active && !reduced ? -2.2 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 3. ChevronRightIcon — ChevronRightLu */
export function ChevronRightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="m9 18l6-6l-6-6"
        initial={false}
        animate={{ x: active && !reduced ? 2.2 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 4. ChevronsUpIcon — ChevronsUpLu */
export function ChevronsUpIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, instant } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="m17 11l-5-5l-5 5"
        initial={false}
        animate={{ y: active && !reduced ? -2.2 : 0 }}
        transition={
          reduced ? instant : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="m17 18l-5-5l-5 5"
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={
          reduced
            ? instant
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.1 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 5. ChevronsDownIcon — ChevronsDownLu */
export function ChevronsDownIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, instant } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="m7 6l5 5l5-5"
        initial={false}
        animate={{ y: active && !reduced ? 1.8 : 0 }}
        transition={
          reduced
            ? instant
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.1 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M7 13l5 5l5-5"
        initial={false}
        animate={{ y: active && !reduced ? 2.2 : 0 }}
        transition={
          reduced ? instant : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 6. ChevronsLeftIcon — ChevronsLeftLu */
export function ChevronsLeftIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, instant } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="m11 17l-5-5l5-5"
        initial={false}
        animate={{ x: active && !reduced ? -2.2 : 0 }}
        transition={
          reduced ? instant : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="m18 17l-5-5l5-5"
        initial={false}
        animate={{ x: active && !reduced ? -1.8 : 0 }}
        transition={
          reduced
            ? instant
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.1 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 7. ChevronsRightIcon — ChevronsRightLu */
export function ChevronsRightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, instant } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="m6 17l5-5l-5-5"
        initial={false}
        animate={{ x: active && !reduced ? 1.8 : 0 }}
        transition={
          reduced
            ? instant
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.1 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="m13 17l5-5l-5-5"
        initial={false}
        animate={{ x: active && !reduced ? 2.2 : 0 }}
        transition={
          reduced ? instant : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 8. ArrowUpRightIcon — ArrowUpRightLu */
export function ArrowUpRightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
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
      <motion.path
        d="M7 7h10v10M7 17L17 7"
        initial={false}
        animate={{
          x: active && !reduced ? 1.5 : 0,
          y: active && !reduced ? -1.5 : 0,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 9. ArrowUpLeftIcon — ArrowUpLeftLu */
export function ArrowUpLeftIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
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
      <motion.path
        d="M7 17V7h10m0 10L7 7"
        initial={false}
        animate={{
          x: active && !reduced ? -1.5 : 0,
          y: active && !reduced ? -1.5 : 0,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 10. ArrowDownRightIcon — ArrowDownRightLu */
export function ArrowDownRightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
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
      <motion.path
        d="m7 7l10 10m0-10v10H7"
        initial={false}
        animate={{
          x: active && !reduced ? 1.5 : 0,
          y: active && !reduced ? 1.5 : 0,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 11. ArrowDownLeftIcon — ArrowDownLeftLu */
export function ArrowDownLeftIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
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
      <motion.path
        d="M17 7L7 17m10 0H7V7"
        initial={false}
        animate={{
          x: active && !reduced ? -1.5 : 0,
          y: active && !reduced ? 1.5 : 0,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 12. ArrowLeftRightIcon — ArrowLeftRightLu */
export function ArrowLeftRightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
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
      <motion.path
        d="M8 3L4 7l4 4M4 7h16"
        initial={false}
        animate={{ x: active && !reduced ? -1.6 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="m16 21l4-4l-4-4m4 4H4"
        initial={false}
        animate={{ x: active && !reduced ? 1.6 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 13. ArrowUpDownIcon — ArrowUpDownLu */
export function ArrowUpDownIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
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
      <motion.path
        d="m21 16l-4 4l-4-4m4 4V4"
        initial={false}
        animate={{ y: active && !reduced ? 1.6 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M3 8l4-4l4 4M7 4v16"
        initial={false}
        animate={{ y: active && !reduced ? -1.6 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 14. MoveRightIcon — MoveRightLu */
export function MoveRightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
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
      <motion.path
        d="M2 12h20"
        initial={false}
        animate={{ x: active && !reduced ? 1.4 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="m18 8l4 4l-4 4"
        initial={false}
        animate={{ x: active && !reduced ? 2.1 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 15. MoveLeftIcon — MoveLeftLu */
export function MoveLeftIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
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
      <motion.path
        d="M2 12h20"
        initial={false}
        animate={{ x: active && !reduced ? -1.4 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="m6 8l-4 4l4 4"
        initial={false}
        animate={{ x: active && !reduced ? -2.1 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 16. MoveUpIcon — MoveUpLu */
export function MoveUpIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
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
      <motion.path
        d="M12 2v20"
        initial={false}
        animate={{ y: active && !reduced ? -1.4 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="m8 6l4-4l4 4"
        initial={false}
        animate={{ y: active && !reduced ? -2.1 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 17. MoveDownIcon — MoveDownLu */
export function MoveDownIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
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
      <motion.path
        d="M12 2v20"
        initial={false}
        animate={{ y: active && !reduced ? 1.4 : 0 }}
        transition={easeOut}
      />
      <motion.path
        d="m8 18l4 4l4-4"
        initial={false}
        animate={{ y: active && !reduced ? 2.1 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 18. CornerDownRightIcon — CornerDownRightLu */
export function CornerDownRightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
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
      <path d="M4 4v7a4 4 0 0 0 4 4h12" />
      <motion.path
        d="m15 10l5 5l-5 5"
        initial={false}
        animate={{ x: active && !reduced ? 1.8 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 19. CornerUpLeftIcon — CornerUpLeftLu */
export function CornerUpLeftIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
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
      <path d="M20 20v-7a4 4 0 0 0-4-4H4" />
      <motion.path
        d="M9 14L4 9l5-5"
        initial={false}
        animate={{ x: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 20. Undo2Icon — Undo2Lu */
export function Undo2Icon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.g
        initial={false}
        style={pivot(12, 13.5)}
        animate={{
          rotate: active && !reduced ? -14 : 0,
          x: active && !reduced ? -0.9 : 0,
        }}
        transition={easeInOut}
      >
        <path d="M9 14L4 9l5-5" />
        <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" />
      </motion.g>
    </IconSvg>
  );
}

/* 21. Redo2Icon — Redo2Lu */
export function Redo2Icon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.g
        initial={false}
        style={pivot(12, 13.5)}
        animate={{
          rotate: active && !reduced ? 14 : 0,
          x: active && !reduced ? 0.9 : 0,
        }}
        transition={easeInOut}
      >
        <path d="m15 14l5-5l-5-5" />
        <path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13" />
      </motion.g>
    </IconSvg>
  );
}

/* 22. RotateCcwIcon — RotateCcwLu */
export function RotateCcwIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? -32 : 0 }}
        transition={easeInOut}
      >
        <path d="M3 12a9 9 0 1 0 9-9a9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
      </motion.g>
    </IconSvg>
  );
}

/* 23. RotateCwIcon — RotateCwLu */
export function RotateCwIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? 32 : 0 }}
        transition={easeInOut}
      >
        <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
        <path d="M21 3v5h-5" />
      </motion.g>
    </IconSvg>
  );
}

/* 24. Maximize2Icon — Maximize2Lu */
export function Maximize2Icon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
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
      <motion.path
        d="M15 3h6v6m0-6l-7 7"
        initial={false}
        animate={{
          x: active && !reduced ? 1.3 : 0,
          y: active && !reduced ? -1.3 : 0,
        }}
        transition={easeOut}
      />
      <motion.path
        d="M3 21l7-7m-1 7H3v-6"
        initial={false}
        animate={{
          x: active && !reduced ? -1.3 : 0,
          y: active && !reduced ? 1.3 : 0,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 25. Minimize2Icon — Minimize2Lu */
export function Minimize2Icon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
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
      <motion.path
        d="m14 10l7-7m-1 7h-6V4"
        initial={false}
        animate={{
          x: active && !reduced ? -1.3 : 0,
          y: active && !reduced ? 1.3 : 0,
        }}
        transition={easeOut}
      />
      <motion.path
        d="M3 21l7-7m-6 0h6v6"
        initial={false}
        animate={{
          x: active && !reduced ? 1.3 : 0,
          y: active && !reduced ? -1.3 : 0,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 26. ExpandIcon — ExpandLu */
export function ExpandIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  const d = active && !reduced ? 1.2 : 0;

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.path
        d="m15 15l6 6m0-5v5h-5"
        initial={false}
        animate={{ x: d, y: d }}
        transition={easeOut}
      />
      <motion.path
        d="M15 9l6-6m0 5V3h-5"
        initial={false}
        animate={{ x: d, y: -d }}
        transition={easeOut}
      />
      <motion.path
        d="M3 16v5h5m-5 0l6-6"
        initial={false}
        animate={{ x: -d, y: d }}
        transition={easeOut}
      />
      <motion.path
        d="M3 8V3h5m1 6L3 3"
        initial={false}
        animate={{ x: -d, y: -d }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 27. ShrinkIcon — ShrinkLu */
export function ShrinkIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  const d = active && !reduced ? 1.2 : 0;

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.path
        d="m15 15l6 6m-6-6v4.8m0-4.8h4.8"
        initial={false}
        animate={{ x: -d, y: -d }}
        transition={easeOut}
      />
      <motion.path
        d="M9 19.8V15m0 0H4.2M9 15l-6 6"
        initial={false}
        animate={{ x: d, y: -d }}
        transition={easeOut}
      />
      <motion.path
        d="M15 4.2V9m0 0h4.8M15 9l6-6"
        initial={false}
        animate={{ x: -d, y: d }}
        transition={easeOut}
      />
      <motion.path
        d="M9 4.2V9m0 0H4.2M9 9L3 3"
        initial={false}
        animate={{ x: d, y: d }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 28. LogInIcon — LogInLu */
export function LogInIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
      <motion.path
        d="m10 17l5-5l-5-5m5 5H3"
        initial={false}
        animate={{ x: active && !reduced ? 2.2 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 29. LogOutIcon — LogOutLu */
export function LogOutIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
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
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <motion.path
        d="m16 17l5-5l-5-5m5 5H9"
        initial={false}
        animate={{ x: active && !reduced ? 2.2 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 30. DoorOpenIcon — DoorOpenLu */
export function DoorOpenIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M10 21H2m8-18H7a2 2 0 0 0-2 2v16" />
      <path d="M22 21h-3" />
      <motion.g
        initial={false}
        style={pivot(10, 12)}
        animate={{
          scaleX: active && !reduced ? 0.84 : 1,
          skewY: active && !reduced ? -2.5 : 0,
        }}
        transition={easeInOut}
      >
        <path d="M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z" />
        <path d="M14 12h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 31. PanelLeftIcon — PanelLeftLu */
export function PanelLeftIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M9 3v18"
        initial={false}
        animate={{ x: active && !reduced ? 2 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 32. PanelRightIcon — PanelRightLu */
export function PanelRightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M15 3v18"
        initial={false}
        animate={{ x: active && !reduced ? -2 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 33. PanelTopIcon — PanelTopLu */
export function PanelTopIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M3 9h18"
        initial={false}
        animate={{ y: active && !reduced ? 2 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 34. PanelBottomIcon — PanelBottomLu */
export function PanelBottomIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M3 15h18"
        initial={false}
        animate={{ y: active && !reduced ? -2 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 35. SidebarIcon — PanelLeftOpenLu */
export function SidebarIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, instant } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M9 3v18"
        initial={false}
        animate={{ x: active && !reduced ? 1.4 : 0 }}
        transition={
          reduced ? instant : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="m14 9l3 3l-3 3"
        initial={false}
        animate={{ x: active && !reduced ? 2.1 : 0 }}
        transition={
          reduced
            ? instant
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.08 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 36. LayoutGridIcon — LayoutGridLu */
export function LayoutGridIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, instant } = useMotionTokens(duration);
  const d = active && !reduced ? 0.85 : 0;

  const tileTransition = (delayFactor: number) =>
    reduced
      ? instant
      : {
          duration: baseSec,
          delay: active ? baseSec * delayFactor : 0,
          ease: EASE_OUT_CURVE,
        };

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.rect
        width="7"
        height="7"
        x="3"
        y="3"
        rx="1"
        initial={false}
        animate={{ x: -d, y: -d }}
        transition={tileTransition(0)}
      />
      <motion.rect
        width="7"
        height="7"
        x="14"
        y="3"
        rx="1"
        initial={false}
        animate={{ x: d, y: -d }}
        transition={tileTransition(0.06)}
      />
      <motion.rect
        width="7"
        height="7"
        x="14"
        y="14"
        rx="1"
        initial={false}
        animate={{ x: d, y: d }}
        transition={tileTransition(0.12)}
      />
      <motion.rect
        width="7"
        height="7"
        x="3"
        y="14"
        rx="1"
        initial={false}
        animate={{ x: -d, y: d }}
        transition={tileTransition(0.18)}
      />
    </IconSvg>
  );
}

/* 37. LayoutListIcon — LayoutListLu */
export function LayoutListIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, instant } = useMotionTokens(duration);

  const lineTransition = (delayFactor: number) =>
    reduced
      ? instant
      : {
          duration: baseSec,
          delay: active ? baseSec * delayFactor : 0,
          ease: EASE_OUT_CURVE,
        };

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <rect width="7" height="7" x="3" y="3" rx="1" />
      <rect width="7" height="7" x="3" y="14" rx="1" />
      <motion.path
        d="M14 4h7"
        initial={false}
        animate={{ x: active && !reduced ? 1.2 : 0 }}
        transition={lineTransition(0)}
      />
      <motion.path
        d="M14 9h7"
        initial={false}
        animate={{ x: active && !reduced ? 1.2 : 0 }}
        transition={lineTransition(0.06)}
      />
      <motion.path
        d="M14 15h7"
        initial={false}
        animate={{ x: active && !reduced ? 1.2 : 0 }}
        transition={lineTransition(0.12)}
      />
      <motion.path
        d="M14 20h7"
        initial={false}
        animate={{ x: active && !reduced ? 1.2 : 0 }}
        transition={lineTransition(0.18)}
      />
    </IconSvg>
  );
}

/* 38. LayoutDashboardIcon — LayoutDashboardLu */
export function LayoutDashboardIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, instant } = useMotionTokens(duration);
  const d = active && !reduced ? 0.75 : 0;

  const tileTransition = (delayFactor: number) =>
    reduced
      ? instant
      : {
          duration: baseSec,
          delay: active ? baseSec * delayFactor : 0,
          ease: EASE_OUT_CURVE,
        };

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.rect
        width="7"
        height="9"
        x="3"
        y="3"
        rx="1"
        initial={false}
        animate={{ x: -d, y: -d }}
        transition={tileTransition(0)}
      />
      <motion.rect
        width="7"
        height="5"
        x="14"
        y="3"
        rx="1"
        initial={false}
        animate={{ x: d, y: -d }}
        transition={tileTransition(0.06)}
      />
      <motion.rect
        width="7"
        height="9"
        x="14"
        y="12"
        rx="1"
        initial={false}
        animate={{ x: d, y: d }}
        transition={tileTransition(0.12)}
      />
      <motion.rect
        width="7"
        height="5"
        x="3"
        y="16"
        rx="1"
        initial={false}
        animate={{ x: -d, y: d }}
        transition={tileTransition(0.18)}
      />
    </IconSvg>
  );
}

/* 39. Columns2Icon — Columns2Lu */
export function Columns2Icon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M12 3v18"
        initial={false}
        animate={{ x: active && !reduced ? -2 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 40. Rows2Icon — Rows2Lu */
export function Rows2Icon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M3 12h18"
        initial={false}
        animate={{ y: active && !reduced ? 2 : 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 41. Grid3x3Icon — Grid3x3Lu */
export function Grid3x3Icon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  const d = active && !reduced ? 0.9 : 0;

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M3 9h18"
        initial={false}
        animate={{ y: -d }}
        transition={easeInOut}
      />
      <motion.path
        d="M3 15h18"
        initial={false}
        animate={{ y: d }}
        transition={easeInOut}
      />
      <motion.path
        d="M9 3v18"
        initial={false}
        animate={{ x: -d }}
        transition={easeInOut}
      />
      <motion.path
        d="M15 3v18"
        initial={false}
        animate={{ x: d }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 42. LayersIcon — LayersLu */
export function LayersIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, instant } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.path
        d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"
        initial={false}
        animate={{ y: active && !reduced ? 0.8 : 0 }}
        transition={
          reduced ? instant : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"
        initial={false}
        animate={{ y: active && !reduced ? -0.6 : 0 }}
        transition={
          reduced
            ? instant
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.06 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
      <motion.path
        d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"
        initial={false}
        animate={{ y: active && !reduced ? -2 : 0 }}
        transition={
          reduced
            ? instant
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.12 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 43. AppWindowIcon — AppWindowLu */
export function AppWindowIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, instant } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="M2 8h20" />
      <motion.path
        d="M14 4v4"
        initial={false}
        animate={{ x: active && !reduced ? -1.4 : 0 }}
        transition={
          reduced ? instant : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M18 4v4"
        initial={false}
        animate={{ x: active && !reduced ? -1.4 : 0 }}
        transition={
          reduced
            ? instant
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.08 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 44. SplitIcon — SplitLu */
export function SplitIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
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
      <path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3" />
      <motion.path
        d="M8 3H3v5"
        initial={false}
        animate={{
          x: active && !reduced ? -1 : 0,
          y: active && !reduced ? -1 : 0,
        }}
        transition={easeOut}
      />
      <motion.path
        d="m15 9l6-6M16 3h5v5"
        initial={false}
        animate={{
          x: active && !reduced ? 1 : 0,
          y: active && !reduced ? -1 : 0,
        }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 45. NavigationIcon — NavigationLu */
export function NavigationIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      overflow="visible"
    >
      <motion.path
        d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"
        initial={false}
        style={pivot(12, 12)}
        animate={{
          x: active && !reduced ? 1.1 : 0,
          y: active && !reduced ? -1.1 : 0,
          rotate: active && !reduced ? 10 : 0,
        }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 46. LocateFixedIcon — LocateFixedLu */
export function LocateFixedIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  const t = active && !reduced ? 0.9 : 0;

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="7" />
      <motion.circle
        cx="12"
        cy="12"
        r="3"
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? 0.78 : 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M2 12h3"
        initial={false}
        animate={{ x: t }}
        transition={easeOut}
      />
      <motion.path
        d="M19 12h3"
        initial={false}
        animate={{ x: -t }}
        transition={easeOut}
      />
      <motion.path
        d="M12 2v3"
        initial={false}
        animate={{ y: t }}
        transition={easeOut}
      />
      <motion.path
        d="M12 19v3"
        initial={false}
        animate={{ y: -t }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 47. RouteIcon — RouteLu */
export function RouteIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, instant } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15"
        initial={false}
        animate={{ opacity: active && !reduced ? 0.78 : 1 }}
        transition={
          reduced ? instant : { duration: baseSec, ease: EASE_IN_OUT_CURVE }
        }
      />
      <motion.circle
        cx="6"
        cy="5"
        r="3"
        initial={false}
        style={pivot(6, 5)}
        animate={{ scale: active && !reduced ? 0.85 : 1 }}
        transition={
          reduced ? instant : { duration: baseSec, ease: EASE_OUT_CURVE }
        }
      />
      <motion.circle
        cx="18"
        cy="19"
        r="3"
        initial={false}
        style={pivot(18, 19)}
        animate={{ scale: active && !reduced ? 1.18 : 1 }}
        transition={
          reduced
            ? instant
            : {
                duration: baseSec,
                delay: active ? baseSec * 0.1 : 0,
                ease: EASE_OUT_CURVE,
              }
        }
      />
    </IconSvg>
  );
}

/* 48. SignpostIcon — SignpostLu */
export function SignpostIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M12 13v8m0-18v3" />
      <motion.path
        d="M2.354 10.354a1.207 1.207 0 0 1 0-1.708l2.06-2.06A2 2 0 0 1 5.828 6h12.344a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H5.828a2 2 0 0 1-1.414-.586z"
        initial={false}
        style={pivot(12, 9.5)}
        animate={{ rotate: active && !reduced ? -6 : 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 49. FlagIcon — FlagLu */
export function FlagIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M4 22V4" />
      <motion.path
        d="M4 4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"
        initial={false}
        style={pivot(4, 9)}
        animate={{
          rotate: active && !reduced ? -4 : 0,
          skewY: active && !reduced ? -3 : 0,
        }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 50. AnchorIcon — AnchorLu */
export function AnchorIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = 420,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 4)}
        animate={{ rotate: active && !reduced ? 9 : 0 }}
        transition={easeInOut}
      >
        <path d="M12 6v16m7-9l2-1a9 9 0 0 1-18 0l2 1m4-2h6" />
        <circle cx="12" cy="4" r="2" />
      </motion.g>
    </IconSvg>
  );
}

export const ANIMATED_NAVIGATION_ITEMS = [
  {
    id: "chevron-up",
    label: "Chevron Up",
    componentName: "ChevronUpIcon",
    motionSpec: "Nudges upward smoothly on the vertical axis",
    category: "Navigation",
    Icon: ChevronUpIcon,
  },
  {
    id: "chevron-left",
    label: "Chevron Left",
    componentName: "ChevronLeftIcon",
    motionSpec: "Nudges left smoothly on the horizontal axis",
    category: "Navigation",
    Icon: ChevronLeftIcon,
  },
  {
    id: "chevron-right",
    label: "Chevron Right",
    componentName: "ChevronRightIcon",
    motionSpec: "Nudges right smoothly on the horizontal axis",
    category: "Navigation",
    Icon: ChevronRightIcon,
  },
  {
    id: "chevrons-up",
    label: "Chevrons Up",
    componentName: "ChevronsUpIcon",
    motionSpec: "Stacked chevrons cascade upward with short stagger",
    category: "Navigation",
    Icon: ChevronsUpIcon,
  },
  {
    id: "chevrons-down",
    label: "Chevrons Down",
    componentName: "ChevronsDownIcon",
    motionSpec: "Stacked chevrons cascade downward with short stagger",
    category: "Navigation",
    Icon: ChevronsDownIcon,
  },
  {
    id: "chevrons-left",
    label: "Chevrons Left",
    componentName: "ChevronsLeftIcon",
    motionSpec: "Stacked chevrons cascade left with short stagger",
    category: "Navigation",
    Icon: ChevronsLeftIcon,
  },
  {
    id: "chevrons-right",
    label: "Chevrons Right",
    componentName: "ChevronsRightIcon",
    motionSpec: "Stacked chevrons cascade right with short stagger",
    category: "Navigation",
    Icon: ChevronsRightIcon,
  },
  {
    id: "arrow-up-right",
    label: "Arrow Up Right",
    componentName: "ArrowUpRightIcon",
    motionSpec: "Advances diagonally toward the upper-right corner",
    category: "Navigation",
    Icon: ArrowUpRightIcon,
  },
  {
    id: "arrow-up-left",
    label: "Arrow Up Left",
    componentName: "ArrowUpLeftIcon",
    motionSpec: "Advances diagonally toward the upper-left corner",
    category: "Navigation",
    Icon: ArrowUpLeftIcon,
  },
  {
    id: "arrow-down-right",
    label: "Arrow Down Right",
    componentName: "ArrowDownRightIcon",
    motionSpec: "Advances diagonally toward the lower-right corner",
    category: "Navigation",
    Icon: ArrowDownRightIcon,
  },
  {
    id: "arrow-down-left",
    label: "Arrow Down Left",
    componentName: "ArrowDownLeftIcon",
    motionSpec: "Advances diagonally toward the lower-left corner",
    category: "Navigation",
    Icon: ArrowDownLeftIcon,
  },
  {
    id: "arrow-left-right",
    label: "Arrow Left Right",
    componentName: "ArrowLeftRightIcon",
    motionSpec: "Opposing horizontal arrows glide in opposite directions",
    category: "Navigation",
    Icon: ArrowLeftRightIcon,
  },
  {
    id: "arrow-up-down",
    label: "Arrow Up Down",
    componentName: "ArrowUpDownIcon",
    motionSpec: "Opposing vertical arrows glide in opposite directions",
    category: "Navigation",
    Icon: ArrowUpDownIcon,
  },
  {
    id: "move-right",
    label: "Move Right",
    componentName: "MoveRightIcon",
    motionSpec: "Arrowhead leads ahead of the shaft to the right",
    category: "Navigation",
    Icon: MoveRightIcon,
  },
  {
    id: "move-left",
    label: "Move Left",
    componentName: "MoveLeftIcon",
    motionSpec: "Arrowhead leads ahead of the shaft to the left",
    category: "Navigation",
    Icon: MoveLeftIcon,
  },
  {
    id: "move-up",
    label: "Move Up",
    componentName: "MoveUpIcon",
    motionSpec: "Arrowhead leads ahead of the shaft upward",
    category: "Navigation",
    Icon: MoveUpIcon,
  },
  {
    id: "move-down",
    label: "Move Down",
    componentName: "MoveDownIcon",
    motionSpec: "Arrowhead leads ahead of the shaft downward",
    category: "Navigation",
    Icon: MoveDownIcon,
  },
  {
    id: "corner-down-right",
    label: "Corner Down Right",
    componentName: "CornerDownRightIcon",
    motionSpec: "Stem holds while the arrowhead extends right",
    category: "Navigation",
    Icon: CornerDownRightIcon,
  },
  {
    id: "corner-up-left",
    label: "Corner Up Left",
    componentName: "CornerUpLeftIcon",
    motionSpec: "Stem holds while the arrowhead extends left",
    category: "Navigation",
    Icon: CornerUpLeftIcon,
  },
  {
    id: "undo-2",
    label: "Undo",
    componentName: "Undo2Icon",
    motionSpec: "Rewinds counter-clockwise around the arc center",
    category: "Navigation",
    Icon: Undo2Icon,
  },
  {
    id: "redo-2",
    label: "Redo",
    componentName: "Redo2Icon",
    motionSpec: "Advances clockwise around the arc center",
    category: "Navigation",
    Icon: Redo2Icon,
  },
  {
    id: "rotate-ccw",
    label: "Rotate CCW",
    componentName: "RotateCcwIcon",
    motionSpec: "Partial counter-clockwise detent around center axle",
    category: "Navigation",
    Icon: RotateCcwIcon,
  },
  {
    id: "rotate-cw",
    label: "Rotate CW",
    componentName: "RotateCwIcon",
    motionSpec: "Partial clockwise detent around center axle",
    category: "Navigation",
    Icon: RotateCwIcon,
  },
  {
    id: "maximize-2",
    label: "Maximize",
    componentName: "Maximize2Icon",
    motionSpec: "Opposing corner arrows expand outward diagonally",
    category: "Navigation",
    Icon: Maximize2Icon,
  },
  {
    id: "minimize-2",
    label: "Minimize",
    componentName: "Minimize2Icon",
    motionSpec: "Opposing corner arrows draw inward diagonally",
    category: "Navigation",
    Icon: Minimize2Icon,
  },
  {
    id: "expand",
    label: "Expand",
    componentName: "ExpandIcon",
    motionSpec: "All four corner handles expand outward from center",
    category: "Navigation",
    Icon: ExpandIcon,
  },
  {
    id: "shrink",
    label: "Shrink",
    componentName: "ShrinkIcon",
    motionSpec: "All four corner arrows pinch inward toward center",
    category: "Navigation",
    Icon: ShrinkIcon,
  },
  {
    id: "log-in",
    label: "Log In",
    componentName: "LogInIcon",
    motionSpec: "Arrow advances inside the stationary doorframe",
    category: "Navigation",
    Icon: LogInIcon,
  },
  {
    id: "log-out",
    label: "Log Out",
    componentName: "LogOutIcon",
    motionSpec: "Arrow exits outward from the stationary doorframe",
    category: "Navigation",
    Icon: LogOutIcon,
  },
  {
    id: "door-open",
    label: "Door Open",
    componentName: "DoorOpenIcon",
    motionSpec: "Door leaf swings inward around its hinge edge",
    category: "Navigation",
    Icon: DoorOpenIcon,
  },
  {
    id: "panel-left",
    label: "Panel Left",
    componentName: "PanelLeftIcon",
    motionSpec: "Left sidebar divider glides open inside the frame",
    category: "Navigation",
    Icon: PanelLeftIcon,
  },
  {
    id: "panel-right",
    label: "Panel Right",
    componentName: "PanelRightIcon",
    motionSpec: "Right sidebar divider glides open inside the frame",
    category: "Navigation",
    Icon: PanelRightIcon,
  },
  {
    id: "panel-top",
    label: "Panel Top",
    componentName: "PanelTopIcon",
    motionSpec: "Top header divider glides downward inside the frame",
    category: "Navigation",
    Icon: PanelTopIcon,
  },
  {
    id: "panel-bottom",
    label: "Panel Bottom",
    componentName: "PanelBottomIcon",
    motionSpec: "Bottom drawer divider glides upward inside the frame",
    category: "Navigation",
    Icon: PanelBottomIcon,
  },
  {
    id: "sidebar",
    label: "Sidebar",
    componentName: "SidebarIcon",
    motionSpec: "Divider shifts open as the chevron leads right",
    category: "Navigation",
    Icon: SidebarIcon,
  },
  {
    id: "layout-grid",
    label: "Layout Grid",
    componentName: "LayoutGridIcon",
    motionSpec: "Four grid tiles spread gently with crisp stagger",
    category: "Navigation",
    Icon: LayoutGridIcon,
  },
  {
    id: "layout-list",
    label: "Layout List",
    componentName: "LayoutListIcon",
    motionSpec: "List rows shift right in a calm causal cascade",
    category: "Navigation",
    Icon: LayoutListIcon,
  },
  {
    id: "layout-dashboard",
    label: "Layout Dashboard",
    componentName: "LayoutDashboardIcon",
    motionSpec: "Bento tiles gently separate outward with stagger",
    category: "Navigation",
    Icon: LayoutDashboardIcon,
  },
  {
    id: "columns-2",
    label: "Columns 2",
    componentName: "Columns2Icon",
    motionSpec: "Center vertical split slides left to resize columns",
    category: "Navigation",
    Icon: Columns2Icon,
  },
  {
    id: "rows-2",
    label: "Rows 2",
    componentName: "Rows2Icon",
    motionSpec: "Center horizontal split slides down to resize rows",
    category: "Navigation",
    Icon: Rows2Icon,
  },
  {
    id: "grid-3x3",
    label: "Grid 3x3",
    componentName: "Grid3x3Icon",
    motionSpec: "Inner gridlines spread evenly while staying flush",
    category: "Navigation",
    Icon: Grid3x3Icon,
  },
  {
    id: "layers",
    label: "Layers",
    componentName: "LayersIcon",
    motionSpec: "Stacked planes fan vertically with causal stagger",
    category: "Navigation",
    Icon: LayersIcon,
  },
  {
    id: "app-window",
    label: "App Window",
    componentName: "AppWindowIcon",
    motionSpec: "Window titlebar dividers slide left smoothly",
    category: "Navigation",
    Icon: AppWindowIcon,
  },
  {
    id: "split",
    label: "Split",
    componentName: "SplitIcon",
    motionSpec: "Upper branch heads diverge outward from the stem",
    category: "Navigation",
    Icon: SplitIcon,
  },
  {
    id: "navigation",
    label: "Navigation",
    componentName: "NavigationIcon",
    motionSpec: "Pointer tilts and advances along its nose vector",
    category: "Navigation",
    Icon: NavigationIcon,
  },
  {
    id: "locate-fixed",
    label: "Locate Fixed",
    componentName: "LocateFixedIcon",
    motionSpec: "Crosshair ticks and inner reticle tighten to lock",
    category: "Navigation",
    Icon: LocateFixedIcon,
  },
  {
    id: "route",
    label: "Route",
    componentName: "RouteIcon",
    motionSpec: "Destination marker focuses while origin relaxes",
    category: "Navigation",
    Icon: RouteIcon,
  },
  {
    id: "signpost",
    label: "Signpost",
    componentName: "SignpostIcon",
    motionSpec: "Sign plank tilts subtly around its center mount",
    category: "Navigation",
    Icon: SignpostIcon,
  },
  {
    id: "flag",
    label: "Flag",
    componentName: "FlagIcon",
    motionSpec: "Pennant catches a calm tilt from its anchored pole",
    category: "Navigation",
    Icon: FlagIcon,
  },
  {
    id: "anchor",
    label: "Anchor",
    componentName: "AnchorIcon",
    motionSpec: "Pendulum sway suspended from the top shackle ring",
    category: "Navigation",
    Icon: AnchorIcon,
  },
];
