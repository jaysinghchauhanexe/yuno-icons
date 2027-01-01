"use client";

import { motion } from "framer-motion";
import { type ComponentType } from "react";
import {
  DEFAULT_DURATION_MS,
  INSTANT,
  pivot,
  useMotionTokens,
  type AnimatedIconProps,
} from "../AnimatedIcons";

/* 1. BrandFacebook — BrandFacebookIcon */
export function BrandFacebookIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M7 10v4h3v7h4v-7h3l1 -4h-4V8a1 1 0 0 1 1 -1h3V3h-3a5 5 0 0 0 -5 5v2z" animate={active ? { pathLength: [0.2, 1], y: [0, -0.8, 0] } : { pathLength: 1, y: 0 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 2. BrandGithub — BrandGithubIcon */
export function BrandGithubIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M9 19c-4.3 1.4 -4.3 -2.5 -6 -3" style={pivot(9, 19)} animate={active ? { rotate: [0, -14, 10, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
      <motion.path initial={false} d="M15 21v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0 -.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2V21" animate={active ? { pathLength: [0.25, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.95 }} />
    </svg>
  );
}

/* 3. BrandGitlab — BrandGitlabIcon */
export function BrandGitlabIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M21 14l-9 7l-9 -7L6 3l3 7h6l3 -7z" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec }} />
    </svg>
  );
}

/* 4. BrandInstagram — BrandInstagramIcon */
export function BrandInstagramIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4H7a4 4 0 0 1 -4 -4z" />
      <motion.path initial={false} d="M8.5 12a3.5 3.5 0 1 0 7 0a3.5 3.5 0 0 0 -7 0" style={pivot(12, 12)} animate={active ? { scale: [1, 1.14, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }} />
      <motion.path initial={false} d="M17 7v.01" style={pivot(17, 7)} animate={active ? { scale: [1, 1.45, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.6, delay: baseSec * 0.14 }} />
    </svg>
  );
}

/* 5. BrandTwitter — BrandTwitterIcon */
export function BrandTwitterIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M22 4.01c-1 .49 -1.98 .689 -3 .99c-1.121 -1.265 -2.783 -1.335 -4.38 -.737S11.977 6.323 12 8v1c-3.245 .083 -6.135 -1.395 -8 -4c0 0 -4.182 7.433 4 11c-1.872 1.247 -3.739 2.088 -6 2c3.308 1.803 6.913 2.423 10.034 1.517c3.58 -1.04 6.522 -3.723 7.651 -7.742a13.8 13.8 0 0 0 .497 -3.753c0 -.249 1.51 -2.772 1.818 -4.013z" style={pivot(12, 12)} animate={active ? { y: [0, -1.6, 0], rotate: [0, -6, 0] } : { y: 0, rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 6. BrandX — BrandXIcon */
export function BrandXIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M4 4l11.733 16H20L8.267 4z" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.8 }} />
      <motion.path initial={false} d="M4 20l6.768 -6.768" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.6, delay: baseSec * 0.14 }} />
      <motion.path initial={false} d="M13.228 10.772L20 4" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.6, delay: baseSec * 0.2 }} />
    </svg>
  );
}

/* 7. BrandYoutube — BrandYoutubeIcon */
export function BrandYoutubeIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M2 8a4 4 0 0 1 4 -4h12a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4H6a4 4 0 0 1 -4 -4z" />
      <motion.path initial={false} d="M10 9l5 3l-5 3z" style={pivot(12, 12)} animate={active ? { x: [0, 0.9, 0], scale: [1, 1.12, 1] } : { x: 0, scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.8 }} />
    </svg>
  );
}

/* 8. BrandLinkedin — BrandLinkedinIcon */
export function BrandLinkedinIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4H7a4 4 0 0 1 -4 -4z" />
      <motion.path initial={false} d="M8 8v.01" style={pivot(8, 8)} animate={active ? { scale: [1, 1.4, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.5 }} />
      <motion.path initial={false} d="M8 11v5" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.65, delay: baseSec * 0.08 }} />
      <motion.path initial={false} d="M12 16v-5" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.65, delay: baseSec * 0.14 }} />
      <motion.path initial={false} d="M16 16v-3a2 2 0 1 0 -4 0" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.72, delay: baseSec * 0.2 }} />
    </svg>
  );
}

/* 9. BrandDiscord — BrandDiscordIcon */
export function BrandDiscordIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} style={pivot(12, 12)} animate={active ? { rotate: [0, -7, 5, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }}>
        <path d="M15.5 17c0 1 1.5 3 2 3c1.5 0 2.833 -1.667 3.5 -3c.667 -1.667 .5 -5.833 -1.5 -11.5c-1.457 -1.015 -3 -1.34 -4.5 -1.5l-.972 1.923a11.9 11.9 0 0 0 -4.053 0L9 4c-1.5 .16 -3.043 .485 -4.5 1.5c-2 5.667 -2.167 9.833 -1.5 11.5c.667 1.333 2 3 3.5 3c.5 0 2 -2 2 -3" />
        <path d="M7 16.5c3.5 1 6.5 1 10 0" />
        <motion.path initial={false} d="M8 12a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" style={pivot(9, 12)} animate={active ? { scaleY: [1, 0.2, 1] } : { scaleY: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.65 }} />
        <motion.path initial={false} d="M14 12a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" style={pivot(15, 12)} animate={active ? { scaleY: [1, 0.2, 1] } : { scaleY: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.65 }} />
      </motion.g>
    </svg>
  );
}

