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

/* 1. MicAudioLines — MicAudioLinesLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scaleY: [1, 1.08, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M10 3v2.341M12 17v4m2-16v.341M18 5v13M2 10v3m20-3v3M6 6v11m3 4h6" /><rect width="4" height="8" x="10" y="9" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 2. MicVocal — MicVocalLu */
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
        <path d="m11 7.601l-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12" /><path d="M16.5 21.174C15.5 20.5 14.372 20 13 20c-2.058 0-3.928 2.356-6 2s-2.775-3.369-1.5-4.5" /><circle cx="16" cy="7" r="5" />
      </motion.g>
    </IconSvg>
  );
}

/* 3. Microchip — MicrochipLu */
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
        <path d="M10 12h4m-4 5h4M10 7h4m4 5h2m-2 6h2M18 6h2M4 12h2m-2 6h2M4 6h2" /><rect width="12" height="20" x="6" y="2" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 4. Microscope — MicroscopeLu */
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
        <path d="M6 18h8M3 22h18m-7 0a7 7 0 1 0 0-14h-1m-4 6h2m-2-2a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Zm3-6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
      </motion.g>
    </IconSvg>
  );
}

/* 5. Microwave — MicrowaveLu */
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
        <rect width="20" height="15" x="2" y="4" rx="2" /><rect width="8" height="7" x="6" y="8" rx="1" /><path d="M18 8v7M6 19v2m12-2v2" />
      </motion.g>
    </IconSvg>
  );
}

/* 6. MidiPort — MidiPortLu */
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
        <path d="M12 18h.01M15 2.458V5a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V2.458M16 16h.01M18 12h.01M6 12h.01M8 16h.01" /><circle cx="12" cy="12" r="10" />
      </motion.g>
    </IconSvg>
  );
}

/* 7. Milk — MilkLu */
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
        <path d="M8 2h8M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.788V2" /><path d="M7 15a6.47 6.47 0 0 1 5 0a6.47 6.47 0 0 0 5 0" />
      </motion.g>
    </IconSvg>
  );
}

/* 8. MilkOff — MilkOffLu */
export function MilkOffIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M8 2h8M9 2v1.343M15 2v2.789a4 4 0 0 0 .672 2.219l.656.984a4 4 0 0 1 .672 2.22v1.131M7.8 7.8l-.128.192A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-3" /><path d="M7 15a6.47 6.47 0 0 1 5 0a6.47 6.47 0 0 0 3.435.435M2 2l20 20" />
      </motion.g>
    </IconSvg>
  );
}

/* 9. Minimize — MinimizeLu */
export function MinimizeIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        animate={active && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3M3 16h3a2 2 0 0 1 2 2v3m8 0v-3a2 2 0 0 1 2-2h3" />
      </motion.g>
    </IconSvg>
  );
}

/* 10. MirrorRectangular — MirrorRectangularLu */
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
        <path d="M11 6L8 9m8-2l-8 8" /><rect width="16" height="20" x="4" y="2" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 11. MirrorRound — MirrorRoundLu */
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
        <path d="M10 6.6L8.6 8M12 18v4m3-14.5L9.5 13M7 22h10" /><circle cx="12" cy="10" r="8" />
      </motion.g>
    </IconSvg>
  );
}

/* 12. MonitorActivity — MonitorActivityLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scaleY: [1, 1.08, 1] } : { scaleY: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 17v4m6-11h-2.315a1 1 0 0 0-.932.64l-.787 2.034a.5.5 0 0 1-.932 0l-2.068-5.348a.5.5 0 0 0-.932 0l-.787 2.035a1 1 0 0 1-.932.639H6m2 11h8" /><rect width="20" height="14" x="2" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 13. MonitorCloud — MonitorCloudLu */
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
        <path d="M11 13a3 3 0 1 1 2.83-4H14a2 2 0 0 1 0 4zm1 4v4m-4 0h8" /><rect width="20" height="14" x="2" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 14. MonitorCog — MonitorCogLu */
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
        <path d="M12 17v4m2.305-13.47l.923-.382m0-2.296l-.923-.383m2.547-1.241l-.383-.924m.383 6.468l-.383.923m2.679-6.467l.383-.924m-.001 7.392l-.382-.924m1.624-3.92l.924-.383m-.924 2.679l.924.383M22 13v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7M8 21h8" /><circle cx="18" cy="6" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 15. MonitorDot — MonitorDotLu */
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
        <path d="M12 17v4m10-8.693V15a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8.693M8 21h8" /><circle cx="19" cy="6" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 16. MonitorDown — MonitorDownLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, 1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 13V7m3 3l-3 3l-3-3" /><rect width="20" height="14" x="2" y="3" rx="2" /><path d="M12 17v4m-4 0h8" />
      </motion.g>
    </IconSvg>
  );
}

/* 17. Monitor — MonitorLu */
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
        <rect width="20" height="14" x="2" y="3" rx="2" /><path d="M8 21h8m-4-4v4" />
      </motion.g>
    </IconSvg>
  );
}

/* 18. MonitorOff — MonitorOffLu */
export function MonitorOffIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 17v4m5-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 1.184-1.826M2 2l20 20M8 21h8M8.656 3H20a2 2 0 0 1 2 2v10a2 2 0 0 1-.293 1.042" />
      </motion.g>
    </IconSvg>
  );
}

/* 19. MonitorPause — MonitorPauseLu */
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
        <path d="M10 13V7m4 6V7" /><rect width="20" height="14" x="2" y="3" rx="2" /><path d="M12 17v4m-4 0h8" />
      </motion.g>
    </IconSvg>
  );
}

/* 20. MonitorPc — MonitorPcLu */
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
        <path d="M10 15H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6m0 14H5m9-8h8m-8-4h8m-4 10h.01M9 19v-4" /><rect width="8" height="18" x="14" y="3" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 21. MonitorSmartphone — MonitorSmartphoneLu */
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
        <path d="M10 14v4m8-13a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h7m-4 4h4" /><rect width="7" height="12" x="15" y="9" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 22. MonitorSpeaker — MonitorSpeakerLu */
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
        <path d="M5.5 20H8m9-11h.01" /><rect width="10" height="16" x="12" y="4" rx="2" /><path d="M8 6H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h4" /><circle cx="17" cy="15" r="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 23. MonitorStop — MonitorStopLu */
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
        <path d="M12 17v4m-4 0h8" /><rect width="20" height="14" x="2" y="3" rx="2" /><rect width="6" height="6" x="9" y="7" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 24. MonitorUp — MonitorUpLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -1.8, 0] } : { y: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="m9 10l3-3l3 3m-3 3V7" /><rect width="20" height="14" x="2" y="3" rx="2" /><path d="M12 17v4m-4 0h8" />
      </motion.g>
    </IconSvg>
  );
}

