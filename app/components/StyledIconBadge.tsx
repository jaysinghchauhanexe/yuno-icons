import type { IconType } from "react-icons";

export type IconStyleId =
  | "pastel"
  | "chrome"
  | "obsidian"
  | "spotlight"
  | "metallic"
  | "droplet"
  | "plain";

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

interface StyledIconBadgeProps {
  icon: IconType;
  styleId: IconStyleId;
  colorIndex?: number;
  size?: "sm" | "md";
  customIconSize?: number;
  customStrokeWidth?: number;
  customColor?: string;
  customBgColor?: string | null;
  isDarkMode?: boolean;
}

const SIZE_MAP: Record<number, { box: string; circle: string; gridH: string }> = {
  16: { box: "h-[36px] w-[36px] rounded-[9px]", circle: "h-[26px] w-[26px]", gridH: "h-[11px]" },
  20: { box: "h-[44px] w-[44px] rounded-[11px]", circle: "h-[34px] w-[34px]", gridH: "h-[13px]" },
  24: { box: "h-[52px] w-[52px] rounded-[13px]", circle: "h-[40px] w-[40px]", gridH: "h-[15px]" },
  32: { box: "h-[64px] w-[64px] rounded-[16px]", circle: "h-[50px] w-[50px]", gridH: "h-[19px]" },
};

