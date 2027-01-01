import type { NextConfig } from "next";
import { cabecerasPanel, cabecerasSeguridad, PAGINAS_ESTRICTAS } from "./lib/seguridad/cabeceras";
import { redireccionesDominioAnterior } from "./lib/dominioAnterior";

const cache = (valor: string) => [{ key: "Cache-Control", value: valor }];

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  poweredByHeader: false,
  experimental: { serverActions: { bodySizeLimit: "2mb" } },
  // Cabeceras de seguridad (CSP, HSTS, X-Frame-Options, ...): ver lib/seguridad/cabeceras.ts
  async headers() {
    const opciones = {
      supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
      desarrollo: process.env.NODE_ENV !== "production",
    };
    const estrictas = cabecerasSeguridad({ ...opciones, estricta: true });
    const inmutable = cache("public, max-age=31536000, immutable");
    const conHuella = [{ type: "query" as const, key: "v" }];
    return [
      { source: "/:ruta*", headers: cabecerasSeguridad(opciones) },
      // La web pública reemplaza las anteriores por las estrictas (sin scripts en línea).
      ...PAGINAS_ESTRICTAS.map((source) => ({ source, headers: estrictas })),
      // Caché: 1 año cuando la dirección lleva ?v= (la huella que pone copiar-assets.mjs, cambia con el archivo);
      // sin ella, 7 días, porque el archivo se puede reemplazar con el mismo nombre.
      { source: "/assets/:ruta*", headers: cache("public, max-age=604800, stale-while-revalidate=2592000") },
      { source: "/media/:ruta*", headers: cache("public, max-age=604800, stale-while-revalidate=2592000") },
      { source: "/assets/:ruta*", has: conHuella, headers: inmutable },
      // aliados.js, eventos-calendario.js, tarifas-envio.js y anuncio.js no van aquí: salen del panel y cambian sin desplegar.
      {
        source: "/:archivo(styles.css|tailwind.css|arranque.js|config.js|app.js|popping-jacky.js|callout-deck.js|cookies.js|ubigeo-peru.js|ano-nuevo.js)",
        has: conHuella,
        headers: inmutable,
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
