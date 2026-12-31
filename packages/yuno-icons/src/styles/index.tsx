import type { CSSProperties } from "react";
import type { YunoStyleContext, YunoStyleVariant } from "../types";

function getBoxSize(iconSize: number): number {
  if (iconSize <= 16) return 36;
  if (iconSize <= 20) return 44;
  if (iconSize <= 24) return 52;
  return Math.round(iconSize * 2);
}

export const plain: YunoStyleVariant = ({ glyph }) => glyph;

const PASTEL_GRADIENTS = [
  "linear-gradient(to bottom, #ff9482, #e84b4b)",
  "linear-gradient(to bottom, #ffe082, #e59835)",
  "linear-gradient(to bottom, #8ef5b5, #2fc27d)",
  "linear-gradient(to bottom, #a78bfa, #6348dc)",
  "linear-gradient(to bottom, #93c5fd, #3b82f6)",
  "linear-gradient(to bottom, #f9a8d4, #d946ef)",
];

export const pastel: YunoStyleVariant = ({
  size,
  bgColor,
  radius,
  colorIndex,
  glyph,
}: YunoStyleContext) => {
  const box = getBoxSize(size);
  const background = bgColor
    ? `linear-gradient(to bottom, color-mix(in srgb, ${bgColor} 68%, #ffffff), color-mix(in srgb, ${bgColor} 92%, #000000))`
    : PASTEL_GRADIENTS[colorIndex % PASTEL_GRADIENTS.length];

  const style: CSSProperties = {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: box,
    height: box,
    borderRadius: radius,
    background,
    color: "#ffffff",
    border: "1px solid rgba(255,255,255,0.4)",
    boxShadow: "inset 0 1px 1px rgba(255,255,255,0.6), 0 2px 6px rgba(0,0,0,0.14)",
  };

  return (
    <span style={style}>
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 2,
          borderRadius: Math.max(radius - 2, 4),
          border: "1px solid rgba(255,255,255,0.25)",
          pointerEvents: "none",
        }}
      />
      <span style={{ position: "relative", zIndex: 1, display: "inline-flex" }}>
        {glyph}
      </span>
    </span>
  );
};

export const obsidian: YunoStyleVariant = ({
  size,
  bgColor,
  radius,
  theme,
  glyph,
}: YunoStyleContext) => {
  const box = getBoxSize(size);
  const isDark = theme === "dark";
  const background = bgColor
    ? isDark
      ? `linear-gradient(145deg, color-mix(in srgb, ${bgColor} 55%, #0b0b0b) 0%, color-mix(in srgb, ${bgColor} 78%, #242424) 100%)`
      : `linear-gradient(145deg, color-mix(in srgb, ${bgColor} 16%, #ffffff) 0%, color-mix(in srgb, ${bgColor} 38%, #e4e4e7) 100%)`
    : isDark
      ? "linear-gradient(145deg, #0b0b0b 0%, #171717 55%, #242424 100%)"
      : "linear-gradient(145deg, #fafafa 0%, #efeff1 55%, #e2e2e6 100%)";

  const innerCircleSize = Math.round(box * 0.77);

  return (
    <span
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: box,
        height: box,
        borderRadius: radius,
        background,
        color: isDark ? "#ffffff" : "#171717",
        boxShadow: isDark
          ? "inset 0 1px 2px rgba(255,255,255,0.08), inset 0 -1px 3px rgba(0,0,0,0.5), 0 2px 6px rgba(0,0,0,0.18)"
          : "inset 0 1px 1.5px rgba(255,255,255,0.95), inset 0 0 0 1px rgba(0,0,0,0.07), 0 4px 10px rgba(0,0,0,0.09)",
      }}
    >
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          width: innerCircleSize,
          height: innerCircleSize,
          borderRadius: "9999px",
          pointerEvents: "none",
          background: bgColor
            ? isDark
              ? `radial-gradient(circle at 50% 50%, color-mix(in srgb, ${bgColor} 50%, rgba(16,16,16,0.85)) 40%, color-mix(in srgb, ${bgColor} 70%, rgba(36,36,36,0.75)) 100%)`
              : `radial-gradient(circle at 50% 50%, color-mix(in srgb, ${bgColor} 18%, #ffffff) 40%, color-mix(in srgb, ${bgColor} 35%, #f5f5f7) 100%)`
            : isDark
              ? "radial-gradient(circle at 50% 50%, rgba(16,16,16,0.9) 40%, rgba(36,36,36,0.75) 100%)"
              : "radial-gradient(circle at 50% 50%, #ffffff 45%, #f6f6f8 100%)",
          boxShadow: isDark
            ? "inset 1px 1px 1.5px rgba(255,255,255,0.48), inset -1px -1px 1.5px rgba(255,255,255,0.22), inset 0 4px 8px rgba(0,0,0,0.55), 0 2px 6px rgba(0,0,0,0.55)"
            : "inset 1px 1px 2px rgba(255,255,255,1), inset -1px -1px 2px rgba(0,0,0,0.04), 0 2px 6px rgba(0,0,0,0.06)",
        }}
      />
      <span style={{ position: "relative", zIndex: 1, display: "inline-flex" }}>
        {glyph}
      </span>
    </span>
  );
};

