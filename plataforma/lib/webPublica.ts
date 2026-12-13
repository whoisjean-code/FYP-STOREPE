// Web pública: la web estática de FYP Store (raíz del repo) servida por la app,
// con sus videos y puntos de venta tomados de Supabase (editables en /admin).
import { createClient } from "@supabase/supabase-js";
import type { PuntoVenta, Video } from "@/lib/tipos";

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

/** Lee una plantilla copiada en public/_plantillas (ver scripts/copiar-assets.mjs). */
export async function leerPlantilla(peticion: Request, archivo: string): Promise<string> {
  const r = await fetch(new URL(`/_plantillas/${archivo}`, peticion.url), { cache: "no-store" });
  if (!r.ok) throw new Error(`No se encontró la plantilla ${archivo} (${r.status})`);
  return r.text();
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

/** Zona del panel -> ubicación que usan los filtros de la web (departamento / provincia / distrito). */
const UBICACION_ZONA: Record<string, { provincia: string; distrito: string }> = {
  "El Tambo": { provincia: "Huancayo", distrito: "El Tambo" },
  "Huancayo Centro": { provincia: "Huancayo", distrito: "Huancayo" },
  "Chupaca": { provincia: "Chupaca", distrito: "Chupaca" },
  "Provincias de Junín": { provincia: "", distrito: "" },
};

/** Punto de venta del panel -> formato de aliados.js que entiende app.js. */
export function aliado(p: PuntoVenta) {
  const ubic = UBICACION_ZONA[p.zona] ?? { provincia: "", distrito: "" };
  return {
    nombre: p.nombre_publico,
    etiqueta: p.rubro === "Distribuidor" ? `Distribuidor de ${ubic.provincia || "Junín"}` : "Punto de venta oficial",
    departamento: "Junín",
    provincia: ubic.provincia,
    distrito: ubic.distrito,
    rubro: p.rubro && p.rubro !== "Distribuidor" ? p.rubro : "",
    direccion: p.direccion ?? "",
    referencia: p.referencia ?? "",
    horario: p.horario ?? "",
    mapa: p.google_maps_url ?? "",
    logo: ruta(p.imagen_url),
    nota: "",
  };
}
