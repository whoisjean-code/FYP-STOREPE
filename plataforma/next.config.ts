import type { NextConfig } from "next";
import { cabecerasPanel, cabecerasSeguridad } from "./lib/seguridad/cabeceras";
import { redireccionesDominioAnterior } from "./lib/dominioAnterior";

const cache = (valor: string) => [{ key: "Cache-Control", value: valor }];

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  poweredByHeader: false,
  experimental: { serverActions: { bodySizeLimit: "2mb" } },
  // Cabeceras de seguridad (CSP, HSTS, X-Frame-Options, ...): ver lib/seguridad/cabeceras.ts
  async headers() {
    const seguridad = cabecerasSeguridad({
      supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
      desarrollo: process.env.NODE_ENV !== "production",
    });
    return [
      { source: "/:ruta*", headers: seguridad },
      // Caché: fuentes 1 año; imágenes y videos 7 días (se pueden reemplazar con el mismo nombre);
      // CSS y JS 1 año solo cuando llevan ?v= (la huella que pone copiar-assets.mjs).
      { source: "/assets/:ruta*", headers: cache("public, max-age=604800, stale-while-revalidate=2592000") },
      { source: "/media/:ruta*", headers: cache("public, max-age=604800, stale-while-revalidate=2592000") },
      { source: "/assets/fonts/:ruta*", headers: cache("public, max-age=31536000, immutable") },
      {
        source: "/:archivo(styles.css|tailwind.css|app.js|callout-deck.js|cookies.js|ubigeo-peru.js)",
        has: [{ type: "query", key: "v" }],
        headers: cache("public, max-age=31536000, immutable"),
      },
      { source: "/admin/:ruta*", headers: cabecerasPanel },
      { source: "/api/:ruta*", headers: cabecerasPanel },
    ];
  },
  // La web pública es la web estática de la raíz del repo (ver scripts/copiar-assets.mjs).
  async redirects() {
    return [
      ...redireccionesDominioAnterior(),
      { source: "/index.html", destination: "/", permanent: true },
    ];
  },
  async rewrites() {
    // Los videos y logos guardados con rutas /media/... viven en public/assets.
    return [
      { source: "/media/:ruta*", destination: "/assets/:ruta*" },
      // Rutas donde el iPhone busca el icono por su cuenta; sin ellas respondían 404.
      { source: "/apple-touch-icon.png", destination: "/panel/icono-apple-180.png" },
      { source: "/apple-touch-icon-precomposed.png", destination: "/panel/icono-apple-180.png" },
    ];
  },
};

export default nextConfig;