export const spotlight: YunoStyleVariant = ({
  size,
  bgColor,
  radius,
  theme,
  glyph,
}: YunoStyleContext) => {
  const box = getBoxSize(size);
  const isDark = theme === "dark";
  const glow = bgColor
    ? `radial-gradient(ellipse 72% 95% at 50% 0%, transparent 0%, color-mix(in srgb, ${bgColor} 8%, transparent) 48%, color-mix(in srgb, ${bgColor} 32%, transparent) 80%, color-mix(in srgb, ${bgColor} 55%, transparent) 100%)`
    : isDark
      ? "radial-gradient(ellipse 72% 95% at 50% 0%, transparent 0%, rgba(255,255,255,0.03) 48%, rgba(255,255,255,0.18) 80%, rgba(255,255,255,0.34) 100%)"
      : "radial-gradient(ellipse 72% 95% at 50% 0%, transparent 0%, rgba(0,0,0,0.03) 48%, rgba(0,0,0,0.14) 80%, rgba(0,0,0,0.26) 100%)";

  return (
    <span
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: box,
        height: box,
        borderRadius: radius,
        overflow: "hidden",
        color: isDark ? "#ffffff" : "#171717",
      }}
    >
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: Math.round(box * 0.29),
          borderBottomLeftRadius: radius,
          borderBottomRightRadius: radius,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        <span style={{ position: "absolute", inset: 0, background: glow }} />
        <span
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: isDark
              ? "linear-gradient(to right, rgba(16,16,16,0.92) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,16,16,0.92) 1px, transparent 1px)"
              : "linear-gradient(to right, rgba(255,255,255,0.92) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.92) 1px, transparent 1px)",
            backgroundSize: "5px 5px",
          }}
        />
      </span>
      <span style={{ position: "relative", zIndex: 1 }}>{glyph}</span>
    </span>
  );
};

export const metallic: YunoStyleVariant = ({
  size,
  bgColor,
  radius,
  glyph,
}: YunoStyleContext) => {
  const box = getBoxSize(size);
  const tint = bgColor ?? "#c026d3";
  return (
    <span
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: box,
        height: box,
        borderRadius: radius,
        background: `conic-gradient(from 135deg at 50% 50%, color-mix(in srgb, ${tint} 65%, #fff) 0deg, ${tint} 35deg, color-mix(in srgb, ${tint} 70%, #000) 95deg, ${tint} 140deg, color-mix(in srgb, ${tint} 65%, #fff) 180deg, ${tint} 225deg, color-mix(in srgb, ${tint} 55%, #000) 285deg, ${tint} 332deg, color-mix(in srgb, ${tint} 65%, #fff) 360deg)`,
        color: "#ffffff",
        border: "1px solid rgba(255,255,255,0.45)",
        boxShadow: "inset 0 1px 2px rgba(255,255,255,0.55), 0 2px 6px rgba(0,0,0,0.16)",
      }}
    >
      {glyph}
    </span>
  );
};

