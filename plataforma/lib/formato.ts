export const soles = (n: number | null | undefined, dec = 2) =>
  `S/ ${Number(n ?? 0).toLocaleString("es-PE", { minimumFractionDigits: dec, maximumFractionDigits: dec })}`;

export const usd = (n: number | null | undefined, dec = 2) =>
  `US$ ${Number(n ?? 0).toLocaleString("es-PE", { minimumFractionDigits: dec, maximumFractionDigits: dec })}`;

export const numero = (n: number | null | undefined, dec = 0) =>
  Number(n ?? 0).toLocaleString("es-PE", { minimumFractionDigits: dec, maximumFractionDigits: dec });

export const pct = (n: number | null | undefined, dec = 1) =>
  `${Number(n ?? 0).toLocaleString("es-PE", { minimumFractionDigits: dec, maximumFractionDigits: dec })}%`;

export const fecha = (iso: string | null | undefined) => {
  if (!iso) return "—";
  const [a, m, d] = iso.slice(0, 10).split("-");
  return `${d}/${m}/${a}`;
};

/** "31/12/2026, 9:40 p. m." en hora de Perú */
export const fechaHora = (iso: string) =>
  `${fecha(new Date(Date.parse(iso) - 5 * 3600 * 1000).toISOString())}, ${new Date(iso).toLocaleTimeString("es-PE", { hour: "numeric", minute: "2-digit", timeZone: "America/Lima" })}`;

/** Fecha de hoy en Perú (UTC-5) como YYYY-MM-DD */
export const hoyPeru = () => {
  const ahora = new Date(Date.now() - 5 * 3600 * 1000);
  return ahora.toISOString().slice(0, 10);
};

export const linkWhatsApp = (numero: string, texto?: string) => {
  const limpio = numero.replace(/\D/g, "");
  return `https://wa.me/${limpio}${texto ? `?text=${encodeURIComponent(texto)}` : ""}`;
};

export const telefonoBonito = (numero: string) => {
  const d = numero.replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("51")) return `+51 ${d.slice(2, 5)} ${d.slice(5, 8)} ${d.slice(8)}`;
  return `+${d}`;
};