/* 10. BrandSlack — BrandSlackIcon */
export function BrandSlackIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M12 12V6a2 2 0 0 1 4 0v6m0 -2a2 2 0 1 1 2 2h-6m0 0h6a2 2 0 0 1 0 4h-6m2 0a2 2 0 1 1 -2 2v-6m0 0v6a2 2 0 0 1 -4 0v-6m0 2a2 2 0 1 1 -2 -2h6m0 0H6a2 2 0 0 1 0 -4h6m-2 0a2 2 0 1 1 2 -2v6" style={pivot(12, 12)} animate={active ? { rotate: [0, 90, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
    </svg>
  );
}

/* 11. BrandFigma — BrandFigmaIcon */
export function BrandFigmaIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M6 6a3 3 0 0 1 3 -3h6a3 3 0 0 1 3 3a3 3 0 0 1 -3 3H9a3 3 0 0 1 -3 -3" />
      <path d="M9 9a3 3 0 0 0 0 6h3m-3 0a3 3 0 1 0 3 3V3" />
      <motion.path initial={false} d="M12 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" style={pivot(15, 12)} animate={active ? { scale: [1, 1.18, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.8 }} />
    </svg>
  );
}

/* 12. BrandGoogle — BrandGoogleIcon */
export function BrandGoogleIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M20.945 11a9 9 0 1 1 -3.284 -5.997l-2.655 2.392A5.5 5.5 0 1 0 17.125 14H13v-3z" animate={active ? { pathLength: [0.22, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec }} />
    </svg>
  );
}

/* 13. BrandApple — BrandAppleIcon */
export function BrandAppleIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M8.286 7.008C5.07 7.008 4 10.238 4 12.928C4 16.157 6.143 21 8.286 21c1.165 -.05 1.799 -.538 3.214 -.538c1.406 0 1.607 .538 3.214 .538S19 17.771 19 15.619c-.03 -.011 -2.649 -.434 -2.679 -3.23c-.02 -2.335 2.589 -3.179 2.679 -3.228c-1.096 -1.606 -3.162 -2.113 -3.75 -2.153c-1.535 -.12 -3.032 1.077 -3.75 1.077c-.729 0 -2.036 -1.077 -3.214 -1.077" />
      <motion.path initial={false} d="M12 4a2 2 0 0 0 2 -2a2 2 0 0 0 -2 2" style={pivot(12, 4)} animate={active ? { rotate: [0, 14, -8, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 14. BrandWindows — BrandWindowsIcon */
export function BrandWindowsIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M17.8 20l-12 -1.5c-1 -.1 -1.8 -.9 -1.8 -1.9V7.4c0 -1 .8 -1.8 1.8 -1.9l12 -1.5c1.2 -.1 2.2 .8 2.2 1.9V18c0 1.2 -1.1 2.1 -2.2 1.9z" />
      <motion.path initial={false} d="M12 5v14" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.7 }} />
      <motion.path initial={false} d="M4 12h16" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.7, delay: baseSec * 0.14 }} />
    </svg>
  );
}

