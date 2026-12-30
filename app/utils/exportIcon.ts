import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { IconType } from "react-icons";
import type { IconStyleId } from "../components/StyledIconBadge";

const PASTEL_STOPS: [string, string][] = [
  ["#ff9482", "#e84b4b"],
  ["#ffe082", "#e59835"],
  ["#8ef5b5", "#2fc27d"],
  ["#a78bfa", "#6348dc"],
  ["#93c5fd", "#3b82f6"],
  ["#f9a8d4", "#d946ef"],
];

const CHROME_STOPS: [string, string, string][] = [
  ["#d23ee0", "#f3dcf8", "#b81fc7"],
  ["#f25e28", "#fbdccb", "#e5501e"],
  ["#ef4466", "#fcd8de", "#d8274d"],
  ["#e076eb", "#f7e6fb", "#c026d3"],
  ["#f6885c", "#fde6d8", "#ea580c"],
  ["#f57a93", "#fde4e8", "#e11d48"],
];

function extractIconInner(Icon: IconType, color: string): {
  viewBox: string;
  inner: string;
} {
  const markup = renderToStaticMarkup(
    createElement(Icon, { size: 24, color })
  );
  const viewBoxMatch = markup.match(/viewBox="([^"]+)"/);
  const viewBox = viewBoxMatch ? viewBoxMatch[1] : "0 0 24 24";
  const innerMatch = markup.match(/<svg[^>]*>([\s\S]*)<\/svg>/);
  const rawInner = innerMatch ? innerMatch[1] : "";
  // Ensure strokes/fills use explicit color instead of currentColor for standalone exports
  const inner = rawInner.replace(/currentColor/g, color);
  return { viewBox, inner };
}

export interface StyledExportOptions {
  iconSize?: number;
  strokeWidth?: number;
  iconColor?: string;
  bgColor?: string | null;
  borderRadius?: number;
}

