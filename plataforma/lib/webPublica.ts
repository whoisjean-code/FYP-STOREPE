// Web pública: la web estática de FYP CORP (raíz del repo) servida por la app,
// con sus videos y puntos de venta tomados de Supabase (editables en /admin).
import { createClient } from "@supabase/supabase-js";
import type { AnuncioWeb, EventoWeb, PuntoVenta, Video } from "@/lib/tipos";
import { PLANTILLAS } from "@/lib/plantillas.generado";
import type { TarifaEnvio } from "@/lib/envios";
import { anuncioVigente } from "@/lib/anuncios";

export const CABECERAS_HTML = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
};
export const CABECERAS_JS = {
  "Content-Type": "application/javascript; charset=utf-8",
  "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
};

function cliente() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const clave = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !clave) return null;
  return createClient(url, clave, { auth: { persistSession: false } });
}

/** Plantilla de la web estática, incrustada al compilar (ver scripts/copiar-assets.mjs). */
export function leerPlantilla(archivo: string): string {
  const texto = PLANTILLAS[archivo];
  if (texto === undefined) throw new Error(`No se encontró la plantilla ${archivo}`);
  return texto;
}

/** Videos activos de una ubicación, o null si Supabase no respondió (se deja la plantilla tal cual). */
export async function videosDe(ubicacion: Video["ubicacion"]): Promise<Video[] | null> {
  const sb = cliente();
  if (!sb) return null;
  const { data, error } = await sb.from("videos_web").select("*")
    .eq("activo", true).eq("ubicacion", ubicacion).order("orden");
  return error ? null : (data as Video[]);
}

export async function puntosDeVenta(): Promise<PuntoVenta[] | null> {
  const sb = cliente();
  if (!sb) return null;
  const { data, error } = await sb.from("puntos_venta_web").select("*").eq("activo", true).order("orden");
  return error ? null : (data as PuntoVenta[]);
}

export async function eventosWeb(): Promise<EventoWeb[] | null> {
  const sb = cliente();
  if (!sb) return null;
  const { data, error } = await sb.from("eventos_web").select("*").eq("activo", true).order("fecha");
  return error ? null : (data as EventoWeb[]);
}

export async function tarifasEnvio(): Promise<TarifaEnvio[] | null> {
  const sb = cliente();
  if (!sb) return null;
  const { data, error } = await sb.from("tarifas_envio").select("*").eq("activo", true)
    .order("orden").order("departamento").order("ciudad");
  return error ? null : (data as TarifaEnvio[]);
}

/** Anuncio emergente vigente, null si no hay, o undefined si Supabase no respondió. */
export async function anuncioWeb(): Promise<AnuncioWeb | null | undefined> {
  const sb = cliente();
  if (!sb) return undefined;
  const { data, error } = await sb.from("anuncios_web").select("*").eq("activo", true)
    .order("created_at", { ascending: false }).limit(20);
  return error ? undefined : anuncioVigente(data as AnuncioWeb[]);
}

/** Anuncio del panel -> formato que entiende app.js (window.FYP_ANUNCIO). */
export function anuncioPublico(a: AnuncioWeb) {
  const video = a.tipo === "VIDEO" && a.video_url ? ruta(a.video_url) : "";
  return { id: a.id, titulo: a.titulo, imagen: ruta(a.imagen_url), video, formato: a.formato ?? "AUTO",
    enlace: a.enlace ?? "", frecuencia: a.frecuencia };
}

/** Evento del panel -> formato de eventos-calendario.js que entiende app.js. */
export function eventoCalendario(e: EventoWeb) {
  return { fecha: e.fecha, fechaFin: e.fecha_fin ?? "", hora: e.hora ?? "", nombre: e.nombre, tipo: e.tipo ?? "",
    lugar: e.lugar ?? "", ciudad: e.ciudad ?? "", mapa: e.mapa ?? "", nota: e.nota ?? "" };
}

export const esc = (s: unknown) => String(s ?? "")
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Las rutas /media/... del panel equivalen a assets/... de la web estática. */
const ruta = (u: string | null | undefined) => (u ?? "").replace(/^\/media\//, "assets/");

const ICONO_PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';

/** Figura de video de la sección Eventos (index.html). */
export function figuraEvento(v: Video): string {
  return `<figure class="ev-item ev-video reveal">
        <video src="${esc(ruta(v.video_url))}"${v.thumbnail_url ? ` poster="${esc(ruta(v.thumbnail_url))}"` : ""} muted loop playsinline preload="none" aria-label="${esc(v.titulo)}"></video>
        <span class="ev-badge" aria-hidden="true">${ICONO_PLAY}Video</span>
      </figure>`;
}

/** Botón de reel de la galería de videos (popping-jacky.html). */
export function reelPoppingJacky(v: Video, i: number): string {
  return `<button type="button" class="pjr-reel" style="--i:${i}" data-src="${esc(ruta(v.video_url))}" aria-label="Ver video: ${esc(v.titulo)}">
          <video src="${esc(ruta(v.video_url))}"${v.thumbnail_url ? ` poster="${esc(ruta(v.thumbnail_url))}"` : ""} muted loop playsinline preload="none" aria-hidden="true"></video>
          <span class="pjr-play" aria-hidden="true">${ICONO_PLAY}</span>
          <span class="pjr-reel-cap">${esc(v.titulo)}</span>
        </button>`;
}

/** Punto de venta del panel -> formato de aliados.js que entiende app.js. */
export function aliado(p: PuntoVenta) {
  return {
    nombre: p.nombre_publico,
    etiqueta: p.etiqueta?.trim() || (p.rubro === "Distribuidor" ? `Distribuidor de ${p.provincia || p.departamento}` : "Punto de venta oficial"),
    departamento: p.departamento ?? "",
    provincia: p.provincia ?? "",
    distrito: p.distrito ?? "",
    rubro: p.rubro && p.rubro !== "Distribuidor" ? p.rubro : "",
    direccion: p.direccion ?? "",
    referencia: p.referencia ?? "",
    horario: p.horario ?? "",
    mapa: p.google_maps_url ?? "",
    logo: ruta(p.imagen_url),
    nota: "",
  };
}