/* 25. MonitorX — MonitorXLu */
export function MonitorXIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m14.5 12.5l-5-5m0 5l5-5" /><rect width="20" height="14" x="2" y="3" rx="2" /><path d="M12 17v4m-4 0h8" />
      </motion.g>
    </IconSvg>
  );
}

/* 26. MoonStar — MoonStarLu */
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
        <path d="M18 5h4m-2-2v4m.985 5.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
      </motion.g>
    </IconSvg>
  );
}

/* 27. MopSparkles — MopSparklesLu */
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M10 22a3 3 0 0 1-3-3" /><path d="M10 22c2.761 0 5-1.79 5-4c-4.42 0-4.08-5-8.5-5a4.501 4.501 0 0 0 0 9zm0-19H8m4.5 8.5L22 2m-2 11v4m2-2h-4M4 5v4m2-2H2" /><path d="m6.98 13.02l2.665-2.664a1.21 1.21 0 0 1 1.71 0l2.29 2.288a1.21 1.21 0 0 1 0 1.712l-2.088 2.087M9 2v2" />
      </motion.g>
    </IconSvg>
  );
}

/* 28. Moped — MopedLu */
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
        animate={active && !reduced ? { x: [0, 2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="m18.16 14.12l-2.927-8.447A1 1 0 0 0 14.288 5H13" /><path d="M19 10a7 7 0 0 0-6.928 6M2 10h5.5a3 3 0 0 1 2.747 1.795l1.669 3.803A1 1 0 0 1 11.01 17H8" /><circle cx="19" cy="17" r="3" /><circle cx="5" cy="17" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 29. Mosque — MosqueLu */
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
        <path d="M12.268 2a2 2 0 0 0 3.465 2M14 5v3m2 14v-3a2 2 0 0 0-4 0v3m9-9c-.662-1.497-1.666-2.753-2.9-3.63C16.825 8.47 15.422 8 14 8s-2.826.47-4.1 1.37C8.668 10.248 7.663 11.504 7 13zM3 9h4" /><path d="M7 22V6a5 5 0 0 0-2-4a5 5 0 0 0-2 4v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      </motion.g>
    </IconSvg>
  );
}

/* 30. Motorbike — MotorbikeLu */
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
        animate={active && !reduced ? { x: [0, 2, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="m18 14l-1-3M3 9l6 2a2 2 0 0 1 2-2h2a2 2 0 0 1 1.99 1.81" /><path d="M8 17h3a1 1 0 0 0 1-1a6 6 0 0 1 6-6a1 1 0 0 0 1-1v-.75A5 5 0 0 0 17 5" /><circle cx="19" cy="17" r="3" /><circle cx="5" cy="17" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 31. MoundShovel — MoundShovelLu */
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
        <path d="m16 16l1.553-3.106a1 1 0 0 0-.447-1.341l-2.212-1.106a1 1 0 0 0-1.341.447l-1.193 2.387M20 3l-4 8" /><path d="M21 21a1 1 0 0 0 .599-1.801c-1.333-.998-.992-4.21-3.599-4.199c-1.271.006-1.5 1-2 1c-2.5 0-3.209-4-6.5-4c-5.106 0-4 5.107-7.059 7.17A1 1 0 0 0 3 21zm1-17l-4-2" />
      </motion.g>
    </IconSvg>
  );
}

/* 32. Mountain — MountainLu */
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
        <path d="M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135l-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z" />
      </motion.g>
    </IconSvg>
  );
}

/* 33. MountainSnow — MountainSnowLu */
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
        <path d="m4.557 12.585l3.161 3.1a1 1 0 0 0 1.475-.082l1.835-2.248a1 1 0 0 1 1.49-.068l1.407 1.438a1 1 0 0 0 1.347.076l3.821-3.114" /><path d="M9.895 2.553a1 1 0 0 0-1.777-.021l-.06.135l-6 17A1 1 0 0 0 3.001 21h18a1 1 0 0 0 .941-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z" />
      </motion.g>
    </IconSvg>
  );
}

/* 34. MouseLeft — MouseLeftLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, -1.8, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 7.318V10m-7 0v5a7 7 0 0 0 14 0V9c0-3.527-2.608-6.515-6-7" /><circle cx="7" cy="4" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 35. MouseOff — MouseOffLu */
export function MouseOffIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 6v.343m6.218 11.875A7 7 0 0 1 5 15V9a7 7 0 0 1 .782-3.218M19 13.343V9A7 7 0 0 0 8.56 2.902M22 22L2 2" />
      </motion.g>
    </IconSvg>
  );
}

/* 36. MousePointer2 — MousePointer2Lu */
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
        <path d="M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z" />
      </motion.g>
    </IconSvg>
  );
}

/* 37. MousePointer2Off — MousePointer2OffLu */
export function MousePointer2OffIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12.1 6.25L4.38 3.07a1 1 0 0 0-1.3 1.31l3.17 7.71M22 2L2 22m5.9-5.9l2.17 5.28a1 1 0 0 0 1.87-.04l2.03-5.58a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8L16.1 7.9" />
      </motion.g>
    </IconSvg>
  );
}

/* 38. MousePointerBan — MousePointerBanLu */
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
        <path d="M2.034 2.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.944L8.204 7.545a1 1 0 0 0-.66.66l-1.066 3.443a.5.5 0 0 1-.944.033z" /><circle cx="16" cy="16" r="6" /><path d="m11.8 11.8l8.4 8.4" />
      </motion.g>
    </IconSvg>
  );
}

/* 39. MousePointerClick — MousePointerClickLu */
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
        <path d="M14 4.1L12 6M5.1 8l-2.9-.8M6 12l-1.9 2M7.2 2.2L8 5.1m1.037 4.59a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z" />
      </motion.g>
    </IconSvg>
  );
}