export function buildStyledSvgFromParts(
  viewBox: string,
  rawInner: string,
  styleId: IconStyleId,
  colorIndex = 0,
  options: StyledExportOptions = {}
): string {
  const iconSize = options.iconSize ?? 24;
  const strokeWidth = options.strokeWidth ?? 1.75;
  const iconColor = options.iconColor ?? "#ffffff";
  const hasCustomBg = Boolean(options.bgColor);
  const bgTint = options.bgColor ?? "#ffffff";
  const size =
    iconSize === 16 ? 36 : iconSize === 20 ? 44 : iconSize === 32 ? 64 : 52;
  const rx = options.borderRadius ?? Math.round(size * 0.25);
  const offset = (size - iconSize) / 2;

  const cleanInner = (color: string) =>
    rawInner
      .replace(/currentColor/g, color)
      .replace(/stroke-width="[^"]*"/gi, `stroke-width="${strokeWidth}"`);

  if (styleId === "plain") {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${iconSize}" height="${iconSize}" viewBox="${viewBox}" fill="none" stroke="${iconColor}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">
  ${cleanInner(iconColor)}
</svg>`;
  }

  if (styleId === "pastel") {
    const [top, bottom] = PASTEL_STOPS[colorIndex % PASTEL_STOPS.length];
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${hasCustomBg ? bgTint : top}" stop-opacity="${hasCustomBg ? "0.78" : "1"}" />
      <stop offset="100%" stop-color="${hasCustomBg ? bgTint : bottom}" />
    </linearGradient>
  </defs>
  <rect x="0.5" y="0.5" width="${size - 1}" height="${size - 1}" rx="${rx}" fill="url(#bg)" stroke="rgba(255,255,255,0.45)" />
  <rect x="3" y="3" width="${size - 6}" height="${size - 6}" rx="${Math.max(rx - 3, 4)}" stroke="rgba(255,255,255,0.28)" />
  <svg x="${offset}" y="${offset}" width="${iconSize}" height="${iconSize}" viewBox="${viewBox}" fill="none" stroke="${iconColor}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">
    ${cleanInner(iconColor)}
  </svg>
</svg>`;
  }

  if (styleId === "chrome") {
    const palette =
      colorIndex % 3 === 0
        ? { hex: "#cc17bf", base: "#fdf5fc", icon: "#55104f" }
        : colorIndex % 3 === 1
          ? { hex: "#f2561d", base: "#fef6f3", icon: "#55104f" }
          : { hex: "#e11d48", base: "#fdf4f6", icon: "#4c0519" };
    const activeHex = hasCustomBg ? bgTint : palette.hex;
    const stops = `<stop offset="0" stop-color="${activeHex}" stop-opacity="0.06"/><stop offset="0.2" stop-color="${activeHex}" stop-opacity="0.161"/><stop offset="0.5" stop-color="${activeHex}" stop-opacity="0.268"/><stop offset="0.6" stop-color="${activeHex}" stop-opacity="0.421"/><stop offset="0.7" stop-color="${activeHex}" stop-opacity="0.574"/><stop offset="0.8" stop-color="${activeHex}" stop-opacity="0.729"/><stop offset="0.9" stop-color="${activeHex}" stop-opacity="0.871"/><stop offset="1" stop-color="${activeHex}" stop-opacity="1"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 170 170" fill="none">
  <defs>
    <clipPath id="shape"><rect width="170" height="170" rx="34.5"/></clipPath>
    <linearGradient id="br" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0.5" y2="0.5">${stops}</linearGradient>
    <linearGradient id="bl" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="-0.5" y2="0.5">${stops}</linearGradient>
    <linearGradient id="tl" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="-0.5" y2="-0.5">${stops}</linearGradient>
    <linearGradient id="tr" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0.5" y2="-0.5">${stops}</linearGradient>
  </defs>
  <g clip-path="url(#shape)">
    <rect width="170" height="170" fill="${palette.base}"/>
    <g transform="translate(85.2 84.6) rotate(21.8) scale(205.8 100.2)" shape-rendering="crispEdges">
      <rect x="0" y="0" width="3" height="3" fill="url(#br)"/>
      <rect x="-3" y="0" width="3" height="3" fill="url(#bl)"/>
      <rect x="-3" y="-3" width="3" height="3" fill="url(#tl)"/>
      <rect x="0" y="-3" width="3" height="3" fill="url(#tr)"/>
    </g>
  </g>
  <rect x="1.75" y="1.75" width="166.5" height="166.5" rx="32.75" fill="none" stroke="#fff" stroke-opacity=".29" stroke-width="3.5"/>
  <svg x="46" y="46" width="78" height="78" viewBox="${viewBox}" fill="none" stroke="${palette.icon}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">
    ${cleanInner(palette.icon)}
  </svg>
</svg>`;
  }

  if (styleId === "spotlight") {
    const glowColor = hasCustomBg ? bgTint : "#ffffff";
    const gridH = Math.round(size * 0.29);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none">
  <defs>
    <radialGradient id="spotGlow" cx="50%" cy="0%" r="92%" fx="50%" fy="0%">
      <stop offset="0%" stop-color="${glowColor}" stop-opacity="0" />
      <stop offset="48%" stop-color="${glowColor}" stop-opacity="0.06" />
      <stop offset="80%" stop-color="${glowColor}" stop-opacity="0.28" />
      <stop offset="100%" stop-color="${glowColor}" stop-opacity="0.48" />
    </radialGradient>
    <pattern id="pixelGrid" width="5" height="5" patternUnits="userSpaceOnUse">
      <rect width="4" height="4" fill="#ffffff" />
    </pattern>
    <mask id="gridMask">
      <rect x="0" y="${size - gridH}" width="${size}" height="${gridH}" fill="url(#pixelGrid)" />
    </mask>
    <clipPath id="bottomCurve">
      <rect x="0" y="${size - gridH}" width="${size}" height="${gridH}" rx="${rx}" />
    </clipPath>
  </defs>
  <g clip-path="url(#bottomCurve)">
    <rect x="0" y="${size - gridH}" width="${size}" height="${gridH}" fill="url(#spotGlow)" mask="url(#gridMask)" />
  </g>
  <svg x="${offset}" y="${offset}" width="${iconSize}" height="${iconSize}" viewBox="${viewBox}" fill="none" stroke="${iconColor}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">
    ${cleanInner(iconColor)}
  </svg>
</svg>`;
  }

  if (styleId === "droplet") {
    const dropRx = options.borderRadius ?? Math.round(size / 2);
    const bodyBase = hasCustomBg ? bgTint : "#141416";
    const rimTint = hasCustomBg ? bgTint : "#ffffff";
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none">
  <defs>
    <radialGradient id="dropInnerRim" cx="50%" cy="50%" r="50%">
      <stop offset="68%" stop-color="${bodyBase}" stop-opacity="0" />
      <stop offset="88%" stop-color="${rimTint}" stop-opacity="${hasCustomBg ? "0.24" : "0.14"}" />
      <stop offset="100%" stop-color="${rimTint}" stop-opacity="${hasCustomBg ? "0.5" : "0.34"}" />
    </radialGradient>
    <linearGradient id="dropRim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${rimTint}" stop-opacity="${hasCustomBg ? "0.62" : "0.42"}" />
      <stop offset="50%" stop-color="${rimTint}" stop-opacity="0.08" />
      <stop offset="100%" stop-color="${rimTint}" stop-opacity="${hasCustomBg ? "0.34" : "0.22"}" />
    </linearGradient>
  </defs>
  <rect x="0.5" y="0.5" width="${size - 1}" height="${size - 1}" rx="${dropRx}" fill="${bodyBase}" />
  <rect x="0.5" y="0.5" width="${size - 1}" height="${size - 1}" rx="${dropRx}" fill="url(#dropInnerRim)" stroke="url(#dropRim)" stroke-width="1" />
  <svg x="${offset}" y="${offset}" width="${iconSize}" height="${iconSize}" viewBox="${viewBox}" fill="none" stroke="${iconColor}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">
    ${cleanInner(iconColor)}
  </svg>
</svg>`;
  }

  if (styleId === "metallic") {
    const [c1, c2, c3] = hasCustomBg
      ? [bgTint, bgTint, bgTint]
      : colorIndex % 3 === 0
        ? ["#86198f", "#e879f9", "#701a75"]
        : colorIndex % 3 === 1
          ? ["#9a3412", "#fb923c", "#7c2d12"]
          : ["#9f1239", "#fb7185", "#881337"];
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c2}" />
      <stop offset="30%" stop-color="${c1}" />
      <stop offset="50%" stop-color="${c2}" />
      <stop offset="70%" stop-color="${c3}" />
      <stop offset="100%" stop-color="${c2}" />
    </linearGradient>
    <radialGradient id="scrim" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.28" />
      <stop offset="45%" stop-color="#000000" stop-opacity="0.12" />
      <stop offset="78%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect x="0.5" y="0.5" width="${size - 1}" height="${size - 1}" rx="${rx}" fill="url(#bg)" stroke="rgba(255,255,255,0.45)" />
  <rect x="0.5" y="0.5" width="${size - 1}" height="${size - 1}" rx="${rx}" fill="url(#scrim)" />
  <rect x="2.5" y="2.5" width="${size - 5}" height="${size - 5}" rx="${Math.max(rx - 3, 4)}" stroke="rgba(255,255,255,0.35)" />
  <svg x="${offset}" y="${offset}" width="${iconSize}" height="${iconSize}" viewBox="${viewBox}" fill="none" stroke="${iconColor}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">
    ${cleanInner(iconColor)}
  </svg>
</svg>`;
  }

  // Obsidian
  const outer0 = hasCustomBg ? bgTint : "#0b0b0b";
  const outer1 = hasCustomBg ? bgTint : "#171717";
  const outer2 = hasCustomBg ? bgTint : "#242424";
  const r = Math.round(size * 0.385);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none">
  <defs>
    <radialGradient id="outerBg" cx="50%" cy="50%" r="70%">
      <stop offset="35%" stop-color="${outer0}" stop-opacity="${hasCustomBg ? "0.65" : "1"}" />
      <stop offset="75%" stop-color="${outer1}" stop-opacity="${hasCustomBg ? "0.8" : "1"}" />
      <stop offset="100%" stop-color="${outer2}" />
    </radialGradient>
    <radialGradient id="glassFill" cx="50%" cy="50%" r="55%">
      <stop offset="40%" stop-color="#101010" stop-opacity="0.72" />
      <stop offset="100%" stop-color="#242424" stop-opacity="0.55" />
    </radialGradient>
    <linearGradient id="glassRim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.55" />
      <stop offset="45%" stop-color="#ffffff" stop-opacity="0.06" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.28" />
    </linearGradient>
  </defs>
  <rect x="0.5" y="0.5" width="${size - 1}" height="${size - 1}" rx="${rx}" fill="url(#outerBg)" stroke="rgba(255,255,255,0.08)" />
  <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="url(#glassFill)" stroke="url(#glassRim)" stroke-width="1.2" />
  <svg x="${offset}" y="${offset}" width="${iconSize}" height="${iconSize}" viewBox="${viewBox}" fill="none" stroke="${iconColor}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">
    ${cleanInner(iconColor)}
  </svg>
</svg>`;
}

async function renderSvgToPngBlob(
  svg: string,
  size: number,
  scale = 4
): Promise<Blob | null> {
  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  try {
    const img = new Image();
    img.crossOrigin = "anonymous";
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = (e) => reject(e);
      img.src = url;
    });
    const canvas = document.createElement("canvas");
    canvas.width = size * scale;
    canvas.height = size * scale;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), "image/png")
    );
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function copyRemoteStyledSvg(
  rawSvg: string,
  styleId: IconStyleId,
  colorIndex = 0,
  options: StyledExportOptions = {}
): Promise<boolean> {
  const viewBoxMatch = rawSvg.match(/viewBox="([^"]+)"/);
  const viewBox = viewBoxMatch ? viewBoxMatch[1] : "0 0 24 24";
  const innerMatch = rawSvg.match(/<svg[^>]*>([\s\S]*)<\/svg>/);
  const inner = innerMatch ? innerMatch[1] : "";
  const svg = buildStyledSvgFromParts(viewBox, inner, styleId, colorIndex, options);
  const iconSize = options.iconSize ?? 24;
  const size =
    styleId === "plain"
      ? iconSize
      : iconSize === 16
        ? 36
        : iconSize === 20
          ? 44
          : iconSize === 32
            ? 64
            : 52;

  // Write BOTH text/plain (SVG code for Figma/VS Code) and image/png (for Canva/PowerPoint/Slack)
  if (typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
    try {
      const pngScale = Math.max(8, Math.ceil(1024 / size));
      const pngPromise = renderSvgToPngBlob(svg, size, pngScale);
      const pngBlob = await pngPromise;
      if (pngBlob) {
        await navigator.clipboard.write([
          new ClipboardItem({
            "text/plain": new Blob([svg], { type: "text/plain" }),
            "image/png": pngBlob,
          }),
        ]);
        return true;
      }
    } catch {
      // Fall back to plain text SVG copy below
    }
  }

  try {
    await navigator.clipboard.writeText(svg);
    return true;
  } catch {
    return false;
  }
}

