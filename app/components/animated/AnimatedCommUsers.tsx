"use client";

import { motion } from "framer-motion";
import {
  IconSvg,
  pivot,
  useMotionTokens,
  EASE_OUT_CURVE,
  EASE_IN_OUT_CURVE,
  INSTANT,
  type AnimatedIconProps,
} from "../AnimatedIcons";

const DEFAULT_SIZE = 28;
const DEFAULT_STROKE = 1.75;
const DEFAULT_DURATION = 420;

export interface AnimatedCommUsersItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Comm & Users";
  Icon: (props: AnimatedIconProps) => React.ReactElement;
}

/* 1. MessageSquare — MessageSquareLu */
export function MessageSquareIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"
        initial={false}
        style={pivot(2, 21.3)}
        animate={
          active && !reduced
            ? { y: -0.9, rotate: -3, scale: 1.03 }
            : { y: 0, rotate: 0, scale: 1 }
        }
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 2. MessageCircle — MessageCircleLu */
export function MessageCircleIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719"
        initial={false}
        style={pivot(2, 21)}
        animate={
          active && !reduced
            ? { y: -0.8, rotate: -4, scale: 1.03 }
            : { y: 0, rotate: 0, scale: 1 }
        }
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 3. MessagesSquare — MessagesSquareLu */
export function MessagesSquareIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
        initial={false}
        animate={active && !reduced ? { x: -0.6, y: -1 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"
        initial={false}
        animate={active && !reduced ? { x: 0.6, y: 1 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 4. Reply — ReplyLu */
export function ReplyIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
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
            : { duration: baseSec * 1.1, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="M20 18v-2a4 4 0 0 0-4-4H4" />
        <path d="m9 17l-5-5l5-5" />
      </motion.g>
    </IconSvg>
  );
}

/* 5. Forward — ForwardLu */
export function ForwardIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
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
            : { duration: baseSec * 1.1, times: [0, 0.45, 1], ease: EASE_IN_OUT_CURVE }
        }
      >
        <path d="m15 17l5-5l-5-5" />
        <path d="M4 18v-2a4 4 0 0 1 4-4h12" />
      </motion.g>
    </IconSvg>
  );
}

/* 6. Inbox — InboxLu */
export function InboxIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 20)}
        animate={active && !reduced ? { scaleY: 0.97, y: 0.8 } : { scaleY: 1, y: 0 }}
        transition={easeOut}
      >
        <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" />
        <motion.path
          d="M22 12h-6l-2 3h-4l-2-3H2"
          initial={false}
          animate={active && !reduced ? { y: 1.7 } : { y: 0 }}
          transition={easeOut}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 7. Phone — PhoneLu */
