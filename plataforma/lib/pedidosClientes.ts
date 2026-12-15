// Pedidos de clientes de WhatsApp: comprobante (boleta/factura) y estado para el asistente.
// Sin dependencias de Next ni Supabase para poder probarlo con node --test.

export const ESTADOS_PEDIDO = ["RECIBIDO", "PREPARACION", "ENVIADO", "EN_AGENCIA", "ENTREGADO", "CANCELADO"] as const;
export type EstadoPedido = (typeof ESTADOS_PEDIDO)[number];

export const ETIQUETA_ESTADO: Record<EstadoPedido, string> = {
  RECIBIDO: "Recibido",
  PREPARACION: "En preparación",
  ENVIADO: "Enviado",
  EN_AGENCIA: "Listo para recoger en agencia",
  ENTREGADO: "Entregado",
  CANCELADO: "Cancelado",
};

/** Frase corta que el asistente puede mandar tal cual. */
const FRASE_ESTADO: Record<EstadoPedido, string> = {
  RECIBIDO: "Lo recibimos y estamos por confirmarlo.",
  PREPARACION: "Lo estamos preparando.",
  ENVIADO: "Ya salió a su destino.",
  EN_AGENCIA: "Ya llegó a la agencia y puedes recogerlo con tu DNI y la clave que te dimos.",
  ENTREGADO: "Ya fue entregado.",
  CANCELADO: "Está cancelado. Si es un error, escribe ASESOR.",
};

export type Comprobante = {
  comprobante_tipo: "BOLETA" | "FACTURA";
  documento: string | null;
  razon_social: string | null;
  direccion_fiscal: string | null;
};

const digitos = (x: unknown) => (typeof x === "string" || typeof x === "number" ? String(x).replace(/\D/g, "") : "");
const texto = (x: unknown, max: number): string | null => {
  if (typeof x !== "string") return null;
  const t = x.replace(/\s+/g, " ").trim().slice(0, max);
  return t || null;
};

/** RUC peruano de 11 dígitos con dígito verificador (módulo 11). */
export function rucValido(ruc: string): boolean {
  if (!/^\d{11}$/.test(ruc)) return false;
  const pesos = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2];
  const suma = pesos.reduce((a, p, i) => a + p * Number(ruc[i]), 0);
  const dv = (11 - (suma % 11)) % 10;
  return dv === Number(ruc[10]);
}

/**
 * Boleta: DNI de 8 dígitos (opcional).
 * Factura: RUC 10 (persona con negocio) o RUC 20 (empresa) válido + razón social.
 */
export function validarComprobante(x: unknown): { ok: true; comprobante: Comprobante } | { ok: false; error: string } {
  const o = (x && typeof x === "object" ? x : {}) as Record<string, unknown>;
  const tipo = o.comprobanteTipo === "FACTURA" ? "FACTURA" : "BOLETA";
  const doc = digitos(o.documento);
  if (tipo === "BOLETA") {
    if (doc && doc.length !== 8) return { ok: false, error: "Para boleta el DNI debe tener 8 dígitos (o déjalo vacío)." };
    return { ok: true, comprobante: { comprobante_tipo: "BOLETA", documento: doc || null, razon_social: null, direccion_fiscal: null } };
  }
  if (!/^(10|20)\d{9}$/.test(doc)) return { ok: false, error: "Para factura el RUC debe tener 11 dígitos y empezar con 10 o 20." };
  if (!rucValido(doc)) return { ok: false, error: "El RUC no es válido (revisa los dígitos)." };
  const razon = texto(o.razonSocial, 160);
  if (!razon) return { ok: false, error: "Para factura escribe la razón social o el nombre que figura en el RUC." };
  return { ok: true, comprobante: { comprobante_tipo: "FACTURA", documento: doc, razon_social: razon, direccion_fiscal: texto(o.direccionFiscal, 200) } };
}

export type PedidoParaBot = {
  numero: string;
  created_at: string;
  estado: EstadoPedido;
  estado_pago: string;
  total: number;
  entrega: string | null;
  destino: string | null;
  codigo_seguimiento: string | null;
  comprobante_tipo: string;
};

const fechaCorta = (iso: string) => new Date(iso).toLocaleDateString("es-PE", { day: "2-digit", month: "short", timeZone: "America/Lima" });
const soles = (n: number) => `S/ ${Number(n).toFixed(2)}`;

/** Lo que devuelve el endpoint: datos mínimos y un texto listo para WhatsApp. */
export function respuestaParaBot(pedidos: PedidoParaBot[]) {
  const lista = pedidos.map((p) => ({
    numero: p.numero,
    fecha: p.created_at.slice(0, 10),
    estado: p.estado,
    estado_texto: ETIQUETA_ESTADO[p.estado] ?? p.estado,
    pago: p.estado_pago,
    total: Number(p.total),
    entrega: p.entrega,
    destino: p.destino,
    codigo_seguimiento: p.codigo_seguimiento,
    comprobante: p.comprobante_tipo === "FACTURA" ? "Factura" : "Boleta",
  }));
  if (!lista.length) {
    return {
      encontrado: false, pedidos: lista,
      mensaje: "No encuentro pedidos registrados con este número. Si compraste con otro número o hace poco, escribe ASESOR y te ayudamos.",
    };
  }
  const lineas = pedidos.map((p) => {
    const partes = [`Pedido ${p.numero} (${fechaCorta(p.created_at)}): ${ETIQUETA_ESTADO[p.estado] ?? p.estado}. ${FRASE_ESTADO[p.estado] ?? ""}`.trim()];
    if (p.codigo_seguimiento && ["ENVIADO", "EN_AGENCIA"].includes(p.estado)) {
      partes.push(`Seguimiento${p.entrega ? ` ${p.entrega}` : ""}: ${p.codigo_seguimiento}.`);
    }
    if (p.estado_pago === "Pendiente" && p.estado !== "CANCELADO") partes.push(`Pago pendiente: ${soles(p.total)}.`);
    return partes.join(" ");
  });
  return { encontrado: true, pedidos: lista, mensaje: lineas.join("\n") };
}
