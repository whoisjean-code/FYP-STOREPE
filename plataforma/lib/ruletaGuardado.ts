// Dónde viven las ruletas y sus giros: primero en este equipo (en una feria se va la señal) y luego en Supabase.
// Cada cambio deja una tarea en `porSubir`; al sincronizar se suben en orden y se trae lo de los otros equipos.
import { ruletaInicial, type Giro, type Ruleta } from "./ruleta.ts";

/** r = guardar ruleta · g = guardar giro · x = eliminar ruleta · b = borrar giro */
export type Tarea = `${"r" | "g" | "x" | "b"}:${string}`;
export type Guardado = { ruletas: Ruleta[]; giros: Giro[]; porSubir: Tarea[] };

export const clave = (usuario: string) => `fyp:ruletas:${usuario}`;
/** Se avisa al guardar, para que la pantalla vuelva a leer */
export const EVENTO_RULETAS = "fyp:ruletas";

const vacio = (): Guardado => ({ ruletas: [], giros: [], porSubir: [] });
/** Siempre queda una ruleta lista para girar */
export function conInicial(g: Guardado): Guardado {
  if (g.ruletas.length) return g;
  const r = ruletaInicial();
  return { ...g, ruletas: [r], porSubir: [...g.porSubir.filter((t) => t !== `x:${r.id}`), `r:${r.id}`] };
}

export function leerGuardado(usuario: string): Guardado | null {
  try {
    const g = JSON.parse(localStorage.getItem(clave(usuario)) ?? "null") as Guardado | null;
    return g && Array.isArray(g.ruletas) && Array.isArray(g.giros) && Array.isArray(g.porSubir) ? g : null;
  } catch { return null; }
}

/** Lee, cambia y escribe de una vez: otra pestaña pudo guardar algo mientras tanto. Lanza si el navegador no deja guardar. */
export function cambiarGuardado(usuario: string, cambio: (g: Guardado) => Guardado): Guardado {
  const g = cambio(leerGuardado(usuario) ?? vacio());
  localStorage.setItem(clave(usuario), JSON.stringify(g));
  window.dispatchEvent(new Event(EVENTO_RULETAS));
  return g;
}

const poner = <T extends { id: string }>(lista: T[], x: T) => (lista.some((y) => y.id === x.id) ? lista.map((y) => (y.id === x.id ? x : y)) : [x, ...lista]);
const tarea = (g: Guardado, t: Tarea) => (g.porSubir.includes(t) ? g.porSubir : [...g.porSubir, t]);

export const conRuleta = (g: Guardado, r: Ruleta): Guardado => ({ ...g, ruletas: g.ruletas.some((x) => x.id === r.id) ? poner(g.ruletas, r) : [...g.ruletas, r], porSubir: tarea(g, `r:${r.id}`) });
export const conGiro = (g: Guardado, x: Giro): Guardado => ({ ...g, giros: poner(g.giros, x), porSubir: tarea(g, `g:${x.id}`) });
/** Quita la ruleta con sus giros y las tareas que ya no tienen sentido */
export function sinRuleta(g: Guardado, id: string): Guardado {
  const suyos = new Set(g.giros.filter((x) => x.ruleta_id === id).map((x) => `g:${x.id}`));
  return {
    ruletas: g.ruletas.filter((r) => r.id !== id), giros: g.giros.filter((x) => x.ruleta_id !== id),
    porSubir: [...g.porSubir.filter((t) => t !== `r:${id}` && !suyos.has(t)), `x:${id}`],
  };
}

/** Borra giros (los de prueba): dejan de contar en la lista y en las cantidades de la ruleta */
export function sinGiros(g: Guardado, ids: string[]): Guardado {
  const fuera = new Set(ids);
  return {
    ...g, giros: g.giros.filter((x) => !fuera.has(x.id)),
    porSubir: [...g.porSubir.filter((t) => !((t[0] === "g" || t[0] === "b") && fuera.has(t.slice(2)))), ...[...fuera].map((id): Tarea => `b:${id}`)],
  };
}

/** Lo de la base manda, salvo lo que este equipo todavía no sube */
export function mezclar(local: Guardado, ruletas: Ruleta[], giros: Giro[]): Guardado {
  const pend = new Set<string>(local.porSubir);
  const unir = <T extends { id: string }>(letra: "r" | "g", base: T[], mios: T[]) => {
    const propios = mios.filter((x) => pend.has(`${letra}:${x.id}`));
    const ids = new Set(propios.map((x) => x.id));
    return [...base.filter((x) => !ids.has(x.id)), ...propios];
  };
  const r = unir("r", ruletas.filter((x) => !pend.has(`x:${x.id}`)), local.ruletas);
  const vivas = new Set(r.map((x) => x.id));
  return {
    // Las que ya estaban conservan su lugar
    ruletas: r.sort((a, b) => orden(local.ruletas, a.id) - orden(local.ruletas, b.id)),
    giros: unir("g", giros.filter((x) => !pend.has(`b:${x.id}`)), local.giros).filter((g) => vivas.has(g.ruleta_id)).sort((a, b) => Date.parse(b.girado_at) - Date.parse(a.girado_at)),
    porSubir: local.porSubir,
  };
}
const orden = (l: { id: string }[], id: string) => { const i = l.findIndex((x) => x.id === id); return i < 0 ? l.length : i; };

// ---------- Filas de la base ----------
export type FilaRuleta = { id: string; nombre: string; evento_id: string | null; config: Omit<Ruleta, "id" | "nombre" | "evento_id"> };
export function aFila({ id, nombre, evento_id, ...config }: Ruleta): FilaRuleta { return { id, nombre, evento_id, config }; }
/** Una fila guardada por una versión anterior toma los valores que le falten de la ruleta inicial */
export const deFila = (f: FilaRuleta): Ruleta => ({ ...ruletaInicial(), ...(f.config as Partial<Ruleta>), id: f.id, nombre: f.nombre, evento_id: f.evento_id });
