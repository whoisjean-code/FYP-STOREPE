// Funciones puras de Cobranzas (sin React) para poder probarlas con node --test.

const soles = (n: number) => `S/ ${n.toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** Teléfono peruano en formato internacional, solo dígitos (null si no hay). */
export function telefonoPeru(n: string | null | undefined): string | null {
  const d = (n ?? "").replace(/\D/g, "");
  if (d.length === 9) return `51${d}`;
  if (d.length === 11 && d.startsWith("51")) return d;
  return d.length >= 10 ? d : null;
}

/** Texto del recordatorio de pago que se envía por WhatsApp. */
export function mensajeCobranza(cliente: string, total: number, fechas: string[]): string {
  const lista = fechas.length <= 1 ? `del ${fechas[0] ?? ""}`.trim() : `de ${fechas.slice(0, -1).join(", ")} y ${fechas[fechas.length - 1]}`;
  return [
    `Hola ${cliente} 👋, te saluda FYP Store.`,
    `Te recordamos que tienes un saldo pendiente de ${soles(total)} por tu${fechas.length === 1 ? " pedido" : "s pedidos"} ${lista}.`,
    "Puedes pagar por Yape, Plin o transferencia. Si ya pagaste, envíanos tu constancia por aquí. ¡Gracias!",
  ].join("\n");
}