export async function downloadRemoteStyledSvg(
  rawSvg: string,
  styleId: IconStyleId,
  colorIndex: number,
  name: string,
  options: StyledExportOptions = {}
) {
  const viewBoxMatch = rawSvg.match(/viewBox="([^"]+)"/);
  const viewBox = viewBoxMatch ? viewBoxMatch[1] : "0 0 24 24";
  const innerMatch = rawSvg.match(/<svg[^>]*>([\s\S]*)<\/svg>/);
  const inner = innerMatch ? innerMatch[1] : "";
  const svg = buildStyledSvgFromParts(viewBox, inner, styleId, colorIndex, options);
  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${sanitizeFilename(name)}-${styleId}.svg`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export async function downloadRemoteStyledPng(
  rawSvg: string,
  styleId: IconStyleId,
  colorIndex: number,
  name: string,
  options: StyledExportOptions = {},
  scale = 4
) {
  const viewBoxMatch = rawSvg.match(/viewBox="([^"]+)"/);
  const viewBox = viewBoxMatch ? viewBoxMatch[1] : "0 0 24 24";
  const innerMatch = rawSvg.match(/<svg[^>]*>([\s\S]*)<\/svg>/);
  const inner = innerMatch ? innerMatch[1] : "";
  const svg = buildStyledSvgFromParts(viewBox, inner, styleId, colorIndex, options);
  const iconSize = options.iconSize ?? 24;
  const size =
    iconSize === 16 ? 36 : iconSize === 20 ? 44 : iconSize === 32 ? 64 : 52;
  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const img = new Image();
  img.crossOrigin = "anonymous";
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = (e) => reject(e);
    img.src = url;
  });

  const canvas = document.createElement("canvas");
  canvas.width = size * scale;
  canvas.height = size * scale;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const pngUrl = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = pngUrl;
    a.download = `${sanitizeFilename(name)}-${styleId}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  URL.revokeObjectURL(url);
}

