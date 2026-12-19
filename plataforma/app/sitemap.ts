import type { MetadataRoute } from "next";

// Páginas públicas para Google
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.fypstore.online";
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/popping-jacky.html`, changeFrequency: "weekly", priority: 0.8 },
  ];
}