export const diamond: YunoStyleVariant = ({
  size,
  bgColor,
  radius,
  glyph,
}: YunoStyleContext) => {
  const box = getBoxSize(size);
  const hex = bgColor ?? "#cc17bf";
  const base = bgColor ? `color-mix(in srgb, ${bgColor} 8%, #ffffff)` : "#fdf5fc";
  const uid = `ydm-${hex.replace(/[^a-z0-9]/gi, "")}`;
  const stops = (
    <>
      <stop offset="0" stopColor={hex} stopOpacity="0.06" />
      <stop offset="0.2" stopColor={hex} stopOpacity="0.161" />
      <stop offset="0.5" stopColor={hex} stopOpacity="0.268" />
      <stop offset="0.6" stopColor={hex} stopOpacity="0.421" />
      <stop offset="0.7" stopColor={hex} stopOpacity="0.574" />
      <stop offset="0.8" stopColor={hex} stopOpacity="0.729" />
      <stop offset="0.9" stopColor={hex} stopOpacity="0.871" />
      <stop offset="1" stopColor={hex} stopOpacity="1" />
    </>
  );
  return (
    <span
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: box,
        height: box,
        borderRadius: radius,
        overflow: "hidden",
      }}
    >
      <svg
        viewBox="0 0 170 170"
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      >
        <defs>
          <clipPath id={`${uid}-shape`}><rect width="170" height="170" rx="34.5" /></clipPath>
          <linearGradient id={`${uid}-br`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0.5" y2="0.5">{stops}</linearGradient>
          <linearGradient id={`${uid}-bl`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="-0.5" y2="0.5">{stops}</linearGradient>
          <linearGradient id={`${uid}-tl`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="-0.5" y2="-0.5">{stops}</linearGradient>
          <linearGradient id={`${uid}-tr`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0.5" y2="-0.5">{stops}</linearGradient>
        </defs>
        <g clipPath={`url(#${uid}-shape)`}>
          <rect width="170" height="170" fill={base} />
          <g transform="translate(85.2 84.6) rotate(21.8) scale(205.8 100.2)" shapeRendering="crispEdges">
            <rect x="0" y="0" width="3" height="3" fill={`url(#${uid}-br)`} />
            <rect x="-3" y="0" width="3" height="3" fill={`url(#${uid}-bl)`} />
            <rect x="-3" y="-3" width="3" height="3" fill={`url(#${uid}-tl)`} />
            <rect x="0" y="-3" width="3" height="3" fill={`url(#${uid}-tr)`} />
          </g>
        </g>
        <rect x="1.75" y="1.75" width="166.5" height="166.5" rx="32.75" fill="none" stroke="#fff" strokeOpacity="0.29" strokeWidth="3.5" />
      </svg>
      <span style={{ position: "relative", zIndex: 1, display: "inline-flex", color: "#55104f" }}>
        {glyph}
      </span>
    </span>
  );
};

export const droplet: YunoStyleVariant = ({
  size,
  bgColor,
  theme,
  glyph,
}: YunoStyleContext) => {
  const box = getBoxSize(size);
  const isDark = theme === "dark";
  const hasCustomBg = Boolean(bgColor);
  const base = hasCustomBg
    ? isDark
      ? `color-mix(in srgb, ${bgColor} 78%, #0a0a0c)`
      : `color-mix(in srgb, ${bgColor} 26%, #f5f5f7)`
    : isDark
      ? "#111113"
      : "#f2f2f5";
  const hi = hasCustomBg
    ? `color-mix(in srgb, ${bgColor} 16%, #ffffff)`
    : "#ffffff";
  const rimShade = hasCustomBg
    ? `color-mix(in srgb, ${bgColor} 48%, #000000)`
    : "#000000";
  const shineTop = hasCustomBg ? 0.34 : 0.18;
  const shineBot = hasCustomBg ? 0.2 : 0.1;
  const ringTop = hasCustomBg ? 0.62 : 0.42;
  const ringBot = hasCustomBg ? 0.32 : 0.2;

  return (
    <span
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: box,
        height: box,
        borderRadius: "9999px",
        overflow: "hidden",
        color: isDark ? "#ffffff" : "#171717",
        background: isDark
          ? `radial-gradient(circle at 50% 50%, ${base} 46%, color-mix(in srgb, ${rimShade} 38%, ${base}) 80%, color-mix(in srgb, ${hi} 18%, ${base}) 100%)`
          : `radial-gradient(circle at 50% 50%, ${base} 48%, color-mix(in srgb, ${rimShade} 12%, ${base}) 82%, color-mix(in srgb, ${rimShade} 22%, ${base}) 100%)`,
        boxShadow: isDark
          ? `inset 0 0 0 1px color-mix(in srgb, ${hi} ${hasCustomBg ? 18 : 8}%, transparent), inset 0 -2px 6px color-mix(in srgb, ${rimShade} ${hasCustomBg ? 26 : 16}%, transparent), 0 2px 6px rgba(0,0,0,0.28)`
          : `inset 0 0 0 1px color-mix(in srgb, ${rimShade} 8%, transparent), inset 0 -2px 6px color-mix(in srgb, ${rimShade} 6%, transparent), 0 2px 6px color-mix(in srgb, ${rimShade} 6%, transparent)`,
      }}
    >
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "9999px",
          pointerEvents: "none",
          background: isDark
            ? `radial-gradient(circle at 22% 16%, color-mix(in srgb, ${hi} ${Math.round(shineTop * 100)}%, transparent) 0%, color-mix(in srgb, ${hi} ${Math.round(shineTop * 36)}%, transparent) 26%, transparent 54%), radial-gradient(circle at 80% 84%, color-mix(in srgb, ${hi} ${Math.round(shineBot * 100)}%, transparent) 0%, color-mix(in srgb, ${hi} ${Math.round(shineBot * 34)}%, transparent) 24%, transparent 50%)`
            : `radial-gradient(circle at 22% 16%, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.3) 26%, transparent 56%), radial-gradient(circle at 80% 84%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.12) 24%, transparent 50%)`,
        }}
      />
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "9999px",
          padding: 1,
          pointerEvents: "none",
          background: isDark
            ? `conic-gradient(from 315deg, color-mix(in srgb, ${hi} ${Math.round(ringTop * 100)}%, transparent) 0deg, color-mix(in srgb, ${hi} ${Math.round(ringTop * 32)}%, transparent) 40deg, transparent 88deg, color-mix(in srgb, ${hi} ${Math.round(ringBot * 100)}%, transparent) 180deg, color-mix(in srgb, ${hi} ${Math.round(ringBot * 26)}%, transparent) 220deg, transparent 275deg, color-mix(in srgb, ${hi} ${Math.round(ringTop * 100)}%, transparent) 360deg)`
            : `conic-gradient(from 315deg, rgba(255,255,255,0.95) 0deg, rgba(255,255,255,0.32) 40deg, color-mix(in srgb, ${rimShade} 12%, transparent) 105deg, rgba(255,255,255,0.62) 185deg, color-mix(in srgb, ${rimShade} 14%, transparent) 250deg, rgba(255,255,255,0.95) 360deg)`,
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      <span style={{ position: "relative", zIndex: 1, display: "inline-flex" }}>
        {glyph}
      </span>
    </span>
  );
};