/* 40. MousePointer — MousePointerLu */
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
        <path d="M12.79 14.52a3 3 0 0 1 1.73-1.73l4.98-1.92a1 1 0 0 0-.13-1.8l-15-6a1 1 0 0 0-1.3 1.3l6 15a1 1 0 0 0 1.86-.01zm.68-1.05L21 21" />
      </motion.g>
    </IconSvg>
  );
}

/* 41. Mouth — MouthLu */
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
        <path d="M2 12a50.5 50.5 0 0 0 20 0a1 1 0 0 0-1-1" /><path d="M2.457 11.159a1 1 0 0 0-.307 1.369a11.59 11.59 0 0 0 19.7 0a1 1 0 0 0-.308-1.368c-2.426-1.568-3.65-2.284-5.479-3.644a2.6 2.6 0 0 0-3.373.208a1 1 0 0 1-1.38 0a2.62 2.62 0 0 0-3.373-.208c-1.83 1.36-3.053 2.076-5.48 3.643" />
      </motion.g>
    </IconSvg>
  );
}

/* 42. MouthOff — MouthOffLu */
export function MouthOffIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M13.074 7.417a2.6 2.6 0 0 1 2.989.099c1.829 1.36 3.053 2.076 5.479 3.644a1 1 0 0 1 .308 1.368a11.6 11.6 0 0 1-1.617 2.05M2 12a50.5 50.5 0 0 0 10.99.99M2 2l20 20" /><path d="M21 11a1 1 0 0 1 1 1a51 51 0 0 1-3.734.61M7.695 7.695c-1.7 1.247-2.92 1.967-5.238 3.464a1 1 0 0 0-.307 1.369a11.6 11.6 0 0 0 14.766 4.388" />
      </motion.g>
    </IconSvg>
  );
}

/* 43. Move3d — Move3dLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M5 3v16h16M5 19l6-6" /><path d="m2 6l3-3l3 3m10 10l3 3l-3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 44. MoveDiagonal2 — MoveDiagonal2Lu */
export function MoveDiagonal2Icon({
  active = false,
  size = DEFAULT_SIZE,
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
        animate={active && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M19 13v6h-6m-8-8V5h6M5 5l14 14" />
      </motion.g>
    </IconSvg>
  );
}

/* 45. MoveDiagonal — MoveDiagonalLu */
export function MoveDiagonalIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        animate={active && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M11 19H5v-6m8-8h6v6m0-6L5 19" />
      </motion.g>
    </IconSvg>
  );
}

/* 46. MoveDownLeft — MoveDownLeftLu */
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M11 19H5v-6m14-8L5 19" />
      </motion.g>
    </IconSvg>
  );
}

/* 47. MoveHorizontal — MoveHorizontalLu */
export function MoveHorizontalIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        animate={active && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="m18 8l4 4l-4 4M2 12h20M6 8l-4 4l4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 48. Move — MoveLu */
export function MoveIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        animate={active && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 2v20m3-3l-3 3l-3-3M19 9l3 3l-3 3M2 12h20M5 9l-3 3l3 3M9 5l3-3l3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 49. MoveUpLeft — MoveUpLeftLu */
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M5 11V5h6M5 5l14 14" />
      </motion.g>
    </IconSvg>
  );
}

/* 50. MoveUpRight — MoveUpRightLu */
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
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M13 5h6v6m0-6L5 19" />
      </motion.g>
    </IconSvg>
  );
}

/* 51. MoveVertical — MoveVerticalLu */
export function MoveVerticalIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        animate={active && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M12 2v20m-4-4l4 4l4-4M8 6l4-4l4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 52. NavigationOff — NavigationOffLu */
export function NavigationOffIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m11.9 6.25l7.72-3.18a1 1 0 0 1 1.3 1.31l-3.17 7.71M16.1 16.1l-2.17 5.28a1 1 0 0 1-1.87-.04l-2.03-5.58a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8L7.9 7.9M2 2l20 20" />
      </motion.g>
    </IconSvg>
  );
}

/* 53. NavigationVertical — NavigationVerticalLu */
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
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.46, 1], ease: EASE_OUT_CURVE }
        }
      >
        <path d="M5.43 20.9a1 1 0 0 1-1.36-1.28l7-17a1 1 0 0 1 1.85 0l7 17a1 1 0 0 1-1.35 1.28l-5.28-2.5a3 3 0 0 0-2.58 0z" />
      </motion.g>
    </IconSvg>
  );
}

/* 54. NavigationVerticalOff — NavigationVerticalOffLu */
export function NavigationVerticalOffIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m10.26 4.6l.81-1.98a1 1 0 0 1 1.86 0l3.25 7.9M2 2l20 20m-2-2.03a1 1 0 0 1-1.43.93l-5.28-2.5a3 3 0 0 0-2.58 0l-5.28 2.5a1 1 0 0 1-1.36-1.28L8.61 8.61" />
      </motion.g>
    </IconSvg>
  );
}

/* 55. Network — NetworkLu */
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
        <rect width="6" height="6" x="16" y="16" rx="1" /><rect width="6" height="6" x="2" y="16" rx="1" /><rect width="6" height="6" x="9" y="2" rx="1" /><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3m-7-4V8" />
      </motion.g>
    </IconSvg>
  );
}

/* 56. Newspaper — NewspaperLu */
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
        <path d="M15 18h-5m8-4h-8m-6 8h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2" /><rect width="8" height="4" x="10" y="6" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 57. Nfc — NfcLu */
export function NfcIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M6 8.32a7.43 7.43 0 0 1 0 7.36m3.46-9.47a11.76 11.76 0 0 1 0 11.58M12.91 4.1a15.91 15.91 0 0 1 .01 15.8M16.37 2a20.16 20.16 0 0 1 0 20" />
      </motion.g>
    </IconSvg>
  );
}

/* 58. NigerianNaira — NigerianNairaLu */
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
        <path d="M4 10h16M4 14h16M6 20V4.25a.25.25 0 0 1 .455-.143l11.09 15.786a.25.25 0 0 0 .455-.144V4" />
      </motion.g>
    </IconSvg>
  );
}

