import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Explore Icons",
  description:
    "Search and customize all 15,099 Yuno icons by size, stroke, radius, variant, color, and style.",
  alternates: {
    canonical: "/explore",
  },
};

export default function ExploreLayout({ children }: { children: ReactNode }) {
  return children;
}
