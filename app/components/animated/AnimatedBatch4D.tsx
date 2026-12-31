"use client";

import { motion } from "framer-motion";
import type { ComponentType } from "react";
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

void EASE_OUT_CURVE;
void EASE_IN_OUT_CURVE;
void INSTANT;

export interface AnimatedBatch4DItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: "Batch 4D";
  Icon: ComponentType<AnimatedIconProps>;
}

/* 1. Shirt — ShirtLu */
export function ShirtIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23" />
      </motion.g>
    </IconSvg>
  );
}

/* 2. ShoppingBasket — ShoppingBasketLu */
export function ShoppingBasketIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="m15 11l-1 9m5-9l-4-7M2 11h20M3.5 11l1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4M4.5 15.5h15M5 11l4-7m0 7l1 9" />
      </motion.g>
    </IconSvg>
  );
}

/* 3. ShoppingCartMinus — ShoppingCartMinusLu */
export function ShoppingCartMinusIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="M16 5h6M2.05 2.05l1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18M4.564 5H12" />
        <path d="M6.25 14h12.712a2 2 0 0 0 1.991-1.57l.514-3.113" />
        <circle cx="18" cy="20" r="2" />
        <circle cx="8" cy="20" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 4. ShoppingCartPlus — ShoppingCartPlusLu */
export function ShoppingCartPlusIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="M16 5h6m-3-3v6M2.05 2.05l1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18M4.564 5H12" />
        <path d="M6.25 14h12.712a2 2 0 0 0 1.991-1.57l.172-1.041" />
        <circle cx="18" cy="20" r="2" />
        <circle cx="8" cy="20" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 5. Shovel — ShovelLu */
export function ShovelIcon({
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
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? -12 : 0 }}
        transition={easeOut}
      >
        <path d="M21.56 4.56a1.5 1.5 0 0 1 0 2.122l-.47.47a3 3 0 0 1-4.212-.03a3 3 0 0 1 0-4.243l.44-.44a1.5 1.5 0 0 1 2.121 0zM3 22a1 1 0 0 1-1-1v-3.586a1 1 0 0 1 .293-.707l3.355-3.355a1.205 1.205 0 0 1 1.704 0l3.296 3.296a1.205 1.205 0 0 1 0 1.704l-3.355 3.355a1 1 0 0 1-.707.293zm6-7l7.879-7.878" />
      </motion.g>
    </IconSvg>
  );
}

/* 6. Shredder — ShredderLu */
export function ShredderIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M4 13V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5M10 22v-5m4 2v-2m4 3v-3M2 13h20M6 20v-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 7. Shrimp — ShrimpLu */
export function ShrimpIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M10 2a3.28 3.28 0 0 0 3.227 1.798l6.17-.561A1 1 0 1 1 19.614 8H8.5a6.44 6.44 0 0 0-5.63 9.75A6.5 6.5 0 0 0 8.5 21c1.38 0 2-.5 2.5-1" />
        <path d="M10 8a8.5 8.5 0 0 0 0 8" />
        <path d="M11 22c-.5-.5-1.12-1-2.5-1a1 1 0 0 1 0-5H12a7 7 0 0 0 7-7V8m-6 4h.01" />
        <path d="M8 16c-2 0-4.5-4-4-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 8. ShrimpOff — ShrimpOffLu */
export function ShrimpOffIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="M10 2a3.28 3.28 0 0 0 3.227 1.798l6.17-.561A1 1 0 1 1 19.614 8H13.5M11 20c-.5.5-1.12 1-2.5 1a1 1 0 0 1 0-5H12a7 7 0 0 0 3.283-.817" />
        <path d="M11 22c-.5-.5-1.12-1-2.5-1a6.5 6.5 0 0 1-5.63-3.25a6.44 6.44 0 0 1 5.236-9.744m9.934 4.534A7 7 0 0 0 19 9V8M2 2l20 20" />
        <path d="M8 16c-2 0-4.5-4-4-6m5.43-.67A8.5 8.5 0 0 0 10 16" />
      </motion.g>
    </IconSvg>
  );
}

/* 9. Shrub — ShrubLu */
export function ShrubIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="M12 22v-5.172a2 2 0 0 0-.586-1.414L9.5 13.5m5 1L12 17" />
        <path d="M17 8.8A6 6 0 0 1 13.8 20H10A6.5 6.5 0 0 1 7 8a5 5 0 0 1 10 0z" />
      </motion.g>
    </IconSvg>
  );
}

/* 10. Shuttlecock — ShuttlecockLu */
export function ShuttlecockIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="m12 18l-6-6l-2.796 2.796a1 1 0 0 0 6 6zm7-8l2.316.772a1 1 0 0 1 .684.949v2.535a1 1 0 0 1-.713.958L12 18m-8.796-3.204l6 6M6 12l2.786-9.287A1 1 0 0 1 9.744 2h2.535a1 1 0 0 1 .949.684L14 5" />
        <path d="m8 14l6-9h4a1 1 0 0 1 1 1v4l-9 6" />
      </motion.g>
    </IconSvg>
  );
}

/* 11. Sigma — SigmaLu */
export function SigmaIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2" />
      </motion.g>
    </IconSvg>
  );
}

/* 12. SignalLow — SignalLowLu */
export function SignalLowIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M2 20h.01M7 20v-4" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 13. Signal — SignalLu */
export function SignalIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M2 20h.01M7 20v-4m5 4v-8m5 8V8m5-4v16" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 14. SignalMedium — SignalMediumLu */
export function SignalMediumIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M2 20h.01M7 20v-4m5 4v-8" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 15. SignalZero — SignalZeroLu */
export function SignalZeroIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M2 20h.01" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 16. Signature — SignatureLu */
export function SignatureIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="m21 17l-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284M3 21h18" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 17. SignpostBig — SignpostBigLu */
export function SignpostBigIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M10 9H4L2 7l2-2h6m4 0h6l2 2l-2 2h-6m-4 13V4a2 2 0 1 1 4 0v18m-6 0h8" />
      </motion.g>
    </IconSvg>
  );
}

/* 18. Siren — SirenLu */
export function SirenIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M7 18v-6a5 5 0 1 1 10 0v6M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2zm16-9h1m-3.5-7.5L18 5M2 12h1m9-10v1M4.929 4.929l.707.707M12 12v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 19. SirenOff — SirenOffLu */
export function SirenOffIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="M12 12v6m0-16v1m.707 4.05a5 5 0 0 1 4.243 4.243M17 17v1H7a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2m1.5-13.5L18 5M2 12h1M2 2l20 20m-1-10h1" />
        <path d="M7 18v-6a5 5 0 0 1 1.464-3.536" />
      </motion.g>
    </IconSvg>
  );
}

