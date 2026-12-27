import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Explore Icons",
  description:
    "Search and customize all 15,098 Yuno icons by size, stroke, radius, variant, color, and style.",
};

export default function ExploreLayout({ children }: { children: ReactNode }) {
  return children;
}
