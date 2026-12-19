// Clics a WhatsApp desde la web pública: validación del clic que llega a /api/clic-wa
// y resumen para el panel. Funciones puras (las prueban tests/clicsWa.test.ts).

export type ClicWa = { pagina: string; seccion: string; tipo: string };
export type FilaClic = ClicWa & { created_at: string };

const PAGINAS = new Set(["inicio", "popping-jacky"]);

/** Deja solo letras, números y guiones (en minúscula); vacío si no queda nada. */
const slug = (v: unknown, max: number) =>
  typeof v === "string" ? v.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, max) : "";

/** Normaliza el cuerpo que manda la web. Devuelve null si no es un clic válido. */
export function limpiarClic(cuerpo: unknown): ClicWa | null {
  if (!cuerpo || typeof cuerpo !== "object") return null;
  const c = cuerpo as Record<string, unknown>;
  const pagina = slug(c.pagina, 60);
  if (!PAGINAS.has(pagina)) return null;
  return { pagina, seccion: slug(c.seccion, 60) || "otra", tipo: slug(c.tipo, 40) || "general" };
}

// Nombres legibles de las secciones (ids de index.html y popping-jacky.html).
const SECCIONES: Record<string, string> = {
  inicio: "Portada", nosotros: "Nosotros", marcas: "Marcas", "como-comprar": "Cómo comprar",
  "puntos-venta": "Puntos de venta", registro: "Para negocios", eventos: "Eventos", faq: "Ayuda",
  historia: "Historia", sabores: "Sabores", precios: "Precios", pedido: "Pedido", info: "Información",
  "donde-comprar": "Dónde comprar", redes: "Redes", flotante: "Botón flotante", menu: "Menú", pie: "Pie de página",
  otra: "Otra",
};
export const nombreSeccion = (s: string) => SECCIONES[s] ?? s;
export const nombrePagina = (p: string) => (p === "popping-jacky" ? "POPPING JACKY" : "Inicio");

export type ResumenClics = {
  total: number;
  ultimos7: number;
  porSeccion: { pagina: string; seccion: string; n: number }[];
  porPagina: { pagina: string; n: number }[];
};

export function resumirClics(filas: FilaClic[], ahora = new Date()): ResumenClics {
  const hace7 = ahora.getTime() - 7 * 86_400_000;
  const secciones = new Map<string, { pagina: string; seccion: string; n: number }>();
  const paginas = new Map<string, number>();
  let ultimos7 = 0;
  for (const f of filas) {
    if (new Date(f.created_at).getTime() >= hace7) ultimos7++;
    const k = `${f.pagina}|${f.seccion}`;
    const s = secciones.get(k) ?? { pagina: f.pagina, seccion: f.seccion, n: 0 };
    s.n++;
    secciones.set(k, s);
    paginas.set(f.pagina, (paginas.get(f.pagina) ?? 0) + 1);
  }
  return {
    total: filas.length,
    ultimos7,
    porSeccion: [...secciones.values()].sort((a, b) => b.n - a.n),
    porPagina: [...paginas.entries()].map(([pagina, n]) => ({ pagina, n })).sort((a, b) => b.n - a.n),
  };
}