/* 20. Skull — SkullLu */
export function SkullIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="m12.5 17l-.5-1l-.5 1z" />
        <path d="M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25a8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z" />
        <circle cx="15" cy="12" r="1" />
        <circle cx="9" cy="12" r="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 21. Slash — SlashLu */
export function SlashIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M22 2L2 22" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 22. Slice — SliceLu */
export function SliceIcon({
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
        style={pivot(12, 12)}
        animate={{ rotate: active && !reduced ? -12 : 0 }}
        transition={easeOut}
      >
        <path d="M11 16.586V19a1 1 0 0 1-1 1H2L18.37 3.63a1 1 0 1 1 3 3l-9.663 9.663a1 1 0 0 1-1.414 0L8 14" />
      </motion.g>
    </IconSvg>
  );
}

/* 23. SmartphoneCharging — SmartphoneChargingLu */
export function SmartphoneChargingIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M12.667 8L10 12h4l-2.667 4" />
        <rect width="12" height="20" x="6" y="2" rx="2" ry="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 24. Smartphone — SmartphoneLu */
export function SmartphoneIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <rect width="12" height="20" x="6" y="2" rx="2" ry="2" />
        <path d="M12 18h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 25. SmartphoneNfc — SmartphoneNfcLu */
export function SmartphoneNfcIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <rect width="7" height="12" x="2" y="6" rx="2" />
        <path d="M13 8.32a7.43 7.43 0 0 1 0 7.36m3.46-9.47a11.76 11.76 0 0 1 0 11.58M19.91 4.1a15.91 15.91 0 0 1 .01 15.8" />
      </motion.g>
    </IconSvg>
  );
}

/* 26. SmartphoneUserRound — SmartphoneUserRoundLu */
export function SmartphoneUserRoundIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M10 18h.01M21 22a4 4 0 0 0-8 0m-4 0H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4" />
        <circle cx="17" cy="15" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 27. SoapDispenserDroplet — SoapDispenserDropletLu */
export function SoapDispenserDropletIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M10.5 2v4M14 2H7a2 2 0 0 0-2 2m14.29 10.76A6.67 6.67 0 0 1 17 11a6.6 6.6 0 0 1-2.29 3.76c-1.15.92-1.71 2.04-1.71 3.19c0 2.22 1.8 4.05 4 4.05s4-1.83 4-4.05c0-1.16-.57-2.26-1.71-3.19M9.607 21H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h7V7a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
      </motion.g>
    </IconSvg>
  );
}

/* 28. Sofa — SofaLu */
export function SofaIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3" />
        <path d="M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0zm2 2v2m16-2v2M12 4v9" />
      </motion.g>
    </IconSvg>
  );
}

/* 29. SolarPanel — SolarPanelLu */
export function SolarPanelIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M11 2h2m1.28 12l-4.56 8M21 22l-1.558-4H4.558M3 10v2" />
        <path d="M6.245 15.04A2 2 0 0 1 8 14h12a1 1 0 0 1 .864 1.505l-3.11 5.457A2 2 0 0 1 16 22H4a1 1 0 0 1-.863-1.506zM7 2a4 4 0 0 1-4 4m5.66 1.66l1.41 1.41" />
      </motion.g>
    </IconSvg>
  );
}

/* 30. Soup — SoupLu */
export function SoupIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M11.248 3c.273.1.808.53.747 1.36c-.05.83-.938 1.2-.989 2.02c-.06.78.333 1.24.727 1.62m4.519-5c.268.1.794.53.745 1.36c-.06.83-.923 1.2-.993 2.02c-.05.78.338 1.24.725 1.62m2.771 4L22 6M4 12a1 1 0 0 0-.99 1.133A9 9 0 0 0 12 21a9 9 0 0 0 8.99-7.867A1 1 0 0 0 20 12zm2.252-9c.268.1.794.53.745 1.36c-.06.83-.923 1.2-.993 2.02c-.05.78.338 1.24.735 1.62M7 21h10" />
      </motion.g>
    </IconSvg>
  );
}

/* 31. Space — SpaceLu */
export function SpaceIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1" />
      </motion.g>
    </IconSvg>
  );
}

/* 32. Spade — SpadeLu */
export function SpadeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="M12 18v4M2 14.499a5.5 5.5 0 0 0 9.591 3.675a.6.6 0 0 1 .818.001A5.5 5.5 0 0 0 22 14.5c0-2.29-1.5-4-3-5.5l-5.492-5.312a2 2 0 0 0-3-.02L5 8.999c-1.5 1.5-3 3.2-3 5.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 33. Speech — SpeechLu */
export function SpeechIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M8.8 20v-4.1l1.9.2a2.3 2.3 0 0 0 2.164-2.1V8.3A5.37 5.37 0 0 0 2 8.25c0 2.8.656 3.054 1 4.55a5.8 5.8 0 0 1 .029 2.758L2 20m17.8-2.2a7.5 7.5 0 0 0 .003-10.603M17 15a3.5 3.5 0 0 0-.025-4.975" />
      </motion.g>
    </IconSvg>
  );
}

/* 34. SpellCheck2 — SpellCheck2Lu */
export function SpellCheck2Icon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="m6 16l6-12l6 12M8 12h8M4 21c1.1 0 1.1-1 2.3-1s1.1 1 2.3 1c1.1 0 1.1-1 2.3-1c1.1 0 1.1 1 2.3 1c1.1 0 1.1-1 2.3-1c1.1 0 1.1 1 2.3 1c1.1 0 1.1-1 2.3-1" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 35. SpellCheck — SpellCheckLu */
export function SpellCheckIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="m20 15l-5.5 5.5L12 18m-8-2l6-12l5.115 10.23M6 12h8" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 36. Spline — SplineLu */
export function SplineIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <circle cx="19" cy="5" r="2" />
      <circle cx="5" cy="19" r="2" />
      <motion.path d="M5 17A12 12 0 0 1 17 5" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 37. SplinePointer — SplinePointerLu */
export function SplinePointerIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033zM5 17A12 12 0 0 1 17 5" />
        <circle cx="19" cy="5" r="2" />
        <circle cx="5" cy="19" r="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 38. Spool — SpoolLu */