export function buildStyledIconSvg(
  Icon: IconType,
  styleId: IconStyleId,
  colorIndex = 0
): string {
  const size = 52;
  const iconSize = 24;
  const offset = (size - iconSize) / 2;

  if (styleId === "plain") {
    const { viewBox, inner } = extractIconInner(Icon, "#ffffff");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${iconSize}" height="${iconSize}" viewBox="${viewBox}" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  ${inner}
</svg>`;
  }

  if (styleId === "pastel") {
    const [top, bottom] = PASTEL_STOPS[colorIndex % PASTEL_STOPS.length];
    const { viewBox, inner } = extractIconInner(Icon, "#ffffff");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${top}" />
      <stop offset="100%" stop-color="${bottom}" />
    </linearGradient>
  </defs>
  <rect x="0.5" y="0.5" width="${size - 1}" height="${size - 1}" rx="13" fill="url(#bg)" stroke="rgba(255,255,255,0.45)" />
  <rect x="3" y="3" width="${size - 6}" height="${size - 6}" rx="10" stroke="rgba(255,255,255,0.28)" />
  <svg x="${offset}" y="${offset}" width="${iconSize}" height="${iconSize}" viewBox="${viewBox}" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    ${inner}
  </svg>
</svg>`;
  }

  if (styleId === "chrome") {
    const palette =
      colorIndex % 3 === 0
        ? { hex: "#cc17bf", base: "#fdf5fc", icon: "#55104f" }
        : colorIndex % 3 === 1
          ? { hex: "#f2561d", base: "#fef6f3", icon: "#55104f" }
          : { hex: "#e11d48", base: "#fdf4f6", icon: "#4c0519" };
    const { viewBox, inner } = extractIconInner(Icon, palette.icon);
    const stops = `<stop offset="0" stop-color="${palette.hex}" stop-opacity="0.06"/><stop offset="0.2" stop-color="${palette.hex}" stop-opacity="0.161"/><stop offset="0.5" stop-color="${palette.hex}" stop-opacity="0.268"/><stop offset="0.6" stop-color="${palette.hex}" stop-opacity="0.421"/><stop offset="0.7" stop-color="${palette.hex}" stop-opacity="0.574"/><stop offset="0.8" stop-color="${palette.hex}" stop-opacity="0.729"/><stop offset="0.9" stop-color="${palette.hex}" stop-opacity="0.871"/><stop offset="1" stop-color="${palette.hex}" stop-opacity="1"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 170 170" fill="none">
  <defs>
    <clipPath id="shape"><rect width="170" height="170" rx="34.5"/></clipPath>
    <linearGradient id="br" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0.5" y2="0.5">${stops}</linearGradient>
    <linearGradient id="bl" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="-0.5" y2="0.5">${stops}</linearGradient>
    <linearGradient id="tl" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="-0.5" y2="-0.5">${stops}</linearGradient>
    <linearGradient id="tr" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0.5" y2="-0.5">${stops}</linearGradient>
  </defs>
  <g clip-path="url(#shape)">
    <rect width="170" height="170" fill="${palette.base}"/>
    <g transform="translate(85.2 84.6) rotate(21.8) scale(205.8 100.2)" shape-rendering="crispEdges">
      <rect x="0" y="0" width="3" height="3" fill="url(#br)"/>
      <rect x="-3" y="0" width="3" height="3" fill="url(#bl)"/>
      <rect x="-3" y="-3" width="3" height="3" fill="url(#tl)"/>
      <rect x="0" y="-3" width="3" height="3" fill="url(#tr)"/>
    </g>
  </g>
  <rect x="1.75" y="1.75" width="166.5" height="166.5" rx="32.75" fill="none" stroke="#fff" stroke-opacity=".29" stroke-width="3.5"/>
  <svg x="46" y="46" width="78" height="78" viewBox="${viewBox}" fill="none" stroke="${palette.icon}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    ${inner}
  </svg>
</svg>`;
  }

  if (styleId === "spotlight") {
    const { viewBox, inner } = extractIconInner(Icon, "#ffffff");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none">
  <defs>
    <radialGradient id="spotGlow" cx="50%" cy="0%" r="92%" fx="50%" fy="0%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
      <stop offset="48%" stop-color="#ffffff" stop-opacity="0.03" />
      <stop offset="80%" stop-color="#ffffff" stop-opacity="0.18" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.34" />
    </radialGradient>
    <pattern id="pixelGrid" width="5" height="5" patternUnits="userSpaceOnUse">
      <rect width="4" height="4" fill="#ffffff" />
    </pattern>
    <mask id="gridMask">
      <rect x="0" y="37" width="52" height="15" fill="url(#pixelGrid)" />
    </mask>
    <clipPath id="bottomCurve">
      <path d="M0 37 H52 V39 C52 46.18 46.18 52 39 52 H13 C5.82 52 0 46.18 0 39 Z" />
    </clipPath>
  </defs>
  <g clip-path="url(#bottomCurve)">
    <rect x="0" y="37" width="52" height="15" fill="url(#spotGlow)" mask="url(#gridMask)" />
  </g>
  <svg x="${offset}" y="${offset}" width="${iconSize}" height="${iconSize}" viewBox="${viewBox}" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    ${inner}
  </svg>
</svg>`;
  }

  if (styleId === "droplet") {
    const dropRx = Math.round(size / 2);
    const { viewBox, inner } = extractIconInner(Icon, "#ffffff");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none">
  <defs>
    <radialGradient id="dropInnerRim" cx="50%" cy="50%" r="50%">
      <stop offset="68%" stop-color="#141416" stop-opacity="0" />
      <stop offset="88%" stop-color="#ffffff" stop-opacity="0.14" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.34" />
    </radialGradient>
    <linearGradient id="dropRim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.42" />
      <stop offset="50%" stop-color="#ffffff" stop-opacity="0.08" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.22" />
    </linearGradient>
  </defs>
  <rect x="0.5" y="0.5" width="${size - 1}" height="${size - 1}" rx="${dropRx}" fill="#141416" />
  <rect x="0.5" y="0.5" width="${size - 1}" height="${size - 1}" rx="${dropRx}" fill="url(#dropInnerRim)" stroke="url(#dropRim)" stroke-width="1" />
  <svg x="${offset}" y="${offset}" width="${iconSize}" height="${iconSize}" viewBox="${viewBox}" fill="none" stroke="#ffffff" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
    ${inner}
  </svg>
</svg>`;
  }

  if (styleId === "metallic") {
    const [c1, c2, c3] =
      colorIndex % 3 === 0
        ? ["#86198f", "#e879f9", "#701a75"]
        : colorIndex % 3 === 1
          ? ["#9a3412", "#fb923c", "#7c2d12"]
          : ["#9f1239", "#fb7185", "#881337"];
    const { viewBox, inner } = extractIconInner(Icon, "#ffffff");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c2}" />
      <stop offset="30%" stop-color="${c1}" />
      <stop offset="50%" stop-color="${c2}" />
      <stop offset="70%" stop-color="${c3}" />
      <stop offset="100%" stop-color="${c2}" />
    </linearGradient>
    <radialGradient id="scrim" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.28" />
      <stop offset="45%" stop-color="#000000" stop-opacity="0.12" />
      <stop offset="78%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect x="0.5" y="0.5" width="${size - 1}" height="${size - 1}" rx="13" fill="url(#bg)" stroke="rgba(255,255,255,0.45)" />
  <rect x="0.5" y="0.5" width="${size - 1}" height="${size - 1}" rx="13" fill="url(#scrim)" />
  <rect x="2.5" y="2.5" width="${size - 5}" height="${size - 5}" rx="10.5" stroke="rgba(255,255,255,0.35)" />
  <svg x="${offset}" y="${offset}" width="${iconSize}" height="${iconSize}" viewBox="${viewBox}" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    ${inner}
  </svg>
</svg>`;
  }

  // Default: obsidian — outer rounded square radial gradient + inner Figma glass circle
  const { viewBox, inner } = extractIconInner(Icon, "#ffffff");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none">
  <defs>
    <radialGradient id="outerBg" cx="50%" cy="50%" r="70%">
      <stop offset="35%" stop-color="#0b0b0b" />
      <stop offset="75%" stop-color="#171717" />
      <stop offset="100%" stop-color="#242424" />
    </radialGradient>
    <radialGradient id="glassFill" cx="50%" cy="50%" r="55%">
      <stop offset="40%" stop-color="#101010" stop-opacity="0.92" />
      <stop offset="100%" stop-color="#242424" stop-opacity="0.8" />
    </radialGradient>
    <linearGradient id="glassRim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.55" />
      <stop offset="45%" stop-color="#ffffff" stop-opacity="0.06" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.28" />
    </linearGradient>
  </defs>
  <rect x="0.5" y="0.5" width="${size - 1}" height="${size - 1}" rx="13" fill="url(#outerBg)" stroke="rgba(255,255,255,0.08)" />
  <circle cx="${size / 2}" cy="${size / 2}" r="20" fill="url(#glassFill)" stroke="url(#glassRim)" stroke-width="1.2" />
  <svg x="${offset}" y="${offset}" width="${iconSize}" height="${iconSize}" viewBox="${viewBox}" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    ${inner}
  </svg>
</svg>`;
}

export function sanitizeFilename(name: string): string {
  return name.replace(/[^a-z0-9-_]+/gi, "-").replace(/^-|-$/g, "");
}

export async function copyStyledIconSvg(
  Icon: IconType,
  styleId: IconStyleId,
  colorIndex = 0
): Promise<boolean> {
  const svg = buildStyledIconSvg(Icon, styleId, colorIndex);
  try {
    await navigator.clipboard.writeText(svg);
    return true;
  } catch {
    return false;
  }
}

export function downloadStyledIconSvg(
  Icon: IconType,
  styleId: IconStyleId,
  colorIndex: number,
  name: string
) {
  const svg = buildStyledIconSvg(Icon, styleId, colorIndex);
  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${sanitizeFilename(name)}-${styleId}.svg`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export async function downloadStyledIconPng(
  Icon: IconType,
  styleId: IconStyleId,
  colorIndex: number,
  name: string,
  scale = 4
) {
  const svg = buildStyledIconSvg(Icon, styleId, colorIndex);
  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const img = new Image();
  img.crossOrigin = "anonymous";

  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = (e) => reject(e);
    img.src = url;
  });

  const canvas = document.createElement("canvas");
  canvas.width = 52 * scale;
  canvas.height = 52 * scale;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const pngUrl = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = pngUrl;
    a.download = `${sanitizeFilename(name)}-${styleId}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  URL.revokeObjectURL(url);
}
