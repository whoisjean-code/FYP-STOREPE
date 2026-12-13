"use client";
import { useEffect, useState } from "react";
import { Play, X } from "lucide-react";
import type { Video } from "@/lib/tipos";
import { resolverVideo } from "@/lib/embed";
import { ReproductorVideo } from "./ReproductorVideo";

export function GaleriaVideos({
  id, titulo, subtitulo, videos, fondo = "blanco",
}: { id: string; titulo: string; subtitulo: string; videos: Video[]; fondo?: "blanco" | "niebla" }) {
  const [abierto, setAbierto] = useState<Video | null>(null);
  useEffect(() => {
    const f = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(null);
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, []);
  if (videos.length === 0) return null;

  return (
    <section id={id} className={`scroll-mt-16 py-16 md:py-24 ${fondo === "niebla" ? "bg-niebla" : ""}`}>
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="font-display text-3xl font-extrabold tracking-tight md:text-5xl">{titulo}</h2>
        <p className="mt-3 max-w-xl text-slate-600">{subtitulo}</p>
        <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible lg:grid-cols-4">
          {videos.map((v) => (
            <button
              key={v.id}
              onClick={() => setAbierto(v)}
              className="group relative aspect-[9/16] w-56 shrink-0 snap-start overflow-hidden rounded-3xl bg-marino text-left shadow-lg md:w-auto"
            >
              {v.thumbnail_url ? (
                <img src={v.thumbnail_url} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              ) : v.tipo_fuente === "ARCHIVO_MP4" ? (
                <video src={v.video_url} muted playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-mango via-fresa to-lychee" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-marino shadow-xl transition group-hover:scale-110">
                <Play className="ml-1 h-6 w-6 fill-current" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                {v.etiqueta && <span className="mb-2 inline-block rounded-full bg-white/20 px-2 py-0.5 text-xs font-semibold backdrop-blur">{v.etiqueta}</span>}
                <p className="font-display text-lg leading-tight font-bold">{v.titulo}</p>
                {v.descripcion && <p className="mt-1 line-clamp-2 text-xs text-white/80">{v.descripcion}</p>}
              </div>
            </button>
          ))}
        </div>
      </div>

      {abierto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4" onClick={() => setAbierto(null)} role="dialog" aria-modal="true" aria-label={abierto.titulo}>
          <button className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20" aria-label="Cerrar">
            <X />
          </button>
          <div onClick={(e) => e.stopPropagation()} className={`overflow-hidden rounded-2xl bg-black ${
            abierto.tipo_fuente === "URL_EXTERNA" && !resolverVideo(abierto.video_url).vertical ? "aspect-video w-full max-w-4xl" : "aspect-[9/16] h-[85vh] max-w-full"}`}>
            {abierto.tipo_fuente === "URL_EXTERNA" ? (
              <ReproductorVideo video={abierto} className="h-full w-full" />
            ) : (
              <video src={abierto.video_url} poster={abierto.thumbnail_url ?? undefined} controls autoPlay playsInline className="h-full w-full object-contain" />
            )}
          </div>
        </div>
      )}
    </section>
  );
}