/* 15. BrandAndroid — BrandAndroidIcon */
export function BrandAndroidIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M7 9h10v8a1 1 0 0 1 -1 1H8a1 1 0 0 1 -1 -1za5 5 0 0 1 10 0" />
      <path d="M9 18v3" />
      <path d="M15 18v3" />
      <path d="M8 3l1 2" />
      <path d="M16 3l-1 2" />
      <motion.path initial={false} d="M4 10v6" style={pivot(4, 10)} animate={active ? { rotate: [0, 14, -8, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
      <motion.path initial={false} d="M20 10v6" style={pivot(20, 10)} animate={active ? { rotate: [0, -14, 8, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 16. BrandAmazon — BrandAmazonIcon */
export function BrandAmazonIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M17 12.5a15.2 15.2 0 0 1 -7.37 1.44A14.6 14.6 0 0 1 3 11" animate={active ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }} />
      <motion.path initial={false} d="M19.5 15c.907 -1.411 1.451 -3.323 1.5 -5c-1.197 -.773 -2.577 -.935 -4 -1" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.65, delay: baseSec * 0.14 }} />
    </svg>
  );
}

/* 17. BrandSpotify — BrandSpotifyIcon */
export function BrandSpotifyIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
      <motion.path initial={false} d="M9 15c1.5 -1 4 -1 5 .5" animate={active ? { opacity: [1, 0.35, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.65 }} />
      <motion.path initial={false} d="M8 11.973c2.5 -1.473 5.5 -.973 7.5 .527" animate={active ? { opacity: [1, 0.35, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.65, delay: baseSec * 0.1 }} />
      <motion.path initial={false} d="M7 9c2 -1 6 -2 10 .5" animate={active ? { opacity: [1, 0.35, 1] } : { opacity: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.65, delay: baseSec * 0.2 }} />
    </svg>
  );
}

/* 18. BrandTiktok — BrandTiktokIcon */
export function BrandTiktokIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M21 7.917v4.034A9.95 9.95 0 0 1 16 10v4.5a6.5 6.5 0 1 1 -8 -6.326V12.5a2.5 2.5 0 1 0 4 2V3h4.083A6.005 6.005 0 0 0 21 7.917" style={pivot(12, 19)} animate={active ? { rotate: [0, -7, 5, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 19. BrandReddit — BrandRedditIcon */
export function BrandRedditIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M12 8c2.648 0 5.028 .826 6.675 2.14a2.5 2.5 0 0 1 2.326 4.36c0 3.59 -4.03 6.5 -9 6.5c-4.875 0 -8.845 -2.8 -9 -6.294l-1 -.206a2.5 2.5 0 0 1 2.326 -4.36C5.973 8.827 8.353 8 11.001 8z" />
      <path fill="currentColor" d="M8.5 13a.5 .5 0 1 0 1 0a.5 .5 0 1 0 -1 0m6 0a.5 .5 0 1 0 1 0a.5 .5 0 1 0 -1 0" />
      <path d="M10 17q1 .5 2 .5c1 0 1.333 -.167 2 -.5" />
      <motion.g initial={false} style={pivot(12, 8)} animate={active ? { rotate: [0, 12, -6, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }}>
        <path d="M12 8l1 -5l6 1" />
        <path d="M18 4a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
      </motion.g>
    </svg>
  );
}

/* 20. BrandTelegram — BrandTelegramIcon */
export function BrandTelegramIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M15 10l-4 4l6 6l4 -16l-18 7l4 2l2 6l3 -4" animate={active ? { x: [0, 1.8, 0], y: [0, -1.6, 0] } : { x: 0, y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 21. BrandWhatsapp — BrandWhatsappIcon */
export function BrandWhatsappIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9z" />
      <motion.path initial={false} d="M9 10a.5 .5 0 0 0 1 0V9a.5 .5 0 0 0 -1 0za5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" style={pivot(12, 12)} animate={active ? { rotate: [0, -12, 10, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 22. BrandNotion — BrandNotionIcon */
export function BrandNotionIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M19.077 20.071l-11.53 .887a1 1 0 0 1 -.876 -.397L4.2 17.267a1 1 0 0 1 -.2 -.6V5.926a1 1 0 0 1 .923 -.997l11.389 -.876a2 2 0 0 1 1.262 .33l1.535 1.023A2 2 0 0 1 20 7.07v12.004a1 1 0 0 1 -.923 .997" />
      <path d="M4.5 5.5L7 8" />
      <path d="M20 7L7 8v12.5" />
      <motion.path initial={false} d="M11 17.5V11h.5l4 6h.5v-6.5" animate={active ? { pathLength: [0.18, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }} />
    </svg>
  );
}

/* 23. BrandVercel — BrandVercelIcon */
export function BrandVercelIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M3 19h18L12 4z" style={pivot(12, 19)} animate={active ? { pathLength: [0.2, 1], y: [0, -1, 0] } : { pathLength: 1, y: 0 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 24. BrandNextjs — BrandNextjsIcon */
export function BrandNextjsIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M9 15V9l7.745 10.65A9 9 0 1 1 19 17.657" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec }} />
      <motion.path initial={false} d="M15 12V9" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.65, delay: baseSec * 0.16 }} />
    </svg>
  );
}

/* 25. BrandReact — BrandReactIcon */
export function BrandReactIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} style={pivot(12, 12)} animate={active ? { rotate: [0, 60, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }}>
        <path d="M6.306 8.711C3.704 9.434 2 10.637 2 12c0 2.21 4.477 4 10 4c.773 0 1.526 -.035 2.248 -.102m3.444 -.609C20.295 14.567 22 13.363 22 12c0 -2.21 -4.477 -4 -10 -4c-.773 0 -1.526 .035 -2.25 .102" />
        <path d="M6.305 15.287C5.629 17.902 5.82 19.98 7 20.66c1.913 1.105 5.703 -1.877 8.464 -6.66q.581 -1.007 1.036 -2m1.194 -3.284C18.371 6.1 18.181 4.02 17 3.34C15.087 2.235 11.297 5.217 8.536 10c-.387 .67 -.733 1.34 -1.037 2" />
        <path d="M12 5.424C10.075 3.532 8.18 2.658 7 3.34C5.087 4.444 5.774 9.217 8.536 14c.386 .67 .793 1.304 1.212 1.896M12 18.574c1.926 1.893 3.821 2.768 5 2.086c1.913 -1.104 1.226 -5.877 -1.536 -10.66q-.563 -.976 -1.212 -1.897" />
      </motion.g>
      <motion.path initial={false} d="M11.5 12.866a1 1 0 1 0 1 -1.732a1 1 0 0 0 -1 1.732" style={pivot(12, 12)} animate={active ? { scale: [1, 1.3, 1] } : { scale: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.7 }} />
    </svg>
  );
}

/* 26. BrandTypescript — BrandTypescriptIcon */
export function BrandTypescriptIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M21 19V5a2 2 0 0 0 -2 -2H5a2 2 0 0 0 -2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2 -2" />
      <motion.path initial={false} d="M9 12h4m-2 0v6" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.7 }} />
      <motion.path initial={false} d="M15 17.5c.32 .32 .754 .5 1.207 .5h.543c.69 0 1.25 -.56 1.25 -1.25v-.25a1.5 1.5 0 0 0 -1.5 -1.5a1.5 1.5 0 0 1 -1.5 -1.5v-.25c0 -.69 .56 -1.25 1.25 -1.25h.543c.453 0 .887 .18 1.207 .5" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.8, delay: baseSec * 0.14 }} />
    </svg>
  );
}

