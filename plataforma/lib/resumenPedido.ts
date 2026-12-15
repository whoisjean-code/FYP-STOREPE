// Resumen de pedido en PDF para enviar al cliente por WhatsApp.
// Sin dependencias de Next ni Supabase para poder probarlo con node --test.
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFImage, type PDFPage } from "pdf-lib";


export type ItemPedido = { descripcion: string; cantidad: number; precio: number };
export type Pedido = {
  numero: string;
  fecha: string;               // YYYY-MM-DD
  cliente: string;
  telefono: string;            // solo dígitos
  documento: string | null;    // DNI / RUC del cliente (opcional)
  comprobante?: "BOLETA" | "FACTURA" | null; // comprobante que pidió el cliente
  razonSocial?: string | null;              // solo factura
  items: ItemPedido[];
  entrega: string;
  destino: string | null;      // ciudad / dirección
  costoEnvio: number;
  codigoSeguimiento: string | null;
  clave: string | null;        // clave de recojo en agencia
  medioPago: string | null;
  estadoPago: string | null;
  notas: string | null;
  atendidoPor: string | null;
};

const r2 = (n: number) => Math.round(n * 100) / 100;
const texto = (x: unknown, max = 200): string | null => {
  if (typeof x !== "string") return null;
  const t = x.replace(/\s+/g, " ").trim().slice(0, max);
  return t || null;
};
const num = (x: unknown): number => {
  const n = typeof x === "number" ? x : typeof x === "string" ? Number(x.replace(",", ".")) : NaN;
  return Number.isFinite(n) ? n : NaN;
};

export function subtotalPedido(p: Pick<Pedido, "items">): number {
  return r2(p.items.reduce((a, i) => a + i.cantidad * i.precio, 0));
}
export function totalPedido(p: Pick<Pedido, "items" | "costoEnvio">): number {
  return r2(subtotalPedido(p) + p.costoEnvio);
}

/** Número de pedido corto a partir de la fecha y hora de Perú: FYP-241214-1735. */
export function numeroPedido(ahora = new Date()): string {
  const pe = new Date(ahora.getTime() - 5 * 3600 * 1000).toISOString();
  return `FYP-${pe.slice(2, 4)}${pe.slice(5, 7)}${pe.slice(8, 10)}-${pe.slice(11, 13)}${pe.slice(14, 16)}`;
}

/** Valida lo que llega del formulario. Devuelve el pedido limpio o un mensaje de error. */
export function validarPedido(x: unknown): { ok: true; pedido: Omit<Pedido, "numero" | "fecha" | "telefono" | "atendidoPor"> } | { ok: false; error: string } {
  const o = (x && typeof x === "object" ? x : {}) as Record<string, unknown>;
  const cliente = texto(o.cliente, 120);
  if (!cliente) return { ok: false, error: "Escribe el nombre del cliente." };
  const crudos = Array.isArray(o.items) ? o.items : [];
  const items: ItemPedido[] = [];
  for (const c of crudos) {
    const i = (c && typeof c === "object" ? c : {}) as Record<string, unknown>;
    const descripcion = texto(i.descripcion, 120);
    const cantidad = num(i.cantidad);
    const precio = num(i.precio);
    if (!descripcion && !cantidad) continue;
    if (!descripcion) return { ok: false, error: "Falta el producto en una línea." };
    if (!Number.isInteger(cantidad) || cantidad <= 0 || cantidad > 100000) return { ok: false, error: `Revisa la cantidad de "${descripcion}".` };
    if (!(precio >= 0) || precio > 100000) return { ok: false, error: `Revisa el precio de "${descripcion}".` };
    items.push({ descripcion, cantidad, precio: r2(precio) });
  }
  if (!items.length) return { ok: false, error: "Agrega al menos un producto." };
  if (items.length > 30) return { ok: false, error: "Máximo 30 líneas por pedido." };
  const entrega = texto(o.entrega, 60) ?? "Agencia Shalom";
  const costoEnvio = o.costoEnvio === "" || o.costoEnvio == null ? 0 : num(o.costoEnvio);
  if (!(costoEnvio >= 0) || costoEnvio > 10000) return { ok: false, error: "Revisa el costo de envío." };
  return {
    ok: true,
    pedido: {
      cliente, documento: texto(o.documento, 20), items, entrega, destino: texto(o.destino, 160), costoEnvio: r2(costoEnvio),
      codigoSeguimiento: texto(o.codigoSeguimiento, 60), clave: texto(o.clave, 30), medioPago: texto(o.medioPago, 40),
      estadoPago: texto(o.estadoPago, 20), notas: texto(o.notas, 400),
    },
  };
}