/* 59. NonBinary — NonBinaryLu */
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
        <path d="M12 2v10M8.5 4l7 4m-7 0l7-4" /><circle cx="12" cy="17" r="5" />
      </motion.g>
    </IconSvg>
  );
}

/* 60. NotebookDot — NotebookDotLu */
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
        <path d="M16 11.75V22M2 10h4m-4 4h4m-4 4h4M2 6h4m14 5.75V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h5.65" /><circle cx="18" cy="5" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 61. NotebookTabs — NotebookTabsLu */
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
        <path d="M2 6h4m-4 4h4m-4 4h4m-4 4h4" /><rect width="16" height="20" x="4" y="2" rx="2" /><path d="M15 2v20m0-15h5m-5 5h5m-5 5h5" />
      </motion.g>
    </IconSvg>
  );
}

/* 62. NotebookText — NotebookTextLu */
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
        <path d="M2 6h4m-4 4h4m-4 4h4m-4 4h4" /><rect width="16" height="20" x="4" y="2" rx="2" /><path d="M9.5 8h5m-5 4H16m-6.5 4H14" />
      </motion.g>
    </IconSvg>
  );
}

/* 63. NotepadTextDashed — NotepadTextDashedLu */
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
        <path d="M8 2v4m4-4v4m4-4v4m0-2h2a2 2 0 0 1 2 2v2m0 4v2m0 4v2a2 2 0 0 1-2 2h-1m-4 0h-2m-4 0H6a2 2 0 0 1-2-2v-2m0-4v-2m0-4V6a2 2 0 0 1 2-2h2m0 6h6m-6 4h8m-8 4h5" />
      </motion.g>
    </IconSvg>
  );
}

/* 64. NotepadText — NotepadTextLu */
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
        <path d="M8 2v4m4-4v4m4-4v4" /><rect width="16" height="18" x="4" y="4" rx="2" /><path d="M8 10h6m-6 4h8m-8 4h5" />
      </motion.g>
    </IconSvg>
  );
}

/* 65. Numbers — NumbersLu */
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
        <path d="m10 4l2.6-1.95a.25.25 0 0 1 .4.2V10m3 4.535A4 4 0 0 1 18 14a2 2 0 0 1 0 4a2 2 0 0 1 0 4a4 4 0 0 1-2-.535M8 22H4.5a.5.5 0 0 1-.5-.5c0-2.68 4-2.932 4-5.5a2 2 0 0 0-2-2a2.5 2.5 0 0 0-2 1" />
      </motion.g>
    </IconSvg>
  );
}

/* 66. Nut — NutLu */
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
        <path d="M16.847 5.847L20 9a7.23 7.23 0 0 1 1.551 7.516C21.241 17.352 21 17.932 21 19v1a1 1 0 0 1-1 1h-1c-1.069 0-1.648.242-2.485.552A7.2 7.2 0 0 1 9.002 20l-3.155-3.153" /><path d="M18.21 5.43c-1.71.69-5.07 1.07-6.71 1.07c.46 1.38.91 2.74.61 4.88a.88.88 0 0 1-.73.74c-1.78.28-3.54-.17-4.88-.62c0 1.64-.38 5-1.07 6.71c-.21.52-.82.55-1.17.12A10 10 0 0 1 18.33 4.26c.43.35.4.97-.12 1.17" /><path d="M4.93 4.93L3 3a.7.7 0 0 1 0-1" />
      </motion.g>
    </IconSvg>
  );
}

/* 67. NutOff — NutOffLu */
export function NutOffIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M11.868 11.868a.88.88 0 0 1-.488.252c-1.78.28-3.54-.17-4.88-.62c0 1.272-.229 3.578-.653 5.347a10 10 0 0 1-.417 1.363c-.21.52-.82.55-1.17.12a10 10 0 0 1 .677-13.393m7.203 1.548a27.4 27.4 0 0 0 4.707-.638L20 9a7.23 7.23 0 0 1 1.706 7.05M2 2l20 20" /><path d="M20.707 20.707A1 1 0 0 1 20 21h-1c-1.069 0-1.648.242-2.485.552A7.2 7.2 0 0 1 9.002 20l-3.155-3.153M8.356 2.7a10 10 0 0 1 9.974 1.56c.43.35.4.97-.12 1.17a10 10 0 0 1-1.363.417" />
      </motion.g>
    </IconSvg>
  );
}

/* 68. OctagonExclamationPoint — OctagonExclamationPointLu */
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
        <path d="M12 16h.01M12 8v4m3.312-10a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z" />
      </motion.g>
    </IconSvg>
  );
}

/* 69. OctagonMinus — OctagonMinusLu */
export function OctagonMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586zM8 12h8" />
      </motion.g>
    </IconSvg>
  );
}

/* 70. OctagonPause — OctagonPauseLu */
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
        <path d="M10 15V9m4 6V9M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" />
      </motion.g>
    </IconSvg>
  );
}

/* 71. OctagonX — OctagonXLu */
export function OctagonXIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="m15 9l-6 6m-6.414 1.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586zM9 9l6 6" />
      </motion.g>
    </IconSvg>
  );
}

/* 72. Omega — OmegaLu */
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
        <path d="M3 20h4.5a.5.5 0 0 0 .5-.5v-.282a.52.52 0 0 0-.247-.437a8 8 0 1 1 8.494-.001a.52.52 0 0 0-.247.438v.282a.5.5 0 0 0 .5.5H21" />
      </motion.g>
    </IconSvg>
  );
}

/* 73. Opacity — OpacityLu */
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
        <path d="M12 3h.01M12 9h.01M15 6h.01M18 3h.01M21 6v13a2 2 0 0 1-2 2H6m-3-9h.01M3 18h.01M3 6h.01M6 15h.01M6 3h.01M6 9h.01M9 12h.01M9 6h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 74. Option — OptionLu */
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
        <path d="M14 3h7M3 3h5.28a1 1 0 0 1 .948.684l5.544 16.632a1 1 0 0 0 .949.684H21" />
      </motion.g>
    </IconSvg>
  );
}

