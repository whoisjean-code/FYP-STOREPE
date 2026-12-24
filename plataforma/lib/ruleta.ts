// Ruleta de premios para eventos (/admin/eventos/ruleta): opciones, reparto de casillas, azar y conteo de premios.
// Sin React ni Supabase, para poder probarlo. Lo que se guarda en este equipo y se sube está en ruletaGuardado.ts.

/** GRUPO: juegan varios y gana uno · INDIVIDUAL: cada persona gira · NOMBRES: la ruleta lleva los nombres */
export type ModoRuleta = "GRUPO" | "INDIVIDUAL" | "NOMBRES";
/** PREMIO: se entrega · OTRA: vuelve a girar · NADA: sin premio esta vez */
export type TipoOpcion = "PREMIO" | "OTRA" | "NADA";
export type TemaRuleta = "mercado" | "dorado" | "fiesta" | "navidad";

export type Opcion = {
  id: string; nombre: string; emoji: string; color: string;
  /** Cuántas casillas ocupa: es su probabilidad real, a la vista de todos */
  casillas: number;
  /** Cuántos hay para entregar; null = sin límite. Al acabarse, sale sola de la ruleta */
  stock: number | null;
  tipo: TipoOpcion;
  imagen?: string | null;
};
export type Ruleta = {
  id: string; nombre: string; evento_id: string | null; modo: ModoRuleta; tema: TemaRuleta;
  /** Personas por turno en modo GRUPO */
  grupo: number;
  requisitos: string[];
  opciones: Opcion[];
  /** Modo NOMBRES: participantes, qué se sortea y si el ganador sale de la ruleta */
  nombres: string[]; premio: string; quitarGanador: boolean;
  /** Gira sola al completar el turno y pasa al siguiente */
  automatico: boolean;
  /** Los premios se cuentan desde aquí: "Empezar de nuevo" lo mueve sin borrar el historial */
  desde: string;
};
export type Giro = {
  id: string; ruleta_id: string; opcion_id: string; premio: string; tipo: TipoOpcion; color: string;
  participante: string | null; grupo: string[]; codigo: string | null; girado_at: string; entregado_at: string | null;
};
/** Opción con lo que queda; `restan` null = sin límite */
export type OpcionViva = Opcion & { restan: number | null };

export const MAX_CASILLAS = 60;
export const MAX_NOMBRES = 300;
export const GRUPO_MIN = 2;
export const GRUPO_MAX = 12;
export const MODOS: { id: ModoRuleta; titulo: string; detalle: string }[] = [
  { id: "GRUPO", titulo: "Por grupo", detalle: "Juegan varios y gana uno" },
  { id: "INDIVIDUAL", titulo: "Uno por uno", detalle: "Cada persona gira por su premio" },
  { id: "NOMBRES", titulo: "Sorteo de nombres", detalle: "La ruleta elige a la persona" },
];
export const TIPOS_OPCION: { id: TipoOpcion; titulo: string }[] = [
  { id: "PREMIO", titulo: "Es un premio" }, { id: "OTRA", titulo: "Vuelve a girar" }, { id: "NADA", titulo: "Sin premio" },
];
export const TEMAS: { id: TemaRuleta; titulo: string; fondo: string; acento: string; perlas: string[] }[] = [
  { id: "mercado", titulo: "Mercado de Taiwán", fondo: "#1b0d33", acento: "#ffc93c", perlas: ["#ff7b00", "#2fc44a", "#1f9bff", "#ff2a5f"] },
  { id: "dorado", titulo: "FYP CORP", fondo: "#0b0b10", acento: "#e8b931", perlas: ["#e8b931", "#fff1c2", "#b98512"] },
  { id: "fiesta", titulo: "Fiesta", fondo: "#0a4a63", acento: "#ffd84d", perlas: ["#ff5d8f", "#ffd84d", "#4fe0c0", "#ffffff"] },
  { id: "navidad", titulo: "Navidad", fondo: "#0c3b2a", acento: "#ffd56b", perlas: ["#e23a45", "#fff6dc", "#ffd56b"] },
];
export const temaDe = (id: TemaRuleta) => TEMAS.find((t) => t.id === id) ?? TEMAS[0];
/** Colores para opciones y nombres nuevos: contrastan entre vecinos y con letra blanca u oscura */
export const COLORES = ["#ff6200", "#1a8f42", "#0077e6", "#e11d48", "#7c3aed", "#ffc93c", "#0f9f98", "#d63384"];