export function SpoolIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M17 13.44L4.442 17.082A2 2 0 0 0 4.982 21H19a2 2 0 0 0 .558-3.921l-1.115-.32A2 2 0 0 1 17 14.837V7.66" />
        <path d="m7 10.56l12.558-3.642A2 2 0 0 0 19.018 3H5a2 2 0 0 0-.558 3.921l1.115.32A2 2 0 0 1 7 9.163v7.178" />
      </motion.g>
    </IconSvg>
  );
}

/* 39. SportShoe — SportShoeLu */
export function SportShoeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 2 : 0 }}
        transition={easeOut}
      >
        <path d="m15 10.42l4.8-5.07M19 18h3M9.5 22L21.414 9.415A2 2 0 0 0 21.2 6.4l-5.61-4.208A1 1 0 0 0 14 3v2a2 2 0 0 1-1.394 1.906L8.677 8.053A1 1 0 0 0 8 9c-.155 6.393-2.082 9-4 9a2 2 0 0 0 0 4h14" />
      </motion.g>
    </IconSvg>
  );
}

/* 40. SprayCan — SprayCanLu */
export function SprayCanIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="m12 19l8-3M14 6h-2m6 2.172V5a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3.172M20 11l-8 3" />
        <path d="M20 20a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-9a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3zM4 10h.01M4 2h.01M4 6h.01M8 4h.01M8 8h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 41. Sprout — SproutLu */
export function SproutIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4a4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3M4 9a5 5 0 0 1 8 4a5 5 0 0 1-8-4m1 12h14" />
      </motion.g>
    </IconSvg>
  );
}

/* 42. SquareActivity — SquareActivityLu */
export function SquareActivityIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path d="M17 12h-2l-2 5l-2-10l-2 5H7" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 43. SquareArrowDownEnter — SquareArrowDownEnterLu */
export function SquareArrowDownEnterIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? 1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M12 3v10m4-10h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3" />
        <path d="m8 9l4 4l4-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 44. SquareArrowDownExit — SquareArrowDownExitLu */
export function SquareArrowDownExitIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? 1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M12 11v10m5.67 0H19a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h1.33" />
        <path d="m8 17l4 4l4-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 45. SquareArrowDownLeftExit — SquareArrowDownLeftExitLu */
export function SquareArrowDownLeftExitIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? -1.8 : 0, y: active && !reduced ? 1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M13 21h6a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6m0 10l9-9m-3 9H3v-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 46. SquareArrowDownLeft — SquareArrowDownLeftLu */
export function SquareArrowDownLeftIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? -1.8 : 0, y: active && !reduced ? 1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M15 15H9l6-6m-6 6V9" />
        <rect width="18" height="18" x="3" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 47. SquareArrowDown — SquareArrowDownLu */
export function SquareArrowDownIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? 1.8 : 0 }}
        transition={easeOut}
      >
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M12 8v8m-4-4l4 4l4-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 48. SquareArrowDownRightEnter — SquareArrowDownRightEnterLu */
export function SquareArrowDownRightEnterIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 1.8 : 0, y: active && !reduced ? 1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M13 7v6H7M4 4l9 9" />
        <path d="M8.67 3H19a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8.67" />
      </motion.g>
    </IconSvg>
  );
}

/* 49. SquareArrowDownRightExit — SquareArrowDownRightExitLu */
export function SquareArrowDownRightExitIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 1.8 : 0, y: active && !reduced ? 1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6m10 0l-9-9m9 3v6h-6" />
      </motion.g>
    </IconSvg>
  );
}

/* 50. SquareArrowDownRight — SquareArrowDownRightLu */
export function SquareArrowDownRightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 1.8 : 0, y: active && !reduced ? 1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M15 15L9 9m0 6h6V9" />
        <rect width="18" height="18" x="3" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 51. SquareArrowLeftEnter — SquareArrowLeftEnterLu */
export function SquareArrowLeftEnterIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="m15 8l-4 4l4 4m6-4H11" />
        <path d="M21 16v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3" />
      </motion.g>
    </IconSvg>
  );
}

/* 52. SquareArrowLeftExit — SquareArrowLeftExitLu */
export function SquareArrowLeftExitIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M13 12H3m0 5.67V19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v1.33" />
        <path d="m7 8l-4 4l4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 53. SquareArrowLeft — SquareArrowLeftLu */
export function SquareArrowLeftIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="m12 8l-4 4l4 4m4-4H8" />
      </motion.g>
    </IconSvg>
  );
}

/* 54. SquareArrowRightEnter — SquareArrowRightEnterLu */
export function SquareArrowRightEnterIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M3 12h10M3 8V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3" />
        <path d="m9 16l4-4l-4-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 55. SquareArrowRightExit — SquareArrowRightExitLu */
export function SquareArrowRightExitIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M11 12h10m-4 4l4-4l-4-4" />
        <path d="M21 6.33V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-1.33" />
      </motion.g>
    </IconSvg>
  );
}

/* 56. SquareArrowUpEnter — SquareArrowUpEnterLu */
export function SquareArrowUpEnterIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M12 21V11m4 4l-4-4l-4 4" />
        <path d="M8 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3" />
      </motion.g>
    </IconSvg>
  );
}

/* 57. SquareArrowUpExit — SquareArrowUpExitLu */
export function SquareArrowUpExitIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M12 13V3m4 4l-4-4l-4 4" />
        <path d="M6.33 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-1.33" />
      </motion.g>
    </IconSvg>
  );
}

/* 58. SquareArrowUpLeftEnter — SquareArrowUpLeftEnterLu */
export function SquareArrowUpLeftEnterIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? -1.8 : 0, y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M15.33 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10.33" />
        <path d="M17 11h-6v6m9 3l-9-9" />
      </motion.g>
    </IconSvg>
  );
}

/* 59. SquareArrowUpLeft — SquareArrowUpLeftLu */
export function SquareArrowUpLeftIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? -1.8 : 0, y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M15 15L9 9m0 6V9h6" />
        <rect width="18" height="18" x="3" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 60. SquareArrowUp — SquareArrowUpLu */
export function SquareArrowUpIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="m16 12l-4-4l-4 4m4 4V8" />
      </motion.g>
    </IconSvg>
  );
}

/* 61. SquareArrowUpRightEnter — SquareArrowUpRightEnterLu */
export function SquareArrowUpRightEnterIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 1.8 : 0, y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M13 17v-6H7" />
        <path d="M3 15.33V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8.67M4 20l9-9" />
      </motion.g>
    </IconSvg>
  );
}

