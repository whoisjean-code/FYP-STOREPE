import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  experimental: { serverActions: { bodySizeLimit: "2mb" } },
  // La web pública es la web estática de la raíz del repo (ver scripts/copiar-assets.mjs).
  async redirects() {
    return [{ source: "/index.html", destination: "/", permanent: true }];
  },
  async rewrites() {
    // Los videos y logos guardados con rutas /media/... viven en public/assets.
    return [{ source: "/media/:ruta*", destination: "/assets/:ruta*" }];
  },
};

export default nextConfig;