/* 75. Origami — OrigamiLu */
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
        <path d="M12 12V4a1 1 0 0 1 1-1h6.297a1 1 0 0 1 .651 1.759l-4.696 4.025M12 21l-7.414-7.414A2 2 0 0 1 4 12.172V6.415a1.002 1.002 0 0 1 1.707-.707L20 20.009" /><path d="m12.214 3.381l8.414 14.966a1 1 0 0 1-.167 1.199l-1.168 1.163a1 1 0 0 1-.706.291H6.351a1 1 0 0 1-.625-.219L3.25 18.8a1 1 0 0 1 .631-1.781l4.165.027" />
      </motion.g>
    </IconSvg>
  );
}

/* 76. Package2 — Package2Lu */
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
        <path d="M12 3v6m4.76-6a2 2 0 0 1 1.8 1.1l2.23 4.479a2 2 0 0 1 .21.891V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9.472a2 2 0 0 1 .211-.894L5.45 4.1A2 2 0 0 1 7.24 3zM3.054 9.013h17.893" />
      </motion.g>
    </IconSvg>
  );
}

/* 77. PackageArrowBendUpLeft — PackageArrowBendUpLeftLu */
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
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, -1.8, 0] } : { x: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.48, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M12 15.343V12l8.71-5M17 22l-3-3l3-3" /><path d="M21 15V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4" /><path d="M22 22v-1a2 2 0 0 0-2-2h-6M3.29 7L12 12M7.5 4.27l9 5.15" />
      </motion.g>
    </IconSvg>
  );
}

/* 78. PackageCheck — PackageCheckLu */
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
        <path d="M12 22V12m4 5l2 2l4-4" /><path d="M21 11.127V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.32-.753" /><path d="M3.29 7L12 12l8.71-5M7.5 4.27l8.997 5.148" />
      </motion.g>
    </IconSvg>
  );
}

/* 79. PackageMinus — PackageMinusLu */
export function PackageMinusIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 22V12m4 5h6m-1-4V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.675-.955" /><path d="M3.29 7L12 12l8.71-5M7.5 4.27l8.997 5.148" />
      </motion.g>
    </IconSvg>
  );
}

/* 80. PackageOpen — PackageOpenLu */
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
        <path d="M12 22v-9m3.17-10.79a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.66 1.66 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z" /><path d="M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13" /><path d="M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.64 1.64 0 0 0 1.63 0z" />
      </motion.g>
    </IconSvg>
  );
}

/* 81. PackagePen — PackagePenLu */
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
        <path d="M12 14.34V12l8.71-5m-4.199 14.141a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 1 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .599.626z" /><path d="M21 9.114V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l5.087 2.907M3.29 7L12 12M7.5 4.27l9 5.15" />
      </motion.g>
    </IconSvg>
  );
}

/* 82. PackageQuestionMark — PackageQuestionMarkLu */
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
        <path d="M12 22V12l8.71-5" /><path d="M21 10.342V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2.33-1.332M3.29 7L12 12M7.5 4.27l9 5.15" /><path d="M19 18.5c.5-1 2-1 2-2.5a2 2 0 0 0-2-2a2.5 2.5 0 0 0-2 1m2 7h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 83. PackageSearch — PackageSearchLu */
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
        <path d="M12 22V12m8.27 6.27L22 20m-1-9.502V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l.98-.559" /><path d="M3.29 7L12 12l8.71-5M7.5 4.27l8.997 5.148" /><circle cx="18.5" cy="16.5" r="2.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 84. PackageX — PackageXLu */
export function PackageXIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <path d="M12 22V12m4.5 2.5l5 5m-5 0l5-5m-.5-4V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l.13-.074" /><path d="M3.29 7L12 12l8.71-5M7.5 4.27l8.997 5.148" />
      </motion.g>
    </IconSvg>
  );
}

/* 85. PaintBucket — PaintBucketLu */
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, -8, 3, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M11 7L6 2m12.992 10H2.041m19.104 6.38A3.34 3.34 0 0 1 20 16.5a3.3 3.3 0 0 1-1.145 1.88c-.575.46-.855 1.02-.855 1.595A2 2 0 0 0 20 22a2 2 0 0 0 2-2.025c0-.58-.285-1.13-.855-1.595M8.5 4.5l2.148-2.148a1.205 1.205 0 0 1 1.704 0l7.296 7.296a1.205 1.205 0 0 1 0 1.704l-7.592 7.592a3.615 3.615 0 0 1-5.112 0l-3.888-3.888a3.615 3.615 0 0 1 0-5.112L5.67 7.33" />
      </motion.g>
    </IconSvg>
  );
}

/* 86. PaintGun — PaintGunLu */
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
        <path d="M11 10v-.172a2 2 0 0 1 .586-1.414l.828-.828A2 2 0 0 0 13 6.172V3a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3.172a2 2 0 0 0 .586 1.414l.828.828A2 2 0 0 1 7 9.828V10m5 4l-.81 3.242a1 1 0 0 1-.97.758H7m6-6h1m4.01-2h.01m-.01 4h.01m3.99-2h.01m-.01 4h.01m-.01-8h.01" /><path d="m4 14l-1.845 7.379A.5.5 0 0 0 2.64 22h2.58a1 1 0 0 0 .97-.758L8 14" /><rect width="11" height="4" x="2" y="10" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 87. PaintRoller — PaintRollerLu */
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
        <rect width="16" height="6" x="2" y="2" rx="2" /><path d="M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" /><rect width="4" height="6" x="8" y="16" rx="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 88. PaintbrushVertical — PaintbrushVerticalLu */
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
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: [0, -8, 3, 0] } : { rotate: 0 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec, times: [0, 0.38, 0.72, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M10 2v2m4-2v4m3-4a1 1 0 0 1 1 1v9H6V3a1 1 0 0 1 1-1zM6 12a1 1 0 0 0-1 1v1a2 2 0 0 0 2 2h2a1 1 0 0 1 1 1v2.9a2 2 0 1 0 4 0V17a1 1 0 0 1 1-1h2a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1" />
      </motion.g>
    </IconSvg>
  );
}

/* 89. PanelBottomClose — PanelBottomCloseLu */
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
        <rect width="18" height="18" x="3" y="3" rx="2" /><path d="M3 15h18m-6-7l-3 3l-3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 90. PanelBottomDashed — PanelBottomDashedLu */
