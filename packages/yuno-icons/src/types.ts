import type { ReactNode } from "react";

export interface YunoStyleContext {
  size: number;
  strokeWidth: number;
  color: string;
  bgColor?: string;
  radius: number;
  theme: "dark" | "light";
  colorIndex: number;
  glyph: ReactNode;
}

export type YunoStyleVariant = (ctx: YunoStyleContext) => ReactNode;

export interface YunoIconProps {
  variant?: YunoStyleVariant;
  size?: number;
  strokeWidth?: number;
  color?: string;
  bgColor?: string;
  radius?: number;
  theme?: "dark" | "light";
  colorIndex?: number;
  className?: string;
}
