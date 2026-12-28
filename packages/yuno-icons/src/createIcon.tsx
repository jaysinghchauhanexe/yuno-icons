import type { YunoIconProps } from "./types";

export function createYunoIcon(
  displayName: string,
  viewBox: string,
  body: string
) {
  // Strip baked-in per-pack stroke-width so the root strokeWidth prop applies uniformly
  const normalizedBody = body.replace(/\s*stroke-width="[^"]*"/gi, "");
  const isFilled =
    /(Fill|Filled|Solid)(?:Lu|Ta|Fe|Ic|Hi|My)?$/.test(displayName) ||
    (normalizedBody.includes('fill="currentColor"') &&
      !normalizedBody.includes('stroke="currentColor"'));

  function YunoIcon({
    variant,
    size = 24,
    strokeWidth = 1.75,
    color = "currentColor",
    bgColor,
    radius,
    theme = "dark",
    colorIndex = 0,
    className,
  }: YunoIconProps) {
    const glyph = isFilled ? (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox={viewBox}
        fill={color}
        stroke="none"
        className={className}
        dangerouslySetInnerHTML={{ __html: normalizedBody }}
      />
    ) : (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox={viewBox}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        dangerouslySetInnerHTML={{ __html: normalizedBody }}
      />
    );

    if (!variant) return glyph;

    const defaultRadius = Math.round(size * 0.54);
    return variant({
      size,
      strokeWidth,
      color,
      bgColor,
      radius: radius ?? defaultRadius,
      theme,
      colorIndex,
      glyph,
    });
  }

  YunoIcon.displayName = displayName;
  return YunoIcon;
}