export function PhoneIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233a14 14 0 0 0 6.392 6.384"
        initial={false}
        style={pivot(12, 12)}
        animate={
          active && !reduced
            ? { rotate: [0, -10, 6, -3, 0], y: [0, -0.5, 0] }
            : { rotate: 0, y: 0 }
        }
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 1.35, ease: EASE_IN_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 8. PhoneCall — PhoneCallLu */
export function PhoneCallIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233a14 14 0 0 0 6.392 6.384"
        initial={false}
        style={pivot(11, 13)}
        animate={active && !reduced ? { rotate: -6 } : { rotate: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M13 6a5 5 0 0 1 5 5"
        initial={false}
        style={pivot(13, 11)}
        animate={active && !reduced ? { opacity: [1, 0.35, 1], scale: [1, 1.06, 1] } : { opacity: 1, scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 1.1, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M13 2a9 9 0 0 1 9 9"
        initial={false}
        style={pivot(13, 11)}
        animate={active && !reduced ? { opacity: [1, 0.3, 1], scale: [1, 1.05, 1] } : { opacity: 1, scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 1.1, delay: baseSec * 0.14, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 9. PhoneOff — PhoneOffLu */
export function PhoneOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M10.1 13.9a14 14 0 0 0 3.732 2.668a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2a18 18 0 0 1-12.728-5.272"
        initial={false}
        animate={active ? { opacity: 0.7 } : { opacity: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M4.76 13.582A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233a14 14 0 0 0 .244.473"
        initial={false}
        animate={active ? { opacity: 0.7 } : { opacity: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M22 2L2 22"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1], opacity: 1 } : { pathLength: 1, opacity: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 10. AtSign — AtSignLu */
export function AtSignIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.circle
        cx="12"
        cy="12"
        r="4"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: 0.9 } : { scale: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { rotate: 12 } : { rotate: 0 }}
        transition={easeInOut}
      />
    </IconSvg>
  );
}

/* 11. Hash — HashLu */
export function HashIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M4 9h16" initial={false} animate={active && !reduced ? { x: 1.3 } : { x: 0 }} transition={easeOut} />
      <motion.path d="M4 15h16" initial={false} animate={active && !reduced ? { x: -1.3 } : { x: 0 }} transition={easeOut} />
      <motion.path d="M10 3L8 21" initial={false} animate={active && !reduced ? { y: 1 } : { y: 0 }} transition={easeOut} />
      <motion.path d="M16 3l-2 18" initial={false} animate={active && !reduced ? { y: -1 } : { y: 0 }} transition={easeOut} />
    </IconSvg>
  );
}

/* 12. Quote — QuoteLu */
export function QuoteIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1a6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"
        initial={false}
        animate={active && !reduced ? { y: -0.9, x: -0.6 } : { y: 0, x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1a6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"
        initial={false}
        animate={active && !reduced ? { y: -0.9, x: 0.6 } : { y: 0, x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, delay: baseSec * 0.1, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 13. Rss — RssLu */
export function RssIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <circle cx="5" cy="19" r="1" />
      <motion.path
        d="M4 11a9 9 0 0 1 9 9"
        initial={false}
        style={pivot(5, 19)}
        animate={active && !reduced ? { opacity: [1, 0.35, 1], scale: [1, 1.05, 1] } : { opacity: 1, scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 1.1, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M4 4a16 16 0 0 1 16 16"
        initial={false}
        style={pivot(5, 19)}
        animate={active && !reduced ? { opacity: [1, 0.3, 1], scale: [1, 1.04, 1] } : { opacity: 1, scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 1.1, delay: baseSec * 0.16, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 14. Podcast — MicSignalLu */
export function PodcastIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="4" height="8" x="10" y="9" rx="2" />
      <path d="M12 17v4M9 21h6" />
      <motion.path
        d="M18 11a6 6 0 0 0-3-5.197M6 11a6 6 0 0 1 3-5.197"
        initial={false}
        style={pivot(12, 11)}
        animate={active && !reduced ? { opacity: [1, 0.35, 1], scale: [1, 1.05, 1] } : { opacity: 1, scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 1.1, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M2 11a10 10 0 0 1 5-8.662M22 11a10 10 0 0 0-5-8.662"
        initial={false}
        style={pivot(12, 11)}
        animate={active && !reduced ? { opacity: [1, 0.3, 1], scale: [1, 1.04, 1] } : { opacity: 1, scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 1.1, delay: baseSec * 0.15, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 15. Megaphone — MegaphoneLu */
export function MegaphoneIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(8, 13)}
        animate={active && !reduced ? { rotate: -7, x: 0.8 } : { rotate: 0, x: 0 }}
        transition={easeOut}
      >
        <path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
        <path d="M8 6v8" />
      </motion.g>
      <path d="M6 14a12 12 0 0 0 2.4 7.2a2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" />
    </IconSvg>
  );
}

/* 16. BellOff — BellOffLu */
export function BellOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        animate={active ? { opacity: 0.72 } : { opacity: 1 }}
        transition={easeOut}
      >
        <path d="M10.268 21a2 2 0 0 0 3.464 0" />
        <path d="M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742" />
        <path d="M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 17. BellRing — BellRingLu */
export function BellRingIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(12, 2)}
        animate={active && !reduced ? { rotate: [0, 12, -9, 5, -2, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 1.45, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
        <motion.path
          d="M10.268 21a2 2 0 0 0 3.464 0"
          initial={false}
          animate={active && !reduced ? { x: [0, 0.8, -0.6, 0.2, 0] } : { x: 0 }}
          transition={reduced ? INSTANT : { duration: baseSec * 1.45, delay: baseSec * 0.08, ease: EASE_IN_OUT_CURVE }}
        />
      </motion.g>
      <motion.path
        d="M22 8c0-2.3-.8-4.3-2-6M4 2C2.8 3.7 2 5.7 2 8"
        initial={false}
        style={pivot(12, 8)}
        animate={active && !reduced ? { opacity: [1, 0.35, 1], scale: [1, 1.07, 1] } : { opacity: 1, scale: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 1.2, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 18. User — UserLu */
export function UserIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <motion.circle
        cx="12"
        cy="7"
        r="4"
        initial={false}
        animate={active && !reduced ? { y: -1.7 } : { y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 19. UserPlus — UserPlusLu */
export function UserPlusIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <motion.path
        d="M19 8v6m3-3h-6"
        initial={false}
        style={pivot(19, 11)}
        animate={active && !reduced ? { rotate: 90, scale: 1.05 } : { rotate: 0, scale: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 20. UserCheck — UserCheckLu */
export function UserCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <motion.path
        d="m16 11l2 2l4-4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 21. UserX — UserXLu: user steps back as X strokes draw crisply */
export function UserXIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: -1.9 } : { x: 0 }}
        transition={easeOut}
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
      </motion.g>
      <motion.path
        d="m17 8l5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 0.72, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="m22 8l-5 5"
        initial={false}
        animate={active && !reduced ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={
          reduced
            ? INSTANT
            : { duration: baseSec * 0.72, delay: baseSec * 0.14, ease: EASE_OUT_CURVE }
        }
      />
    </IconSvg>
  );
}

/* 22. Users — UsersLu */
export function UsersIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: 1.7 } : { x: 0 }}
        transition={easeOut}
      >
        <path d="M16 3.128a4 4 0 0 1 0 7.744" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      </motion.g>
    </IconSvg>
  );
}

/* 23. Contact — ContactLu */
export function ContactIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M16 2v2M8 2v2"
        initial={false}
        animate={active && !reduced ? { y: -1.3 } : { y: 0 }}
        transition={easeOut}
      />
      <path d="M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />
      <motion.circle
        cx="12"
        cy="10"
        r="3"
        initial={false}
        animate={active && !reduced ? { y: -1 } : { y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 24. Smile — FaceSlightlySmilingLu */
export function SmileIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <motion.path
        d="M15 10V9M9 10V9"
        initial={false}
        style={pivot(12, 9.5)}
        animate={active && !reduced ? { scaleY: [1, 0.2, 1] } : { scaleY: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_IN_OUT_CURVE }}
      />
      <motion.path
        d="M16.472 15a6 6 0 0 1-8.943 0"
        initial={false}
        style={pivot(12, 15)}
        animate={active && !reduced ? { y: -1, scaleX: 1.06 } : { y: 0, scaleX: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 25. ThumbsUp — ThumbsUpLu */
export function ThumbsUpIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M15 5.88L14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88M7 10v12"
        initial={false}
        style={pivot(7, 16)}
        animate={
          active && !reduced
            ? { rotate: -9, y: -0.8 }
            : { rotate: 0, y: 0 }
        }
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 26. ThumbsDown — ThumbsDownLu */
export function ThumbsDownIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M9 18.12L10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88M17 14V2"
        initial={false}
        style={pivot(17, 8)}
        animate={
          active && !reduced
            ? { rotate: 9, y: 0.8 }
            : { rotate: 0, y: 0 }
        }
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 27. Award — AwardLu */
export function AwardIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="m15.477 12.89l1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"
        initial={false}
        style={pivot(12, 13)}
        animate={active && !reduced ? { scaleY: 1.05 } : { scaleY: 1 }}
        transition={easeOut}
      />
      <motion.circle
        cx="12"
        cy="8"
        r="6"
        initial={false}
        style={pivot(12, 8)}
        animate={active && !reduced ? { y: -1.3, scale: 1.04 } : { y: 0, scale: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 28. Crown — CrownLu */
export function CrownIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.path
        d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"
        initial={false}
        style={pivot(12, 15)}
        animate={active && !reduced ? { y: -2.1, scale: 1.03 } : { y: 0, scale: 1 }}
        transition={easeOut}
      />
      <path d="M5 21h14" />
    </IconSvg>
  );
}

/* 29. LockOpen — LockOpenLu */
export function LockOpenIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <motion.path
        d="M7 11V7a5 5 0 0 1 9.9-1"
        initial={false}
        style={pivot(7, 11)}
        animate={active && !reduced ? { y: -1.6, rotate: -6 } : { y: 0, rotate: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 30. Key — KeyLu */
export function KeyIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(15.5, 7.5)}
        animate={active && !reduced ? { rotate: -18 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="m2 21l9.6-9.6m-4.1 4.1l2.3 2.3a1 1 0 0 1 0 1.4l-2.1 2.1a1 1 0 0 1-1.4 0L4 19" />
        <circle cx="15.5" cy="7.5" r="5.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 31. KeyRound — KeyRoundLu */
export function KeyRoundIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(16.5, 7.5)}
        animate={active && !reduced ? { rotate: -18 } : { rotate: 0 }}
        transition={easeInOut}
      >
        <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
        <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
      </motion.g>
    </IconSvg>
  );
}

/* 32. ShieldCheck — ShieldCheckLu */
export function ShieldCheckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scale: 1.03 } : { scale: 1 }}
        transition={easeOut}
      />
      <motion.path
        d="m9 12l2 2l4-4"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 33. ShieldAlert — ShieldExclamationPointLu */
export function ShieldAlertIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: [0, -0.7, 0.3, 0] } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 1.15, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12 8v4m0 4h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 34. Fingerprint — FingerprintPatternLu */
export function FingerprintIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M2 12a10 10 0 0 1 18-6M2 16h.01m19.79 0c.2-2 .131-5.354 0-6" />
      <motion.path
        d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2m2.31 12c.21-.66.45-1.32.57-2M9 6.8a6 6 0 0 1 9 5.2v2"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 1.25, ease: EASE_IN_OUT_CURVE }}
      />
      <motion.path
        d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4M14 13.12c0 2.38 0 6.38-1 8.88m4.29-.98c.12-.6.43-2.3.5-3.02"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={reduced ? INSTANT : { duration: baseSec * 1.25, delay: baseSec * 0.1, ease: EASE_IN_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 35. EyeOff — EyeOffLu */
export function EyeOffIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { scaleY: 0.9, opacity: 0.72 } : { scaleY: 1, opacity: 1 }}
        transition={easeOut}
      >
        <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575a1 1 0 0 1 0 .696a10.8 10.8 0 0 1-1.444 2.49m-6.41-.679a3 3 0 0 1-4.242-4.242" />
        <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151a1 1 0 0 1 0-.696a10.75 10.75 0 0 1 4.446-5.143" />
      </motion.g>
      <motion.path
        d="M2 2l20 20"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
        transition={quick}
      />
    </IconSvg>
  );
}

/* 36. Scan — ScanLu */
export function ScanIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path
        d="M3 7V5a2 2 0 0 1 2-2h2"
        initial={false}
        animate={active && !reduced ? { x: 0.8, y: 1.5 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M17 3h2a2 2 0 0 1 2 2v2"
        initial={false}
        animate={active && !reduced ? { x: -0.8, y: 1.5 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M21 17v2a2 2 0 0 1-2 2h-2"
        initial={false}
        animate={active && !reduced ? { x: -0.8, y: -1.5 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
      <motion.path
        d="M7 21H5a2 2 0 0 1-2-2v-2"
        initial={false}
        animate={active && !reduced ? { x: 0.8, y: -1.5 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 37. ShoppingCart — ShoppingCartLu */
export function ShoppingCartIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 1.4, 0], y: [0, -0.3, 0] } : { x: 0, y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 1.2, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="m2.05 2.05l1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" />
        <path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25" />
        <circle cx="18" cy="20" r="2" />
        <circle cx="8" cy="20" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 38. CreditCard — CreditCardLu */
export function CreditCardIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut, quick } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { y: -1.3, rotate: -2 } : { y: 0, rotate: 0 }}
        transition={easeOut}
      >
        <rect width="20" height="14" x="2" y="5" rx="2" />
        <path d="M2 10h20" />
        <motion.path
          d="M6 14h2"
          initial={false}
          animate={active && !reduced ? { x: 1.6 } : { x: 0 }}
          transition={quick}
        />
      </motion.g>
    </IconSvg>
  );
}

/* 39. Wallet — WalletLu: flap & clasp slide cleanly open */
export function WalletIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
      <motion.path
        d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"
        initial={false}
        animate={
          active && !reduced
            ? { x: -2.2, y: -1.1 }
            : { x: 0, y: 0 }
        }
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 40. Receipt — ReceiptLu */
export function ReceiptIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { y: 1.7 } : { y: 0 }}
        transition={easeOut}
      >
        <path d="M4 3a1 1 0 0 1 1-1a1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1a1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2a1 1 0 0 1-1-1z" />
        <path d="M12 17V7m4 1h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" />
      </motion.g>
    </IconSvg>
  );
}

/* 41. Tag — TagLu */
export function TagIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(7.5, 7.5)}
        animate={active && !reduced ? { rotate: [0, 12, -5, 0] } : { rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 1.35, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
        <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
      </motion.g>
    </IconSvg>
  );
}

/* 42. Percent — PercentLu */
export function PercentIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M19 5L5 19" />
      <motion.circle
        cx="6.5"
        cy="6.5"
        r="2.5"
        initial={false}
        animate={active && !reduced ? { x: 0.7, y: 1.3 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
      <motion.circle
        cx="17.5"
        cy="17.5"
        r="2.5"
        initial={false}
        animate={active && !reduced ? { x: -0.7, y: -1.3 } : { x: 0, y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 43. DollarSign — DollarSignLu */
export function DollarSignIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M12 3v18" />
      <motion.path
        d="M17 5H9.5a1 1 0 0 0 0 7h5a1 1 0 0 1 0 7H6"
        initial={false}
        animate={active && !reduced ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 44. Coins — CoinsLu */
export function CoinsIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M13.744 17.736a6 6 0 1 1-7.48-7.48" />
      <path d="m6.134 14.768l.866-.5l2 3.464" />
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: 0.5, y: -1.9 } : { x: 0, y: 0 }}
        transition={easeOut}
      >
        <circle cx="16" cy="8" r="6" />
        <path d="M15 6h1v4" />
      </motion.g>
    </IconSvg>
  );
}

/* 45. Package — PackageLu */
export function PackageIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { y: -1.3, scale: 1.03 } : { y: 0, scale: 1 }}
        transition={easeOut}
      >
        <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73zm1 .27V12" />
        <path d="M3.29 7L12 12l8.71-5M7.5 4.27l9 5.15" />
      </motion.g>
    </IconSvg>
  );
}

/* 46. Truck — TruckLu */
export function TruckIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={active && !reduced ? { x: [0, 1.6, 0] } : { x: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 1.25, ease: EASE_IN_OUT_CURVE }}
      >
        <motion.g
          initial={false}
          animate={active && !reduced ? { y: [0, 0.35, 0] } : { y: 0 }}
          transition={reduced ? INSTANT : { duration: baseSec * 0.9, ease: EASE_OUT_CURVE }}
        >
          <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2m10 0H9m10 0h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
        </motion.g>
        <circle cx="17" cy="18" r="2" />
        <circle cx="7" cy="18" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 47. Gift — GiftLu */
export function GiftIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />
      <path d="M12 7v14" />
      <motion.g
        initial={false}
        style={pivot(12, 7)}
        animate={active && !reduced ? { y: -2, rotate: -3 } : { y: 0, rotate: 0 }}
        transition={easeOut}
      >
        <rect width="18" height="4" x="3" y="7" rx="1" />
        <path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5a1 1 0 0 1 0 5" />
      </motion.g>
    </IconSvg>
  );
}

/* 48. Store — StoreLu */
export function StoreIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" />
      <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />
      <motion.path
        d="M21.774 10.31a1.12 1.12 0 0 0-1.549 0a2.5 2.5 0 0 1-3.451 0a1.12 1.12 0 0 0-1.548 0a2.5 2.5 0 0 1-3.452 0a1.12 1.12 0 0 0-1.549 0a2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"
        initial={false}
        animate={active && !reduced ? { y: 1.3 } : { y: 0 }}
        transition={easeOut}
      />
    </IconSvg>
  );
}

/* 49. Briefcase — BriefcaseLu: handle lifts up as case settles into grip */
export function BriefcaseIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.rect
        width="20"
        height="14"
        x="2"
        y="6"
        rx="2"
        initial={false}
        animate={active && !reduced ? { y: 1.6 } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
      <motion.path
        d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"
        initial={false}
        animate={active && !reduced ? { y: -2.4 } : { y: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec, ease: EASE_OUT_CURVE }}
      />
    </IconSvg>
  );
}

/* 50. Handshake — HandshakeLu */
export function HandshakeIcon({
  active = false,
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  duration = DEFAULT_DURATION,
  className,
}: AnimatedIconProps) {
  const { reduced, baseSec } = useMotionTokens(duration);
  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={active && !reduced ? { y: [0, 0.7, 0], rotate: [0, -3, 0] } : { y: 0, rotate: 0 }}
        transition={reduced ? INSTANT : { duration: baseSec * 1.15, ease: EASE_IN_OUT_CURVE }}
      >
        <path d="m11 17l2 2a1 1 0 1 0 3-3" />
        <path d="m14 14l2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
        <path d="m21 3l1 11h-2M3 3L2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8" />
      </motion.g>
    </IconSvg>
  );
}

export const ANIMATED_COMM_USERS_ITEMS: AnimatedCommUsersItem[] = [
  { id: "message-square", label: "Message square", componentName: "MessageSquareIcon", motionSpec: "Bubble lifts with subtle tail-pivot tilt", category: "Comm & Users", Icon: MessageSquareIcon },
  { id: "message-circle", label: "Message circle", componentName: "MessageCircleIcon", motionSpec: "Round bubble lifts from its tail corner", category: "Comm & Users", Icon: MessageCircleIcon },
  { id: "messages-square", label: "Messages square", componentName: "MessagesSquareIcon", motionSpec: "Front and back bubbles gently separate", category: "Comm & Users", Icon: MessagesSquareIcon },
  { id: "reply", label: "Reply", componentName: "ReplyIcon", motionSpec: "Arrow glides left and settles back", category: "Comm & Users", Icon: ReplyIcon },
  { id: "forward", label: "Forward", componentName: "ForwardIcon", motionSpec: "Arrow glides right and settles back", category: "Comm & Users", Icon: ForwardIcon },
  { id: "inbox", label: "Inbox", componentName: "InboxIcon", motionSpec: "Tray settles as divider dips softly", category: "Comm & Users", Icon: InboxIcon },
  { id: "phone", label: "Phone", componentName: "PhoneIcon", motionSpec: "Single damped handset ring tilt", category: "Comm & Users", Icon: PhoneIcon },
  { id: "phone-call", label: "Phone call", componentName: "PhoneCallIcon", motionSpec: "Handset tilts as signal arcs ripple", category: "Comm & Users", Icon: PhoneCallIcon },
  { id: "phone-off", label: "Phone off", componentName: "PhoneOffIcon", motionSpec: "Slash draws cleanly across dimmed handset", category: "Comm & Users", Icon: PhoneOffIcon },
  { id: "at-sign", label: "At sign", componentName: "AtSignIcon", motionSpec: "Outer tail rotates gently around center", category: "Comm & Users", Icon: AtSignIcon },
  { id: "hash", label: "Hash", componentName: "HashIcon", motionSpec: "Bars slide orthogonally into alignment", category: "Comm & Users", Icon: HashIcon },
  { id: "quote", label: "Quote", componentName: "QuoteIcon", motionSpec: "Marks lift slightly with causal stagger", category: "Comm & Users", Icon: QuoteIcon },
  { id: "rss", label: "RSS", componentName: "RssIcon", motionSpec: "Feed arcs pulse outward from anchor dot", category: "Comm & Users", Icon: RssIcon },
  { id: "podcast", label: "Podcast", componentName: "PodcastIcon", motionSpec: "Broadcast arcs ripple around fixed mic", category: "Comm & Users", Icon: PodcastIcon },
  { id: "megaphone", label: "Megaphone", componentName: "MegaphoneIcon", motionSpec: "Horn pivots upward from fixed grip", category: "Comm & Users", Icon: MegaphoneIcon },
  { id: "bell-off", label: "Bell off", componentName: "BellOffIcon", motionSpec: "Slash draws across dimmed bell silhouette", category: "Comm & Users", Icon: BellOffIcon },
  { id: "bell-ring", label: "Bell ring", componentName: "BellRingIcon", motionSpec: "Bell sways from crown with clapper lag", category: "Comm & Users", Icon: BellRingIcon },
  { id: "user", label: "User", componentName: "UserIcon", motionSpec: "Head nods gently above anchored shoulders", category: "Comm & Users", Icon: UserIcon },
  { id: "user-plus", label: "User plus", componentName: "UserPlusIcon", motionSpec: "Plus rotates one crisp quarter-turn detent", category: "Comm & Users", Icon: UserPlusIcon },
  { id: "user-check", label: "User check", componentName: "UserCheckIcon", motionSpec: "Checkmark draws left-to-right beside user", category: "Comm & Users", Icon: UserCheckIcon },
  { id: "user-x", label: "User X", componentName: "UserXIcon", motionSpec: "Cross rotates crisply with slight scale", category: "Comm & Users", Icon: UserXIcon },
  { id: "users", label: "Users", componentName: "UsersIcon", motionSpec: "Secondary silhouette peeks smoothly right", category: "Comm & Users", Icon: UsersIcon },
  { id: "contact", label: "Contact", componentName: "ContactIcon", motionSpec: "Rings lift as inner avatar nods", category: "Comm & Users", Icon: ContactIcon },
  { id: "smile", label: "Smile", componentName: "SmileIcon", motionSpec: "Eyes blink calmly as smile lifts", category: "Comm & Users", Icon: SmileIcon },
  { id: "thumbs-up", label: "Thumbs up", componentName: "ThumbsUpIcon", motionSpec: "Upward affirmative tilt from wrist pivot", category: "Comm & Users", Icon: ThumbsUpIcon },
  { id: "thumbs-down", label: "Thumbs down", componentName: "ThumbsDownIcon", motionSpec: "Downward tilt from wrist pivot", category: "Comm & Users", Icon: ThumbsDownIcon },
  { id: "award", label: "Award", componentName: "AwardIcon", motionSpec: "Medallion lifts while ribbons settle", category: "Comm & Users", Icon: AwardIcon },
  { id: "crown", label: "Crown", componentName: "CrownIcon", motionSpec: "Crown lifts above anchored base line", category: "Comm & Users", Icon: CrownIcon },
  { id: "lock-open", label: "Lock open", componentName: "LockOpenIcon", motionSpec: "Shackle rises and tilts further open", category: "Comm & Users", Icon: LockOpenIcon },
  { id: "key", label: "Key", componentName: "KeyIcon", motionSpec: "Key turns one smooth detent around bow", category: "Comm & Users", Icon: KeyIcon },
  { id: "key-round", label: "Key round", componentName: "KeyRoundIcon", motionSpec: "Round key turns cleanly around bow center", category: "Comm & Users", Icon: KeyRoundIcon },
  { id: "shield-check", label: "Shield check", componentName: "ShieldCheckIcon", motionSpec: "Checkmark draws inside firm shield", category: "Comm & Users", Icon: ShieldCheckIcon },
  { id: "shield-alert", label: "Shield alert", componentName: "ShieldAlertIcon", motionSpec: "Exclamation dips subtly inside shield", category: "Comm & Users", Icon: ShieldAlertIcon },
  { id: "fingerprint", label: "Fingerprint", componentName: "FingerprintIcon", motionSpec: "Ridges draw outward with subtle stagger", category: "Comm & Users", Icon: FingerprintIcon },
  { id: "eye-off", label: "Eye off", componentName: "EyeOffIcon", motionSpec: "Eye compresses as slash draws across", category: "Comm & Users", Icon: EyeOffIcon },
  { id: "scan", label: "Scan", componentName: "ScanIcon", motionSpec: "Corner brackets tighten inward to lock", category: "Comm & Users", Icon: ScanIcon },
  { id: "shopping-cart", label: "Shopping cart", componentName: "ShoppingCartIcon", motionSpec: "Cart glides forward smoothly and returns", category: "Comm & Users", Icon: ShoppingCartIcon },
  { id: "credit-card", label: "Credit card", componentName: "CreditCardIcon", motionSpec: "Card lifts with subtle tilt and stripe nudge", category: "Comm & Users", Icon: CreditCardIcon },
  { id: "wallet", label: "Wallet", componentName: "WalletIcon", motionSpec: "Clasp flap tucks inward cleanly", category: "Comm & Users", Icon: WalletIcon },
  { id: "receipt", label: "Receipt", componentName: "ReceiptIcon", motionSpec: "Receipt feeds downward slightly", category: "Comm & Users", Icon: ReceiptIcon },
  { id: "tag", label: "Tag", componentName: "TagIcon", motionSpec: "Tag swings once from punched hole pivot", category: "Comm & Users", Icon: TagIcon },
  { id: "percent", label: "Percent", componentName: "PercentIcon", motionSpec: "Rings slide inward along slash diagonal", category: "Comm & Users", Icon: PercentIcon },
  { id: "dollar-sign", label: "Dollar sign", componentName: "DollarSignIcon", motionSpec: "S-curve draws around fixed vertical bar", category: "Comm & Users", Icon: DollarSignIcon },
  { id: "coins", label: "Coins", componentName: "CoinsIcon", motionSpec: "Upper coin lifts gently off stack", category: "Comm & Users", Icon: CoinsIcon },
  { id: "package", label: "Package", componentName: "PackageIcon", motionSpec: "Isometric parcel lifts with subtle scale", category: "Comm & Users", Icon: PackageIcon },
  { id: "truck", label: "Truck", componentName: "TruckIcon", motionSpec: "Truck glides forward with cab dip", category: "Comm & Users", Icon: TruckIcon },
  { id: "gift", label: "Gift", componentName: "GiftIcon", motionSpec: "Lid and bow lift cleanly off base", category: "Comm & Users", Icon: GiftIcon },
  { id: "store", label: "Store", componentName: "StoreIcon", motionSpec: "Awning settles smoothly over storefront", category: "Comm & Users", Icon: StoreIcon },
  { id: "briefcase", label: "Briefcase", componentName: "BriefcaseIcon", motionSpec: "Handle lifts slightly above grounded case", category: "Comm & Users", Icon: BriefcaseIcon },
  { id: "handshake", label: "Handshake", componentName: "HandshakeIcon", motionSpec: "Single calm grip press and settle", category: "Comm & Users", Icon: HandshakeIcon },
];
