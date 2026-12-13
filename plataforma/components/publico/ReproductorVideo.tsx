"use client";
import { resolverVideo } from "@/lib/embed";
import type { Video } from "@/lib/tipos";

export function ReproductorVideo({
  video, autoplay = false, controles = false, className = "",
}: { video: Pick<Video, "tipo_fuente" | "video_url" | "thumbnail_url" | "titulo">; autoplay?: boolean; controles?: boolean; className?: string }) {
  const emb = resolverVideo(video.video_url);
  if (video.tipo_fuente === "URL_EXTERNA" && emb.plataforma !== "video") {
    return (
      <iframe
        src={emb.src}
        title={video.titulo}
        className={`border-0 ${className}`}
        allow="autoplay; encrypted-media; picture-in-picture; clipboard-write"
        allowFullScreen
        loading="lazy"
      />
    );
  }
  return (
    <video
      src={video.video_url}
      poster={video.thumbnail_url ?? undefined}
      className={`object-cover ${className}`}
      playsInline
      muted={autoplay}
      autoPlay={autoplay}
      loop={autoplay}
      controls={controles}
      preload={autoplay ? "auto" : "metadata"}
    />
  );
}