export function PanelBottomDashedIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <rect width="18" height="18" x="3" y="3" rx="2" /><path d="M14 15h1m4 0h2M3 15h2m4 0h1" />
      </motion.g>
    </IconSvg>
  );
}

/* 91. PanelBottomOpen — PanelBottomOpenLu */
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
        <rect width="18" height="18" x="3" y="3" rx="2" /><path d="M3 15h18M9 10l3-3l3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 92. PanelLeftClose — PanelLeftCloseLu */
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
        <rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 3v18m7-6l-3-3l3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 93. PanelLeftDashed — PanelLeftDashedLu */
export function PanelLeftDashedIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 14v1m0 4v2M9 3v2m0 4v1" />
      </motion.g>
    </IconSvg>
  );
}

/* 94. PanelLeftRightDashed — PanelLeftRightDashedLu */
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
        <path d="M15 10V9m0 6v-1m0 7v-2m0-14V3m-6 7V9m0 6v-1m0 7v-2M9 5V3" /><rect width="18" height="18" x="3" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 95. PanelRightDashed — PanelRightDashedLu */
export function PanelRightDashedIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <rect width="18" height="18" x="3" y="3" rx="2" /><path d="M15 14v1m0 4v2m0-18v2m0 4v1" />
      </motion.g>
    </IconSvg>
  );
}

/* 96. PanelRightOpen — PanelRightOpenLu */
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
        <rect width="18" height="18" x="3" y="3" rx="2" /><path d="M15 3v18m-5-6l-3-3l3-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 97. PanelTopBottomDashed — PanelTopBottomDashedLu */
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
        <path d="M14 15h1m-1-6h1m4 6h2m-2-6h2M3 15h2M3 9h2m4 6h1M9 9h1" /><rect width="18" height="18" x="3" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 98. PanelTopClose — PanelTopCloseLu */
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
        <rect width="18" height="18" x="3" y="3" rx="2" /><path d="M3 9h18M9 16l3-3l3 3" />
      </motion.g>
    </IconSvg>
  );
}

/* 99. PanelTopDashed — PanelTopDashedLu */
export function PanelTopDashedIcon({
  active = false,
  size = DEFAULT_SIZE,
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
        <rect width="18" height="18" x="3" y="3" rx="2" /><path d="M14 9h1m4 0h2M3 9h2m4 0h1" />
      </motion.g>
    </IconSvg>
  );
}

/* 100. PanelTopOpen — PanelTopOpenLu */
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
        <rect width="18" height="18" x="3" y="3" rx="2" /><path d="M3 9h18m-6 5l-3 3l-3-3" />
      </motion.g>
    </IconSvg>
  );
}