/* 62. SquareArrowUpRightExit — SquareArrowUpRightExitLu */
export function SquareArrowUpRightExitIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 1.8 : 0, y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6m10 0l-9 9m3-9h6v6" />
      </motion.g>
    </IconSvg>
  );
}

/* 63. SquareArrowUpRight — SquareArrowUpRightLu */
export function SquareArrowUpRightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 1.8 : 0, y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M15 15V9H9m0 6l6-6" />
        <rect width="18" height="18" x="3" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 64. SquareAsterisk — SquareAsteriskLu */
export function SquareAsteriskIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M12 8v8m-3.5-2l7-4m-7 0l7 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 65. SquareAxisDashedHorizontal — SquareAxisDashedHorizontalLu */
export function SquareAxisDashedHorizontalIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M10 12H8m8 0h-2m7 4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3m18-8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v3m19 4h-2M4 12H2" />
      </motion.g>
    </IconSvg>
  );
}

/* 66. SquareAxisDashedVertical — SquareAxisDashedVerticalLu */
export function SquareAxisDashedVerticalIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M12 14v2m0 4v2m0-20v2m0 4v2m4-7h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3" />
      </motion.g>
    </IconSvg>
  );
}

/* 67. SquareAxisVertical — SquareAxisVerticalLu */
export function SquareAxisVerticalIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M12 2v20m4-19h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3" />
      </motion.g>
    </IconSvg>
  );
}

/* 68. SquareBookmark — SquareBookmarkLu */
export function SquareBookmarkIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M11 3v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834a.25.25 0 0 0 .406-.195V3" />
        <rect width="18" height="18" x="3" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 69. SquareBottomDashedScissors — SquareBottomDashedScissorsLu */
export function SquareBottomDashedScissorsIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M14 21h1m2-4l-2.18-2.18M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2M9 21h1m-.44-6.56L17 7M9.56 9.56L12 12" />
        <circle cx="8.5" cy="15.5" r="1.5" />
        <circle cx="8.5" cy="8.5" r="1.5" />
      </motion.g>
    </IconSvg>
  );
}

/* 70. SquareChartGantt — SquareChartGanttLu */
export function SquareChartGanttIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path d="M9 8h7m-8 4h6m-3 4h5" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 71. SquareCheckBig — SquareCheckBigLu */
export function SquareCheckBigIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
      <motion.path d="m9 11l3 3L22 4" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 72. SquareCheck — SquareCheckLu */
export function SquareCheckIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path d="m16 9l-5.5 5.5L8 12" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
    </IconSvg>
  );
}

/* 73. SquareChevronDown — SquareChevronDownLu */
export function SquareChevronDownIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? 1.8 : 0 }}
        transition={easeOut}
      >
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="m16 10l-4 4l-4-4" />
      </motion.g>
    </IconSvg>
  );
}

/* 74. SquareChevronRight — SquareChevronRightLu */
export function SquareChevronRightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 1.8 : 0 }}
        transition={easeOut}
      >
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="m10 8l4 4l-4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 75. SquareChevronUp — SquareChevronUpLu */
export function SquareChevronUpIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="m8 14l4-4l4 4" />
      </motion.g>
    </IconSvg>
  );
}

/* 76. SquareChevronsDown — SquareChevronsDownLu */
export function SquareChevronsDownIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? 1.8 : 0 }}
        transition={easeOut}
      >
        <path d="m9 14l3 3l3-3M9 8l3 3l3-3" />
        <rect width="18" height="18" x="3" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 77. SquareChevronsLeft — SquareChevronsLeftLu */
export function SquareChevronsLeftIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="m10 9l-3 3l3 3m6-6l-3 3l3 3" />
        <rect width="18" height="18" x="3" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 78. SquareChevronsRight — SquareChevronsRightLu */
export function SquareChevronsRightIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ x: active && !reduced ? 1.8 : 0 }}
        transition={easeOut}
      >
        <path d="m14 15l3-3l-3-3m-6 6l3-3l-3-3" />
        <rect width="18" height="18" x="3" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 79. SquareChevronsUp — SquareChevronsUpLu */
export function SquareChevronsUpIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className} overflow="visible">
      <motion.g
        initial={false}
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="m15 10l-3-3l-3 3m6 6l-3-3l-3 3" />
        <rect width="18" height="18" x="3" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 80. SquareCode — SquareCodeLu */
export function SquareCodeIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.path d="m10 9l-3 3l3 3m4 0l3-3l-3-3" initial={false} animate={{ pathLength: active && !reduced ? [0.25, 1] : 1 }} transition={easeInOut} />
      <rect width="18" height="18" x="3" y="3" rx="2" />
    </IconSvg>
  );
}

/* 81. SquareDashedBottomCode — SquareDashedBottomCodeLu */
export function SquareDashedBottomCodeIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M10 9.5L8 12l2 2.5m4 6.5h1M14 9.5l2 2.5l-2 2.5" />
        <path d="M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2M9 21h1" />
      </motion.g>
    </IconSvg>
  );
}

/* 82. SquareDashedBottom — SquareDashedBottomLu */
export function SquareDashedBottomIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2M9 21h1m4 0h1" />
      </motion.g>
    </IconSvg>
  );
}

/* 83. SquareDashedKanban — SquareDashedKanbanLu */
export function SquareDashedKanbanIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M8 7v7m4-7v4m4-4v9M5 3a2 2 0 0 0-2 2m6-2h1m4 0h1m4 0a2 2 0 0 1 2 2m0 4v1m0 4v1m0 4a2 2 0 0 1-2 2m-5 0h1m-6 0h1m-5 0a2 2 0 0 1-2-2m0-5v1m0-6v1" />
      </motion.g>
    </IconSvg>
  );
}

/* 84. SquareDashedMousePointer — SquareDashedMousePointerLu */
export function SquareDashedMousePointerIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033zM5 3a2 2 0 0 0-2 2m16-2a2 2 0 0 1 2 2M5 21a2 2 0 0 1-2-2M9 3h1M9 21h2m3-18h1M3 9v1m18-1v2M3 14v1" />
      </motion.g>
    </IconSvg>
  );
}

/* 85. SquareDashedPlus — SquareDashedPlusLu */
export function SquareDashedPlusIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="M5 3a2 2 0 0 0-2 2m16-2a2 2 0 0 1 2 2m0 14a2 2 0 0 1-2 2M5 21a2 2 0 0 1-2-2M9 3h1M9 21h1m4-18h1m-1 18h1M3 9v1m18-1v1M3 14v1m18-1v1M8 12h8m-4-4v8" />
      </motion.g>
    </IconSvg>
  );
}