// ---------- Plantillas ----------
const MARCA_SEGUIR = ["Sigue a @fypstorepe en TikTok", "Sigue a @fypstorepe en Instagram", "Comenta en uno de nuestros videos"];
const opcion = (id: string, nombre: string, emoji: string, color: string, casillas: number, extra: Partial<Opcion> = {}): Opcion =>
  ({ id, nombre, emoji, color, casillas, stock: null, tipo: "PREMIO", ...extra });
const LATAS = (casillas: number) => [
  opcion("mango", "Lata Mango Maracuyá", "🥭", "#ff6200", casillas, { imagen: "/media/img/lata-mango.webp" }),
  opcion("durazno", "Lata Durazno Oolong", "🍑", "#1a8f42", casillas, { imagen: "/media/img/lata-durazno.webp" }),
  opcion("lichee", "Lata Lichee Oolong", "🫐", "#0077e6", casillas, { imagen: "/media/img/lata-lychee.webp" }),
  opcion("fresa", "Lata Fresa Pitahaya", "🍓", "#e11d48", casillas, { imagen: "/media/img/lata-fresa.webp" }),
];
const OTRA = (casillas: number) => opcion("otra", "Vuelve a intentarlo", "🔄", "#3a3654", casillas, { tipo: "OTRA" });
const REGALO = (casillas: number) => opcion("regalo", "Regalo de FYP CORP", "🎁", "#fff6dc", casillas);

type Base = Omit<Ruleta, "id" | "desde" | "evento_id">;
export type Plantilla = { id: string; detalle: string; ruleta: Base };
const base: Base = {
  nombre: "", modo: "GRUPO", tema: "mercado", grupo: 5, requisitos: [], opciones: [], nombres: [], premio: "", quitarGanador: true, automatico: true,
};
export const PLANTILLAS: Plantilla[] = [
  { id: "taiwan", detalle: "La ruleta original: 5 participan y 1 gana una lata o un regalo", ruleta: {
    ...base, nombre: "Sabor a Taiwán", requisitos: MARCA_SEGUIR, opciones: [...LATAS(2), REGALO(5), OTRA(2)] } },
  { id: "feria", detalle: "Cada persona gira: latas, descuento o suerte para la próxima", ruleta: {
    ...base, nombre: "Feria", modo: "INDIVIDUAL", tema: "fiesta", requisitos: MARCA_SEGUIR.slice(0, 2), opciones: [
      ...LATAS(1), opcion("descuento", "S/ 1 de descuento", "🏷️", "#ffc93c", 2), OTRA(1), opcion("suerte", "Suerte para la próxima", "🍀", "#3a3654", 3, { tipo: "NADA" })] } },
  { id: "nombres", detalle: "Pega la lista de participantes y sortea en vivo", ruleta: {
    ...base, nombre: "Sorteo en vivo", modo: "NOMBRES", tema: "dorado", premio: "1 caja de Popping Jacky", automatico: false } },
  { id: "navidad", detalle: "Clientes y negocios giran por su regalo navideño", ruleta: {
    ...base, nombre: "Navidad", modo: "INDIVIDUAL", tema: "navidad", opciones: [
      ...LATAS(1), REGALO(2), opcion("pack", "Pack de 4 latas", "🎄", "#e23a45", 1, { stock: 5 }), OTRA(1)] } },
];
export const ID_INICIAL = "f1b0ba00-0000-4000-8000-000000000001";
export const desdePlantilla = (p: Plantilla, id: string, ahora: string): Ruleta =>
  ({ ...structuredClone(p.ruleta), id, evento_id: null, desde: ahora });
/** La primera ruleta de todos: siempre el mismo id, para no repetirse entre equipos */
export const ruletaInicial = () => desdePlantilla(PLANTILLAS[0], ID_INICIAL, "2026-12-01T00:00:00.000Z");

