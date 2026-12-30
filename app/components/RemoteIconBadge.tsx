"use client";

import { memo, useEffect, useMemo, useRef, useState } from "react";
import { fetchIconSvg, getCachedIconSvg } from "../utils/iconHub";
import type { IconStyleId } from "./StyledIconBadge";

const PASTEL_GRADIENTS = [
  "bg-gradient-to-b from-[#ff9482] to-[#e84b4b]",
  "bg-gradient-to-b from-[#ffe082] to-[#e59835]",
  "bg-gradient-to-b from-[#8ef5b5] to-[#2fc27d]",
  "bg-gradient-to-b from-[#a78bfa] to-[#6348dc]",
  "bg-gradient-to-b from-[#93c5fd] to-[#3b82f6]",
  "bg-gradient-to-b from-[#f9a8d4] to-[#d946ef]",
];

const CHROME_PALETTES = [
  { hex: "#cc17bf", base: "#fdf5fc", icon: "#55104f" },
  { hex: "#f2561d", base: "#fef6f3", icon: "#55104f" },
  { hex: "#e11d48", base: "#fdf4f6", icon: "#4c0519" },
];

const METALLIC_PALETTES = [
  "conic-gradient(from 135deg at 50% 50%, #e879f9 0deg, #c026d3 28deg, #86198f 95deg, #a21caf 140deg, #e879f9 180deg, #a21caf 225deg, #701a75 285deg, #c026d3 332deg, #e879f9 360deg)",
  "conic-gradient(from 135deg at 50% 50%, #fb923c 0deg, #ea580c 28deg, #9a3412 95deg, #c2410c 140deg, #fb923c 180deg, #c2410c 225deg, #7c2d12 285deg, #ea580c 332deg, #fb923c 360deg)",
  "conic-gradient(from 135deg at 50% 50%, #fb7185 0deg, #e11d48 28deg, #9f1239 95deg, #be123c 140deg, #fb7185 180deg, #be123c 225deg, #881337 285deg, #e11d48 332deg, #fb7185 360deg)",
];

const SIZE_MAP: Record<number, { box: string; circle: string; gridH: string }> = {
  16: { box: "h-[36px] w-[36px] rounded-[9px]", circle: "h-[26px] w-[26px]", gridH: "h-[11px]" },
  20: { box: "h-[44px] w-[44px] rounded-[11px]", circle: "h-[34px] w-[34px]", gridH: "h-[13px]" },
  24: { box: "h-[52px] w-[52px] rounded-[13px]", circle: "h-[40px] w-[40px]", gridH: "h-[15px]" },
  32: { box: "h-[64px] w-[64px] rounded-[16px]", circle: "h-[50px] w-[50px]", gridH: "h-[19px]" },
};

interface RemoteIconBadgeProps {
  iconId: string;
  styleId: IconStyleId;
  colorIndex?: number;
  customIconSize?: number;
  customStrokeWidth?: number;
  customColor?: string;
  customBgColor?: string | null;
  customRadius?: number;
  isDarkMode?: boolean;
  label?: string;
}