/* 27. BrandJavascript — BrandJavascriptIcon */
export function BrandJavascriptIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M20 4l-2 14.5l-6 2l-6 -2L4 4z" />
      <motion.path initial={false} d="M7.5 8h3v8l-2 -1" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.72 }} />
      <motion.path initial={false} d="M15.5 8H14a.5 .5 0 0 0 -.5 .5v3a.5 .5 0 0 0 .5 .5h1.423a.5 .5 0 0 1 .495 .57L15.5 15.5l-2 .5" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.78, delay: baseSec * 0.14 }} />
    </svg>
  );
}

/* 28. BrandPython — BrandPythonIcon */
export function BrandPythonIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M12 9H5a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h3" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.8 }} />
      <motion.path initial={false} d="M12 15h7a2 2 0 0 0 2 -2V9a2 2 0 0 0 -2 -2h-3" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.8, delay: baseSec * 0.1 }} />
      <path d="M8 9V5a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v5a2 2 0 0 1 -2 2h-4a2 2 0 0 0 -2 2v5a2 2 0 0 0 2 2h4a2 2 0 0 0 2 -2v-4" />
      <path d="M11 6v.01" />
      <path d="M13 18v.01" />
    </svg>
  );
}

/* 29. BrandDocker — BrandDockerIcon */
export function BrandDockerIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} animate={active ? { x: [0, 1.3, 0], y: [0, -0.6, 0] } : { x: 0, y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.95 }}>
        <path d="M22 12.54c-1.804 -.345 -2.701 -1.08 -3.523 -2.94c-.487 .696 -1.102 1.568 -.92 2.4c.028 .238 -.32 1 -.557 1H3c0 5.208 3.164 7 6.196 7c4.124 .022 7.828 -1.376 9.854 -5c1.146 -.101 2.296 -1.505 2.95 -2.46" />
        <path d="M5 10h3v3H5zm3 0h3v3H8zm3 0h3v3h-3zM8 7h3v3H8zm3 0h3v3h-3zm0 -3h3v3h-3z" />
        <path d="M4.571 18c1.5 0 2.047 -.074 2.958 -.78" />
        <path d="M10 16v.01" />
      </motion.g>
    </svg>
  );
}

/* 30. BrandStripe — BrandStripeIcon */
export function BrandStripeIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M11.453 8.056c0 -.623 .518 -.979 1.442 -.979c1.69 0 3.41 .343 4.605 .923l.5 -4c-.948 -.449 -2.82 -1 -5.5 -1c-1.895 0 -3.373 .087 -4.5 1c-1.172 .956 -2 2.33 -2 4c0 3.03 1.958 4.906 5 6c1.961 .69 3 .743 3 1.5c0 .735 -.851 1.5 -2 1.5c-1.423 0 -3.963 -.609 -5.5 -1.5l-.5 4c1.321 .734 3.474 1.5 6 1.5c2 0 3.957 -.468 5.084 -1.36C18.347 18.661 19 17.372 19 15.5c0 -3.096 -1.915 -4.547 -5 -5.637c-1.646 -.605 -2.544 -1.07 -2.544 -1.807z" animate={active ? { pathLength: [0.22, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec }} />
    </svg>
  );
}

/* 31. BrandPaypal — BrandPaypalIcon */
export function BrandPaypalIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M10 13h2.5c2.5 0 5 -2.5 5 -5c0 -3 -1.9 -5 -5 -5H7c-.5 0 -1 .5 -1 1L4 18c0 .5 .5 1 1 1h2.8L9 14c.1 -.6 .4 -1 1 -1" animate={active ? { x: [0, -0.7, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85 }} />
      <motion.path initial={false} d="M17.5 7.2C19.2 8.2 20 10 20 12c0 2.5 -2.5 4.5 -5 4.5h-2.6l-.6 3.6a1 1 0 0 1 -1 .8H8.1a.5 .5 0 0 1 -.5 -.6l.2 -1.4" animate={active ? { x: [0, 0.9, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.85, delay: baseSec * 0.08 }} />
    </svg>
  );
}

/* 32. BrandTwitch — BrandTwitchIcon */
export function BrandTwitchIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M4 5v11a1 1 0 0 0 1 1h2v4l4 -4h5.584c.266 0 .52 -.105 .707 -.293l2.415 -2.414c.187 -.188 .293 -.442 .293 -.708V5a1 1 0 0 0 -1 -1h-14a1 1 0 0 0 -1 1z" />
      <motion.path initial={false} d="M16 8v4" style={pivot(16, 10)} animate={active ? { scaleY: [1, 0.2, 1] } : { scaleY: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.65 }} />
      <motion.path initial={false} d="M12 8v4" style={pivot(12, 10)} animate={active ? { scaleY: [1, 0.2, 1] } : { scaleY: 1 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.65 }} />
    </svg>
  );
}

/* 33. BrandPinterest — BrandPinterestIcon */
export function BrandPinterestIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
      <motion.path initial={false} d="M8 20l4 -9" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.7 }} />
      <motion.path initial={false} d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75 -1.554 3.75 -4a5 5 0 1 0 -9.7 1.7" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85, delay: baseSec * 0.1 }} />
    </svg>
  );
}

