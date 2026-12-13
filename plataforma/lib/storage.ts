"use client";
import { supabaseNavegador } from "./supabase/client";

export const BUCKET = "media";
export const LIMITE_MB = 50;

export async function subirArchivo(archivo: Blob, carpeta: string, extension?: string) {
  if (archivo.size > LIMITE_MB * 1024 * 1024) throw new Error(`El archivo pesa más de ${LIMITE_MB} MB.`);
  const sb = supabaseNavegador();
  const ext = extension ?? ((archivo as File).name?.split(".").pop() || "bin").toLowerCase();
  const path = `${carpeta}/${crypto.randomUUID()}.${ext}`;
  const { error } = await sb.storage.from(BUCKET).upload(path, archivo, {
    contentType: archivo.type || undefined, cacheControl: "31536000", upsert: false,
  });
  if (error) throw error;
  const { data } = sb.storage.from(BUCKET).getPublicUrl(path);
  return { path, url: data.publicUrl };
}

export async function borrarArchivos(paths: (string | null | undefined)[]) {
  const lista = paths.filter((p): p is string => Boolean(p));
  if (lista.length === 0) return;
  const { error } = await supabaseNavegador().storage.from(BUCKET).remove(lista);
  if (error) throw error;
}

/** Captura un fotograma de un video local (archivo) como miniatura JPG */
export function capturarMiniatura(archivo: File, segundo = 1): Promise<Blob | null> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(archivo);
    const video = document.createElement("video");
    video.muted = true; video.playsInline = true; video.preload = "auto"; video.src = url;
    const terminar = (b: Blob | null) => { URL.revokeObjectURL(url); resolve(b); };
    video.onloadeddata = () => { video.currentTime = Math.min(segundo, (video.duration || 2) / 2); };
    video.onseeked = () => {
      const canvas = document.createElement("canvas");
      const escala = Math.min(1, 720 / Math.max(video.videoWidth, video.videoHeight));
      canvas.width = Math.round(video.videoWidth * escala);
      canvas.height = Math.round(video.videoHeight * escala);
      canvas.getContext("2d")?.drawImage(video, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((b) => terminar(b), "image/jpeg", 0.82);
    };
    video.onerror = () => terminar(null);
    setTimeout(() => terminar(null), 15000);
  });
}