// ---------- Opciones en juego ----------
/** Una persona por línea, coma o punto y coma; los repetidos cuentan una vez */
export function leerNombres(texto: string): string[] {
  const vistos = new Map<string, string>();
  for (const parte of texto.split(/[\n,;]+/)) {
    const n = parte.trim().replace(/\s+/g, " ").slice(0, 40);
    if (n && !vistos.has(n.toLowerCase())) vistos.set(n.toLowerCase(), n);
  }
  return [...vistos.values()].slice(0, MAX_NOMBRES);
}

/** Dos nombres seguidos nunca comparten color, tampoco el último con el primero */
const colorNombre = (i: number, total: number) => COLORES[i === total - 1 && total > 2 && i % COLORES.length === 0 ? 1 + (COLORES.length >> 1) : i % COLORES.length];
export function opcionesDe(r: Ruleta): Opcion[] {
  if (r.modo !== "NOMBRES") return r.opciones;
  return r.nombres.map((nombre, i) => opcion(`n:${nombre.toLowerCase()}`, nombre, "", colorNombre(i, r.nombres.length), 1, { stock: r.quitarGanador ? 1 : null }));
}

const cuentan = (r: Ruleta, giros: Giro[]) => giros.filter((g) => g.ruleta_id === r.id && Date.parse(g.girado_at) >= Date.parse(r.desde));

export function estadoOpciones(r: Ruleta, giros: Giro[]): OpcionViva[] {
  const salidos = new Map<string, number>();
  for (const g of cuentan(r, giros)) salidos.set(g.opcion_id, (salidos.get(g.opcion_id) ?? 0) + 1);
  return opcionesDe(r).map((o) => ({ ...o, restan: o.stock === null ? null : Math.max(0, o.stock - (salidos.get(o.id) ?? 0)) }));
}

/** Casillas en el orden en que van en la ruleta: las de una misma opción quedan lo más separadas posible */
export function armarCasillas<T extends Opcion & { restan?: number | null }>(opciones: T[]): T[] {
  const enJuego = opciones.filter((o) => o.casillas > 0 && o.restan !== 0);
  const total = enJuego.reduce((a, o) => a + o.casillas, 0);
  const lugar: (T | undefined)[] = Array(total).fill(undefined);
  // Estable: a igual cantidad se respeta el orden en que se escribieron
  for (const o of [...enJuego].sort((a, b) => b.casillas - a.casillas)) {
    const inicio = lugar.indexOf(undefined);
    for (let k = 0; k < o.casillas; k++) {
      const ideal = Math.round(inicio + (k * total) / o.casillas) % total;
      for (let d = 0; d <= total; d++) {
        const libre = [(ideal - d + total) % total, (ideal + d) % total].find((i) => !lugar[i]);
        if (libre !== undefined) { lugar[libre] = o; break; }
      }
    }
  }
  return lugar as T[];
}

/** Probabilidad de cada opción, 0 a 1, según las casillas que siguen en juego */
export function probabilidad(o: OpcionViva, todas: OpcionViva[]): number {
  const vivas = todas.filter((x) => x.restan !== 0);
  const total = vivas.reduce((a, x) => a + x.casillas, 0);
  return o.restan === 0 || !total ? 0 : o.casillas / total;
}

// ---------- Azar y giro ----------
/** Entero de 0 a n-1, todos con la misma probabilidad (sin el sesgo del módulo) */
export function azar(n: number, leer: () => number = () => crypto.getRandomValues(new Uint32Array(1))[0]): number {
  if (!(n > 0)) throw new RangeError("No hay opciones para sortear");
  const tope = Math.floor(2 ** 32 / n) * n;
  let x = leer();
  while (x >= tope) x = leer();
  return x % n;
}

/** Casilla bajo la flecha (arriba) con la ruleta girada `grados`. La casilla 0 está centrada arriba. */
export function casillaEn(grados: number, total: number): number {
  const paso = 360 / total;
  return Math.floor((((-grados + paso / 2) % 360) + 360) % 360 / paso) % total;
}