/* 86. SquareDashedSearch — SquareDashedSearchLu */
export function SquareDashedSearchIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M14 3h1m4 0a2 2 0 0 1 2 2m0 16l-1.875-1.875M21 9v1M3 14v1m0-6v1m2 11a2 2 0 0 1-2-2M5 3a2 2 0 0 0-2 2m6 16h1M9 3h1" />
        <circle cx="17" cy="17" r="3" />
      </motion.g>
    </IconSvg>
  );
}

/* 87. SquareDashedText — SquareDashedTextLu */
export function SquareDashedTextIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M14 21h1M14 3h1m4 0a2 2 0 0 1 2 2m0 9v1m0 4a2 2 0 0 1-2 2m2-12v1M3 14v1m0-6v1m2 11a2 2 0 0 1-2-2M5 3a2 2 0 0 0-2 2m4 7h10M7 16h6M7 8h8M9 21h1M9 3h1" />
      </motion.g>
    </IconSvg>
  );
}

/* 88. SquareDashedXCorner — SquareDashedXCornerLu */
export function SquareDashedXCornerIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <path d="M14 3h1m1 13l5 5M19 3a2 2 0 0 1 2 2m0 11l-5 5m5-12v1M3 14v1m0-6v1m2 11a2 2 0 0 1-2-2M5 3a2 2 0 0 0-2 2m6 16h1M9 3h1" />
      </motion.g>
    </IconSvg>
  );
}

/* 89. SquareDashedX — SquareDashedXLu */
export function SquareDashedXIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="M14 21h1M14 3h1m4 0a2 2 0 0 1 2 2m0 9v1m0 4a2 2 0 0 1-2 2m2-12v1M3 14v1m0-6v1m2 11a2 2 0 0 1-2-2M5 3a2 2 0 0 0-2 2m6 10l6-6M9 21h1M9 3h1M9 9l6 6" />
      </motion.g>
    </IconSvg>
  );
}

/* 90. SquareDimensions — SquareDimensionsLu */
export function SquareDimensionsIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M12 7H7v5m5 5h5v-5" />
      </motion.g>
    </IconSvg>
  );
}

/* 91. SquareDivide — SquareDivideLu */
export function SquareDivideIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
        <path d="M8 12h8m-4 4zm0-8z" />
      </motion.g>
    </IconSvg>
  );
}

/* 92. SquareDot — SquareDotLu */
export function SquareDotIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <circle cx="12" cy="12" r="1" />
      </motion.g>
    </IconSvg>
  );
}

/* 93. SquareEqual — SquareEqualLu */
export function SquareEqualIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M7 10h10M7 14h10" />
      </motion.g>
    </IconSvg>
  );
}

/* 94. SquareExclamationPoint — SquareExclamationPointLu */
export function SquareExclamationPointIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M12 8v4m0 4h.01" />
      </motion.g>
    </IconSvg>
  );
}

/* 95. SquareKanban — SquareKanbanLu */
export function SquareKanbanIcon({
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
        animate={{ y: active && !reduced ? -1.8 : 0 }}
        transition={easeOut}
      >
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M8 7v7m4-7v4m4-4v9" />
      </motion.g>
    </IconSvg>
  );
}

/* 96. SquareKanbanPlus — SquareKanbanPlusLu */
export function SquareKanbanPlusIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="M12 7v4m.354 10H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7.354M15 18h6M16 7v4.536M18 21v-6M8 7v7" />
      </motion.g>
    </IconSvg>
  );
}

/* 97. SquareLetterA — SquareLetterALu */
export function SquareLetterAIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="m8 16l3.453-7.648a.6.6 0 0 1 1.094 0L16 16m-1-2H9" />
        <rect width="18" height="18" x="3" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 98. SquareLetterB — SquareLetterBLu */
export function SquareLetterBIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="M9 12h4.846a2.24 2.24 0 0 1 1.523.586a2 2 0 0 1 .001 2.828a2.24 2.24 0 0 1-1.524.586H9.5a.5.5 0 0 1-.5-.5v-7a.5.5 0 0 1 .5-.5H13a2 2 0 0 1 0 4" />
        <rect width="18" height="18" x="3" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 99. SquareLetterC — SquareLetterCLu */
export function SquareLetterCIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="M15 9.354a4 4 0 1 0 0 5.292" />
        <rect width="18" height="18" x="3" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

/* 100. SquareLetterD — SquareLetterDLu */
export function SquareLetterDIcon({
  active = false,
  size = 28,
  strokeWidth = 1.75,
  duration = DEFAULT_DURATION_MS,
  className,
}: AnimatedIconProps) {
  const { reduced, easeInOut } = useMotionTokens(duration);

  return (
    <IconSvg size={size} strokeWidth={strokeWidth} className={className}>
      <motion.g
        initial={false}
        style={pivot(12, 12)}
        animate={{ scale: active && !reduced ? [1, 1.07, 1] : 1 }}
        transition={easeInOut}
      >
        <path d="M12 8a4 4 0 0 1 0 8H9.412A.41.41 0 0 1 9 15.588V8.412A.41.41 0 0 1 9.412 8z" />
        <rect width="18" height="18" x="3" y="3" rx="2" />
      </motion.g>
    </IconSvg>
  );
}

