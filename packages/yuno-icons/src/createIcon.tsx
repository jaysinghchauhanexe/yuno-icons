import type { YunoIconProps } from "./types";

export function createYunoIcon(
  displayName: string,
  viewBox: string,
  body: string
) {
  function YunoIcon({
    variant,
    size = 24,
    strokeWidth = 2,
    color = "currentColor",
    bgColor,
    radius,
    theme = "dark",
    colorIndex = 0,
    className,
  }: YunoIconProps) {
    const resolvedColor =
      variant && color === "currentColor"
        ? theme === "light"
          ? "#171717"
          : "#ffffff"
        : color;

    const glyph = (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox={viewBox}
        fill="none"
        stroke={resolvedColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        dangerouslySetInnerHTML={{ __html: body }}
      />
    );

    if (!variant) return glyph;

    const defaultRadius = Math.round(size * 0.54);
    return variant({
      size,
      strokeWidth,
      color: resolvedColor,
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
