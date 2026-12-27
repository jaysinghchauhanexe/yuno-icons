import type { MetadataRoute } from "next";

const BASE_URL = "https://yuno-icons.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/explore`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/docs`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