/* 34. BrandSnapchat — BrandSnapchatIcon */
export function BrandSnapchatIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M16.882 7.842a4.882 4.882 0 0 0 -9.764 0c0 4.273 -.213 6.409 -4.118 8.118c2 .882 2 .882 3 3c3 0 4 2 6 2s3 -2 6 -2c1 -2.118 1 -2.118 3 -3c-3.906 -1.709 -4.118 -3.845 -4.118 -8.118M3 15.961c4 -2.118 4 -4.118 1 -7.118m17 7.118c-4 -2.118 -4 -4.118 -1 -7.118" animate={active ? { y: [0, -1.4, 0] } : { y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 35. BrandThreads — BrandThreadsIcon */
export function BrandThreadsIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M19 7.5Q17 3 12 3c-5 0 -8 2.5 -8 9s3.5 9 8 9s7 -3 7 -5s-1 -5 -7 -5c-2.5 0 -3 1.25 -3 2.5C9 15 10 16 11.5 16c2.5 0 3.5 -1.5 3.5 -5s-2 -4 -3 -4s-1.833 .333 -2.5 1" animate={active ? { pathLength: [0.22, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec }} />
    </svg>
  );
}

/* 36. BrandBluesky — BrandBlueskyIcon */
export function BrandBlueskyIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M6.335 5.144C4.681 3.945 2 3.017 2 5.97c0 .59 .35 4.953 .556 5.661C3.269 14.094 5.686 14.381 8 14c-4.045 .665 -4.889 3.208 -2.667 5.41C6.363 20.428 7.246 21 8 21c2 0 3.134 -2.769 3.5 -3.5q.5 -1 .5 -1.5q0 .5 .5 1.5c.366 .731 1.5 3.5 3.5 3.5c.754 0 1.637 -.571 2.667 -1.59C20.889 17.207 20.045 14.664 16 14c2.314 .38 4.73 .094 5.444 -2.369c.206 -.708 .556 -5.072 .556 -5.661c0 -2.953 -2.68 -2.025 -4.335 -.826C15.372 6.806 12.905 10.192 12 12c-.905 -1.808 -3.372 -5.194 -5.665 -6.856" style={pivot(12, 12)} animate={active ? { scaleX: [1, 0.88, 1], y: [0, -1, 0] } : { scaleX: 1, y: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 37. BrandMedium — BrandMediumIcon */
export function BrandMediumIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2H6a2 2 0 0 1 -2 -2z" />
      <motion.path initial={false} d="M8 9h1l3 3l3 -3h1m-8 6h2m4 0h2M9 9v6m6 -6v6" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }} />
    </svg>
  );
}

/* 38. BrandDribbble — BrandDribbbleIcon */
export function BrandDribbbleIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} style={pivot(12, 12)} animate={active ? { rotate: [0, 36, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }}>
        <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
        <path d="M9 3.6c5 6 7 10.5 7.5 16.2" />
        <path d="M6.4 19c3.5 -3.5 6 -6.5 14.5 -6.4M3.1 10.75c5 0 9.814 -.38 15.314 -5" />
      </motion.g>
    </svg>
  );
}

/* 39. BrandBehance — BrandBehanceIcon */
export function BrandBehanceIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M3 18V6h4.5a3 3 0 0 1 0 6a3 3 0 0 1 0 6zm0 -6h4.5m6.5 1h7a3.5 3.5 0 0 0 -7 0v2a3.5 3.5 0 0 0 6.64 1" />
      <motion.path initial={false} d="M16 6h3" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.65 }} />
    </svg>
  );
}

/* 40. BrandOpenai — BrandOpenaiIcon */
export function BrandOpenaiIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} style={pivot(12, 12)} animate={active ? { rotate: [0, 60, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }}>
        <path d="M11.217 19.384A3.501 3.501 0 0 0 18 18.167V13l-6 -3.35" />
        <path d="M5.214 15.014A3.501 3.501 0 0 0 9.66 20.28L14 17.746V10.8" />
        <path d="M6 7.63c-1.391 -.236 -2.787 .395 -3.534 1.689a3.474 3.474 0 0 0 1.271 4.745L8 16.578l6 -3.348" />
        <path d="M12.783 4.616A3.501 3.501 0 0 0 6 5.833V10.9l6 3.45" />
        <path d="M18.786 8.986A3.501 3.501 0 0 0 14.34 3.72L10 6.254V13.2" />
        <path d="M18 16.302c1.391 .236 2.787 -.395 3.534 -1.689a3.474 3.474 0 0 0 -1.271 -4.745l-4.308 -2.514L10 10.774" />
      </motion.g>
    </svg>
  );
}

/* 41. BrandAnthropic — BrandAnthropicIcon */
export function BrandAnthropicIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M4 19L9.5 5L15 19" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.8 }} />
      <motion.path initial={false} d="M5.6 15h7.8" animate={active ? { pathLength: [0.15, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.55, delay: baseSec * 0.14 }} />
      <motion.path initial={false} d="M14 5l5.5 14" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.72, delay: baseSec * 0.18 }} />
    </svg>
  );
}

/* 42. BrandFramer — BrandFramerIcon */
export function BrandFramerIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M6 15h12L6 3h12v6H6zl6 6v-6" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec }} />
    </svg>
  );
}

