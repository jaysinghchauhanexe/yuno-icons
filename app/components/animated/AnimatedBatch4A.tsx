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

export interface AnimatedBatch4AItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 4A";
  Icon: (props: AnimatedIconProps) => ReactElement;
}

/* 1. MicAudioLines — MicAudioLinesIcon */
export function MicAudioLinesIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="4" height="8" x="10" y="9" rx="2" />
      <path d="M12 17v4" />
      <path d="M9 21h6" />
      <path d="M10 3v2.341" />
      <path d="M14 5v.341" />
      <motion.g
        initial={false}
        style={pivot(6, 11.5)}
        animate={active && !reduced ? { scaleY: [1, 0.55, 1.08, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M6 6v11" />
      </motion.g>
      <motion.g
        initial={false}
        style={pivot(18, 11.5)}
        animate={active && !reduced ? { scaleY: [1, 0.5, 1.1, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.9, delay: active ? baseSec * 0.08 : 0, ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M18 5v13" />
      </motion.g>
      <motion.g
        initial={false}
        style={pivot(2, 11.5)}
        animate={active && !reduced ? { scaleY: [1, 1.35, 0.75, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, delay: active ? baseSec * 0.14 : 0, ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M2 10v3" />
      </motion.g>
      <motion.g
        initial={false}
        style={pivot(22, 11.5)}
        animate={active && !reduced ? { scaleY: [1, 1.35, 0.75, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, delay: active ? baseSec * 0.14 : 0, ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M22 10v3" />
      </motion.g>
    </IconSvg>
  );
}

/* 2. MicVocal — MicVocalIcon */
export function MicVocalIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M16.5 21.174C15.5 20.5 14.372 20 13 20c-2.058 0 -3.928 2.356 -6 2s-2.775 -3.369 -1.5 -4.5" />
      <motion.g
        initial={false}
        style={pivot(6.2, 17.5)}
        animate={active && !reduced ? { rotate: [0, -10, 6, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.4, 0.75, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M11 7.601l-5.994 8.19a1 1 0 0 0 .1 1.298l.817 .818a1 1 0 0 0 1.314 .087L15.09 12" />
        <circle cx="16" cy="7" r="5" />
      </motion.g>
    </IconSvg>
  );
}

/* 3. Microchip — MicrochipIcon */
export function MicrochipIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="12" height="20" x="6" y="2" rx="2" />
      <path d="M18 6h2" />
      <path d="M18 12h2" />
      <path d="M18 18h2" />
      <path d="M4 6h2" />
      <path d="M4 12h2" />
      <path d="M4 18h2" />
      <motion.path
        d="M10 7h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.65, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M10 12h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M10 17h4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.2 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 4. Microscope — MicroscopeIcon */
export function MicroscopeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 18h8" />
      <path d="M3 22h18" />
      <path d="M14 22a7 7 0 1 0 0 -14h-1" />
      <path d="M9 14h2" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 1.35, -0.25, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.95, times: [0, 0.45, 0.78, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M9 12a2 2 0 0 1 -2 -2V6h6v4a2 2 0 0 1 -2 2Z" />
        <path d="M12 6V3a1 1 0 0 0 -1 -1H9a1 1 0 0 0 -1 1v3" />
      </motion.g>
    </IconSvg>
  );
}

/* 5. Microwave — MicrowaveIcon */
export function MicrowaveIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="20" height="15" x="2" y="4" rx="2" />
      <path d="M6 19v2" />
      <path d="M18 19v2" />
      <motion.rect
        width="8"
        height="7"
        x="6"
        y="8"
        rx="1"
        initial={false}
        style={pivot(10, 11.5)}
        animate={active && !reduced ? { opacity: [1, 0.45, 1], scale: [1, 1.05, 1] } : { opacity: 1, scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_IN_OUT_CURVE }}
      />
      <motion.path
        d="M18 8v7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 6. MidiPort — MidiPortIcon */
export function MidiPortIcon({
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
      <path d="M15 2.458V5a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1V2.458" />
      <motion.path
        d="M6 12h.01"
        initial={false}
        style={pivot(6, 12)}
        animate={active && !reduced ? { scale: [1, 1.45, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.55, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M8 16h.01"
        initial={false}
        style={pivot(8, 16)}
        animate={active && !reduced ? { scale: [1, 1.45, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.55, delay: active ? baseSec * 0.06 : 0, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M12 18h.01"
        initial={false}
        style={pivot(12, 18)}
        animate={active && !reduced ? { scale: [1, 1.45, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.55, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M16 16h.01"
        initial={false}
        style={pivot(16, 16)}
        animate={active && !reduced ? { scale: [1, 1.45, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.55, delay: active ? baseSec * 0.18 : 0, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M18 12h.01"
        initial={false}
        style={pivot(18, 12)}
        animate={active && !reduced ? { scale: [1, 1.45, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.55, delay: active ? baseSec * 0.24 : 0, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 7. Milk — MilkIcon */
export function MilkIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M8 2h8" />
      <path d="M9 2v2.789a4 4 0 0 1 -.672 2.219l-.656 .984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2 -2v-9.789a4 4 0 0 0 -.672 -2.219l-.656 -.984A4 4 0 0 1 15 4.788V2" />
      <motion.path
        d="M7 15a6.47 6.47 0 0 1 5 0a6.47 6.47 0 0 0 5 0"
        initial={false}
        style={pivot(12, 15)}
        animate={active && !reduced ? { y: [0, -1, 0.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.95, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 8. MilkOff — MilkOffIcon */
export function MilkOffIcon({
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
        animate={{ opacity: active && !reduced ? 0.78 : 1 }}
        transition={easeOut}
      >
        <path d="M8 2h8" />
        <path d="M9 2v1.343" />
        <path d="M15 2v2.789a4 4 0 0 0 .672 2.219l.656 .984a4 4 0 0 1 .672 2.22v1.131" />
        <path d="M7.8 7.8l-.128 .192A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2 -2v-3" />
        <path d="M7 15a6.47 6.47 0 0 1 5 0a6.47 6.47 0 0 0 3.435 .435" />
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

/* 9. Minimize — MinimizeIcon */
export function MinimizeIcon({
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
      <motion.path d="M8 3v3a2 2 0 0 1 -2 2H3" initial={false} animate={active && !reduced ? { x: [0, 1.4, 0], y: [0, 1.4, 0] } : { x: 0, y: 0 }} transition={tr} />
      <motion.path d="M21 8h-3a2 2 0 0 1 -2 -2V3" initial={false} animate={active && !reduced ? { x: [0, -1.4, 0], y: [0, 1.4, 0] } : { x: 0, y: 0 }} transition={tr} />
      <motion.path d="M3 16h3a2 2 0 0 1 2 2v3" initial={false} animate={active && !reduced ? { x: [0, 1.4, 0], y: [0, -1.4, 0] } : { x: 0, y: 0 }} transition={tr} />
      <motion.path d="M16 21v-3a2 2 0 0 1 2 -2h3" initial={false} animate={active && !reduced ? { x: [0, -1.4, 0], y: [0, -1.4, 0] } : { x: 0, y: 0 }} transition={tr} />
    </IconSvg>
  );
}

/* 10. MirrorRectangular — MirrorRectangularIcon */
export function MirrorRectangularIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="16" height="20" x="4" y="2" rx="2" />
      <motion.path
        d="M11 6L8 9"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1], x: [0, 0.8, 0] } : { pathLength: 1, x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M16 7l-8 8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1], x: [0, 0.8, 0] } : { pathLength: 1, x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.78, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 11. MirrorRound — MirrorRoundIcon */
export function MirrorRoundIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="10" r="8" />
      <path d="M12 18v4" />
      <path d="M7 22h10" />
      <motion.path
        d="M10 6.6L8.6 8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1], opacity: [1, 0.6, 1] } : { pathLength: 1, opacity: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M15 7.5L9.5 13"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1], opacity: [1, 0.6, 1] } : { pathLength: 1, opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.78, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 12. MonitorActivity — MonitorActivityIcon */
export function MonitorActivityIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
      <motion.path
        d="M18 10h-2.315a1 1 0 0 0 -.932 .64l-.787 2.034a.5 .5 0 0 1 -.932 0l-2.068 -5.348a.5 .5 0 0 0 -.932 0l-.787 2.035a1 1 0 0 1 -.932 .639H6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.12, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.95, ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 13. MonitorCloud — MonitorCloudIcon */
export function MonitorCloudIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
      <motion.path
        d="M11 13a3 3 0 1 1 2.83 -4H14a2 2 0 0 1 0 4z"
        initial={false}
        style={pivot(12.5, 11)}
        animate={active && !reduced ? { y: [0, -1.2, 0], scale: [1, 1.07, 1] } : { y: 0, scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.95, ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 14. MonitorCog — MonitorCogIcon */
export function MonitorCogIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 13v2a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2h7" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
      <motion.g
        initial={false}
        style={pivot(18, 6)}
        animate={{ rotate: active && !reduced ? 45 : 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      >
        <circle cx="18" cy="6" r="3" />
        <path d="M14.305 7.53l.923 -.382" />
        <path d="M15.228 4.852l-.923 -.383" />
        <path d="M16.852 3.228l-.383 -.924" />
        <path d="M16.852 8.772l-.383 .923" />
        <path d="M19.148 3.228l.383 -.924" />
        <path d="M19.53 9.696l-.382 -.924" />
        <path d="M20.772 4.852l.924 -.383" />
        <path d="M20.772 7.148l.924 .383" />
      </motion.g>
    </IconSvg>
  );
}

/* 15. MonitorDot — MonitorDotIcon */
export function MonitorDotIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M22 12.307V15a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2h8.693" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
      <motion.circle
        cx="19"
        cy="6"
        r="3"
        initial={false}
        style={pivot(19, 6)}
        animate={active && !reduced ? { scale: [1, 1.22, 0.96, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, times: [0, 0.4, 0.75, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 16. MonitorDown — MonitorDownIcon */
export function MonitorDownIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 1.8, -0.25, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.9, times: [0, 0.45, 0.78, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 13V7" />
        <path d="M15 10l-3 3l-3 -3" />
      </motion.g>
    </IconSvg>
  );
}

/* 17. Monitor — MonitorIcon */
export function MonitorIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M8 21h8" />
      <path d="M12 17v4" />
      <motion.rect
        width="20"
        height="14"
        x="2"
        y="3"
        rx="2"
        initial={false}
        style={pivot(12, 17)}
        animate={active && !reduced ? { y: [0, -1, 0], scaleY: [1, 1.04, 1] } : { y: 0, scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 18. MonitorOff — MonitorOffIcon */
export function MonitorOffIcon({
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
        animate={{ opacity: active && !reduced ? 0.78 : 1 }}
        transition={easeOut}
      >
        <path d="M12 17v4" />
        <path d="M17 17H4a2 2 0 0 1 -2 -2V5a2 2 0 0 1 1.184 -1.826" />
        <path d="M8 21h8" />
        <path d="M8.656 3H20a2 2 0 0 1 2 2v10a2 2 0 0 1 -.293 1.042" />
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

/* 19. MonitorPause — MonitorPauseIcon */
export function MonitorPauseIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
      <motion.path
        d="M10 13V7"
        initial={false}
        style={pivot(10, 10)}
        animate={active && !reduced ? { scaleY: [1, 0.68, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_IN_OUT_CURVE }}
      />
      <motion.path
        d="M14 13V7"
        initial={false}
        style={pivot(14, 10)}
        animate={active && !reduced ? { scaleY: [1, 0.68, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 20. MonitorPc — MonitorPcIcon */
export function MonitorPcIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10 15H4a2 2 0 0 1 -2 -2V7a2 2 0 0 1 2 -2h6" />
      <path d="M10 19H5" />
      <path d="M9 19v-4" />
      <rect width="8" height="18" x="14" y="3" rx="1" />
      <motion.path
        d="M14 7h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.65, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M14 11h8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.65, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }
        }
      />
      <motion.path
        d="M18 17h.01"
        initial={false}
        style={pivot(18, 17)}
        animate={active && !reduced ? { scale: [1, 1.5, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.6, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 21. MonitorSmartphone — MonitorSmartphoneIcon */
export function MonitorSmartphoneIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M18 5a2 2 0 0 0 -2 -2H4a2 2 0 0 0 -2 2v7a2 2 0 0 0 2 2h7" />
      <path d="M10 14v4" />
      <path d="M7 18h4" />
      <motion.rect
        width="7"
        height="12"
        x="15"
        y="9"
        rx="2"
        initial={false}
        style={pivot(18.5, 15)}
        animate={active && !reduced ? { y: [0, -1.6, 0], scale: [1, 1.05, 1] } : { y: 0, scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 22. MonitorSpeaker — MonitorSpeakerIcon */
export function MonitorSpeakerIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M8 6H4a2 2 0 0 0 -2 2v6a2 2 0 0 0 2 2h4" />
      <path d="M5.5 20H8" />
      <rect width="10" height="16" x="12" y="4" rx="2" />
      <motion.path
        d="M17 9h.01"
        initial={false}
        style={pivot(17, 9)}
        animate={active && !reduced ? { scale: [1, 1.45, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.65, ease: EASE_OUT_CURVE }}
      />
      <motion.circle
        cx="17"
        cy="15"
        r="1"
        initial={false}
        style={pivot(17, 15)}
        animate={active && !reduced ? { scale: [1, 1.4, 0.92, 1.15, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.95, times: [0, 0.3, 0.55, 0.78, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 23. MonitorStop — MonitorStopIcon */
export function MonitorStopIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
      <motion.rect
        width="6"
        height="6"
        x="9"
        y="7"
        rx="1"
        initial={false}
        style={pivot(12, 10)}
        animate={active && !reduced ? { scale: [1, 0.82, 1.06, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.85, times: [0, 0.4, 0.75, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 24. MonitorUp — MonitorUpIcon */
export function MonitorUpIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0.25, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.9, times: [0, 0.45, 0.78, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M9 10l3 -3l3 3" />
        <path d="M12 13V7" />
      </motion.g>
    </IconSvg>
  );
}

/* 25. MonitorX — MonitorXIcon */
export function MonitorXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
      <motion.g
        initial={false}
        style={pivot(12, 10)}
        animate={active && !reduced ? { scale: [1, 1.11, 1] } : { scale: 1 }}
        transition={easeOut}
      >
        <motion.path
          d="M14.5 12.5l-5 -5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }}
        />
        <motion.path
          d="M9.5 12.5l5 -5"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
          transition={
            reduced
              ? INSTANT
              : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }
          }
        />
      </motion.g>
    </IconSvg>
  );
}

/* 26. MoonStar — MoonStarIcon */
export function MoonStarIcon({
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
        d="M20.985 12.486a9 9 0 1 1 -9.473 -9.472c.405 -.022 .617 .46 .402 .803a6 6 0 0 0 8.268 8.268c.344 -.215 .825 -.004 .803 .401"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, -10, 4, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      />
      <motion.g
        initial={false}
        style={pivot(20, 5)}
        animate={active && !reduced ? { scale: [1, 1.25, 0.9, 1], opacity: [1, 0.65, 1] } : { scale: 1, opacity: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.9, delay: active ? baseSec * 0.08 : 0, ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M18 5h4" />
        <path d="M20 3v4" />
      </motion.g>
    </IconSvg>
  );
}

/* 27. MopSparkles — MopSparklesIcon */
export function MopSparklesIcon({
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
        style={pivot(18, 6)}
        animate={active && !reduced ? { rotate: [0, -9, 6, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 1.05, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12.5 11.5L22 2" />
        <path d="M6.98 13.02l2.665 -2.664a1.21 1.21 0 0 1 1.71 0l2.29 2.288a1.21 1.21 0 0 1 0 1.712l-2.088 2.087" />
        <path d="M10 22c2.761 0 5 -1.79 5 -4c-4.42 0 -4.08 -5 -8.5 -5a4.501 4.501 0 0 0 0 9z" />
        <path d="M10 22a3 3 0 0 1 -3 -3" />
      </motion.g>
      <motion.g
        initial={false}
        style={pivot(4, 7)}
        animate={active && !reduced ? { scale: [1, 1.28, 0.85, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.78, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M4 5v4" />
        <path d="M6 7H2" />
      </motion.g>
      <motion.g
        initial={false}
        style={pivot(20, 15)}
        animate={active && !reduced ? { scale: [1, 1.28, 0.85, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.78, delay: active ? baseSec * 0.14 : 0, ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M20 13v4" />
        <path d="M22 15h-4" />
      </motion.g>
      <path d="M10 3H8" />
      <path d="M9 2v2" />
    </IconSvg>
  );
}

/* 28. Moped — MopedIcon */
export function MopedIcon({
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
        transition={reduced ? INSTANT : { duration: baseSec * 0.95, ease: EASE_IN_OUT_CURVE }}
      >
        <circle cx="19" cy="17" r="3" />
        <circle cx="5" cy="17" r="3" />
        <motion.g
          initial={false}
          animate={active && !reduced ? { y: [0, -0.9, 0.25, 0] } : { y: 0 }}
          transition={reduced ? INSTANT : { duration: baseSec * 0.95, ease: EASE_IN_OUT_CURVE }}
        >
          <path d="M18.16 14.12l-2.927 -8.447A1 1 0 0 0 14.288 5H13" />
          <path d="M19 10a7 7 0 0 0 -6.928 6" />
          <path d="M2 10h5.5a3 3 0 0 1 2.747 1.795l1.669 3.803A1 1 0 0 1 11.01 17H8" />
        </motion.g>
      </motion.g>
    </IconSvg>
  );
}

/* 29. Mosque — MosqueIcon */
export function MosqueIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M7 22V6a5 5 0 0 0 -2 -4a5 5 0 0 0 -2 4v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2 -2v-7" />
      <path d="M21 13c-.662 -1.497 -1.666 -2.753 -2.9 -3.63C16.825 8.47 15.422 8 14 8s-2.826 .47 -4.1 1.37C8.668 10.248 7.663 11.504 7 13z" />
      <path d="M14 5v3" />
      <path d="M3 9h4" />
      <motion.path
        d="M12.268 2a2 2 0 0 0 3.465 2"
        initial={false}
        style={pivot(14, 3)}
        animate={active && !reduced ? { scale: [1, 1.18, 1], rotate: [0, -8, 0] } : { scale: 1, rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_IN_OUT_CURVE }}
      />
      <motion.path
        d="M16 22v-3a2 2 0 0 0 -4 0v3"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.8, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 30. Motorbike — MotorbikeIcon */
export function MotorbikeIcon({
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
        animate={active && !reduced ? { x: [0, 2.3, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.95, ease: EASE_IN_OUT_CURVE }}
      >
        <circle cx="19" cy="17" r="3" />
        <circle cx="5" cy="17" r="3" />
        <motion.g
          initial={false}
          style={pivot(5, 17)}
          animate={active && !reduced ? { rotate: [0, -6, 0] } : { rotate: 0 }}
          transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_IN_OUT_CURVE }}
        >
          <path d="M18 14l-1 -3" />
          <path d="M3 9l6 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 1.99 1.81" />
          <path d="M8 17h3a1 1 0 0 0 1 -1a6 6 0 0 1 6 -6a1 1 0 0 0 1 -1v-.75A5 5 0 0 0 17 5" />
        </motion.g>
      </motion.g>
    </IconSvg>
  );
}

/* 31. MoundShovel — MoundShovelIcon */
export function MoundShovelIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 21a1 1 0 0 0 .599 -1.801c-1.333 -.998 -.992 -4.21 -3.599 -4.199c-1.271 .006 -1.5 1 -2 1c-2.5 0 -3.209 -4 -6.5 -4c-5.106 0 -4 5.107 -7.059 7.17A1 1 0 0 0 3 21z" />
      <motion.g
        initial={false}
        style={pivot(14.5, 14)}
        animate={active && !reduced ? { y: [0, -1.8, 0.3, 0], x: [0, 0.9, -0.15, 0] } : { y: 0, x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.95, times: [0, 0.44, 0.78, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M16 16l1.553 -3.106a1 1 0 0 0 -.447 -1.341l-2.212 -1.106a1 1 0 0 0 -1.341 .447l-1.193 2.387" />
        <path d="M20 3l-4 8" />
        <path d="M22 4l-4 -2" />
      </motion.g>
    </IconSvg>
  );
}

/* 32. Mountain — MountainIcon */
export function MountainIcon({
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
        d="M9.895 2.553a1 1 0 0 0 -1.777 -.021l-.061 .135l-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942 -1.336l-5 -14a1 1 0 0 0 -1.717 -.296l-1.208 1.993a1 1 0 0 1 -1.752 -.067z"
        initial={false}
        style={pivot(12, 21)}
        animate={active && !reduced ? { pathLength: [0.35, 1], scaleY: [1, 1.05, 1] } : { pathLength: 1, scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 33. MountainSnow — MountainSnowIcon */
export function MountainSnowIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M9.895 2.553a1 1 0 0 0 -1.777 -.021l-.06 .135l-6 17A1 1 0 0 0 3.001 21h18a1 1 0 0 0 .941 -1.336l-5 -14a1 1 0 0 0 -1.717 -.296l-1.208 1.993a1 1 0 0 1 -1.752 -.067z" />
      <motion.path
        d="M4.557 12.585l3.161 3.1a1 1 0 0 0 1.475 -.082l1.835 -2.248a1 1 0 0 1 1.49 -.068l1.407 1.438a1 1 0 0 0 1.347 .076l3.821 -3.114"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 34. MouseLeft — MouseLeftIcon */
export function MouseLeftIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M5 10v5a7 7 0 0 0 14 0V9c0 -3.527 -2.608 -6.515 -6 -7" />
      <path d="M12 7.318V10" />
      <motion.circle
        cx="7"
        cy="4"
        r="2"
        initial={false}
        style={pivot(7, 4)}
        animate={active && !reduced ? { scale: [1, 1.3, 0.92, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.78, times: [0, 0.4, 0.75, 1], ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 35. MouseOff — MouseOffIcon */
export function MouseOffIcon({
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
        animate={{ opacity: active && !reduced ? 0.78 : 1 }}
        transition={easeOut}
      >
        <path d="M12 6v.343" />
        <path d="M18.218 18.218A7 7 0 0 1 5 15V9a7 7 0 0 1 .782 -3.218" />
        <path d="M19 13.343V9A7 7 0 0 0 8.56 2.902" />
      </motion.g>
      <motion.path
        d="M22 22L2 2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 36. MousePointer2 — MousePointer2Icon */
export function MousePointer2Icon({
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
        d="M13.97 15.76a3 3 0 0 1 1.8 -1.8l5.71 -2.08a1 1 0 0 0 -.1 -1.8l-17 -7a1 1 0 0 0 -1.3 1.3l7 17a1 1 0 0 0 1.86 -.04z"
        initial={false}
        style={pivot(3.2, 3.2)}
        animate={active && !reduced ? { scale: [1, 0.9, 1.03, 1], x: [0, -0.8, 0], y: [0, -0.8, 0] } : { scale: 1, x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.8, ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 37. MousePointer2Off — MousePointer2OffIcon */
export function MousePointer2OffIcon({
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
        animate={{ opacity: active && !reduced ? 0.78 : 1 }}
        transition={easeOut}
      >
        <path d="M12.1 6.25L4.38 3.07a1 1 0 0 0 -1.3 1.31l3.17 7.71" />
        <path d="M7.9 16.1l2.17 5.28a1 1 0 0 0 1.87 -.04l2.03 -5.58a3 3 0 0 1 1.8 -1.8l5.71 -2.08a1 1 0 0 0 -.1 -1.8L16.1 7.9" />
      </motion.g>
      <motion.path
        d="M22 2L2 22"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 38. MousePointerBan — MousePointerBanIcon */
export function MousePointerBanIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2.034 2.681a.498 .498 0 0 1 .647 -.647l9 3.5a.5 .5 0 0 1 -.033 .944L8.204 7.545a1 1 0 0 0 -.66 .66l-1.066 3.443a.5 .5 0 0 1 -.944 .033z" />
      <motion.g
        initial={false}
        style={pivot(16, 16)}
        animate={active && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.78, ease: EASE_OUT_CURVE }}
      >
        <circle cx="16" cy="16" r="6" />
        <motion.path
          d="M11.8 11.8l8.4 8.4"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 39. MousePointerClick — MousePointerClickIcon */
export function MousePointerClickIcon({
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
        d="M9.037 9.69a.498 .498 0 0 1 .653 -.653l11 4.5a.5 .5 0 0 1 -.074 .949l-4.349 1.041a1 1 0 0 0 -.74 .739l-1.04 4.35a.5 .5 0 0 1 -.95 .074z"
        initial={false}
        style={pivot(9.2, 9.2)}
        animate={active && !reduced ? { scale: [1, 0.9, 1.02, 1], x: [0, -0.7, 0], y: [0, -0.7, 0] } : { scale: 1, x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.8, ease: EASE_IN_OUT_CURVE }}
      />
      <motion.g
        initial={false}
        style={pivot(9, 9)}
        animate={active && !reduced ? { scale: [1, 1.15, 1], opacity: [1, 0.5, 1] } : { scale: 1, opacity: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.8, delay: active ? baseSec * 0.08 : 0, ease: EASE_OUT_CURVE }}
      >
        <path d="M14 4.1L12 6" />
        <path d="M5.1 8l-2.9 -.8" />
        <path d="M6 12l-1.9 2" />
        <path d="M7.2 2.2L8 5.1" />
      </motion.g>
    </IconSvg>
  );
}

/* 40. MousePointer — MousePointerIcon */
export function MousePointerIcon({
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
        style={pivot(3.2, 3.2)}
        animate={active && !reduced ? { scale: [1, 0.9, 1.03, 1], x: [0, -0.7, 0], y: [0, -0.7, 0] } : { scale: 1, x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.8, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12.79 14.52a3 3 0 0 1 1.73 -1.73l4.98 -1.92a1 1 0 0 0 -.13 -1.8l-15 -6a1 1 0 0 0 -1.3 1.3l6 15a1 1 0 0 0 1.86 -.01z" />
        <path d="M13.47 13.47L21 21" />
      </motion.g>
    </IconSvg>
  );
}

/* 41. Mouth — MouthIcon */
export function MouthIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2 12a50.5 50.5 0 0 0 20 0a1 1 0 0 0 -1 -1" />
      <motion.path
        d="M2.457 11.159a1 1 0 0 0 -.307 1.369a11.59 11.59 0 0 0 19.7 0a1 1 0 0 0 -.308 -1.368c-2.426 -1.568 -3.65 -2.284 -5.479 -3.644a2.6 2.6 0 0 0 -3.373 .208a1 1 0 0 1 -1.38 0a2.62 2.62 0 0 0 -3.373 -.208c-1.83 1.36 -3.053 2.076 -5.48 3.643"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scaleY: [1, 1.14, 0.94, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.95, ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 42. MouthOff — MouthOffIcon */
export function MouthOffIcon({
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
        animate={{ opacity: active && !reduced ? 0.78 : 1 }}
        transition={easeOut}
      >
        <path d="M13.074 7.417a2.6 2.6 0 0 1 2.989 .099c1.829 1.36 3.053 2.076 5.479 3.644a1 1 0 0 1 .308 1.368a11.6 11.6 0 0 1 -1.617 2.05" />
        <path d="M2 12a50.5 50.5 0 0 0 10.99 .99" />
        <path d="M21 11a1 1 0 0 1 1 1a51 51 0 0 1 -3.734 .61" />
        <path d="M7.695 7.695c-1.7 1.247 -2.92 1.967 -5.238 3.464a1 1 0 0 0 -.307 1.369a11.6 11.6 0 0 0 14.766 4.388" />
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

/* 43. Move3d — Move3dIcon */
export function Move3dIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M5 3v16h16" />
      <motion.path
        d="M2 6l3 -3l3 3"
        initial={false}
        animate={active && !reduced ? { y: [0, -1.5, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_IN_OUT_CURVE }}
      />
      <motion.path
        d="M18 16l3 3l-3 3"
        initial={false}
        animate={active && !reduced ? { x: [0, 1.5, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.85, delay: active ? baseSec * 0.08 : 0, ease: EASE_IN_OUT_CURVE }}
      />
      <motion.path
        d="M5 19l6 -6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.8, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 44. MoveDiagonal2 — MoveDiagonal2Icon */
export function MoveDiagonal2Icon({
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
      <path d="M5 5l14 14" />
      <motion.path d="M5 11V5h6" initial={false} animate={active && !reduced ? { x: [0, -1.4, 0], y: [0, -1.4, 0] } : { x: 0, y: 0 }} transition={tr} />
      <motion.path d="M19 13v6h-6" initial={false} animate={active && !reduced ? { x: [0, 1.4, 0], y: [0, 1.4, 0] } : { x: 0, y: 0 }} transition={tr} />
    </IconSvg>
  );
}

/* 45. MoveDiagonal — MoveDiagonalIcon */
export function MoveDiagonalIcon({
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
      <path d="M19 5L5 19" />
      <motion.path d="M13 5h6v6" initial={false} animate={active && !reduced ? { x: [0, 1.4, 0], y: [0, -1.4, 0] } : { x: 0, y: 0 }} transition={tr} />
      <motion.path d="M11 19H5v-6" initial={false} animate={active && !reduced ? { x: [0, -1.4, 0], y: [0, 1.4, 0] } : { x: 0, y: 0 }} transition={tr} />
    </IconSvg>
  );
}

/* 46. MoveDownLeft — MoveDownLeftIcon */
export function MoveDownLeftIcon({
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
        animate={active && !reduced ? { x: [0, -1.8, 0], y: [0, 1.8, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.85, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M11 19H5v-6" />
        <path d="M19 5L5 19" />
      </motion.g>
    </IconSvg>
  );
}

/* 47. MoveHorizontal — MoveHorizontalIcon */
export function MoveHorizontalIcon({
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
      <path d="M2 12h20" />
      <motion.path d="M6 8l-4 4l4 4" initial={false} animate={active && !reduced ? { x: [0, -1.6, 0] } : { x: 0 }} transition={tr} />
      <motion.path d="M18 8l4 4l-4 4" initial={false} animate={active && !reduced ? { x: [0, 1.6, 0] } : { x: 0 }} transition={tr} />
    </IconSvg>
  );
}

/* 48. Move — MoveIcon */
export function MoveIcon({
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
      <path d="M12 2v20" />
      <path d="M2 12h20" />
      <motion.path d="M9 5l3 -3l3 3" initial={false} animate={active && !reduced ? { y: [0, -1.5, 0] } : { y: 0 }} transition={tr} />
      <motion.path d="M15 19l-3 3l-3 -3" initial={false} animate={active && !reduced ? { y: [0, 1.5, 0] } : { y: 0 }} transition={tr} />
      <motion.path d="M5 9l-3 3l3 3" initial={false} animate={active && !reduced ? { x: [0, -1.5, 0] } : { x: 0 }} transition={tr} />
      <motion.path d="M19 9l3 3l-3 3" initial={false} animate={active && !reduced ? { x: [0, 1.5, 0] } : { x: 0 }} transition={tr} />
    </IconSvg>
  );
}

/* 49. MoveUpLeft — MoveUpLeftIcon */
export function MoveUpLeftIcon({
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
        animate={active && !reduced ? { x: [0, -1.8, 0], y: [0, -1.8, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.85, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M5 11V5h6" />
        <path d="M5 5l14 14" />
      </motion.g>
    </IconSvg>
  );
}

/* 50. MoveUpRight — MoveUpRightIcon */
export function MoveUpRightIcon({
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
        animate={active && !reduced ? { x: [0, 1.8, 0], y: [0, -1.8, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.85, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M13 5h6v6" />
        <path d="M19 5L5 19" />
      </motion.g>
    </IconSvg>
  );
}

/* 51. MoveVertical — MoveVerticalIcon */
export function MoveVerticalIcon({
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
      <path d="M12 2v20" />
      <motion.path d="M8 6l4 -4l4 4" initial={false} animate={active && !reduced ? { y: [0, -1.6, 0] } : { y: 0 }} transition={tr} />
      <motion.path d="M8 18l4 4l4 -4" initial={false} animate={active && !reduced ? { y: [0, 1.6, 0] } : { y: 0 }} transition={tr} />
    </IconSvg>
  );
}

/* 52. NavigationOff — NavigationOffIcon */
export function NavigationOffIcon({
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
        animate={{ opacity: active && !reduced ? 0.78 : 1 }}
        transition={easeOut}
      >
        <path d="M11.9 6.25l7.72 -3.18a1 1 0 0 1 1.3 1.31l-3.17 7.71" />
        <path d="M16.1 16.1l-2.17 5.28a1 1 0 0 1 -1.87 -.04l-2.03 -5.58a3 3 0 0 0 -1.8 -1.8l-5.71 -2.08a1 1 0 0 1 .1 -1.8L7.9 7.9" />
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

/* 53. NavigationVertical — NavigationVerticalIcon */
export function NavigationVerticalIcon({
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
        d="M5.43 20.9a1 1 0 0 1 -1.36 -1.28l7 -17a1 1 0 0 1 1.85 0l7 17a1 1 0 0 1 -1.35 1.28l-5.28 -2.5a3 3 0 0 0 -2.58 0z"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { y: [0, -2.2, 0.3, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, times: [0, 0.44, 0.78, 1], ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 54. NavigationVerticalOff — NavigationVerticalOffIcon */
export function NavigationVerticalOffIcon({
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
        animate={{ opacity: active && !reduced ? 0.78 : 1 }}
        transition={easeOut}
      >
        <path d="M10.26 4.6l.81 -1.98a1 1 0 0 1 1.86 0l3.25 7.9" />
        <path d="M20 19.97a1 1 0 0 1 -1.43 .93l-5.28 -2.5a3 3 0 0 0 -2.58 0l-5.28 2.5a1 1 0 0 1 -1.36 -1.28L8.61 8.61" />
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

/* 55. Network — NetworkIcon */
export function NetworkIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M5 16v-3a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3" />
      <path d="M12 12V8" />
      <motion.rect
        width="6" height="6" x="9" y="2" rx="1"
        initial={false}
        style={pivot(12, 5)}
        animate={active && !reduced ? { scale: [1, 1.14, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.68, ease: EASE_OUT_CURVE }}
      />
      <motion.rect
        width="6" height="6" x="2" y="16" rx="1"
        initial={false}
        style={pivot(5, 19)}
        animate={active && !reduced ? { scale: [1, 1.14, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.68, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }}
      />
      <motion.rect
        width="6" height="6" x="16" y="16" rx="1"
        initial={false}
        style={pivot(19, 19)}
        animate={active && !reduced ? { scale: [1, 1.14, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.68, delay: active ? baseSec * 0.2 : 0, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 56. Newspaper — NewspaperIcon */
export function NewspaperIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M4 22h16a2 2 0 0 0 2 -2V4a2 2 0 0 0 -2 -2H8a2 2 0 0 0 -2 2v16a2 2 0 0 1 -4 0v-9a2 2 0 0 1 2 -2h2" />
      <motion.rect
        width="8" height="4" x="10" y="6" rx="1"
        initial={false}
        style={pivot(14, 8)}
        animate={active && !reduced ? { scale: [1, 1.09, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M18 14h-8"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.68, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M15 18h-5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.68, delay: active ? baseSec * 0.18 : 0, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 57. Nfc — NfcIcon */
export function NfcIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const a = active && !reduced ? { opacity: [1, 0.35, 1] } : { opacity: 1 };
  const t = (f: number) => (reduced ? INSTANT : { duration: baseSec * 0.78, delay: active ? baseSec * f : 0, ease: EASE_IN_OUT_CURVE });
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M6 8.32a7.43 7.43 0 0 1 0 7.36" initial={false} animate={a} transition={t(0)} />
      <motion.path d="M9.46 6.21a11.76 11.76 0 0 1 0 11.58" initial={false} animate={a} transition={t(0.08)} />
      <motion.path d="M12.91 4.1a15.91 15.91 0 0 1 .01 15.8" initial={false} animate={a} transition={t(0.16)} />
      <motion.path d="M16.37 2a20.16 20.16 0 0 1 0 20" initial={false} animate={a} transition={t(0.24)} />
    </IconSvg>
  );
}

/* 58. NigerianNaira — NigerianNairaIcon */
export function NigerianNairaIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M6 20V4.25a.25 .25 0 0 1 .455 -.143l11.09 15.786a.25 .25 0 0 0 .455 -.144V4" />
      <motion.path
        d="M4 10h16"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M4 14h16"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 59. NonBinary — NonBinaryIcon */
export function NonBinaryIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="12" cy="17" r="5" />
      <path d="M12 2v10" />
      <motion.g
        initial={false}
        style={pivot(12, 6)}
        animate={active && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.78, ease: EASE_OUT_CURVE }}
      >
        <motion.path
          d="M8.5 4l7 4"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec * 0.68, ease: EASE_OUT_CURVE }}
        />
        <motion.path
          d="M8.5 8l7 -4"
          initial={false}
          animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
          transition={reduced ? INSTANT : { duration: baseSec * 0.68, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 60. NotebookDot — NotebookDotIcon */
export function NotebookDotIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M20 11.75V20a2 2 0 0 1 -2 2H6a2 2 0 0 1 -2 -2V4a2 2 0 0 1 2 -2h5.65" />
      <path d="M16 11.75V22" />
      <path d="M2 6h4" />
      <path d="M2 10h4" />
      <path d="M2 14h4" />
      <path d="M2 18h4" />
      <motion.circle
        cx="18" cy="5" r="3"
        initial={false}
        style={pivot(18, 5)}
        animate={active && !reduced ? { scale: [1, 1.22, 0.96, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.85, times: [0, 0.4, 0.75, 1], ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 61. NotebookTabs — NotebookTabsIcon */
export function NotebookTabsIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="16" height="20" x="4" y="2" rx="2" />
      <path d="M15 2v20" />
      <path d="M2 6h4" />
      <path d="M2 10h4" />
      <path d="M2 14h4" />
      <path d="M2 18h4" />
      <motion.path d="M15 7h5" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.65, ease: EASE_OUT_CURVE }} />
      <motion.path d="M15 12h5" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.65, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }} />
      <motion.path d="M15 17h5" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.65, delay: active ? baseSec * 0.2 : 0, ease: EASE_OUT_CURVE }} />
    </IconSvg>
  );
}

/* 62. NotebookText — NotebookTextIcon */
export function NotebookTextIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="16" height="20" x="4" y="2" rx="2" />
      <path d="M2 6h4" />
      <path d="M2 10h4" />
      <path d="M2 14h4" />
      <path d="M2 18h4" />
      <motion.path d="M9.5 8h5" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.65, ease: EASE_OUT_CURVE }} />
      <motion.path d="M9.5 12H16" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.65, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }} />
      <motion.path d="M9.5 16H14" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.65, delay: active ? baseSec * 0.2 : 0, ease: EASE_OUT_CURVE }} />
    </IconSvg>
  );
}

/* 63. NotepadTextDashed — NotepadTextDashedIcon */
export function NotepadTextDashedIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M8 2v4" />
      <path d="M12 2v4" />
      <path d="M16 2v4" />
      <path d="M16 4h2a2 2 0 0 1 2 2v2" />
      <path d="M20 12v2" />
      <path d="M20 18v2a2 2 0 0 1 -2 2h-1" />
      <path d="M13 22h-2" />
      <path d="M7 22H6a2 2 0 0 1 -2 -2v-2" />
      <path d="M4 14v-2" />
      <path d="M4 8V6a2 2 0 0 1 2 -2h2" />
      <motion.path d="M8 10h6" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.65, ease: EASE_OUT_CURVE }} />
      <motion.path d="M8 14h8" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.65, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }} />
      <motion.path d="M8 18h5" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.65, delay: active ? baseSec * 0.2 : 0, ease: EASE_OUT_CURVE }} />
    </IconSvg>
  );
}

/* 64. NotepadText — NotepadTextIcon */
export function NotepadTextIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="16" height="18" x="4" y="4" rx="2" />
      <path d="M8 2v4" />
      <path d="M12 2v4" />
      <path d="M16 2v4" />
      <motion.path d="M8 10h6" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.65, ease: EASE_OUT_CURVE }} />
      <motion.path d="M8 14h8" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.65, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }} />
      <motion.path d="M8 18h5" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.65, delay: active ? baseSec * 0.2 : 0, ease: EASE_OUT_CURVE }} />
    </IconSvg>
  );
}

/* 65. Numbers — NumbersIcon */
export function NumbersIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path d="M10 4l2.6 -1.95a.25 .25 0 0 1 .4 .2V10" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.68, ease: EASE_OUT_CURVE }} />
      <motion.path d="M8 22H4.5a.5 .5 0 0 1 -.5 -.5c0 -2.68 4 -2.932 4 -5.5a2 2 0 0 0 -2 -2a2.5 2.5 0 0 0 -2 1" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.68, delay: active ? baseSec * 0.1 : 0, ease: EASE_OUT_CURVE }} />
      <motion.path d="M16 14.535A4 4 0 0 1 18 14a2 2 0 0 1 0 4a2 2 0 0 1 0 4a4 4 0 0 1 -2 -.535" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.68, delay: active ? baseSec * 0.2 : 0, ease: EASE_OUT_CURVE }} />
    </IconSvg>
  );
}

/* 66. Nut — NutIcon */
export function NutIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M16.847 5.847L20 9a7.23 7.23 0 0 1 1.551 7.516C21.241 17.352 21 17.932 21 19v1a1 1 0 0 1 -1 1h-1c-1.069 0 -1.648 .242 -2.485 .552A7.2 7.2 0 0 1 9.002 20l-3.155 -3.153" />
      <motion.g
        initial={false}
        style={pivot(11.5, 11.5)}
        animate={active && !reduced ? { rotate: [0, -8, 4, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.95, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M18.21 5.43c-1.71 .69 -5.07 1.07 -6.71 1.07c.46 1.38 .91 2.74 .61 4.88a.88 .88 0 0 1 -.73 .74c-1.78 .28 -3.54 -.17 -4.88 -.62c0 1.64 -.38 5 -1.07 6.71c-.21 .52 -.82 .55 -1.17 .12A10 10 0 0 1 18.33 4.26c.43 .35 .4 .97 -.12 1.17" />
        <path d="M4.93 4.93L3 3a.7 .7 0 0 1 0 -1" />
      </motion.g>
    </IconSvg>
  );
}

/* 67. NutOff — NutOffIcon */
export function NutOffIcon({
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
        <path d="M11.868 11.868a.88 .88 0 0 1 -.488 .252c-1.78 .28 -3.54 -.17 -4.88 -.62c0 1.272 -.229 3.578 -.653 5.347a10 10 0 0 1 -.417 1.363c-.21 .52 -.82 .55 -1.17 .12a10 10 0 0 1 .677 -13.393" />
        <path d="M12.14 6.485a27.4 27.4 0 0 0 4.707 -.638L20 9a7.23 7.23 0 0 1 1.706 7.05" />
        <path d="M20.707 20.707A1 1 0 0 1 20 21h-1c-1.069 0 -1.648 .242 -2.485 .552A7.2 7.2 0 0 1 9.002 20l-3.155 -3.153" />
        <path d="M8.356 2.7a10 10 0 0 1 9.974 1.56c.43 .35 .4 .97 -.12 1.17a10 10 0 0 1 -1.363 .417" />
      </motion.g>
      <motion.path d="M2 2l20 20" initial={false} animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={quick} />
    </IconSvg>
  );
}

/* 68. OctagonExclamationPoint — OctagonExclamationPointIcon */
export function OctagonExclamationPointIcon({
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
        d="M15.312 2a2 2 0 0 1 1.414 .586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1 -.586 1.414l-4.688 4.688a2 2 0 0 1 -1.414 .586H8.688a2 2 0 0 1 -1.414 -.586l-4.688 -4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586 -1.414l4.688 -4.688A2 2 0 0 1 8.688 2z"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.78, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M12 8v4"
        initial={false}
        animate={active && !reduced ? { y: [0, -1, 0.2, 0], pathLength: [0.3, 1] } : { y: 0, pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.78, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M12 16h.01"
        initial={false}
        style={pivot(12, 16)}
        animate={active && !reduced ? { scale: [1, 1.45, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.65, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 69. OctagonMinus — OctagonMinusIcon */
export function OctagonMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586 -1.414l4.688 -4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414 .586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1 -.586 1.414l-4.688 4.688a2 2 0 0 1 -1.414 .586H8.688a2 2 0 0 1 -1.414 -.586z" />
      <motion.path
        d="M8 12h8"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { pathLength: [0.2, 1], scale: [1, 1.1, 1] } : { pathLength: 1, scale: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 70. OctagonPause — OctagonPauseIcon */
export function OctagonPauseIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586 -1.414l4.688 -4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414 .586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1 -.586 1.414l-4.688 4.688a2 2 0 0 1 -1.414 .586H8.688a2 2 0 0 1 -1.414 -.586z" />
      <motion.path d="M10 15V9" initial={false} style={pivot(10, 12)} animate={active && !reduced ? { scaleY: [1, 0.65, 1] } : { scaleY: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_IN_OUT_CURVE }} />
      <motion.path d="M14 15V9" initial={false} style={pivot(14, 12)} animate={active && !reduced ? { scaleY: [1, 0.65, 1] } : { scaleY: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_IN_OUT_CURVE }} />
    </IconSvg>
  );
}

/* 71. OctagonX — OctagonXIcon */
export function OctagonXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586 -1.414l4.688 -4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414 .586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1 -.586 1.414l-4.688 4.688a2 2 0 0 1 -1.414 .586H8.688a2 2 0 0 1 -1.414 -.586z" />
      <motion.g initial={false} style={pivot(12, 12)} animate={active && !reduced ? { scale: [1, 1.11, 1] } : { scale: 1 }} transition={easeOut}>
        <motion.path d="M15 9l-6 6" initial={false} animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }} />
        <motion.path d="M9 9l6 6" initial={false} animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }} />
      </motion.g>
    </IconSvg>
  );
}

/* 72. Omega — OmegaIcon */
export function OmegaIcon({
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
        d="M3 20h4.5a.5 .5 0 0 0 .5 -.5v-.282a.52 .52 0 0 0 -.247 -.437a8 8 0 1 1 8.494 -.001a.52 .52 0 0 0 -.247 .438v.282a.5 .5 0 0 0 .5 .5H21"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.95, ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 73. Opacity — OpacityIcon */
export function OpacityIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 6v13a2 2 0 0 1 -2 2H6" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { opacity: [1, 0.3, 1] } : { opacity: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.95, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12 3h.01" /><path d="M12 9h.01" /><path d="M15 6h.01" /><path d="M18 3h.01" />
        <path d="M3 12h.01" /><path d="M3 18h.01" /><path d="M3 6h.01" /><path d="M6 15h.01" />
        <path d="M6 3h.01" /><path d="M6 9h.01" /><path d="M9 12h.01" /><path d="M9 6h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 74. Option — OptionIcon */
export function OptionIcon({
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
        d="M3 3h5.28a1 1 0 0 1 .948 .684l5.544 16.632a1 1 0 0 0 .949 .684H21"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M14 3h7"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.68, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 75. Origami — OrigamiIcon */
export function OrigamiIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M12.214 3.381l8.414 14.966a1 1 0 0 1 -.167 1.199l-1.168 1.163a1 1 0 0 1 -.706 .291H6.351a1 1 0 0 1 -.625 -.219L3.25 18.8a1 1 0 0 1 .631 -1.781l4.165 .027" />
      <path d="M12 21l-7.414 -7.414A2 2 0 0 1 4 12.172V6.415a1.002 1.002 0 0 1 1.707 -.707L20 20.009" />
      <motion.path
        d="M12 12V4a1 1 0 0 1 1 -1h6.297a1 1 0 0 1 .651 1.759l-4.696 4.025"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, 9, -3, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.95, ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 76. Package2 — Package2Icon */
export function Package2Icon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M16.76 3a2 2 0 0 1 1.8 1.1l2.23 4.479a2 2 0 0 1 .21 .891V19a2 2 0 0 1 -2 2H5a2 2 0 0 1 -2 -2V9.472a2 2 0 0 1 .211 -.894L5.45 4.1A2 2 0 0 1 7.24 3z" />
      <motion.path d="M3.054 9.013h17.893" initial={false} animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }} />
      <motion.path d="M12 3v6" initial={false} animate={active && !reduced ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.65, delay: active ? baseSec * 0.14 : 0, ease: EASE_OUT_CURVE }} />
    </IconSvg>
  );
}

/* 77. PackageArrowBendUpLeft — PackageArrowBendUpLeftIcon */
export function PackageArrowBendUpLeftIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 15V8a2 2 0 0 0 -1 -1.73l-7 -4a2 2 0 0 0 -2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4" />
      <path d="M12 15.343V12l8.71 -5" />
      <path d="M3.29 7L12 12" />
      <path d="M7.5 4.27l9 5.15" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, -1.6, 0.25, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, times: [0, 0.44, 0.78, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M22 22v-1a2 2 0 0 0 -2 -2h-6" />
        <path d="M17 22l-3 -3l3 -3" />
      </motion.g>
    </IconSvg>
  );
}

/* 78. PackageCheck — PackageCheckIcon */
export function PackageCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 11.127V8a2 2 0 0 0 -1 -1.73l-7 -4a2 2 0 0 0 -2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.32 -.753" />
      <path d="M12 22V12" />
      <path d="M3.29 7L12 12l8.71 -5" />
      <path d="M7.5 4.27l8.997 5.148" />
      <motion.path
        d="M16 17l2 2l4 -4"
        initial={false}
        style={pivot(19, 17)}
        animate={active && !reduced ? { pathLength: [0.15, 1], scale: [1, 1.1, 1] } : { pathLength: 1, scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.82, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 79. PackageMinus — PackageMinusIcon */
export function PackageMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 13V8a2 2 0 0 0 -1 -1.73l-7 -4a2 2 0 0 0 -2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.675 -.955" />
      <path d="M12 22V12" />
      <path d="M3.29 7L12 12l8.71 -5" />
      <path d="M7.5 4.27l8.997 5.148" />
      <motion.path
        d="M16 17h6"
        initial={false}
        style={pivot(19, 17)}
        animate={active && !reduced ? { pathLength: [0.2, 1], scale: [1, 1.12, 1] } : { pathLength: 1, scale: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 80. PackageOpen — PackageOpenIcon */
export function PackageOpenIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M20 13v3.87a2.06 2.06 0 0 1 -1.11 1.83l-6 3.08a1.93 1.93 0 0 1 -1.78 0l-6 -3.08A2.06 2.06 0 0 1 4 16.87V13" />
      <path d="M12 22v-9" />
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { y: [0, -1.6, 0], scale: [1, 1.03, 1] } : { y: 0, scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.66 1.66 0 0 1 -1.64 0L3 12.43a1.93 1.93 0 0 1 0 -3.36z" />
        <path d="M21 12.43a1.93 1.93 0 0 0 0 -3.36L8.83 2.2a1.64 1.64 0 0 0 -1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.64 1.64 0 0 0 1.63 0z" />
      </motion.g>
    </IconSvg>
  );
}

/* 81. PackagePen — PackagePenIcon */
export function PackagePenIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 9.114V8a2 2 0 0 0 -1 -1.73l-7 -4a2 2 0 0 0 -2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l5.087 2.907" />
      <path d="M12 14.34V12l8.71 -5" />
      <path d="M3.29 7L12 12" />
      <path d="M7.5 4.27l9 5.15" />
      <motion.path
        d="M16.511 21.141a2 2 0 0 0 .854 -.506l4.013 -4.009a1 1 0 1 0 -3.004 -3.004l-4.01 4.012a2 2 0 0 0 -.506 .854l-.837 2.87a.5 .5 0 0 0 .599 .626z"
        initial={false}
        style={pivot(13.3, 21.8)}
        animate={active && !reduced ? { rotate: [0, -10, 6, 0], x: [0, 0.7, -0.3, 0] } : { rotate: 0, x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.36, 0.72, 1], ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 82. PackageQuestionMark — PackageQuestionMarkIcon */
export function PackageQuestionMarkIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 10.342V8a2 2 0 0 0 -1 -1.73l-7 -4a2 2 0 0 0 -2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2.33 -1.332" />
      <path d="M12 22V12l8.71 -5" />
      <path d="M3.29 7L12 12" />
      <path d="M7.5 4.27l9 5.15" />
      <motion.path
        d="M19 18.5c.5 -1 2 -1 2 -2.5a2 2 0 0 0 -2 -2a2.5 2.5 0 0 0 -2 1"
        initial={false}
        animate={active && !reduced ? { y: [0, -1, 0], pathLength: [0.25, 1] } : { y: 0, pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.8, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M19 22h.01"
        initial={false}
        style={pivot(19, 22)}
        animate={active && !reduced ? { scale: [1, 1.45, 1] } : { scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.65, delay: active ? baseSec * 0.16 : 0, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 83. PackageSearch — PackageSearchIcon */
export function PackageSearchIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 10.498V8a2 2 0 0 0 -1 -1.73l-7 -4a2 2 0 0 0 -2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l.98 -.559" />
      <path d="M12 22V12" />
      <path d="M3.29 7L12 12l8.71 -5" />
      <path d="M7.5 4.27l8.997 5.148" />
      <motion.g
        initial={false}
        style={pivot(18.5, 16.5)}
        animate={active && !reduced ? { x: [0, -1.2, 0.7, 0], y: [0, -0.9, 0.4, 0], scale: [1, 1.07, 1.02, 1] } : { x: 0, y: 0, scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, times: [0, 0.36, 0.72, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <circle cx="18.5" cy="16.5" r="2.5" />
        <path d="M20.27 18.27L22 20" />
      </motion.g>
    </IconSvg>
  );
}

/* 84. PackageX — PackageXIcon */
export function PackageXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M21 10.5V8a2 2 0 0 0 -1 -1.73l-7 -4a2 2 0 0 0 -2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l.13 -.074" />
      <path d="M12 22V12" />
      <path d="M3.29 7L12 12l8.71 -5" />
      <path d="M7.5 4.27l8.997 5.148" />
      <motion.g initial={false} style={pivot(19, 17)} animate={active && !reduced ? { scale: [1, 1.11, 1] } : { scale: 1 }} transition={easeOut}>
        <motion.path d="M16.5 14.5l5 5" initial={false} animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }} />
        <motion.path d="M16.5 19.5l5 -5" initial={false} animate={active && !reduced ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * 0.12 : 0, ease: EASE_OUT_CURVE }} />
      </motion.g>
    </IconSvg>
  );
}

/* 85. PaintBucket — PaintBucketIcon */
export function PaintBucketIcon({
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
        style={pivot(11, 12)}
        animate={active && !reduced ? { rotate: [0, 10, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.95, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M11 7L6 2" />
        <path d="M18.992 12H2.041" />
        <path d="M8.5 4.5l2.148 -2.148a1.205 1.205 0 0 1 1.704 0l7.296 7.296a1.205 1.205 0 0 1 0 1.704l-7.592 7.592a3.615 3.615 0 0 1 -5.112 0l-3.888 -3.888a3.615 3.615 0 0 1 0 -5.112L5.67 7.33" />
      </motion.g>
      <motion.path
        d="M21.145 18.38A3.34 3.34 0 0 1 20 16.5a3.3 3.3 0 0 1 -1.145 1.88c-.575 .46 -.855 1.02 -.855 1.595A2 2 0 0 0 20 22a2 2 0 0 0 2 -2.025c0 -.58 -.285 -1.13 -.855 -1.595"
        initial={false}
        style={pivot(20, 19.25)}
        animate={active && !reduced ? { y: [0, 1.5, 0], scale: [1, 1.08, 1] } : { y: 0, scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.95, delay: active ? baseSec * 0.08 : 0, ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 86. PaintGun — PaintGunIcon */
export function PaintGunIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="11" height="4" x="2" y="10" rx="1" />
      <path d="M11 10v-.172a2 2 0 0 1 .586 -1.414l.828 -.828A2 2 0 0 0 13 6.172V3a1 1 0 0 0 -1 -1H6a1 1 0 0 0 -1 1v3.172a2 2 0 0 0 .586 1.414l.828 .828A2 2 0 0 1 7 9.828V10" />
      <path d="M12 14l-.81 3.242a1 1 0 0 1 -.97 .758H7" />
      <path d="M4 14l-1.845 7.379A.5 .5 0 0 0 2.64 22h2.58a1 1 0 0 0 .97 -.758L8 14" />
      <path d="M13 12h1" />
      <motion.g
        initial={false}
        style={pivot(14, 12)}
        animate={active && !reduced ? { x: [0, 1.4, 0], opacity: [1, 0.45, 1] } : { x: 0, opacity: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_OUT_CURVE }}
      >
        <path d="M18.01 10h.01" /><path d="M18.01 14h.01" />
        <path d="M22.01 8h.01" /><path d="M22.01 12h.01" /><path d="M22.01 16h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 87. PaintRoller — PaintRollerIcon */
export function PaintRollerIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M10 16v-2a2 2 0 0 1 2 -2h8a2 2 0 0 0 2 -2V7a2 2 0 0 0 -2 -2h-2" />
      <rect width="4" height="6" x="8" y="16" rx="1" />
      <motion.rect
        width="16" height="6" x="2" y="2" rx="2"
        initial={false}
        style={pivot(10, 5)}
        animate={active && !reduced ? { y: [0, -1.5, 0], x: [0, 1.1, 0] } : { y: 0, x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 88. PaintbrushVertical — PaintbrushVerticalIcon */
export function PaintbrushVerticalIcon({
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
        style={pivot(12, 19)}
        animate={active && !reduced ? { rotate: [0, -10, 8, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 1.05, times: [0, 0.36, 0.72, 1], ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M10 2v2" /><path d="M14 2v4" />
        <path d="M17 2a1 1 0 0 1 1 1v9H6V3a1 1 0 0 1 1 -1z" />
        <path d="M6 12a1 1 0 0 0 -1 1v1a2 2 0 0 0 2 2h2a1 1 0 0 1 1 1v2.9a2 2 0 1 0 4 0V17a1 1 0 0 1 1 -1h2a2 2 0 0 0 2 -2v-1a1 1 0 0 0 -1 -1" />
      </motion.g>
    </IconSvg>
  );
}

/* 89. PanelBottomClose — PanelBottomCloseIcon */
export function PanelBottomCloseIcon({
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
      <path d="M3 15h18" />
      <motion.path d="M15 8l-3 3l-3 -3" initial={false} animate={active && !reduced ? { y: [0, 1.8, 0] } : { y: 0 }} transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_IN_OUT_CURVE }} />
    </IconSvg>
  );
}

/* 90. PanelBottomDashed — PanelBottomDashedIcon */
export function PanelBottomDashedIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const a = active && !reduced ? { opacity: [1, 0.35, 1] } : { opacity: 1 };
  const t = (f: number) => (reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * f : 0, ease: EASE_IN_OUT_CURVE });
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path d="M3 15h2" initial={false} animate={a} transition={t(0)} />
      <motion.path d="M9 15h1" initial={false} animate={a} transition={t(0.08)} />
      <motion.path d="M14 15h1" initial={false} animate={a} transition={t(0.16)} />
      <motion.path d="M19 15h2" initial={false} animate={a} transition={t(0.24)} />
    </IconSvg>
  );
}

/* 91. PanelBottomOpen — PanelBottomOpenIcon */
export function PanelBottomOpenIcon({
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
      <path d="M3 15h18" />
      <motion.path d="M9 10l3 -3l3 3" initial={false} animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }} transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_IN_OUT_CURVE }} />
    </IconSvg>
  );
}

/* 92. PanelLeftClose — PanelLeftCloseIcon */
export function PanelLeftCloseIcon({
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
      <path d="M9 3v18" />
      <motion.path d="M16 15l-3 -3l3 -3" initial={false} animate={active && !reduced ? { x: [0, -1.8, 0] } : { x: 0 }} transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_IN_OUT_CURVE }} />
    </IconSvg>
  );
}

/* 93. PanelLeftDashed — PanelLeftDashedIcon */
export function PanelLeftDashedIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const a = active && !reduced ? { opacity: [1, 0.35, 1] } : { opacity: 1 };
  const t = (f: number) => (reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * f : 0, ease: EASE_IN_OUT_CURVE });
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path d="M9 3v2" initial={false} animate={a} transition={t(0)} />
      <motion.path d="M9 9v1" initial={false} animate={a} transition={t(0.08)} />
      <motion.path d="M9 14v1" initial={false} animate={a} transition={t(0.16)} />
      <motion.path d="M9 19v2" initial={false} animate={a} transition={t(0.24)} />
    </IconSvg>
  );
}

/* 94. PanelLeftRightDashed — PanelLeftRightDashedIcon */
export function PanelLeftRightDashedIcon({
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
      <motion.g initial={false} animate={active && !reduced ? { opacity: [1, 0.38, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_IN_OUT_CURVE }}>
        <path d="M9 5V3" /><path d="M9 10V9" /><path d="M9 15v-1" /><path d="M9 21v-2" />
      </motion.g>
      <motion.g initial={false} animate={active && !reduced ? { opacity: [1, 0.38, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.85, delay: active ? baseSec * 0.14 : 0, ease: EASE_IN_OUT_CURVE }}>
        <path d="M15 5V3" /><path d="M15 10V9" /><path d="M15 15v-1" /><path d="M15 21v-2" />
      </motion.g>
    </IconSvg>
  );
}

/* 95. PanelRightDashed — PanelRightDashedIcon */
export function PanelRightDashedIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const a = active && !reduced ? { opacity: [1, 0.35, 1] } : { opacity: 1 };
  const t = (f: number) => (reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * f : 0, ease: EASE_IN_OUT_CURVE });
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path d="M15 3v2" initial={false} animate={a} transition={t(0)} />
      <motion.path d="M15 9v1" initial={false} animate={a} transition={t(0.08)} />
      <motion.path d="M15 14v1" initial={false} animate={a} transition={t(0.16)} />
      <motion.path d="M15 19v2" initial={false} animate={a} transition={t(0.24)} />
    </IconSvg>
  );
}

/* 96. PanelRightOpen — PanelRightOpenIcon */
export function PanelRightOpenIcon({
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
      <path d="M15 3v18" />
      <motion.path d="M10 15l-3 -3l3 -3" initial={false} animate={active && !reduced ? { x: [0, -1.8, 0] } : { x: 0 }} transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_IN_OUT_CURVE }} />
    </IconSvg>
  );
}

/* 97. PanelTopBottomDashed — PanelTopBottomDashedIcon */
export function PanelTopBottomDashedIcon({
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
      <motion.g initial={false} animate={active && !reduced ? { opacity: [1, 0.38, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_IN_OUT_CURVE }}>
        <path d="M3 9h2" /><path d="M9 9h1" /><path d="M14 9h1" /><path d="M19 9h2" />
      </motion.g>
      <motion.g initial={false} animate={active && !reduced ? { opacity: [1, 0.38, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { duration: baseSec * 0.85, delay: active ? baseSec * 0.14 : 0, ease: EASE_IN_OUT_CURVE }}>
        <path d="M3 15h2" /><path d="M9 15h1" /><path d="M14 15h1" /><path d="M19 15h2" />
      </motion.g>
    </IconSvg>
  );
}

/* 98. PanelTopClose — PanelTopCloseIcon */
export function PanelTopCloseIcon({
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
      <path d="M3 9h18" />
      <motion.path d="M9 16l3 -3l3 3" initial={false} animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }} transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_IN_OUT_CURVE }} />
    </IconSvg>
  );
}

/* 99. PanelTopDashed — PanelTopDashedIcon */
export function PanelTopDashedIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  const a = active && !reduced ? { opacity: [1, 0.35, 1] } : { opacity: 1 };
  const t = (f: number) => (reduced ? INSTANT : { duration: baseSec * 0.72, delay: active ? baseSec * f : 0, ease: EASE_IN_OUT_CURVE });
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path d="M3 9h2" initial={false} animate={a} transition={t(0)} />
      <motion.path d="M9 9h1" initial={false} animate={a} transition={t(0.08)} />
      <motion.path d="M14 9h1" initial={false} animate={a} transition={t(0.16)} />
      <motion.path d="M19 9h2" initial={false} animate={a} transition={t(0.24)} />
    </IconSvg>
  );
}

/* 100. PanelTopOpen — PanelTopOpenIcon */
export function PanelTopOpenIcon({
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
      <path d="M3 9h18" />
      <motion.path d="M15 14l-3 3l-3 -3" initial={false} animate={active && !reduced ? { y: [0, 1.8, 0] } : { y: 0 }} transition={reduced ? INSTANT : { duration: baseSec * 0.85, ease: EASE_IN_OUT_CURVE }} />
    </IconSvg>
  );
}

export const ANIMATED_BATCH_4A_ITEMS: AnimatedBatch4AItem[] = [
  { id: "mic-audio-lines", label: "Mic Audio Lines", componentName: "MicAudioLinesIcon", motionSpec: "Equalizer bars pulse around mic", category: "Batch 4A", Icon: MicAudioLinesIcon },
  { id: "mic-vocal", label: "Mic Vocal", componentName: "MicVocalIcon", motionSpec: "Mic tilts while cord anchors", category: "Batch 4A", Icon: MicVocalIcon },
  { id: "microchip", label: "Microchip", componentName: "MicrochipIcon", motionSpec: "Inner chip traces draw down", category: "Batch 4A", Icon: MicrochipIcon },
  { id: "microscope", label: "Microscope", componentName: "MicroscopeIcon", motionSpec: "Lens tube focuses down", category: "Batch 4A", Icon: MicroscopeIcon },
  { id: "microwave", label: "Microwave", componentName: "MicrowaveIcon", motionSpec: "Window pulses subtly", category: "Batch 4A", Icon: MicrowaveIcon },
  { id: "midi-port", label: "Midi Port", componentName: "MidiPortIcon", motionSpec: "Five pins pulse in sequence", category: "Batch 4A", Icon: MidiPortIcon },
  { id: "milk", label: "Milk", componentName: "MilkIcon", motionSpec: "Milk wave ripples gently", category: "Batch 4A", Icon: MilkIcon },
  { id: "milk-off", label: "Milk Off", componentName: "MilkOffIcon", motionSpec: "Bottle dims, slash draws", category: "Batch 4A", Icon: MilkOffIcon },
  { id: "minimize", label: "Minimize", componentName: "MinimizeIcon", motionSpec: "Four corners tuck inward", category: "Batch 4A", Icon: MinimizeIcon },
  { id: "mirror-rectangular", label: "Mirror Rectangular", componentName: "MirrorRectangularIcon", motionSpec: "Two sheen lines sweep glass", category: "Batch 4A", Icon: MirrorRectangularIcon },
  { id: "mirror-round", label: "Mirror Round", componentName: "MirrorRoundIcon", motionSpec: "Glass sheen lines sweep", category: "Batch 4A", Icon: MirrorRoundIcon },
  { id: "monitor-activity", label: "Monitor Activity", componentName: "MonitorActivityIcon", motionSpec: "Heartbeat trace draws on screen", category: "Batch 4A", Icon: MonitorActivityIcon },
  { id: "monitor-cloud", label: "Monitor Cloud", componentName: "MonitorCloudIcon", motionSpec: "Cloud floats inside screen", category: "Batch 4A", Icon: MonitorCloudIcon },
  { id: "monitor-cog", label: "Monitor Cog", componentName: "MonitorCogIcon", motionSpec: "Corner gear turns 45°", category: "Batch 4A", Icon: MonitorCogIcon },
  { id: "monitor-dot", label: "Monitor Dot", componentName: "MonitorDotIcon", motionSpec: "Unread dot pulses", category: "Batch 4A", Icon: MonitorDotIcon },
  { id: "monitor-down", label: "Monitor Down", componentName: "MonitorDownIcon", motionSpec: "Download arrow dips inside", category: "Batch 4A", Icon: MonitorDownIcon },
  { id: "monitor", label: "Monitor", componentName: "MonitorIcon", motionSpec: "Display panel lifts on stand", category: "Batch 4A", Icon: MonitorIcon },
  { id: "monitor-off", label: "Monitor Off", componentName: "MonitorOffIcon", motionSpec: "Monitor dims, slash draws", category: "Batch 4A", Icon: MonitorOffIcon },
  { id: "monitor-pause", label: "Monitor Pause", componentName: "MonitorPauseIcon", motionSpec: "Pause bars pulse in sequence", category: "Batch 4A", Icon: MonitorPauseIcon },
  { id: "monitor-pc", label: "Monitor Pc", componentName: "MonitorPcIcon", motionSpec: "PC drive bays draw, LED pops", category: "Batch 4A", Icon: MonitorPcIcon },
  { id: "monitor-smartphone", label: "Monitor Smartphone", componentName: "MonitorSmartphoneIcon", motionSpec: "Phone lifts beside monitor", category: "Batch 4A", Icon: MonitorSmartphoneIcon },
  { id: "monitor-speaker", label: "Monitor Speaker", componentName: "MonitorSpeakerIcon", motionSpec: "Speaker woofer cone pulses", category: "Batch 4A", Icon: MonitorSpeakerIcon },
  { id: "monitor-stop", label: "Monitor Stop", componentName: "MonitorStopIcon", motionSpec: "Stop square latches in screen", category: "Batch 4A", Icon: MonitorStopIcon },
  { id: "monitor-up", label: "Monitor Up", componentName: "MonitorUpIcon", motionSpec: "Upload arrow lifts inside", category: "Batch 4A", Icon: MonitorUpIcon },
  { id: "monitor-x", label: "Monitor X", componentName: "MonitorXIcon", motionSpec: "Upright X draws inside screen", category: "Batch 4A", Icon: MonitorXIcon },
  { id: "moon-star", label: "Moon Star", componentName: "MoonStarIcon", motionSpec: "Moon rocks, star twinkles", category: "Batch 4A", Icon: MoonStarIcon },
  { id: "mop-sparkles", label: "Mop Sparkles", componentName: "MopSparklesIcon", motionSpec: "Mop sweeps, sparkles twinkle", category: "Batch 4A", Icon: MopSparklesIcon },
  { id: "moped", label: "Moped", componentName: "MopedIcon", motionSpec: "Moped glides forward smoothly", category: "Batch 4A", Icon: MopedIcon },
  { id: "mosque", label: "Mosque", componentName: "MosqueIcon", motionSpec: "Doorway draws, crescent gleams", category: "Batch 4A", Icon: MosqueIcon },
  { id: "motorbike", label: "Motorbike", componentName: "MotorbikeIcon", motionSpec: "Motorbike glides & pitches", category: "Batch 4A", Icon: MotorbikeIcon },
  { id: "mound-shovel", label: "Mound Shovel", componentName: "MoundShovelIcon", motionSpec: "Shovel lifts from soil mound", category: "Batch 4A", Icon: MoundShovelIcon },
  { id: "mountain", label: "Mountain", componentName: "MountainIcon", motionSpec: "Twin-peak ridge draws crisp", category: "Batch 4A", Icon: MountainIcon },
  { id: "mountain-snow", label: "Mountain Snow", componentName: "MountainSnowIcon", motionSpec: "Snow line draws across peak", category: "Batch 4A", Icon: MountainSnowIcon },
  { id: "mouse-left", label: "Mouse Left", componentName: "MouseLeftIcon", motionSpec: "Left-click badge pulses", category: "Batch 4A", Icon: MouseLeftIcon },
  { id: "mouse-off", label: "Mouse Off", componentName: "MouseOffIcon", motionSpec: "Mouse dims, slash draws", category: "Batch 4A", Icon: MouseOffIcon },
  { id: "mouse-pointer-2", label: "Mouse Pointer 2", componentName: "MousePointer2Icon", motionSpec: "Cursor presses toward tip", category: "Batch 4A", Icon: MousePointer2Icon },
  { id: "mouse-pointer-2-off", label: "Mouse Pointer 2 Off", componentName: "MousePointer2OffIcon", motionSpec: "Cursor dims, slash draws", category: "Batch 4A", Icon: MousePointer2OffIcon },
  { id: "mouse-pointer-ban", label: "Mouse Pointer Ban", componentName: "MousePointerBanIcon", motionSpec: "Ban slash draws beside cursor", category: "Batch 4A", Icon: MousePointerBanIcon },
  { id: "mouse-pointer-click", label: "Mouse Pointer Click", componentName: "MousePointerClickIcon", motionSpec: "Cursor clicks, rays radiate", category: "Batch 4A", Icon: MousePointerClickIcon },
  { id: "mouse-pointer", label: "Mouse Pointer", componentName: "MousePointerIcon", motionSpec: "Pointer clicks toward hotspot", category: "Batch 4A", Icon: MousePointerIcon },
  { id: "mouth", label: "Mouth", componentName: "MouthIcon", motionSpec: "Lips part softly around midline", category: "Batch 4A", Icon: MouthIcon },
  { id: "mouth-off", label: "Mouth Off", componentName: "MouthOffIcon", motionSpec: "Lips dim, slash draws", category: "Batch 4A", Icon: MouthOffIcon },
  { id: "move-3-d", label: "Move 3 d", componentName: "Move3dIcon", motionSpec: "Axes nudge, Z-axis draws", category: "Batch 4A", Icon: Move3dIcon },
  { id: "move-diagonal-2", label: "Move Diagonal 2", componentName: "MoveDiagonal2Icon", motionSpec: "Opposing corners expand out", category: "Batch 4A", Icon: MoveDiagonal2Icon },
  { id: "move-diagonal", label: "Move Diagonal", componentName: "MoveDiagonalIcon", motionSpec: "Opposing corners expand out", category: "Batch 4A", Icon: MoveDiagonalIcon },
  { id: "move-down-left", label: "Move Down Left", componentName: "MoveDownLeftIcon", motionSpec: "Arrow glides down-left", category: "Batch 4A", Icon: MoveDownLeftIcon },
  { id: "move-horizontal", label: "Move Horizontal", componentName: "MoveHorizontalIcon", motionSpec: "Opposing arrowheads expand", category: "Batch 4A", Icon: MoveHorizontalIcon },
  { id: "move", label: "Move", componentName: "MoveIcon", motionSpec: "Four arrowheads expand out", category: "Batch 4A", Icon: MoveIcon },
  { id: "move-up-left", label: "Move Up Left", componentName: "MoveUpLeftIcon", motionSpec: "Arrow glides up-left", category: "Batch 4A", Icon: MoveUpLeftIcon },
  { id: "move-up-right", label: "Move Up Right", componentName: "MoveUpRightIcon", motionSpec: "Arrow glides up-right", category: "Batch 4A", Icon: MoveUpRightIcon },
  { id: "move-vertical", label: "Move Vertical", componentName: "MoveVerticalIcon", motionSpec: "Opposing arrowheads expand", category: "Batch 4A", Icon: MoveVerticalIcon },
  { id: "navigation-off", label: "Navigation Off", componentName: "NavigationOffIcon", motionSpec: "Arrow dims, slash draws", category: "Batch 4A", Icon: NavigationOffIcon },
  { id: "navigation-vertical", label: "Navigation Vertical", componentName: "NavigationVerticalIcon", motionSpec: "Pointer surges upward", category: "Batch 4A", Icon: NavigationVerticalIcon },
  { id: "navigation-vertical-off", label: "Navigation Vertical Off", componentName: "NavigationVerticalOffIcon", motionSpec: "Pointer dims, slash draws", category: "Batch 4A", Icon: NavigationVerticalOffIcon },
  { id: "network", label: "Network", componentName: "NetworkIcon", motionSpec: "Nodes pulse from top down", category: "Batch 4A", Icon: NetworkIcon },
  { id: "newspaper", label: "Newspaper", componentName: "NewspaperIcon", motionSpec: "Headline pops, lines draw", category: "Batch 4A", Icon: NewspaperIcon },
  { id: "nfc", label: "Nfc", componentName: "NfcIcon", motionSpec: "NFC waves ripple outward", category: "Batch 4A", Icon: NfcIcon },
  { id: "nigerian-naira", label: "Nigerian Naira", componentName: "NigerianNairaIcon", motionSpec: "Currency bars draw across", category: "Batch 4A", Icon: NigerianNairaIcon },
  { id: "non-binary", label: "Non Binary", componentName: "NonBinaryIcon", motionSpec: "Upper star bars draw in", category: "Batch 4A", Icon: NonBinaryIcon },
  { id: "notebook-dot", label: "Notebook Dot", componentName: "NotebookDotIcon", motionSpec: "Unread dot pulses on corner", category: "Batch 4A", Icon: NotebookDotIcon },
  { id: "notebook-tabs", label: "Notebook Tabs", componentName: "NotebookTabsIcon", motionSpec: "Divider tabs draw sequentially", category: "Batch 4A", Icon: NotebookTabsIcon },
  { id: "notebook-text", label: "Notebook Text", componentName: "NotebookTextIcon", motionSpec: "Note lines draw top to bottom", category: "Batch 4A", Icon: NotebookTextIcon },
  { id: "notepad-text-dashed", label: "Notepad Text Dashed", componentName: "NotepadTextDashedIcon", motionSpec: "Dashed pad note lines draw", category: "Batch 4A", Icon: NotepadTextDashedIcon },
  { id: "notepad-text", label: "Notepad Text", componentName: "NotepadTextIcon", motionSpec: "Notepad lines draw top-down", category: "Batch 4A", Icon: NotepadTextIcon },
  { id: "numbers", label: "Numbers", componentName: "NumbersIcon", motionSpec: "Digits 1-2-3 draw in order", category: "Batch 4A", Icon: NumbersIcon },
  { id: "nut", label: "Nut", componentName: "NutIcon", motionSpec: "Nut cap rocks slightly", category: "Batch 4A", Icon: NutIcon },
  { id: "nut-off", label: "Nut Off", componentName: "NutOffIcon", motionSpec: "Nut dims, slash draws", category: "Batch 4A", Icon: NutOffIcon },
  { id: "octagon-exclamation-point", label: "Octagon Exclamation Point", componentName: "OctagonExclamationPointIcon", motionSpec: "Stem draws, dot pops", category: "Batch 4A", Icon: OctagonExclamationPointIcon },
  { id: "octagon-minus", label: "Octagon Minus", componentName: "OctagonMinusIcon", motionSpec: "Minus bar draws inside", category: "Batch 4A", Icon: OctagonMinusIcon },
  { id: "octagon-pause", label: "Octagon Pause", componentName: "OctagonPauseIcon", motionSpec: "Pause bars pulse in sequence", category: "Batch 4A", Icon: OctagonPauseIcon },
  { id: "octagon-x", label: "Octagon X", componentName: "OctagonXIcon", motionSpec: "Upright X draws inside", category: "Batch 4A", Icon: OctagonXIcon },
  { id: "omega", label: "Omega", componentName: "OmegaIcon", motionSpec: "Omega arc traces smoothly", category: "Batch 4A", Icon: OmegaIcon },
  { id: "opacity", label: "Opacity", componentName: "OpacityIcon", motionSpec: "Dot grid fades smoothly", category: "Batch 4A", Icon: OpacityIcon },
  { id: "option", label: "Option", componentName: "OptionIcon", motionSpec: "Key paths trace in order", category: "Batch 4A", Icon: OptionIcon },
  { id: "origami", label: "Origami", componentName: "OrigamiIcon", motionSpec: "Paper wing flexes on crease", category: "Batch 4A", Icon: OrigamiIcon },
  { id: "package-2", label: "Package 2", componentName: "Package2Icon", motionSpec: "Box lid seam seals shut", category: "Batch 4A", Icon: Package2Icon },
  { id: "package-arrow-bend-up-left", label: "Package Arrow Bend Up Left", componentName: "PackageArrowBendUpLeftIcon", motionSpec: "Return arrow nudges left", category: "Batch 4A", Icon: PackageArrowBendUpLeftIcon },
  { id: "package-check", label: "Package Check", componentName: "PackageCheckIcon", motionSpec: "Corner check draws on box", category: "Batch 4A", Icon: PackageCheckIcon },
  { id: "package-minus", label: "Package Minus", componentName: "PackageMinusIcon", motionSpec: "Minus badge draws & pulses", category: "Batch 4A", Icon: PackageMinusIcon },
  { id: "package-open", label: "Package Open", componentName: "PackageOpenIcon", motionSpec: "Top box flaps lift open", category: "Batch 4A", Icon: PackageOpenIcon },
  { id: "package-pen", label: "Package Pen", componentName: "PackagePenIcon", motionSpec: "Pen nib writes beside box", category: "Batch 4A", Icon: PackagePenIcon },
  { id: "package-question-mark", label: "Package Question Mark", componentName: "PackageQuestionMarkIcon", motionSpec: "Question draws, dot pops", category: "Batch 4A", Icon: PackageQuestionMarkIcon },
  { id: "package-search", label: "Package Search", componentName: "PackageSearchIcon", motionSpec: "Magnifier sweeps beside box", category: "Batch 4A", Icon: PackageSearchIcon },
  { id: "package-x", label: "Package X", componentName: "PackageXIcon", motionSpec: "Upright X draws beside box", category: "Batch 4A", Icon: PackageXIcon },
  { id: "paint-bucket", label: "Paint Bucket", componentName: "PaintBucketIcon", motionSpec: "Bucket tilts, droplet falls", category: "Batch 4A", Icon: PaintBucketIcon },
  { id: "paint-gun", label: "Paint Gun", componentName: "PaintGunIcon", motionSpec: "Spray droplets puff outward", category: "Batch 4A", Icon: PaintGunIcon },
  { id: "paint-roller", label: "Paint Roller", componentName: "PaintRollerIcon", motionSpec: "Roller cylinder glides sideways", category: "Batch 4A", Icon: PaintRollerIcon },
  { id: "paintbrush-vertical", label: "Paintbrush Vertical", componentName: "PaintbrushVerticalIcon", motionSpec: "Brush sweeps from handle", category: "Batch 4A", Icon: PaintbrushVerticalIcon },
  { id: "panel-bottom-close", label: "Panel Bottom Close", componentName: "PanelBottomCloseIcon", motionSpec: "Chevron pushes panel closed", category: "Batch 4A", Icon: PanelBottomCloseIcon },
  { id: "panel-bottom-dashed", label: "Panel Bottom Dashed", componentName: "PanelBottomDashedIcon", motionSpec: "Bottom dashes ripple across", category: "Batch 4A", Icon: PanelBottomDashedIcon },
  { id: "panel-bottom-open", label: "Panel Bottom Open", componentName: "PanelBottomOpenIcon", motionSpec: "Chevron lifts panel open", category: "Batch 4A", Icon: PanelBottomOpenIcon },
  { id: "panel-left-close", label: "Panel Left Close", componentName: "PanelLeftCloseIcon", motionSpec: "Chevron slides sidebar shut", category: "Batch 4A", Icon: PanelLeftCloseIcon },
  { id: "panel-left-dashed", label: "Panel Left Dashed", componentName: "PanelLeftDashedIcon", motionSpec: "Left dashes ripple down", category: "Batch 4A", Icon: PanelLeftDashedIcon },
  { id: "panel-left-right-dashed", label: "Panel Left Right Dashed", componentName: "PanelLeftRightDashedIcon", motionSpec: "Side dashed rails ripple", category: "Batch 4A", Icon: PanelLeftRightDashedIcon },
  { id: "panel-right-dashed", label: "Panel Right Dashed", componentName: "PanelRightDashedIcon", motionSpec: "Right dashes ripple down", category: "Batch 4A", Icon: PanelRightDashedIcon },
  { id: "panel-right-open", label: "Panel Right Open", componentName: "PanelRightOpenIcon", motionSpec: "Chevron reveals right panel", category: "Batch 4A", Icon: PanelRightOpenIcon },
  { id: "panel-top-bottom-dashed", label: "Panel Top Bottom Dashed", componentName: "PanelTopBottomDashedIcon", motionSpec: "Top & bottom rails ripple", category: "Batch 4A", Icon: PanelTopBottomDashedIcon },
  { id: "panel-top-close", label: "Panel Top Close", componentName: "PanelTopCloseIcon", motionSpec: "Chevron pushes top panel shut", category: "Batch 4A", Icon: PanelTopCloseIcon },
  { id: "panel-top-dashed", label: "Panel Top Dashed", componentName: "PanelTopDashedIcon", motionSpec: "Top dashes ripple across", category: "Batch 4A", Icon: PanelTopDashedIcon },
  { id: "panel-top-open", label: "Panel Top Open", componentName: "PanelTopOpenIcon", motionSpec: "Chevron reveals top panel", category: "Batch 4A", Icon: PanelTopOpenIcon },
];
