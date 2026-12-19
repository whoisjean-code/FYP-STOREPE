import type { MetadataRoute } from "next";

// robots.txt de la web pública (el panel y la API no se indexan)
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/login", "/restablecer-clave"] },
    sitemap: "https://www.fypstore.online/sitemap.xml",
  };
}
