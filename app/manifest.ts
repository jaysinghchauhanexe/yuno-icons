import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Yuno icons",
    short_name: "Yuno icons",
    description:
      "15,099 consistent 24px icons with 7 tree-shakable signature styles.",
    start_url: "/",
    display: "standalone",
    background_color: "#0f0f0f",
    theme_color: "#f2561d",
    icons: [
      {
        src: "/yuno-logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