export const RemoteIconBadge = memo(function RemoteIconBadge({
  iconId,
  styleId,
  colorIndex = 0,
  customIconSize = 24,
  customStrokeWidth = 1.75,
  customColor = "#ffffff",
  customBgColor = null,
  customRadius,
  isDarkMode = true,
  label,
}: RemoteIconBadgeProps) {
  const [rawSvg, setRawSvg] = useState<string | null>(() =>
    getCachedIconSvg(iconId)
  );
  const [inView, setInView] = useState(() => Boolean(getCachedIconSvg(iconId)));
  const hostRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (rawSvg || inView) return;
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [inView]);

  useEffect(() => {
    if (rawSvg || !inView) return;
    let active = true;
    fetchIconSvg(iconId).then((svg) => {
      if (active) setRawSvg(svg);
    });
    return () => {
      active = false;
    };
  }, [iconId, inView, rawSvg]);

  const sizeSpec = SIZE_MAP[customIconSize];
  const dynamicBox = Math.round(customIconSize * 2.15);
  const boxSize = sizeSpec ? sizeSpec.box : "";
  const boxInlineStyle = sizeSpec
    ? undefined
    : {
        width: `${dynamicBox}px`,
        height: `${dynamicBox}px`,
        borderRadius: `${Math.round(dynamicBox * 0.25)}px`,
      };
  const effectiveOuterRadius =
    customRadius ?? (sizeSpec ? parseInt(sizeSpec.box.match(/rounded-\[(\d+)px\]/)?.[1] ?? "13", 10) : Math.round(dynamicBox * 0.25));
  const innerRadiusStyle = {
    borderRadius: `${Math.max(0, effectiveOuterRadius - 2)}px`,
  };
  const radiusStyle =
    customRadius !== undefined
      ? { ...boxInlineStyle, borderRadius: `${customRadius}px` }
      : boxInlineStyle;
  const circleClass = sizeSpec ? sizeSpec.circle : "";
  const circleStyle = sizeSpec
    ? undefined
    : {
        width: `${Math.round(dynamicBox * 0.77)}px`,
        height: `${Math.round(dynamicBox * 0.77)}px`,
      };
  const gridHClass = sizeSpec ? sizeSpec.gridH : "h-[15px]";
  const hasCustomBg = Boolean(customBgColor);
  const bgTint = hasCustomBg
    ? `var(--yuno-live-bg-color, ${customBgColor})`
    : "#ffffff";
  const liveIconColor = `var(--yuno-live-icon-color, ${customColor})`;

  const svgHtml = useMemo(() => {
    if (!rawSvg) return null;
    const isFilledSvg = /stroke="none"/i.test(rawSvg);
    let normalized = rawSvg
      .replace(/width="[^"]*"/i, `width="${customIconSize}"`)
      .replace(/height="[^"]*"/i, `height="${customIconSize}"`);
    if (!isFilledSvg) {
      normalized = normalized.replace(
        /stroke-width="[^"]*"/gi,
        `stroke-width="${customStrokeWidth}"`
      );
    }
    return { __html: normalized };
  }, [rawSvg, customIconSize, customStrokeWidth]);

  if (label !== undefined && !svgHtml) {
    return (
      <span
        ref={hostRef}
        className="flex flex-col items-center justify-center gap-3"
      >
        <span
          aria-hidden="true"
          className={`h-[44px] w-[44px] animate-pulse rounded-[12px] ${
            isDarkMode ? "bg-white/10" : "bg-black/10"
          }`}
        />
        <span
          aria-hidden="true"
          className={`h-2.5 w-14 animate-pulse rounded ${
            isDarkMode ? "bg-white/10" : "bg-black/10"
          }`}
        />
      </span>
    );
  }

  const wrapWithLabel = (badge: React.ReactNode) => {
    if (label === undefined) return badge;
    return (
      <span className="flex flex-col items-center justify-center gap-3">
        {badge}
        <span
          className={`max-w-[120px] truncate text-[10px] transition ${
            isDarkMode
              ? "text-white/35 group-hover:text-white/65"
              : "text-black/45 group-hover:text-black/75"
          }`}
        >
          {label}
        </span>
      </span>
    );
  };

  const renderGlyph = (color: string) => {
    if (!svgHtml) {
      const isLightSurface =
        styleId === "chrome" || (styleId !== "plain" && !isDarkMode);
      return (
        <span
          ref={hostRef}
          aria-hidden="true"
          className={`relative z-10 animate-pulse rounded-[6px] ${
            isLightSurface ? "bg-black/15" : "bg-white/20"
          }`}
          style={{
            width: Math.round(customIconSize * 0.8),
            height: Math.round(customIconSize * 0.8),
          }}
        />
      );
    }
    return (
      <span
        className="relative z-10 inline-flex shrink-0 items-center justify-center"
        style={{ width: customIconSize, height: customIconSize, color }}
        dangerouslySetInnerHTML={svgHtml}
      />
    );
  };

  if (styleId === "plain") {
    return wrapWithLabel(
      <span className={`relative inline-flex shrink-0 items-center justify-center ${boxSize}`}>
        {renderGlyph(liveIconColor)}
      </span>
    );
  }

  if (styleId === "pastel") {
    const gradient = PASTEL_GRADIENTS[colorIndex % PASTEL_GRADIENTS.length];
    return wrapWithLabel(
      <span
        className={`relative inline-flex shrink-0 items-center justify-center border border-white/40 shadow-[inset_0_1px_1px_rgba(255,255,255,0.6),0_2px_6px_rgba(0,0,0,0.14)] ${boxSize} ${
          hasCustomBg ? "" : gradient
        }`}
        style={{
          ...radiusStyle,
          boxShadow:
            "inset 0 2px 3px rgba(255,255,255,0.42), inset 0 -2px 4px rgba(0,0,0,0.18), 0 3px 8px rgba(0,0,0,0.14)",
          ...(hasCustomBg
            ? {
                background: `linear-gradient(to bottom, color-mix(in srgb, ${bgTint} 68%, #ffffff), color-mix(in srgb, ${bgTint} 92%, #000000))`,
              }
            : {}),
        }}
      >
        <span
          className="pointer-events-none absolute inset-[2px] border border-white/25"
          style={innerRadiusStyle}
        />
        {renderGlyph(liveIconColor)}
      </span>
    );
  }

  if (styleId === "chrome") {
    const palette = CHROME_PALETTES[colorIndex % CHROME_PALETTES.length];
    const activeHex = hasCustomBg ? bgTint : palette.hex;
    const activeBase = hasCustomBg
      ? `color-mix(in srgb, ${bgTint} 8%, #ffffff)`
      : palette.base;
    const uid = `rcr-${iconId.replace(/[^a-z0-9]/gi, "")}-${colorIndex}`;
    const svgRx = Math.min(85, Math.max(0, (effectiveOuterRadius / dynamicBox) * 170));
    const innerSvgRx = Math.max(0, svgRx - 1.75);
    const stops = (
      <>
        <stop offset="0" style={{ stopColor: activeHex }} stopOpacity="0.06" />
        <stop offset="0.2" style={{ stopColor: activeHex }} stopOpacity="0.161" />
        <stop offset="0.5" style={{ stopColor: activeHex }} stopOpacity="0.268" />
        <stop offset="0.6" style={{ stopColor: activeHex }} stopOpacity="0.421" />
        <stop offset="0.7" style={{ stopColor: activeHex }} stopOpacity="0.574" />
        <stop offset="0.8" style={{ stopColor: activeHex }} stopOpacity="0.729" />
        <stop offset="0.9" style={{ stopColor: activeHex }} stopOpacity="0.871" />
        <stop offset="1" style={{ stopColor: activeHex }} stopOpacity="1" />
      </>
    );
    return wrapWithLabel(
      <span
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden ${boxSize}`}
        style={radiusStyle}
      >
        <svg viewBox="0 0 170 170" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <clipPath id={`${uid}-shape`}><rect width="170" height="170" rx={svgRx} /></clipPath>
            <linearGradient id={`${uid}-br`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0.5" y2="0.5">{stops}</linearGradient>
            <linearGradient id={`${uid}-bl`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="-0.5" y2="0.5">{stops}</linearGradient>
            <linearGradient id={`${uid}-tl`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="-0.5" y2="-0.5">{stops}</linearGradient>
            <linearGradient id={`${uid}-tr`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0.5" y2="-0.5">{stops}</linearGradient>
          </defs>
          <g clipPath={`url(#${uid}-shape)`}>
            <rect width="170" height="170" fill={activeBase} />
            <g transform="translate(85.2 84.6) rotate(21.8) scale(205.8 100.2)" shapeRendering="crispEdges">
              <rect x="0" y="0" width="3" height="3" fill={`url(#${uid}-br)`} />
              <rect x="-3" y="0" width="3" height="3" fill={`url(#${uid}-bl)`} />
              <rect x="-3" y="-3" width="3" height="3" fill={`url(#${uid}-tl)`} />
              <rect x="0" y="-3" width="3" height="3" fill={`url(#${uid}-tr)`} />
            </g>
          </g>
          <rect x="1.75" y="1.75" width="166.5" height="166.5" rx={innerSvgRx} fill="none" stroke="#fff" strokeOpacity="0.29" strokeWidth="3.5" />
        </svg>
        {renderGlyph(palette.icon)}
      </span>
    );
  }

  if (styleId === "spotlight") {
    return wrapWithLabel(
      <span
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden ${boxSize}`}
        style={radiusStyle}
      >
        <span
          className={`pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden ${gridHClass}`}
          style={{
            borderBottomLeftRadius: `${effectiveOuterRadius}px`,
            borderBottomRightRadius: `${effectiveOuterRadius}px`,
          }}
        >
          <span
            className="absolute inset-0"
            style={{
              background: hasCustomBg
                ? `radial-gradient(ellipse 72% 95% at 50% 0%, transparent 0%, color-mix(in srgb, ${bgTint} 8%, transparent) 48%, color-mix(in srgb, ${bgTint} 32%, transparent) 80%, color-mix(in srgb, ${bgTint} 55%, transparent) 100%)`
                : isDarkMode
                  ? "radial-gradient(ellipse 72% 95% at 50% 0%, transparent 0%, rgba(255,255,255,0.03) 48%, rgba(255,255,255,0.18) 80%, rgba(255,255,255,0.34) 100%)"
                  : "radial-gradient(ellipse 72% 95% at 50% 0%, transparent 0%, rgba(0,0,0,0.03) 48%, rgba(0,0,0,0.14) 80%, rgba(0,0,0,0.26) 100%)",
            }}
          />
          <span
            className="absolute inset-0"
            style={{
              backgroundImage: isDarkMode
                ? "linear-gradient(to right, rgba(16,16,16,0.92) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,16,16,0.92) 1px, transparent 1px)"
                : "linear-gradient(to right, rgba(255,255,255,0.92) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.92) 1px, transparent 1px)",
              backgroundSize: "5px 5px",
            }}
          />
        </span>
        {renderGlyph(liveIconColor)}
      </span>
    );
  }

  if (styleId === "metallic") {
    const bg = hasCustomBg
      ? `conic-gradient(from 135deg at 50% 50%, color-mix(in srgb, ${bgTint} 65%, #fff) 0deg, ${bgTint} 35deg, color-mix(in srgb, ${bgTint} 70%, #000) 95deg, ${bgTint} 140deg, color-mix(in srgb, ${bgTint} 65%, #fff) 180deg, ${bgTint} 225deg, color-mix(in srgb, ${bgTint} 55%, #000) 285deg, ${bgTint} 332deg, color-mix(in srgb, ${bgTint} 65%, #fff) 360deg)`
      : METALLIC_PALETTES[colorIndex % METALLIC_PALETTES.length];
    return wrapWithLabel(
      <span
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden border border-white/45 shadow-[inset_0_1px_2px_rgba(255,255,255,0.55),inset_0_-1px_3px_rgba(0,0,0,0.25),0_2px_6px_rgba(0,0,0,0.16)] ${boxSize}`}
        style={{ background: bg, ...radiusStyle }}
      >
        <span
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.12) 45%, transparent 78%)",
          }}
        />
        <span
          className="pointer-events-none absolute inset-[2px] border border-white/35"
          style={innerRadiusStyle}
        />
        {renderGlyph(liveIconColor)}
      </span>
    );
  }

  if (styleId === "droplet") {
    const base = hasCustomBg
      ? isDarkMode
        ? `color-mix(in srgb, ${bgTint} 78%, #0a0a0c)`
        : `color-mix(in srgb, ${bgTint} 26%, #f5f5f7)`
      : isDarkMode
        ? "#111113"
        : "#f2f2f5";
    // Light reflects nearly white off colored glass — subtle tint keeps it cohesive
    const hi = hasCustomBg
      ? `color-mix(in srgb, ${bgTint} 16%, #ffffff)`
      : "#ffffff";
    const rimShade = hasCustomBg
      ? `color-mix(in srgb, ${bgTint} 48%, #000000)`
      : "#000000";
    const shineTop = hasCustomBg ? 0.34 : 0.18;
    const shineBot = hasCustomBg ? 0.2 : 0.1;
    const ringTop = hasCustomBg ? 0.62 : 0.42;
    const ringBot = hasCustomBg ? 0.32 : 0.2;
    const dropRad = customRadius !== undefined ? `${customRadius}px` : "9999px";
    return wrapWithLabel(
      <span
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full ${boxSize}`}
        style={{
          ...boxInlineStyle,
          borderRadius: dropRad,
          background: isDarkMode
            ? `radial-gradient(circle at 50% 50%, ${base} 46%, color-mix(in srgb, ${rimShade} 38%, ${base}) 80%, color-mix(in srgb, ${hi} 18%, ${base}) 100%)`
            : `radial-gradient(circle at 50% 50%, ${base} 48%, color-mix(in srgb, ${rimShade} 12%, ${base}) 82%, color-mix(in srgb, ${rimShade} 22%, ${base}) 100%)`,
          boxShadow: isDarkMode
            ? `inset 0 0 0 1px color-mix(in srgb, ${hi} ${hasCustomBg ? 18 : 8}%, transparent), inset 0 -2px 6px color-mix(in srgb, ${rimShade} ${hasCustomBg ? 26 : 16}%, transparent), 0 2px 6px rgba(0,0,0,0.28)`
            : `inset 0 0 0 1px color-mix(in srgb, ${rimShade} 8%, transparent), inset 0 -2px 6px color-mix(in srgb, ${rimShade} 6%, transparent), 0 2px 6px color-mix(in srgb, ${rimShade} 6%, transparent)`,
        }}
      >
        {/* Top-left primary glass shine & softer bottom-right bounce */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            borderRadius: dropRad,
            background: isDarkMode
              ? `radial-gradient(circle at 22% 16%, color-mix(in srgb, ${hi} ${Math.round(shineTop * 100)}%, transparent) 0%, color-mix(in srgb, ${hi} ${Math.round(shineTop * 36)}%, transparent) 26%, transparent 54%), radial-gradient(circle at 80% 84%, color-mix(in srgb, ${hi} ${Math.round(shineBot * 100)}%, transparent) 0%, color-mix(in srgb, ${hi} ${Math.round(shineBot * 34)}%, transparent) 24%, transparent 50%)`
              : `radial-gradient(circle at 22% 16%, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.3) 26%, transparent 56%), radial-gradient(circle at 80% 84%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.12) 24%, transparent 50%)`,
          }}
        />
        {/* Crisp directional meniscus ring (bright top-left, subtle bottom-right, calm sides) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            borderRadius: dropRad,
            padding: "1px",
            background: isDarkMode
              ? `conic-gradient(from 315deg, color-mix(in srgb, ${hi} ${Math.round(ringTop * 100)}%, transparent) 0deg, color-mix(in srgb, ${hi} ${Math.round(ringTop * 32)}%, transparent) 40deg, transparent 88deg, color-mix(in srgb, ${hi} ${Math.round(ringBot * 100)}%, transparent) 180deg, color-mix(in srgb, ${hi} ${Math.round(ringBot * 26)}%, transparent) 220deg, transparent 275deg, color-mix(in srgb, ${hi} ${Math.round(ringTop * 100)}%, transparent) 360deg)`
              : `conic-gradient(from 315deg, rgba(255,255,255,0.95) 0deg, rgba(255,255,255,0.32) 40deg, color-mix(in srgb, ${rimShade} 12%, transparent) 105deg, rgba(255,255,255,0.62) 185deg, color-mix(in srgb, ${rimShade} 14%, transparent) 250deg, rgba(255,255,255,0.95) 360deg)`,
            WebkitMask:
              "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />
        {renderGlyph(liveIconColor)}
      </span>
    );
  }

  // Obsidian
  return wrapWithLabel(
    <span
      className={`relative inline-flex shrink-0 items-center justify-center ${boxSize}`}
      style={{
        ...radiusStyle,
        background: hasCustomBg
          ? isDarkMode
            ? `linear-gradient(145deg, color-mix(in srgb, ${bgTint} 55%, #0b0b0b) 0%, color-mix(in srgb, ${bgTint} 78%, #242424) 100%)`
            : `linear-gradient(145deg, color-mix(in srgb, ${bgTint} 16%, #ffffff) 0%, color-mix(in srgb, ${bgTint} 38%, #e4e4e7) 100%)`
          : isDarkMode
            ? "linear-gradient(145deg, #0b0b0b 0%, #171717 55%, #242424 100%)"
            : "linear-gradient(145deg, #fafafa 0%, #efeff1 55%, #e2e2e6 100%)",
        boxShadow: isDarkMode
          ? "inset 0 1px 2px rgba(255,255,255,0.08), inset 0 -1px 3px rgba(0,0,0,0.5), 0 2px 6px rgba(0,0,0,0.18)"
          : "inset 0 1px 1.5px rgba(255,255,255,0.95), inset 0 0 0 1px rgba(0,0,0,0.07), 0 4px 10px rgba(0,0,0,0.09)",
      }}
    >
      <span
        className={`pointer-events-none absolute rounded-full ${circleClass}`}
        style={{
          ...circleStyle,
          background: hasCustomBg
            ? isDarkMode
              ? `radial-gradient(circle at 50% 50%, color-mix(in srgb, ${bgTint} 50%, rgba(16,16,16,0.85)) 40%, color-mix(in srgb, ${bgTint} 70%, rgba(36,36,36,0.75)) 100%)`
              : `radial-gradient(circle at 50% 50%, color-mix(in srgb, ${bgTint} 18%, #ffffff) 40%, color-mix(in srgb, ${bgTint} 35%, #f5f5f7) 100%)`
            : isDarkMode
              ? "radial-gradient(circle at 50% 50%, rgba(16,16,16,0.9) 40%, rgba(36,36,36,0.75) 100%)"
              : "radial-gradient(circle at 50% 50%, #ffffff 45%, #f6f6f8 100%)",
          boxShadow: isDarkMode
            ? "inset 1px 1px 1.5px rgba(255,255,255,0.48), inset -1px -1px 1.5px rgba(255,255,255,0.22), inset 0 4px 8px rgba(0,0,0,0.55), 0 2px 6px rgba(0,0,0,0.55)"
            : "inset 1px 1px 2px rgba(255,255,255,1), inset -1px -1px 2px rgba(0,0,0,0.04), 0 2px 6px rgba(0,0,0,0.06)",
        }}
      />
      {renderGlyph(liveIconColor)}
    </span>
  );
});