// Las fuentes estándar del PDF solo tienen caracteres latinos (WinAnsi): quitamos emojis y símbolos raros.
const WIN_ANSI_EXTRA = "€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ";
export function limpiarPdf(s: string): string {
  return Array.from(s.normalize("NFC")).filter((ch) => {
    const c = ch.codePointAt(0)!;
    return (c >= 0x20 && c <= 0x7e) || (c >= 0xa0 && c <= 0xff) || WIN_ANSI_EXTRA.includes(ch);
  }).join("").replace(/\s+/g, " ").trim();
}

const soles = (n: number) => `S/ ${n.toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const fechaBonita = (iso: string) => { const [a, m, d] = iso.split("-"); return `${d}/${m}/${a}`; };
const telBonito = (d: string) => (d.length === 11 && d.startsWith("51") ? `+51 ${d.slice(2, 5)} ${d.slice(5, 8)} ${d.slice(8)}` : d ? `+${d}` : "");

const MARINO = rgb(0.06, 0.09, 0.16);
const ROSA = rgb(0.88, 0.11, 0.37);
const GRIS = rgb(0.39, 0.45, 0.55);
const LINEA = rgb(0.89, 0.91, 0.94);
const FONDO = rgb(0.97, 0.98, 0.99);

function partirLineas(t: string, fuente: PDFFont, tam: number, ancho: number): string[] {
  const palabras = limpiarPdf(t).split(" ");
  const lineas: string[] = [];
  let actual = "";
  for (const p of palabras) {
    const prueba = actual ? `${actual} ${p}` : p;
    if (fuente.widthOfTextAtSize(prueba, tam) <= ancho) { actual = prueba; continue; }
    if (actual) lineas.push(actual);
    actual = p;
    while (fuente.widthOfTextAtSize(actual, tam) > ancho && actual.length > 1) {
      let corte = actual.length - 1;
      while (corte > 1 && fuente.widthOfTextAtSize(actual.slice(0, corte), tam) > ancho) corte--;
      lineas.push(actual.slice(0, corte));
      actual = actual.slice(corte);
    }
  }
  if (actual) lineas.push(actual);
  return lineas.length ? lineas : [""];
}

export type LogosPdf = { fyp?: Uint8Array | null; marca?: Uint8Array | null };

/** Arma el PDF (A4) y devuelve sus bytes. */
export async function generarPdfPedido(p: Pedido, logos: LogosPdf = {}): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle(`Resumen de pedido ${p.numero}`);
  doc.setAuthor("FYP Store");
  doc.setSubject("Resumen de pedido POPPING JACKY");
  doc.setCreator("FYP Store");
  const normal = await doc.embedFont(StandardFonts.Helvetica);
  const negrita = await doc.embedFont(StandardFonts.HelveticaBold);
  const incrustar = async (b?: Uint8Array | null): Promise<PDFImage | null> => {
    if (!b?.length) return null;
    try { return await doc.embedPng(b); } catch { try { return await doc.embedJpg(b); } catch { return null; } }
  };
  const logoFyp = await incrustar(logos.fyp);
  const logoMarca = await incrustar(logos.marca);

  const [W, H] = [595.28, 841.89];
  const M = 42;
  let page: PDFPage = doc.addPage([W, H]);
  let y = H - M;

  const escribir = (t: string, x: number, yy: number, o: { tam?: number; fuente?: PDFFont; color?: ReturnType<typeof rgb>; derecha?: boolean } = {}) => {
    const tam = o.tam ?? 10, f = o.fuente ?? normal, s = limpiarPdf(t);
    page.drawText(s, { x: o.derecha ? x - f.widthOfTextAtSize(s, tam) : x, y: yy, size: tam, font: f, color: o.color ?? MARINO });
  };
  const nuevaPagina = () => { page = doc.addPage([W, H]); y = H - M; };
  const asegurar = (alto: number) => { if (y - alto < M + 40) nuevaPagina(); };

  // Cabecera
  const altoCab = 64;
  if (logoFyp) {
    const s = logoFyp.scaleToFit(altoCab, altoCab);
    page.drawImage(logoFyp, { x: M, y: y - s.height, width: s.width, height: s.height });
  }
  const xTit = logoFyp ? M + altoCab + 12 : M;
  escribir("FYP STORE", xTit, y - 20, { tam: 18, fuente: negrita });
  escribir("Distribuidor autorizado de POPPING JACKY en Perú", xTit, y - 36, { tam: 9, color: GRIS });
  escribir("www.fypstore.online  ·  fypstorepe@gmail.com  ·  @fypstorepe", xTit, y - 49, { tam: 9, color: GRIS });
  if (logoMarca) {
    // El logo de la marca es blanco: va sobre una franja oscura.
    const s = logoMarca.scaleToFit(120, 40);
    page.drawRectangle({ x: W - M - s.width - 20, y: y - s.height - 14, width: s.width + 20, height: s.height + 16, color: MARINO });
    page.drawImage(logoMarca, { x: W - M - s.width - 10, y: y - s.height - 6, width: s.width, height: s.height });
  }
  y -= altoCab + 18;
  page.drawRectangle({ x: M, y: y - 2, width: W - 2 * M, height: 2, color: ROSA });
  y -= 30;

  escribir("RESUMEN DE PEDIDO", M, y, { tam: 15, fuente: negrita });
  escribir(`N° ${p.numero}`, W - M, y, { tam: 11, fuente: negrita, derecha: true });
  y -= 15;
  escribir(`Fecha: ${fechaBonita(p.fecha)}`, W - M, y, { tam: 9, color: GRIS, derecha: true });
  y -= 22;

  // Datos del cliente y de la entrega (dos columnas)
  const colW = (W - 2 * M - 16) / 2;
  const bloque = (titulo: string, filas: [string, string | null][], x: number) => {
    let yy = y;
    escribir(titulo, x, yy, { tam: 8, fuente: negrita, color: ROSA });
    yy -= 14;
    for (const [k, v] of filas) {
      if (!v) continue;
      escribir(`${k}:`, x, yy, { tam: 9, fuente: negrita });
      const ancho = negrita.widthOfTextAtSize(`${k}: `, 9);
      const lineas = partirLineas(v, normal, 9, colW - ancho);
      lineas.forEach((l, i) => escribir(l, x + ancho, yy - i * 12, { tam: 9 }));
      yy -= lineas.length * 12 + 2;
    }
    return yy;
  };
  const yIzq = bloque("CLIENTE", [
    ["Nombre", p.cliente],
    ["Comprobante", p.comprobante === "FACTURA" ? "Factura" : p.comprobante === "BOLETA" ? "Boleta" : null],
    [p.comprobante === "FACTURA" ? "RUC" : p.comprobante === "BOLETA" ? "DNI" : "DNI/RUC", p.documento],
    ["Razón social", p.razonSocial ?? null],
    ["WhatsApp", telBonito(p.telefono) || null],
  ], M);
  const yDer = bloque("ENTREGA", [
    ["Modalidad", p.entrega], ["Destino", p.destino], ["Código de seguimiento", p.codigoSeguimiento], ["Clave de recojo", p.clave],
  ], M + colW + 16);
  y = Math.min(yIzq, yDer) - 14;

  // Tabla de productos
  const cols = { desc: M + 10, cant: M + 330, precio: M + 420, total: W - M - 10 };
  const filaCab = () => {
    page.drawRectangle({ x: M, y: y - 8, width: W - 2 * M, height: 24, color: MARINO });
    escribir("PRODUCTO", cols.desc, y, { tam: 8.5, fuente: negrita, color: rgb(1, 1, 1) });
    escribir("CANT.", cols.cant, y, { tam: 8.5, fuente: negrita, color: rgb(1, 1, 1), derecha: true });
    escribir("P. UNIT.", cols.precio, y, { tam: 8.5, fuente: negrita, color: rgb(1, 1, 1), derecha: true });
    escribir("IMPORTE", cols.total, y, { tam: 8.5, fuente: negrita, color: rgb(1, 1, 1), derecha: true });
    y -= 26;
  };
  filaCab();
  p.items.forEach((it, i) => {
    const lineas = partirLineas(it.descripcion, normal, 9.5, cols.cant - cols.desc - 50);
    const alto = lineas.length * 12 + 10;
    if (y - alto < M + 40) { nuevaPagina(); filaCab(); }
    if (i % 2 === 1) page.drawRectangle({ x: M, y: y - alto + 12, width: W - 2 * M, height: alto, color: FONDO });
    lineas.forEach((l, k) => escribir(l, cols.desc, y - k * 12, { tam: 9.5 }));
    escribir(String(it.cantidad), cols.cant, y, { tam: 9.5, derecha: true });
    escribir(soles(it.precio), cols.precio, y, { tam: 9.5, derecha: true });
    escribir(soles(r2(it.cantidad * it.precio)), cols.total, y, { tam: 9.5, derecha: true });
    y -= alto;
  });
  page.drawLine({ start: { x: M, y: y + 6 }, end: { x: W - M, y: y + 6 }, thickness: 1, color: LINEA });
  y -= 10;

  // Totales
  asegurar(90);
  const xEtq = W - M - 170;
  const filaTotal = (k: string, v: string, fuerte = false) => {
    escribir(k, xEtq, y, { tam: fuerte ? 11 : 9.5, fuente: fuerte ? negrita : normal, color: fuerte ? MARINO : GRIS });
    escribir(v, cols.total, y, { tam: fuerte ? 12 : 9.5, fuente: fuerte ? negrita : normal, derecha: true });
    y -= fuerte ? 20 : 15;
  };
  filaTotal("Subtotal productos", soles(subtotalPedido(p)));
  filaTotal("Costo de envío", p.costoEnvio > 0 ? soles(p.costoEnvio) : p.entrega === "Recojo en tienda" ? "—" : "No incluido");
  y -= 6;
  page.drawRectangle({ x: xEtq - 10, y: y - 7, width: cols.total + 10 - xEtq + 10, height: 22, color: rgb(0.99, 0.91, 0.95) });
  filaTotal("TOTAL", soles(totalPedido(p)), true);
  if (p.medioPago || p.estadoPago) {
    escribir(`Pago: ${[p.medioPago, p.estadoPago].filter(Boolean).join(" · ")}`, cols.total, y, { tam: 9, color: GRIS, derecha: true });
    y -= 15;
  }
  y -= 8;

  if (p.notas) {
    const lineas = partirLineas(p.notas, normal, 9, W - 2 * M - 20);
    asegurar(lineas.length * 12 + 30);
    escribir("NOTAS", M, y, { tam: 8, fuente: negrita, color: ROSA });
    y -= 14;
    lineas.forEach((l) => { escribir(l, M, y, { tam: 9 }); y -= 12; });
    y -= 8;
  }

  // Aviso y contacto
  const aviso = "Este documento es un resumen de tu pedido para tu control. No es un comprobante de pago válido ante SUNAT (boleta ni factura).";
  const contacto = `Consultas: WhatsApp de FYP Store, fypstorepe@gmail.com o @fypstorepe en TikTok e Instagram.${p.atendidoPor ? ` Te atendió: ${p.atendidoPor}.` : ""}`;
  const lAviso = partirLineas(aviso, negrita, 8.5, W - 2 * M - 24);
  const lCont = partirLineas(contacto, normal, 8.5, W - 2 * M - 24);
  const altoAviso = (lAviso.length + lCont.length) * 11 + 22;
  asegurar(altoAviso + 10);
  page.drawRectangle({ x: M, y: y - altoAviso + 12, width: W - 2 * M, height: altoAviso, color: FONDO, borderColor: LINEA, borderWidth: 1 });
  y -= 4;
  lAviso.forEach((l) => { escribir(l, M + 12, y, { tam: 8.5, fuente: negrita }); y -= 11; });
  lCont.forEach((l) => { escribir(l, M + 12, y, { tam: 8.5, color: GRIS }); y -= 11; });

  // Pie en cada página
  const paginas = doc.getPages();
  paginas.forEach((pg, i) => {
    const pie = limpiarPdf(`¡Gracias por tu compra!  ·  POPPING JACKY by POSSMEI  ·  Página ${i + 1} de ${paginas.length}`);
    pg.drawText(pie, { x: (W - normal.widthOfTextAtSize(pie, 8)) / 2, y: 24, size: 8, font: normal, color: GRIS });
  });

  return doc.save();
}

/** Nombre del archivo: Pedido-FYP-241214-1735.pdf */
export const nombreArchivoPedido = (numero: string) => `Pedido-${numero.replace(/[^A-Za-z0-9-]/g, "")}.pdf`;
