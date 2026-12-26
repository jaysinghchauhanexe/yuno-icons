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
    border: "1px solid rgba(255,255,255,0.4)",
    boxShadow: "inset 0 1px 1px rgba(255,255,255,0.6), 0 2px 6px rgba(0,0,0,0.14)",
  };

  return <span style={style}>{glyph}</span>;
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
        boxShadow: isDark
          ? "inset 0 1px 2px rgba(255,255,255,0.08), inset 0 -1px 3px rgba(0,0,0,0.5), 0 2px 6px rgba(0,0,0,0.18)"
          : "inset 0 1px 1.5px rgba(255,255,255,0.95), inset 0 0 0 1px rgba(0,0,0,0.07), 0 4px 10px rgba(0,0,0,0.09)",
      }}
    >
      {glyph}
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
    ? `radial-gradient(ellipse 72% 95% at 50% 0%, transparent 0%, color-mix(in srgb, ${bgColor} 35%, transparent) 100%)`
    : isDark
      ? "radial-gradient(ellipse 72% 95% at 50% 0%, transparent 0%, rgba(255,255,255,0.28) 100%)"
      : "radial-gradient(ellipse 72% 95% at 50% 0%, transparent 0%, rgba(0,0,0,0.22) 100%)";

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
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: Math.round(box * 0.29),
          background: glow,
        }}
      />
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
        background: `linear-gradient(134deg, ${hex} 0%, color-mix(in srgb, ${hex} 18%, #ffffff) 50%, ${hex} 100%)`,
        border: "1px solid rgba(255,255,255,0.35)",
      }}
    >
      {glyph}
    </span>
  );
};