export function StyledIconBadge({
  icon: Icon,
  styleId,
  colorIndex = 0,
  size = "md",
  customIconSize,
  customStrokeWidth,
  customColor,
  customBgColor,
  isDarkMode = true,
}: StyledIconBadgeProps) {
  const iconSize = size === "sm" ? 18 : (customIconSize ?? 24);
  const sizeSpec = SIZE_MAP[iconSize] ?? SIZE_MAP[24];
  const boxSize =
    size === "sm" ? "h-[42px] w-[42px] rounded-[10px]" : sizeSpec.box;
  const strokeWidth = customStrokeWidth ?? 2;
  const iconColor = customColor ?? "#ffffff";
  const hasCustomBg = Boolean(customBgColor);
  const bgTint = customBgColor ?? "#ffffff";

  if (styleId === "plain") {
    const plainColor = !isDarkMode && iconColor.toLowerCase() === "#ffffff" ? "#171717" : iconColor;
    return (
      <span
        className={`relative inline-flex shrink-0 items-center justify-center ${boxSize}`}
      >
        <Icon
          size={iconSize}
          strokeWidth={strokeWidth}
          className="relative z-10 shrink-0"
          style={{ color: plainColor }}
        />
      </span>
    );
  }

  if (styleId === "pastel") {
    const gradient = PASTEL_GRADIENTS[colorIndex % PASTEL_GRADIENTS.length];
    return (
      <span
        className={`relative inline-flex items-center justify-center border border-white/40 shadow-[inset_0_1px_1px_rgba(255,255,255,0.6),0_2px_6px_rgba(0,0,0,0.14)] ${boxSize} ${
          hasCustomBg ? "" : gradient
        }`}
        style={
          hasCustomBg
            ? {
                background: `linear-gradient(to bottom, color-mix(in srgb, ${bgTint} 68%, #ffffff), color-mix(in srgb, ${bgTint} 92%, #000000))`,
              }
            : undefined
        }
      >
        <span className="pointer-events-none absolute inset-[2px] rounded-[7px] border border-white/25" />
        <Icon
          size={iconSize}
          strokeWidth={strokeWidth}
          className="relative drop-shadow-[0_1px_1px_rgba(0,0,0,0.12)]"
          style={{ color: iconColor }}
        />
      </span>
    );
  }

  if (styleId === "chrome") {
    const palette = CHROME_PALETTES[colorIndex % CHROME_PALETTES.length];
    const activeHex = hasCustomBg ? bgTint : palette.hex;
    const activeBase = hasCustomBg ? `color-mix(in srgb, ${bgTint} 8%, #ffffff)` : palette.base;
    const uid = `cr-${size}-${colorIndex}`;
    const stops = (
      <>
        <stop offset="0" stopColor={activeHex} stopOpacity="0.06" />
        <stop offset="0.2" stopColor={activeHex} stopOpacity="0.161" />
        <stop offset="0.5" stopColor={activeHex} stopOpacity="0.268" />
        <stop offset="0.6" stopColor={activeHex} stopOpacity="0.421" />
        <stop offset="0.7" stopColor={activeHex} stopOpacity="0.574" />
        <stop offset="0.8" stopColor={activeHex} stopOpacity="0.729" />
        <stop offset="0.9" stopColor={activeHex} stopOpacity="0.871" />
        <stop offset="1" stopColor={activeHex} stopOpacity="1" />
      </>
    );
    return (
      <span
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden ${boxSize}`}
      >
        <svg
          viewBox="0 0 170 170"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <clipPath id={`${uid}-shape`}>
              <rect width="170" height="170" rx="34.5" />
            </clipPath>
            <linearGradient id={`${uid}-br`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0.5" y2="0.5">
              {stops}
            </linearGradient>
            <linearGradient id={`${uid}-bl`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="-0.5" y2="0.5">
              {stops}
            </linearGradient>
            <linearGradient id={`${uid}-tl`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="-0.5" y2="-0.5">
              {stops}
            </linearGradient>
            <linearGradient id={`${uid}-tr`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0.5" y2="-0.5">
              {stops}
            </linearGradient>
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
          <rect
            x="1.75"
            y="1.75"
            width="166.5"
            height="166.5"
            rx="32.75"
            fill="none"
            stroke="#fff"
            strokeOpacity="0.29"
            strokeWidth="3.5"
          />
        </svg>
        <Icon
          size={iconSize}
          strokeWidth={strokeWidth}
          className="relative z-10 shrink-0"
          style={{ color: palette.icon }}
        />
      </span>
    );
  }

  if (styleId === "spotlight") {
    const gridH = size === "sm" ? "h-[12px]" : sizeSpec.gridH;
    const spotColor = !isDarkMode && iconColor.toLowerCase() === "#ffffff" ? "#171717" : iconColor;
    return (
      <span
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden ${boxSize}`}
      >
        {/* Subtle U-shaped pixel/grid edge shadow */}
        <span
          className={`pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden rounded-b-[13px] ${gridH}`}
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
              backgroundSize: size === "sm" ? "4px 4px" : "5px 5px",
            }}
          />
        </span>
        <Icon
          size={iconSize}
          strokeWidth={strokeWidth}
          className="relative z-10 shrink-0"
          style={{ color: spotColor }}
        />
      </span>
    );
  }

  if (styleId === "metallic") {
    const bg = hasCustomBg
      ? `conic-gradient(from 135deg at 50% 50%, color-mix(in srgb, ${bgTint} 65%, #fff) 0deg, ${bgTint} 35deg, color-mix(in srgb, ${bgTint} 70%, #000) 95deg, ${bgTint} 140deg, color-mix(in srgb, ${bgTint} 65%, #fff) 180deg, ${bgTint} 225deg, color-mix(in srgb, ${bgTint} 55%, #000) 285deg, ${bgTint} 332deg, color-mix(in srgb, ${bgTint} 65%, #fff) 360deg)`
      : METALLIC_PALETTES[colorIndex % METALLIC_PALETTES.length];
    return (
      <span
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden border border-white/45 shadow-[inset_0_1px_2px_rgba(255,255,255,0.55),inset_0_-1px_3px_rgba(0,0,0,0.25),0_2px_6px_rgba(0,0,0,0.16)] ${boxSize}`}
        style={{ background: bg }}
      >
        <span
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.12) 45%, transparent 78%)",
          }}
        />
        <span className="pointer-events-none absolute inset-[2px] rounded-[10px] border border-white/35" />
        <Icon
          size={iconSize}
          strokeWidth={customStrokeWidth ?? 2.2}
          className="relative z-10 shrink-0 drop-shadow-[0_1px_1px_rgba(0,0,0,0.22)]"
          style={{ color: iconColor }}
        />
      </span>
    );
  }

  if (styleId === "droplet") {
    const dropColor =
      !isDarkMode && iconColor.toLowerCase() === "#ffffff"
        ? "#171717"
        : iconColor;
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
    return (
      <span
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full ${boxSize}`}
        style={{
          borderRadius: "9999px",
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
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background: isDarkMode
              ? `radial-gradient(circle at 22% 16%, color-mix(in srgb, ${hi} ${Math.round(shineTop * 100)}%, transparent) 0%, color-mix(in srgb, ${hi} ${Math.round(shineTop * 36)}%, transparent) 26%, transparent 54%), radial-gradient(circle at 80% 84%, color-mix(in srgb, ${hi} ${Math.round(shineBot * 100)}%, transparent) 0%, color-mix(in srgb, ${hi} ${Math.round(shineBot * 34)}%, transparent) 24%, transparent 50%)`
              : `radial-gradient(circle at 22% 16%, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.3) 26%, transparent 56%), radial-gradient(circle at 80% 84%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.12) 24%, transparent 50%)`,
          }}
        />
        {/* Crisp directional meniscus ring (bright top-left, subtle bottom-right, calm sides) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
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
        <Icon
          size={iconSize}
          strokeWidth={strokeWidth}
          className="relative z-10 shrink-0"
          style={{ color: dropColor }}
        />
      </span>
    );
  }

  // Default: obsidian — outer rounded square with subtle radial gradient (darker inside, lighter outside) + inner Figma glass circle
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center ${boxSize}`}
      style={{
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
      {/* Inner Figma glass circle */}
      <span
        className={`pointer-events-none absolute rounded-full ${
          size === "sm" ? "h-[32px] w-[32px]" : sizeSpec.circle
        }`}
        style={{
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
      <Icon
        size={iconSize}
        strokeWidth={strokeWidth}
        className="relative z-10 shrink-0"
        style={{
          color:
            !isDarkMode && iconColor.toLowerCase() === "#ffffff"
              ? "#171717"
              : iconColor,
        }}
      />
    </span>
  );
}