/* 43. BrandTailwind — BrandTailwindIcon */
export function BrandTailwindIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M11.667 6Q7.933 6 7 9.667q1.4 -1.834 3.267 -1.375c.71 .174 1.217 .68 1.778 1.24c.916 .912 2 1.968 4.288 1.968q3.734 0 4.667 -3.667q-1.4 1.834 -3.267 1.375c-.71 -.174 -1.217 -.68 -1.778 -1.24C15.039 7.056 13.98 6 11.667 6" animate={active ? { x: [0, 1.3, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
      <motion.path initial={false} d="M7.667 12.5Q3.933 12.5 3 16.167q1.4 -1.834 3.267 -1.375c.71 .174 1.217 .68 1.778 1.24c.916 .912 1.975 1.968 4.288 1.968q3.734 0 4.667 -3.667q-1.4 1.834 -3.267 1.375c-.71 -.174 -1.217 -.68 -1.778 -1.24c-.916 -.912 -1.975 -1.968 -4.288 -1.968" animate={active ? { x: [0, -1.3, 0] } : { x: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec * 0.9 }} />
    </svg>
  );
}

/* 44. BrandNodejs — BrandNodejsIcon */
export function BrandNodejsIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M9 9v8.044a2 2 0 0 1 -2.996 1.734l-1.568 -.9A3 3 0 0 1 3 15.317V8.682a3 3 0 0 1 1.436 -2.56l6 -3.667a3 3 0 0 1 3.128 0l6 3.667A3 3 0 0 1 21 8.683v6.634a3 3 0 0 1 -1.436 2.56l-6 3.667a3 3 0 0 1 -3.128 0" />
      <motion.path initial={false} d="M17 9h-3.5a1.5 1.5 0 0 0 0 3h2a1.5 1.5 0 0 1 0 3H12" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.85 }} />
    </svg>
  );
}

/* 45. BrandChrome — BrandChromeIcon */
export function BrandChromeIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} style={pivot(12, 12)} animate={active ? { rotate: [0, 60, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }}>
        <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
        <path d="M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0m3 -3h8.4m-5.802 4.5l-4.2 7.275M9.402 13.5l-4.2 -7.275" />
      </motion.g>
    </svg>
  );
}

/* 46. BrandSafari — BrandSafariIcon */
export function BrandSafariIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
      <motion.path initial={false} d="M8 16l2 -6l6 -2l-2 6z" style={pivot(12, 12)} animate={active ? { rotate: [0, 24, -10, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }} />
    </svg>
  );
}

/* 47. BrandFirefox — BrandFirefoxIcon */
export function BrandFirefoxIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeInOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.g initial={false} style={pivot(12, 12)} animate={active ? { rotate: [0, -10, 6, 0] } : { rotate: 0 }} transition={reduced ? INSTANT : { ...easeInOut, duration: baseSec }}>
        <path d="M4.028 7.82a9 9 0 1 0 12.823 -3.4C15.215 3.4 13.787 3.4 12 3.4h-1.647" />
        <path d="M4.914 9.485c-1.756 -1.569 -.805 -5.38 .109 -6.17c.086 .896 .585 1.208 1.111 1.685c.88 -.275 1.313 -.282 1.867 0c.82 -.91 1.694 -2.354 2.628 -2.093C9.547 4.648 10.559 6.64 12 7.08c-.17 .975 -1.484 1.913 -2.76 2.686c-1.296 .938 -.722 1.85 0 2.234c.949 .506 3.611 -1 4.545 .354c-1.698 .102 -1.536 3.107 -3.983 2.727c2.523 .957 4.345 .462 5.458 -.34c1.965 -1.52 2.879 -3.542 2.879 -5.557c-.014 -1.398 .194 -2.695 -1.26 -4.75" />
      </motion.g>
    </svg>
  );
}

/* 48. BrandVscode — BrandVscodeIcon */
export function BrandVscodeIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <path d="M16 3v18l4 -2.5v-13z" />
      <motion.path initial={false} d="M9.165 13.903L5 17.5l-2 -1L7.333 12m1.735 -1.802L16 3v5l-4.795 4.141" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.8 }} />
      <motion.path initial={false} d="M16 16.5L5 6.5l-2 1L16 21" animate={active ? { pathLength: [0.2, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec * 0.8, delay: baseSec * 0.12 }} />
    </svg>
  );
}

/* 49. BrandMeta — BrandMetaIcon */
export function BrandMetaIcon({ active = false, size = 28, strokeWidth = 1.75, duration = DEFAULT_DURATION_MS, className }: AnimatedIconProps) {
  const { reduced, easeOut, baseSec } = useMotionTokens(duration);
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" overflow="visible">
      <motion.path initial={false} d="M12 10.174Q14.649 5.999 16.648 6c2 0 3.263 2.213 4 5.217c.704 2.869 .5 6.783 -2 6.783c-1.114 0 -2.648 -1.565 -4.148 -3.652a27.6 27.6 0 0 1 -2.5 -4.174m0 0Q9.351 5.999 7.352 6c-2 0 -3.263 2.213 -4 5.217c-.704 2.869 -.5 6.783 2 6.783C6.466 18 8 16.435 9.5 14.348q1.5 -2.087 2.5 -4.174" animate={active ? { pathLength: [0.22, 1] } : { pathLength: 1 }} transition={reduced ? INSTANT : { ...easeOut, duration: baseSec }} />
    </svg>
  );
}

export interface AnimatedBrandSocialItem {
  id: string;
  label: string;
  componentName: string;
  motionSpec: string;
  category: string;
  Icon: ComponentType<AnimatedIconProps>;
}

