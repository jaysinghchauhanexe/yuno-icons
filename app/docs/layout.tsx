import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Installation, usage, props reference, styles, keyboard shortcuts, and Figma plugin guide for yuno-icons.",
  alternates: {
    canonical: "/docs",
  },
};

export default function DocsLayout({ children }: { children: ReactNode }) {
  return children;
}