export const ANIMATED_BATCH_4D_ITEMS: AnimatedBatch4DItem[] = [
  {
    id: "shirt",
    label: "Shirt",
    componentName: "ShirtIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4D",
    Icon: ShirtIcon,
  },
  {
    id: "shopping-basket",
    label: "Shopping Basket",
    componentName: "ShoppingBasketIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4D",
    Icon: ShoppingBasketIcon,
  },
  {
    id: "shopping-cart-minus",
    label: "Shopping Cart Minus",
    componentName: "ShoppingCartMinusIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4D",
    Icon: ShoppingCartMinusIcon,
  },
  {
    id: "shopping-cart-plus",
    label: "Shopping Cart Plus",
    componentName: "ShoppingCartPlusIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4D",
    Icon: ShoppingCartPlusIcon,
  },
  {
    id: "shovel",
    label: "Shovel",
    componentName: "ShovelIcon",
    motionSpec: "Unified tilt -12° around center pivot",
    category: "Batch 4D",
    Icon: ShovelIcon,
  },
  {
    id: "shredder",
    label: "Shredder",
    componentName: "ShredderIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4D",
    Icon: ShredderIcon,
  },
  {
    id: "shrimp",
    label: "Shrimp",
    componentName: "ShrimpIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4D",
    Icon: ShrimpIcon,
  },
  {
    id: "shrimp-off",
    label: "Shrimp Off",
    componentName: "ShrimpOffIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4D",
    Icon: ShrimpOffIcon,
  },
  {
    id: "shrub",
    label: "Shrub",
    componentName: "ShrubIcon",
    motionSpec: "Restrained cohesive pulse 1.07× around center",
    category: "Batch 4D",
    Icon: ShrubIcon,
  },
  {
    id: "shuttlecock",
    label: "Shuttlecock",
    componentName: "ShuttlecockIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4D",
    Icon: ShuttlecockIcon,
  },
  {
    id: "sigma",
    label: "Sigma",
    componentName: "SigmaIcon",
    motionSpec: "Restrained cohesive pulse 1.07× around center",
    category: "Batch 4D",
    Icon: SigmaIcon,
  },
  {
    id: "signal-low",
    label: "Signal Low",
    componentName: "SignalLowIcon",
    motionSpec: "Strokes draw cleanly in place with pathLength",
    category: "Batch 4D",
    Icon: SignalLowIcon,
  },
  {
    id: "signal",
    label: "Signal",
    componentName: "SignalIcon",
    motionSpec: "Strokes draw cleanly in place with pathLength",
    category: "Batch 4D",
    Icon: SignalIcon,
  },
  {
    id: "signal-medium",
    label: "Signal Medium",
    componentName: "SignalMediumIcon",
    motionSpec: "Strokes draw cleanly in place with pathLength",
    category: "Batch 4D",
    Icon: SignalMediumIcon,
  },
  {
    id: "signal-zero",
    label: "Signal Zero",
    componentName: "SignalZeroIcon",
    motionSpec: "Strokes draw cleanly in place with pathLength",
    category: "Batch 4D",
    Icon: SignalZeroIcon,
  },
  {
    id: "signature",
    label: "Signature",
    componentName: "SignatureIcon",
    motionSpec: "Strokes draw cleanly in place with pathLength",
    category: "Batch 4D",
    Icon: SignatureIcon,
  },
  {
    id: "signpost-big",
    label: "Signpost Big",
    componentName: "SignpostBigIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4D",
    Icon: SignpostBigIcon,
  },
  {
    id: "siren",
    label: "Siren",
    componentName: "SirenIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4D",
    Icon: SirenIcon,
  },
  {
    id: "siren-off",
    label: "Siren Off",
    componentName: "SirenOffIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4D",
    Icon: SirenOffIcon,
  },
  {
    id: "skull",
    label: "Skull",
    componentName: "SkullIcon",
    motionSpec: "Restrained cohesive pulse 1.07× around center",
    category: "Batch 4D",
    Icon: SkullIcon,
  },
  {
    id: "slash",
    label: "Slash",
    componentName: "SlashIcon",
    motionSpec: "Strokes draw cleanly in place with pathLength",
    category: "Batch 4D",
    Icon: SlashIcon,
  },
  {
    id: "slice",
    label: "Slice",
    componentName: "SliceIcon",
    motionSpec: "Unified tilt -12° around center pivot",
    category: "Batch 4D",
    Icon: SliceIcon,
  },
  {
    id: "smartphone-charging",
    label: "Smartphone Charging",
    componentName: "SmartphoneChargingIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4D",
    Icon: SmartphoneChargingIcon,
  },
  {
    id: "smartphone",
    label: "Smartphone",
    componentName: "SmartphoneIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4D",
    Icon: SmartphoneIcon,
  },
  {
    id: "smartphone-nfc",
    label: "Smartphone Nfc",
    componentName: "SmartphoneNfcIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4D",
    Icon: SmartphoneNfcIcon,
  },
  {
    id: "smartphone-user-round",
    label: "Smartphone User Round",
    componentName: "SmartphoneUserRoundIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4D",
    Icon: SmartphoneUserRoundIcon,
  },
  {
    id: "soap-dispenser-droplet",
    label: "Soap Dispenser Droplet",
    componentName: "SoapDispenserDropletIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4D",
    Icon: SoapDispenserDropletIcon,
  },
  {
    id: "sofa",
    label: "Sofa",
    componentName: "SofaIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4D",
    Icon: SofaIcon,
  },
  {
    id: "solar-panel",
    label: "Solar Panel",
    componentName: "SolarPanelIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4D",
    Icon: SolarPanelIcon,
  },
  {
    id: "soup",
    label: "Soup",
    componentName: "SoupIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4D",
    Icon: SoupIcon,
  },
  {
    id: "space",
    label: "Space",
    componentName: "SpaceIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4D",
    Icon: SpaceIcon,
  },
  {
    id: "spade",
    label: "Spade",
    componentName: "SpadeIcon",
    motionSpec: "Restrained cohesive pulse 1.07× around center",
    category: "Batch 4D",
    Icon: SpadeIcon,
  },
  {
    id: "speech",
    label: "Speech",
    componentName: "SpeechIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4D",
    Icon: SpeechIcon,
  },
  {
    id: "spell-check2",
    label: "Spell Check 2",
    componentName: "SpellCheck2Icon",
    motionSpec: "Strokes draw cleanly in place with pathLength",
    category: "Batch 4D",
    Icon: SpellCheck2Icon,
  },
  {
    id: "spell-check",
    label: "Spell Check",
    componentName: "SpellCheckIcon",
    motionSpec: "Strokes draw cleanly in place with pathLength",
    category: "Batch 4D",
    Icon: SpellCheckIcon,
  },
  {
    id: "spline",
    label: "Spline",
    componentName: "SplineIcon",
    motionSpec: "Strokes draw cleanly in place with pathLength",
    category: "Batch 4D",
    Icon: SplineIcon,
  },
  {
    id: "spline-pointer",
    label: "Spline Pointer",
    componentName: "SplinePointerIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4D",
    Icon: SplinePointerIcon,
  },
  {
    id: "spool",
    label: "Spool",
    componentName: "SpoolIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4D",
    Icon: SpoolIcon,
  },
  {
    id: "sport-shoe",
    label: "Sport Shoe",
    componentName: "SportShoeIcon",
    motionSpec: "Smooth horizontal glide +2.0px",
    category: "Batch 4D",
    Icon: SportShoeIcon,
  },
  {
    id: "spray-can",
    label: "Spray Can",
    componentName: "SprayCanIcon",
    motionSpec: "Cohesive lift -1.8px with crisp settle",
    category: "Batch 4D",
    Icon: SprayCanIcon,
  },
  {
    id: "sprout",
    label: "Sprout",
    componentName: "SproutIcon",
    motionSpec: "Restrained cohesive pulse 1.07× around center",
    category: "Batch 4D",
    Icon: SproutIcon,
  },
  {
    id: "square-activity",
    label: "Square Activity",
    componentName: "SquareActivityIcon",
    motionSpec: "Strokes draw cleanly in place with pathLength",
    category: "Batch 4D",
    Icon: SquareActivityIcon,
  },
  {
    id: "square-arrow-down-enter",
    label: "Square Arrow Down Enter",
    componentName: "SquareArrowDownEnterIcon",
    motionSpec: "Cohesive glide (0px, +1.8px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareArrowDownEnterIcon,
  },
  {
    id: "square-arrow-down-exit",
    label: "Square Arrow Down Exit",
    componentName: "SquareArrowDownExitIcon",
    motionSpec: "Cohesive glide (0px, +1.8px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareArrowDownExitIcon,
  },
  {
    id: "square-arrow-down-left-exit",
    label: "Square Arrow Down Left Exit",
    componentName: "SquareArrowDownLeftExitIcon",
    motionSpec: "Cohesive glide (-1.8px, +1.8px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareArrowDownLeftExitIcon,
  },
  {
    id: "square-arrow-down-left",
    label: "Square Arrow Down Left",
    componentName: "SquareArrowDownLeftIcon",
    motionSpec: "Cohesive glide (-1.8px, +1.8px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareArrowDownLeftIcon,
  },
  {
    id: "square-arrow-down",
    label: "Square Arrow Down",
    componentName: "SquareArrowDownIcon",
    motionSpec: "Cohesive glide (0px, +1.8px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareArrowDownIcon,
  },
  {
    id: "square-arrow-down-right-enter",
    label: "Square Arrow Down Right Enter",
    componentName: "SquareArrowDownRightEnterIcon",
    motionSpec: "Cohesive glide (+1.8px, +1.8px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareArrowDownRightEnterIcon,
  },
  {
    id: "square-arrow-down-right-exit",
    label: "Square Arrow Down Right Exit",
    componentName: "SquareArrowDownRightExitIcon",
    motionSpec: "Cohesive glide (+1.8px, +1.8px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareArrowDownRightExitIcon,
  },
  {
    id: "square-arrow-down-right",
    label: "Square Arrow Down Right",
    componentName: "SquareArrowDownRightIcon",
    motionSpec: "Cohesive glide (+1.8px, +1.8px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareArrowDownRightIcon,
  },
  {
    id: "square-arrow-left-enter",
    label: "Square Arrow Left Enter",
    componentName: "SquareArrowLeftEnterIcon",
    motionSpec: "Cohesive glide (-1.8px, 0px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareArrowLeftEnterIcon,
  },
  {
    id: "square-arrow-left-exit",
    label: "Square Arrow Left Exit",
    componentName: "SquareArrowLeftExitIcon",
    motionSpec: "Cohesive glide (-1.8px, 0px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareArrowLeftExitIcon,
  },
  {
    id: "square-arrow-left",
    label: "Square Arrow Left",
    componentName: "SquareArrowLeftIcon",
    motionSpec: "Cohesive glide (-1.8px, 0px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareArrowLeftIcon,
  },
  {
    id: "square-arrow-right-enter",
    label: "Square Arrow Right Enter",
    componentName: "SquareArrowRightEnterIcon",
    motionSpec: "Cohesive glide (+1.8px, 0px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareArrowRightEnterIcon,
  },
  {
    id: "square-arrow-right-exit",
    label: "Square Arrow Right Exit",
    componentName: "SquareArrowRightExitIcon",
    motionSpec: "Cohesive glide (+1.8px, 0px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareArrowRightExitIcon,
  },
  {
    id: "square-arrow-up-enter",
    label: "Square Arrow Up Enter",
    componentName: "SquareArrowUpEnterIcon",
    motionSpec: "Cohesive glide (0px, -1.8px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareArrowUpEnterIcon,
  },
  {
    id: "square-arrow-up-exit",
    label: "Square Arrow Up Exit",
    componentName: "SquareArrowUpExitIcon",
    motionSpec: "Cohesive glide (0px, -1.8px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareArrowUpExitIcon,
  },
  {
    id: "square-arrow-up-left-enter",
    label: "Square Arrow Up Left Enter",
    componentName: "SquareArrowUpLeftEnterIcon",
    motionSpec: "Cohesive glide (-1.8px, -1.8px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareArrowUpLeftEnterIcon,
  },
  {
    id: "square-arrow-up-left",
    label: "Square Arrow Up Left",
    componentName: "SquareArrowUpLeftIcon",
    motionSpec: "Cohesive glide (-1.8px, -1.8px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareArrowUpLeftIcon,
  },
  {
    id: "square-arrow-up",
    label: "Square Arrow Up",
    componentName: "SquareArrowUpIcon",
    motionSpec: "Cohesive glide (0px, -1.8px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareArrowUpIcon,
  },
  {
    id: "square-arrow-up-right-enter",
    label: "Square Arrow Up Right Enter",
    componentName: "SquareArrowUpRightEnterIcon",
    motionSpec: "Cohesive glide (+1.8px, -1.8px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareArrowUpRightEnterIcon,
  },
  {
    id: "square-arrow-up-right-exit",
    label: "Square Arrow Up Right Exit",
    componentName: "SquareArrowUpRightExitIcon",
    motionSpec: "Cohesive glide (+1.8px, -1.8px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareArrowUpRightExitIcon,
  },
  {
    id: "square-arrow-up-right",
    label: "Square Arrow Up Right",
    componentName: "SquareArrowUpRightIcon",
    motionSpec: "Cohesive glide (+1.8px, -1.8px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareArrowUpRightIcon,
  },
  {
    id: "square-asterisk",
    label: "Square Asterisk",
    componentName: "SquareAsteriskIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareAsteriskIcon,
  },
  {
    id: "square-axis-dashed-horizontal",
    label: "Square Axis Dashed Horizontal",
    componentName: "SquareAxisDashedHorizontalIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareAxisDashedHorizontalIcon,
  },
  {
    id: "square-axis-dashed-vertical",
    label: "Square Axis Dashed Vertical",
    componentName: "SquareAxisDashedVerticalIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareAxisDashedVerticalIcon,
  },
  {
    id: "square-axis-vertical",
    label: "Square Axis Vertical",
    componentName: "SquareAxisVerticalIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareAxisVerticalIcon,
  },
  {
    id: "square-bookmark",
    label: "Square Bookmark",
    componentName: "SquareBookmarkIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareBookmarkIcon,
  },
  {
    id: "square-bottom-dashed-scissors",
    label: "Square Bottom Dashed Scissors",
    componentName: "SquareBottomDashedScissorsIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareBottomDashedScissorsIcon,
  },
  {
    id: "square-chart-gantt",
    label: "Square Chart Gantt",
    componentName: "SquareChartGanttIcon",
    motionSpec: "Strokes draw cleanly in place with pathLength",
    category: "Batch 4D",
    Icon: SquareChartGanttIcon,
  },
  {
    id: "square-check-big",
    label: "Square Check Big",
    componentName: "SquareCheckBigIcon",
    motionSpec: "Strokes draw cleanly in place with pathLength",
    category: "Batch 4D",
    Icon: SquareCheckBigIcon,
  },
  {
    id: "square-check",
    label: "Square Check",
    componentName: "SquareCheckIcon",
    motionSpec: "Strokes draw cleanly in place with pathLength",
    category: "Batch 4D",
    Icon: SquareCheckIcon,
  },
  {
    id: "square-chevron-down",
    label: "Square Chevron Down",
    componentName: "SquareChevronDownIcon",
    motionSpec: "Cohesive glide (0px, +1.8px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareChevronDownIcon,
  },
  {
    id: "square-chevron-right",
    label: "Square Chevron Right",
    componentName: "SquareChevronRightIcon",
    motionSpec: "Cohesive glide (+1.8px, 0px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareChevronRightIcon,
  },
  {
    id: "square-chevron-up",
    label: "Square Chevron Up",
    componentName: "SquareChevronUpIcon",
    motionSpec: "Cohesive glide (0px, -1.8px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareChevronUpIcon,
  },
  {
    id: "square-chevrons-down",
    label: "Square Chevrons Down",
    componentName: "SquareChevronsDownIcon",
    motionSpec: "Cohesive glide (0px, +1.8px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareChevronsDownIcon,
  },
  {
    id: "square-chevrons-left",
    label: "Square Chevrons Left",
    componentName: "SquareChevronsLeftIcon",
    motionSpec: "Cohesive glide (-1.8px, 0px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareChevronsLeftIcon,
  },
  {
    id: "square-chevrons-right",
    label: "Square Chevrons Right",
    componentName: "SquareChevronsRightIcon",
    motionSpec: "Cohesive glide (+1.8px, 0px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareChevronsRightIcon,
  },
  {
    id: "square-chevrons-up",
    label: "Square Chevrons Up",
    componentName: "SquareChevronsUpIcon",
    motionSpec: "Cohesive glide (0px, -1.8px) along arrow vector",
    category: "Batch 4D",
    Icon: SquareChevronsUpIcon,
  },
  {
    id: "square-code",
    label: "Square Code",
    componentName: "SquareCodeIcon",
    motionSpec: "Strokes draw cleanly in place with pathLength",
    category: "Batch 4D",
    Icon: SquareCodeIcon,
  },
  {
    id: "square-dashed-bottom-code",
    label: "Square Dashed Bottom Code",
    componentName: "SquareDashedBottomCodeIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareDashedBottomCodeIcon,
  },
  {
    id: "square-dashed-bottom",
    label: "Square Dashed Bottom",
    componentName: "SquareDashedBottomIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareDashedBottomIcon,
  },
  {
    id: "square-dashed-kanban",
    label: "Square Dashed Kanban",
    componentName: "SquareDashedKanbanIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareDashedKanbanIcon,
  },
  {
    id: "square-dashed-mouse-pointer",
    label: "Square Dashed Mouse Pointer",
    componentName: "SquareDashedMousePointerIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareDashedMousePointerIcon,
  },
  {
    id: "square-dashed-plus",
    label: "Square Dashed Plus",
    componentName: "SquareDashedPlusIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareDashedPlusIcon,
  },
  {
    id: "square-dashed-search",
    label: "Square Dashed Search",
    componentName: "SquareDashedSearchIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareDashedSearchIcon,
  },
  {
    id: "square-dashed-text",
    label: "Square Dashed Text",
    componentName: "SquareDashedTextIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareDashedTextIcon,
  },
  {
    id: "square-dashed-x-corner",
    label: "Square Dashed X Corner",
    componentName: "SquareDashedXCornerIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareDashedXCornerIcon,
  },
  {
    id: "square-dashed-x",
    label: "Square Dashed X",
    componentName: "SquareDashedXIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareDashedXIcon,
  },
  {
    id: "square-dimensions",
    label: "Square Dimensions",
    componentName: "SquareDimensionsIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareDimensionsIcon,
  },
  {
    id: "square-divide",
    label: "Square Divide",
    componentName: "SquareDivideIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareDivideIcon,
  },
  {
    id: "square-dot",
    label: "Square Dot",
    componentName: "SquareDotIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareDotIcon,
  },
  {
    id: "square-equal",
    label: "Square Equal",
    componentName: "SquareEqualIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareEqualIcon,
  },
  {
    id: "square-exclamation-point",
    label: "Square Exclamation Point",
    componentName: "SquareExclamationPointIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareExclamationPointIcon,
  },
  {
    id: "square-kanban",
    label: "Square Kanban",
    componentName: "SquareKanbanIcon",
    motionSpec: "Safe cohesive lift -1.8px (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareKanbanIcon,
  },
  {
    id: "square-kanban-plus",
    label: "Square Kanban Plus",
    componentName: "SquareKanbanPlusIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareKanbanPlusIcon,
  },
  {
    id: "square-letter-a",
    label: "Square Letter A",
    componentName: "SquareLetterAIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareLetterAIcon,
  },
  {
    id: "square-letter-b",
    label: "Square Letter B",
    componentName: "SquareLetterBIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareLetterBIcon,
  },
  {
    id: "square-letter-c",
    label: "Square Letter C",
    componentName: "SquareLetterCIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareLetterCIcon,
  },
  {
    id: "square-letter-d",
    label: "Square Letter D",
    componentName: "SquareLetterDIcon",
    motionSpec: "Safe cohesive pulse 1.07× around center (no badge rotation)",
    category: "Batch 4D",
    Icon: SquareLetterDIcon,
  },
];