/** Grados finales para que la flecha caiga en `indice`. `dentro` (-1 a 1) mueve la parada sin tocar el borde. */
export function gradosFinales(desde: number, indice: number, total: number, vueltas: number, dentro: number): number {
  const paso = 360 / total, sentido = vueltas < 0 ? -1 : 1;
  const meta = -indice * paso + dentro * paso * 0.4;
  const resto = ((((meta - desde) * sentido) % 360) + 360) % 360;
  return desde + sentido * (Math.floor(Math.abs(vueltas)) * 360 + resto);
}

/** Avance del giro, 0 a 1: sale rápido y frena despacio */
export const frenado = (t: number) => 1 - (1 - Math.min(1, Math.max(0, t))) ** 4;

/** Vueltas según la fuerza del impulso (grados por segundo); sin impulso, un giro normal */
export function vueltasPorImpulso(velocidad: number, segundos: number): number {
  const v = Math.round((velocidad * segundos) / 4 / 360);
  const n = Math.min(11, Math.max(5, Math.abs(v)));
  return velocidad < 0 ? -n : n;
}

/** Código de canje sin letras que se confundan al leerlo */
export function codigoCanje(usados: Set<string>, leer?: () => number): string {
  const letras = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  for (;;) {
    const c = `FYP-${Array.from({ length: 4 }, () => letras[azar(letras.length, leer)]).join("")}`;
    if (!usados.has(c)) return c;
  }
}

/** Letra oscura sobre colores claros y blanca sobre oscuros (contraste WCAG) */
export function tintaPara(hex: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => { const c = parseInt(hex.slice(i, i + 2), 16) / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.32 ? "#1b0d33" : "#ffffff";
}

/** Parte un nombre en una o dos líneas parejas para que entre en su casilla */
export function enLineas(texto: string, largo: number): string[] {
  if (texto.length <= largo) return [texto];
  const p = texto.split(" ");
  let mejor = [texto];
  for (let i = 1; i < p.length; i++) {
    const l = [p.slice(0, i).join(" "), p.slice(i).join(" ")];
    if (Math.max(...l.map((x) => x.length)) < Math.max(...mejor.map((x) => x.length))) mejor = l;
  }
  const corta = Math.ceil(largo * 1.6);
  return mejor.map((l) => (l.length > corta ? `${l.slice(0, corta - 1).trimEnd()}…` : l));
}

// ---------- Validación y textos ----------
export function revisar(r: Ruleta): string | null {
  if (!r.nombre.trim()) return "Ponle un nombre a la ruleta.";
  if (r.modo === "NOMBRES") {
    if (r.nombres.length === 1) return "Agrega al menos 2 participantes.";
    return r.premio.trim() ? null : "Escribe qué se sortea.";
  }
  if (r.modo === "GRUPO" && !(r.grupo >= GRUPO_MIN && r.grupo <= GRUPO_MAX)) return `El grupo debe tener entre ${GRUPO_MIN} y ${GRUPO_MAX} personas.`;
  if (r.opciones.some((o) => !o.nombre.trim())) return "Hay una opción sin nombre.";
  if (r.opciones.length < 2) return "Agrega al menos 2 opciones.";
  if (!r.opciones.some((o) => o.tipo === "PREMIO")) return "Agrega al menos un premio.";
  if (r.opciones.some((o) => o.stock !== null && !(Number.isInteger(o.stock) && o.stock >= 0))) return "La cantidad de premios debe ser un número entero.";
  const total = r.opciones.reduce((a, o) => a + o.casillas, 0);
  return total > MAX_CASILLAS ? `Son ${total} casillas y el máximo es ${MAX_CASILLAS}. Quita algunas.` : null;
}

export function textoGanadores(r: Ruleta, giros: Giro[]): string {
  const hora = (s: string) => new Date(s).toLocaleString("es-PE", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "America/Lima" });
  const filas = giros.filter((g) => g.ruleta_id === r.id && g.tipo === "PREMIO");
  return [`*${r.nombre}* - ${filas.length} ${filas.length === 1 ? "ganador" : "ganadores"}`,
    ...filas.map((g) => `${g.participante ?? "Participante"}: ${g.premio}${g.codigo ? ` (${g.codigo})` : ""}, ${hora(g.girado_at)}${g.entregado_at ? "" : ", por entregar"}`)].join("\n");
}