export const ANIMATED_BRAND_SOCIAL_ITEMS: AnimatedBrandSocialItem[] = [
  { id: "brand-facebook", label: "Facebook", componentName: "BrandFacebookIcon", motionSpec: "Draws F silhouette with slight lift", category: "Brand & Social", Icon: BrandFacebookIcon },
  { id: "brand-github", label: "GitHub", componentName: "BrandGithubIcon", motionSpec: "Tail wags from (9, 19); body traces", category: "Brand & Social", Icon: BrandGithubIcon },
  { id: "brand-gitlab", label: "GitLab", componentName: "BrandGitlabIcon", motionSpec: "Continuous fox silhouette pathLength trace", category: "Brand & Social", Icon: BrandGitlabIcon },
  { id: "brand-instagram", label: "Instagram", componentName: "BrandInstagramIcon", motionSpec: "Anchored frame; lens pulses, flash dot pops", category: "Brand & Social", Icon: BrandInstagramIcon },
  { id: "brand-twitter", label: "Twitter", componentName: "BrandTwitterIcon", motionSpec: "Bird lifts -1.6px with gentle -6° tilt", category: "Brand & Social", Icon: BrandTwitterIcon },
  { id: "brand-x", label: "X", componentName: "BrandXIcon", motionSpec: "Ribbon and split diagonal strokes draw sequentially", category: "Brand & Social", Icon: BrandXIcon },
  { id: "brand-youtube", label: "YouTube", componentName: "BrandYoutubeIcon", motionSpec: "Anchored screen; play button nudges +0.9px and pulses", category: "Brand & Social", Icon: BrandYoutubeIcon },
  { id: "brand-linkedin", label: "LinkedIn", componentName: "BrandLinkedinIcon", motionSpec: "Anchored box; i-dot pops, in-glyph draws sequentially", category: "Brand & Social", Icon: BrandLinkedinIcon },
  { id: "brand-discord", label: "Discord", componentName: "BrandDiscordIcon", motionSpec: "Headset rocks ±7° while eyes blink together", category: "Brand & Social", Icon: BrandDiscordIcon },
  { id: "brand-slack", label: "Slack", componentName: "BrandSlackIcon", motionSpec: "Hash rotates one crisp 90° detent around (12, 12)", category: "Brand & Social", Icon: BrandSlackIcon },
  { id: "brand-figma", label: "Figma", componentName: "BrandFigmaIcon", motionSpec: "Left shapes anchor; right circle pops at (15, 12)", category: "Brand & Social", Icon: BrandFigmaIcon },
  { id: "brand-google", label: "Google", componentName: "BrandGoogleIcon", motionSpec: "G arc traces smoothly with pathLength", category: "Brand & Social", Icon: BrandGoogleIcon },
  { id: "brand-apple", label: "Apple", componentName: "BrandAppleIcon", motionSpec: "Anchored apple body; stem leaf sways at (12, 4)", category: "Brand & Social", Icon: BrandAppleIcon },
  { id: "brand-windows", label: "Windows", componentName: "BrandWindowsIcon", motionSpec: "Pane outline anchors; crossbars trace sequentially", category: "Brand & Social", Icon: BrandWindowsIcon },
  { id: "brand-android", label: "Android", componentName: "BrandAndroidIcon", motionSpec: "Body anchors; both arms wave softly from shoulders", category: "Brand & Social", Icon: BrandAndroidIcon },
  { id: "brand-amazon", label: "Amazon", componentName: "BrandAmazonIcon", motionSpec: "Smile curve draws left-to-right into arrow tip", category: "Brand & Social", Icon: BrandAmazonIcon },
  { id: "brand-spotify", label: "Spotify", componentName: "BrandSpotifyIcon", motionSpec: "Anchored disc; 3 sound waves ripple bottom-to-top", category: "Brand & Social", Icon: BrandSpotifyIcon },
  { id: "brand-tiktok", label: "TikTok", componentName: "BrandTiktokIcon", motionSpec: "Music note rocks gently from lower base (12, 19)", category: "Brand & Social", Icon: BrandTiktokIcon },
  { id: "brand-reddit", label: "Reddit", componentName: "BrandRedditIcon", motionSpec: "Head anchors; antenna swings gently around (12, 8)", category: "Brand & Social", Icon: BrandRedditIcon },
  { id: "brand-telegram", label: "Telegram", componentName: "BrandTelegramIcon", motionSpec: "Paper plane glides upper-right and settles back", category: "Brand & Social", Icon: BrandTelegramIcon },
  { id: "brand-whatsapp", label: "WhatsApp", componentName: "BrandWhatsappIcon", motionSpec: "Speech bubble anchors; handset rings subtly inside", category: "Brand & Social", Icon: BrandWhatsappIcon },
  { id: "brand-notion", label: "Notion", componentName: "BrandNotionIcon", motionSpec: "Cube anchors; serif N traces cleanly with pathLength", category: "Brand & Social", Icon: BrandNotionIcon },
  { id: "brand-vercel", label: "Vercel", componentName: "BrandVercelIcon", motionSpec: "Triangle traces with subtle upward settle", category: "Brand & Social", Icon: BrandVercelIcon },
  { id: "brand-nextjs", label: "Next.js", componentName: "BrandNextjsIcon", motionSpec: "Circle and N trace sequentially with pathLength", category: "Brand & Social", Icon: BrandNextjsIcon },
  { id: "brand-react", label: "React", componentName: "BrandReactIcon", motionSpec: "Orbits turn 60° detent around (12, 12); nucleus pulses", category: "Brand & Social", Icon: BrandReactIcon },
  { id: "brand-typescript", label: "TypeScript", componentName: "BrandTypescriptIcon", motionSpec: "Anchored tile; T and S draw sequentially", category: "Brand & Social", Icon: BrandTypescriptIcon },
  { id: "brand-javascript", label: "JavaScript", componentName: "BrandJavascriptIcon", motionSpec: "Anchored shield; J and S draw sequentially", category: "Brand & Social", Icon: BrandJavascriptIcon },
  { id: "brand-python", label: "Python", componentName: "BrandPythonIcon", motionSpec: "Both interlocking snakes trace in sequence", category: "Brand & Social", Icon: BrandPythonIcon },
  { id: "brand-docker", label: "Docker", componentName: "BrandDockerIcon", motionSpec: "Whale and containers glide +1.3px forward calmly", category: "Brand & Social", Icon: BrandDockerIcon },
  { id: "brand-stripe", label: "Stripe", componentName: "BrandStripeIcon", motionSpec: "S contour traces cleanly with pathLength", category: "Brand & Social", Icon: BrandStripeIcon },
  { id: "brand-paypal", label: "PayPal", componentName: "BrandPaypalIcon", motionSpec: "Twin layered P strokes separate subtly and settle", category: "Brand & Social", Icon: BrandPaypalIcon },
  { id: "brand-twitch", label: "Twitch", componentName: "BrandTwitchIcon", motionSpec: "Bubble anchors; both eye bars blink vertically", category: "Brand & Social", Icon: BrandTwitchIcon },
  { id: "brand-pinterest", label: "Pinterest", componentName: "BrandPinterestIcon", motionSpec: "Anchored disc; pin stem and loop trace in sequence", category: "Brand & Social", Icon: BrandPinterestIcon },
  { id: "brand-snapchat", label: "Snapchat", componentName: "BrandSnapchatIcon", motionSpec: "Ghost silhouette floats softly -1.4px and settles", category: "Brand & Social", Icon: BrandSnapchatIcon },
  { id: "brand-threads", label: "Threads", componentName: "BrandThreadsIcon", motionSpec: "Continuous spiral traces smoothly with pathLength", category: "Brand & Social", Icon: BrandThreadsIcon },
  { id: "brand-bluesky", label: "Bluesky", componentName: "BrandBlueskyIcon", motionSpec: "Butterfly wings flap subtly while rising -1px", category: "Brand & Social", Icon: BrandBlueskyIcon },
  { id: "brand-medium", label: "Medium", componentName: "BrandMediumIcon", motionSpec: "Anchored frame; M glyph traces smoothly", category: "Brand & Social", Icon: BrandMediumIcon },
  { id: "brand-dribbble", label: "Dribbble", componentName: "BrandDribbbleIcon", motionSpec: "Basketball rotates 36° detent around (12, 12)", category: "Brand & Social", Icon: BrandDribbbleIcon },
  { id: "brand-behance", label: "Behance", componentName: "BrandBehanceIcon", motionSpec: "Wordmark anchors; accent overbar draws cleanly", category: "Brand & Social", Icon: BrandBehanceIcon },
  { id: "brand-openai", label: "OpenAI", componentName: "BrandOpenaiIcon", motionSpec: "Hexagonal blossom turns 60° detent around (12, 12)", category: "Brand & Social", Icon: BrandOpenaiIcon },
  { id: "brand-anthropic", label: "Anthropic", componentName: "BrandAnthropicIcon", motionSpec: "A and diagonal stroke trace sequentially", category: "Brand & Social", Icon: BrandAnthropicIcon },
  { id: "brand-framer", label: "Framer", componentName: "BrandFramerIcon", motionSpec: "Geometric mark traces smoothly with pathLength", category: "Brand & Social", Icon: BrandFramerIcon },
  { id: "brand-tailwind", label: "Tailwind", componentName: "BrandTailwindIcon", motionSpec: "Twin wind curves glide ±1.3px in opposing phase", category: "Brand & Social", Icon: BrandTailwindIcon },
  { id: "brand-nodejs", label: "Node.js", componentName: "BrandNodejsIcon", motionSpec: "Hexagon anchors; inner S stroke draws cleanly", category: "Brand & Social", Icon: BrandNodejsIcon },
  { id: "brand-chrome", label: "Chrome", componentName: "BrandChromeIcon", motionSpec: "Lens segments turn 60° detent around (12, 12)", category: "Brand & Social", Icon: BrandChromeIcon },
  { id: "brand-safari", label: "Safari", componentName: "BrandSafariIcon", motionSpec: "Compass bezel anchors; needle seeks around (12, 12)", category: "Brand & Social", Icon: BrandSafariIcon },
  { id: "brand-firefox", label: "Firefox", componentName: "BrandFirefoxIcon", motionSpec: "Fox tail swirls gently around (12, 12)", category: "Brand & Social", Icon: BrandFirefoxIcon },
  { id: "brand-vscode", label: "VS Code", componentName: "BrandVscodeIcon", motionSpec: "Right spine anchors; ribbon wings trace sequentially", category: "Brand & Social", Icon: BrandVscodeIcon },
  { id: "brand-meta", label: "Meta", componentName: "BrandMetaIcon", motionSpec: "Infinity loop traces smoothly with pathLength", category: "Brand & Social", Icon: BrandMetaIcon },
];