export const ANIMATED_BATCH_4A_ITEMS: AnimatedBatch4AItem[] = [
  { id: "mic-audio-lines", label: "Mic Audio Lines", componentName: "MicAudioLinesIcon", motionSpec: "Cohesive vertical pulse 1.08 (no badge orbit)", category: "Batch 4A", Icon: MicAudioLinesIcon },
  { id: "mic-vocal", label: "Mic Vocal", componentName: "MicVocalIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: MicVocalIcon },
  { id: "microchip", label: "Microchip", componentName: "MicrochipIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4A", Icon: MicrochipIcon },
  { id: "microscope", label: "Microscope", componentName: "MicroscopeIcon", motionSpec: "Gentle physical sway -8° around (12, 12)", category: "Batch 4A", Icon: MicroscopeIcon },
  { id: "microwave", label: "Microwave", componentName: "MicrowaveIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4A", Icon: MicrowaveIcon },
  { id: "midi-port", label: "Midi Port", componentName: "MidiPortIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4A", Icon: MidiPortIcon },
  { id: "milk", label: "Milk", componentName: "MilkIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4A", Icon: MilkIcon },
  { id: "milk-off", label: "Milk Off", componentName: "MilkOffIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 4A", Icon: MilkOffIcon },
  { id: "minimize", label: "Minimize", componentName: "MinimizeIcon", motionSpec: "Directional expansion pulse 1.08 around (12, 12)", category: "Batch 4A", Icon: MinimizeIcon },
  { id: "mirror-rectangular", label: "Mirror Rectangular", componentName: "MirrorRectangularIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4A", Icon: MirrorRectangularIcon },
  { id: "mirror-round", label: "Mirror Round", componentName: "MirrorRoundIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4A", Icon: MirrorRoundIcon },
  { id: "monitor-activity", label: "Monitor Activity", componentName: "MonitorActivityIcon", motionSpec: "Cohesive vertical pulse 1.08 (no badge orbit)", category: "Batch 4A", Icon: MonitorActivityIcon },
  { id: "monitor-cloud", label: "Monitor Cloud", componentName: "MonitorCloudIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: MonitorCloudIcon },
  { id: "monitor-cog", label: "Monitor Cog", componentName: "MonitorCogIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: MonitorCogIcon },
  { id: "monitor-dot", label: "Monitor Dot", componentName: "MonitorDotIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 4A", Icon: MonitorDotIcon },
  { id: "monitor-down", label: "Monitor Down", componentName: "MonitorDownIcon", motionSpec: "Cohesive downward nudge +1.8px keeping badge anchored", category: "Batch 4A", Icon: MonitorDownIcon },
  { id: "monitor", label: "Monitor", componentName: "MonitorIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4A", Icon: MonitorIcon },
  { id: "monitor-off", label: "Monitor Off", componentName: "MonitorOffIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 4A", Icon: MonitorOffIcon },
  { id: "monitor-pause", label: "Monitor Pause", componentName: "MonitorPauseIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: MonitorPauseIcon },
  { id: "monitor-pc", label: "Monitor Pc", componentName: "MonitorPcIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: MonitorPcIcon },
  { id: "monitor-smartphone", label: "Monitor Smartphone", componentName: "MonitorSmartphoneIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: MonitorSmartphoneIcon },
  { id: "monitor-speaker", label: "Monitor Speaker", componentName: "MonitorSpeakerIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: MonitorSpeakerIcon },
  { id: "monitor-stop", label: "Monitor Stop", componentName: "MonitorStopIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: MonitorStopIcon },
  { id: "monitor-up", label: "Monitor Up", componentName: "MonitorUpIcon", motionSpec: "Cohesive upward nudge -1.8px keeping badge anchored", category: "Batch 4A", Icon: MonitorUpIcon },
  { id: "monitor-x", label: "Monitor X", componentName: "MonitorXIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 4A", Icon: MonitorXIcon },
  { id: "moon-star", label: "Moon Star", componentName: "MoonStarIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 4A", Icon: MoonStarIcon },
  { id: "mop-sparkles", label: "Mop Sparkles", componentName: "MopSparklesIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 4A", Icon: MopSparklesIcon },
  { id: "moped", label: "Moped", componentName: "MopedIcon", motionSpec: "Forward glide +2.0px", category: "Batch 4A", Icon: MopedIcon },
  { id: "mosque", label: "Mosque", componentName: "MosqueIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4A", Icon: MosqueIcon },
  { id: "motorbike", label: "Motorbike", componentName: "MotorbikeIcon", motionSpec: "Forward glide +2.0px", category: "Batch 4A", Icon: MotorbikeIcon },
  { id: "mound-shovel", label: "Mound Shovel", componentName: "MoundShovelIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4A", Icon: MoundShovelIcon },
  { id: "mountain", label: "Mountain", componentName: "MountainIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4A", Icon: MountainIcon },
  { id: "mountain-snow", label: "Mountain Snow", componentName: "MountainSnowIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4A", Icon: MountainSnowIcon },
  { id: "mouse-left", label: "Mouse Left", componentName: "MouseLeftIcon", motionSpec: "Cohesive leftward nudge -1.8px keeping badge anchored", category: "Batch 4A", Icon: MouseLeftIcon },
  { id: "mouse-off", label: "Mouse Off", componentName: "MouseOffIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 4A", Icon: MouseOffIcon },
  { id: "mouse-pointer-2", label: "Mouse Pointer 2", componentName: "MousePointer2Icon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4A", Icon: MousePointer2Icon },
  { id: "mouse-pointer-2-off", label: "Mouse Pointer 2 Off", componentName: "MousePointer2OffIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 4A", Icon: MousePointer2OffIcon },
  { id: "mouse-pointer-ban", label: "Mouse Pointer Ban", componentName: "MousePointerBanIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 4A", Icon: MousePointerBanIcon },
  { id: "mouse-pointer-click", label: "Mouse Pointer Click", componentName: "MousePointerClickIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 4A", Icon: MousePointerClickIcon },
  { id: "mouse-pointer", label: "Mouse Pointer", componentName: "MousePointerIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4A", Icon: MousePointerIcon },
  { id: "mouth", label: "Mouth", componentName: "MouthIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4A", Icon: MouthIcon },
  { id: "mouth-off", label: "Mouth Off", componentName: "MouthOffIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 4A", Icon: MouthOffIcon },
  { id: "move-3-d", label: "Move 3 d", componentName: "Move3dIcon", motionSpec: "Directional expansion pulse 1.08 around (12, 12)", category: "Batch 4A", Icon: Move3dIcon },
  { id: "move-diagonal-2", label: "Move Diagonal 2", componentName: "MoveDiagonal2Icon", motionSpec: "Directional expansion pulse 1.08 around (12, 12)", category: "Batch 4A", Icon: MoveDiagonal2Icon },
  { id: "move-diagonal", label: "Move Diagonal", componentName: "MoveDiagonalIcon", motionSpec: "Directional expansion pulse 1.08 around (12, 12)", category: "Batch 4A", Icon: MoveDiagonalIcon },
  { id: "move-down-left", label: "Move Down Left", componentName: "MoveDownLeftIcon", motionSpec: "Diagonal glide (-1.8, +1.8)", category: "Batch 4A", Icon: MoveDownLeftIcon },
  { id: "move-horizontal", label: "Move Horizontal", componentName: "MoveHorizontalIcon", motionSpec: "Directional expansion pulse 1.08 around (12, 12)", category: "Batch 4A", Icon: MoveHorizontalIcon },
  { id: "move", label: "Move", componentName: "MoveIcon", motionSpec: "Directional expansion pulse 1.08 around (12, 12)", category: "Batch 4A", Icon: MoveIcon },
  { id: "move-up-left", label: "Move Up Left", componentName: "MoveUpLeftIcon", motionSpec: "Diagonal glide (-1.8, -1.8)", category: "Batch 4A", Icon: MoveUpLeftIcon },
  { id: "move-up-right", label: "Move Up Right", componentName: "MoveUpRightIcon", motionSpec: "Diagonal glide (+1.8, -1.8)", category: "Batch 4A", Icon: MoveUpRightIcon },
  { id: "move-vertical", label: "Move Vertical", componentName: "MoveVerticalIcon", motionSpec: "Directional expansion pulse 1.08 around (12, 12)", category: "Batch 4A", Icon: MoveVerticalIcon },
  { id: "navigation-off", label: "Navigation Off", componentName: "NavigationOffIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 4A", Icon: NavigationOffIcon },
  { id: "navigation-vertical", label: "Navigation Vertical", componentName: "NavigationVerticalIcon", motionSpec: "Directional expansion pulse 1.08 around (12, 12)", category: "Batch 4A", Icon: NavigationVerticalIcon },
  { id: "navigation-vertical-off", label: "Navigation Vertical Off", componentName: "NavigationVerticalOffIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 4A", Icon: NavigationVerticalOffIcon },
  { id: "network", label: "Network", componentName: "NetworkIcon", motionSpec: "Signal pulse 1.07 around (12, 12)", category: "Batch 4A", Icon: NetworkIcon },
  { id: "newspaper", label: "Newspaper", componentName: "NewspaperIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4A", Icon: NewspaperIcon },
  { id: "nfc", label: "Nfc", componentName: "NfcIcon", motionSpec: "Signal pulse 1.07 around (12, 12)", category: "Batch 4A", Icon: NfcIcon },
  { id: "nigerian-naira", label: "Nigerian Naira", componentName: "NigerianNairaIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4A", Icon: NigerianNairaIcon },
  { id: "non-binary", label: "Non Binary", componentName: "NonBinaryIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4A", Icon: NonBinaryIcon },
  { id: "notebook-dot", label: "Notebook Dot", componentName: "NotebookDotIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 4A", Icon: NotebookDotIcon },
  { id: "notebook-tabs", label: "Notebook Tabs", componentName: "NotebookTabsIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: NotebookTabsIcon },
  { id: "notebook-text", label: "Notebook Text", componentName: "NotebookTextIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: NotebookTextIcon },
  { id: "notepad-text-dashed", label: "Notepad Text Dashed", componentName: "NotepadTextDashedIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: NotepadTextDashedIcon },
  { id: "notepad-text", label: "Notepad Text", componentName: "NotepadTextIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: NotepadTextIcon },
  { id: "numbers", label: "Numbers", componentName: "NumbersIcon", motionSpec: "Signal pulse 1.07 around (12, 12)", category: "Batch 4A", Icon: NumbersIcon },
  { id: "nut", label: "Nut", componentName: "NutIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4A", Icon: NutIcon },
  { id: "nut-off", label: "Nut Off", componentName: "NutOffIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 4A", Icon: NutOffIcon },
  { id: "octagon-exclamation-point", label: "Octagon Exclamation Point", componentName: "OctagonExclamationPointIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 4A", Icon: OctagonExclamationPointIcon },
  { id: "octagon-minus", label: "Octagon Minus", componentName: "OctagonMinusIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 4A", Icon: OctagonMinusIcon },
  { id: "octagon-pause", label: "Octagon Pause", componentName: "OctagonPauseIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: OctagonPauseIcon },
  { id: "octagon-x", label: "Octagon X", componentName: "OctagonXIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 4A", Icon: OctagonXIcon },
  { id: "omega", label: "Omega", componentName: "OmegaIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4A", Icon: OmegaIcon },
  { id: "opacity", label: "Opacity", componentName: "OpacityIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4A", Icon: OpacityIcon },
  { id: "option", label: "Option", componentName: "OptionIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4A", Icon: OptionIcon },
  { id: "origami", label: "Origami", componentName: "OrigamiIcon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4A", Icon: OrigamiIcon },
  { id: "package-2", label: "Package 2", componentName: "Package2Icon", motionSpec: "Cohesive lift -1.8px with subtle 1.06 scale", category: "Batch 4A", Icon: Package2Icon },
  { id: "package-arrow-bend-up-left", label: "Package Arrow Bend Up Left", componentName: "PackageArrowBendUpLeftIcon", motionSpec: "Cohesive leftward nudge -1.8px keeping badge anchored", category: "Batch 4A", Icon: PackageArrowBendUpLeftIcon },
  { id: "package-check", label: "Package Check", componentName: "PackageCheckIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 4A", Icon: PackageCheckIcon },
  { id: "package-minus", label: "Package Minus", componentName: "PackageMinusIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 4A", Icon: PackageMinusIcon },
  { id: "package-open", label: "Package Open", componentName: "PackageOpenIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: PackageOpenIcon },
  { id: "package-pen", label: "Package Pen", componentName: "PackagePenIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: PackagePenIcon },
  { id: "package-question-mark", label: "Package Question Mark", componentName: "PackageQuestionMarkIcon", motionSpec: "Cohesive acknowledgement pulse 1.07 (no badge orbit)", category: "Batch 4A", Icon: PackageQuestionMarkIcon },
  { id: "package-search", label: "Package Search", componentName: "PackageSearchIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: PackageSearchIcon },
  { id: "package-x", label: "Package X", componentName: "PackageXIcon", motionSpec: "Cohesive lift -1.6px keeping badge anchored", category: "Batch 4A", Icon: PackageXIcon },
  { id: "paint-bucket", label: "Paint Bucket", componentName: "PaintBucketIcon", motionSpec: "Gentle physical sway -8° around (12, 12)", category: "Batch 4A", Icon: PaintBucketIcon },
  { id: "paint-gun", label: "Paint Gun", componentName: "PaintGunIcon", motionSpec: "Gentle physical sway -8° around (12, 12)", category: "Batch 4A", Icon: PaintGunIcon },
  { id: "paint-roller", label: "Paint Roller", componentName: "PaintRollerIcon", motionSpec: "Gentle physical sway -8° around (12, 12)", category: "Batch 4A", Icon: PaintRollerIcon },
  { id: "paintbrush-vertical", label: "Paintbrush Vertical", componentName: "PaintbrushVerticalIcon", motionSpec: "Gentle physical sway -8° around (12, 12)", category: "Batch 4A", Icon: PaintbrushVerticalIcon },
  { id: "panel-bottom-close", label: "Panel Bottom Close", componentName: "PanelBottomCloseIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: PanelBottomCloseIcon },
  { id: "panel-bottom-dashed", label: "Panel Bottom Dashed", componentName: "PanelBottomDashedIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: PanelBottomDashedIcon },
  { id: "panel-bottom-open", label: "Panel Bottom Open", componentName: "PanelBottomOpenIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: PanelBottomOpenIcon },
  { id: "panel-left-close", label: "Panel Left Close", componentName: "PanelLeftCloseIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: PanelLeftCloseIcon },
  { id: "panel-left-dashed", label: "Panel Left Dashed", componentName: "PanelLeftDashedIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: PanelLeftDashedIcon },
  { id: "panel-left-right-dashed", label: "Panel Left Right Dashed", componentName: "PanelLeftRightDashedIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: PanelLeftRightDashedIcon },
  { id: "panel-right-dashed", label: "Panel Right Dashed", componentName: "PanelRightDashedIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: PanelRightDashedIcon },
  { id: "panel-right-open", label: "Panel Right Open", componentName: "PanelRightOpenIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: PanelRightOpenIcon },
  { id: "panel-top-bottom-dashed", label: "Panel Top Bottom Dashed", componentName: "PanelTopBottomDashedIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: PanelTopBottomDashedIcon },
  { id: "panel-top-close", label: "Panel Top Close", componentName: "PanelTopCloseIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: PanelTopCloseIcon },
  { id: "panel-top-dashed", label: "Panel Top Dashed", componentName: "PanelTopDashedIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: PanelTopDashedIcon },
  { id: "panel-top-open", label: "Panel Top Open", componentName: "PanelTopOpenIcon", motionSpec: "Cohesive lift -1.8px keeping badge anchored", category: "Batch 4A", Icon: PanelTopOpenIcon },
];
