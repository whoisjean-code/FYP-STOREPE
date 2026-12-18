// Reportes en PDF del panel (tablas con encabezado FYP CORP). Sin dependencias de Next
// para poder probarlo con node --test. Lo usan los botones "PDF" de cada rol.
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFImage, type PDFPage } from "pdf-lib";
import { limpiarPdf } from "../resumenPedido.ts";

export type ColumnaPdf = { titulo: string; ancho?: number; alinear?: "izq" | "der" };
export type SeccionPdf = {
  titulo?: string;
  columnas: ColumnaPdf[];
  filas: (string | number | null | undefined)[][];
  total?: (string | number | null | undefined)[];
  vacio?: string;
};
export type ReportePdf = {
  titulo: string;
  subtitulo?: string;
  autor?: string;
  resumen?: { etiqueta: string; valor: string }[];
  secciones: SeccionPdf[];
  nota?: string;
  horizontal?: boolean;
};

const TINTA = rgb(0.043, 0.043, 0.063);
const ORO = rgb(0.91, 0.725, 0.192);
const GRIS = rgb(0.39, 0.45, 0.55);
const LINEA = rgb(0.89, 0.91, 0.94);
const FONDO = rgb(0.965, 0.97, 0.98);
const BLANCO = rgb(1, 1, 1);

const celda = (v: unknown, vacio = "—") => (v == null || v === "" ? vacio : limpiarPdf(String(v)));

/** Recorta el texto con "…" para que quepa en el ancho dado. */
export function ajustar(t: string, fuente: PDFFont, tam: number, ancho: number): string {
  if (fuente.widthOfTextAtSize(t, tam) <= ancho) return t;
  let s = t;
  while (s.length > 1 && fuente.widthOfTextAtSize(s + "…", tam) > ancho) s = s.slice(0, -1);
  return s.trimEnd() + "…";
}

/** Fecha y hora de Lima para el pie: "18/12/2026 01:20". */
export function fechaHoraLima(d = new Date()): string {
  const pe = new Date(d.getTime() - 5 * 3600 * 1000).toISOString();
  return `${pe.slice(8, 10)}/${pe.slice(5, 7)}/${pe.slice(0, 4)} ${pe.slice(11, 16)}`;
}

export async function generarPdfReporte(rep: ReportePdf, logoPng?: Uint8Array | null, ahora = new Date()): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle(limpiarPdf(`${rep.titulo} · FYP CORP`));
  doc.setAuthor("FYP CORP");
  doc.setCreator("Panel FYP CORP");
  const normal = await doc.embedFont(StandardFonts.Helvetica);
  const negrita = await doc.embedFont(StandardFonts.HelveticaBold);
  let logo: PDFImage | null = null;
  if (logoPng?.length) { try { logo = await doc.embedPng(logoPng); } catch { logo = null; } }

  const maxCols = Math.max(0, ...rep.secciones.map((s) => s.columnas.length));
  const horizontal = rep.horizontal ?? maxCols > 6;
  const [W, H] = horizontal ? [841.89, 595.28] : [595.28, 841.89];
  const M = 36;
  const util = W - 2 * M;

  let page!: PDFPage;
  let y = 0;
  const paginas: PDFPage[] = [];

  const nuevaPagina = (primera: boolean) => {
    page = doc.addPage([W, H]);
    paginas.push(page);
    if (primera) {
      const alto = 74;
      page.drawRectangle({ x: 0, y: H - alto, width: W, height: alto, color: TINTA });
      let x = M;
      if (logo) {
        const s = logo.scaleToFit(44, 44);
        page.drawImage(logo, { x, y: H - alto / 2 - s.height / 2, width: s.width, height: s.height });
        x += s.width + 12;
      }
      page.drawText("FYP", { x, y: H - 32, size: 15, font: negrita, color: BLANCO });
      page.drawText("CORP", { x: x + negrita.widthOfTextAtSize("FYP ", 15), y: H - 32, size: 15, font: negrita, color: ORO });
      page.drawText("Fuerza y Presencia · Huancayo, Perú", { x, y: H - 48, size: 8.5, font: normal, color: rgb(0.7, 0.72, 0.78) });
      const t = ajustar(limpiarPdf(rep.titulo), negrita, 16, util * 0.55);
      page.drawText(t, { x: W - M - negrita.widthOfTextAtSize(t, 16), y: H - 34, size: 16, font: negrita, color: BLANCO });
      if (rep.subtitulo) {
        const st = ajustar(limpiarPdf(rep.subtitulo), normal, 9, util * 0.55);
        page.drawText(st, { x: W - M - normal.widthOfTextAtSize(st, 9), y: H - 50, size: 9, font: normal, color: ORO });
      }
      y = H - alto - 22;
    } else {
      page.drawText(limpiarPdf(rep.titulo), { x: M, y: H - M, size: 10, font: negrita, color: TINTA });
      page.drawLine({ start: { x: M, y: H - M - 6 }, end: { x: W - M, y: H - M - 6 }, thickness: 0.6, color: LINEA });
      y = H - M - 24;
    }
  };
  const espacio = (alto: number) => { if (y - alto < M + 24) nuevaPagina(false); };

  nuevaPagina(true);

  // Tarjetas de resumen
  if (rep.resumen?.length) {
    const n = rep.resumen.length;
    // 5 o 6 tarjetas: en vertical van en dos filas de 3; en horizontal caben en una
    const por = n <= 4 ? n : horizontal ? Math.min(6, n) : n <= 6 ? 3 : 4;
    const gap = 10;
    const ancho = (util - gap * (por - 1)) / por;
    for (let i = 0; i < rep.resumen.length; i += por) {
      espacio(54);
      rep.resumen.slice(i, i + por).forEach((r, j) => {
        const x = M + j * (ancho + gap);
        page.drawRectangle({ x, y: y - 46, width: ancho, height: 46, color: FONDO, borderColor: LINEA, borderWidth: 0.6 });
        page.drawRectangle({ x, y: y - 46, width: 3, height: 46, color: ORO });
        page.drawText(ajustar(limpiarPdf(r.etiqueta).toUpperCase(), negrita, 7, ancho - 18), { x: x + 10, y: y - 15, size: 7, font: negrita, color: GRIS });
        page.drawText(ajustar(limpiarPdf(r.valor), negrita, 13, ancho - 18), { x: x + 10, y: y - 35, size: 13, font: negrita, color: TINTA });
      });
      y -= 58;
    }
    y -= 4;
  }

  for (const sec of rep.secciones) {
    const tam = sec.columnas.length > 7 ? 7.5 : 8.5;
    const altoFila = tam + 9;
    const pesos = sec.columnas.map((c) => c.ancho ?? 1);
    const suma = pesos.reduce((a, b) => a + b, 0) || 1;
    const anchos = pesos.map((p) => (p / suma) * util);
    const xs = anchos.map((_, i) => M + anchos.slice(0, i).reduce((a, b) => a + b, 0));

    const encabezado = () => {
      page.drawRectangle({ x: M, y: y - altoFila, width: util, height: altoFila, color: TINTA });
      sec.columnas.forEach((c, i) => {
        const t = ajustar(limpiarPdf(c.titulo).toUpperCase(), negrita, tam - 0.5, anchos[i] - 10);
        const w = negrita.widthOfTextAtSize(t, tam - 0.5);
        page.drawText(t, { x: c.alinear === "der" ? xs[i] + anchos[i] - 6 - w : xs[i] + 4, y: y - altoFila + 5.5, size: tam - 0.5, font: negrita, color: BLANCO });
      });
      y -= altoFila;
    };
    const fila = (valores: SeccionPdf["filas"][number], par: boolean, fuerte = false) => {
      if (y - altoFila < M + 24) { nuevaPagina(false); encabezado(); }
      if (par || fuerte) page.drawRectangle({ x: M, y: y - altoFila, width: util, height: altoFila, color: fuerte ? rgb(1, 0.97, 0.88) : FONDO });
      sec.columnas.forEach((c, i) => {
        const f = fuerte ? negrita : normal;
        const t = ajustar(celda(valores[i], fuerte ? "" : "—"), f, tam, anchos[i] - 10);
        const w = f.widthOfTextAtSize(t, tam);
        page.drawText(t, { x: c.alinear === "der" ? xs[i] + anchos[i] - 6 - w : xs[i] + 4, y: y - altoFila + 5.5, size: tam, font: f, color: TINTA });
      });
      y -= altoFila;
    };

    espacio(sec.titulo ? 60 : 40);
    if (sec.titulo) {
      page.drawText(limpiarPdf(sec.titulo), { x: M, y: y - 11, size: 11, font: negrita, color: TINTA });
      y -= 20;
    }
    encabezado();
    if (!sec.filas.length) {
      page.drawText(limpiarPdf(sec.vacio ?? "Sin registros"), { x: M + 4, y: y - altoFila + 5.5, size: tam, font: normal, color: GRIS });
      y -= altoFila;
    }
    sec.filas.forEach((f, i) => fila(f, i % 2 === 1));
    if (sec.total) fila(sec.total, false, true);
    page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 0.6, color: LINEA });
    y -= 18;
  }

  if (rep.nota) {
    espacio(30);
    const palabras = limpiarPdf(rep.nota).split(" ");
    let linea = "";
    for (const p of palabras) {
      const prueba = linea ? `${linea} ${p}` : p;
      if (normal.widthOfTextAtSize(prueba, 8.5) > util) {
        espacio(12); page.drawText(linea, { x: M, y, size: 8.5, font: normal, color: GRIS }); y -= 12; linea = p;
      } else linea = prueba;
    }
    if (linea) { espacio(12); page.drawText(linea, { x: M, y, size: 8.5, font: normal, color: GRIS }); }
  }

  const pie = limpiarPdf(`Generado el ${fechaHoraLima(ahora)}${rep.autor ? ` por ${rep.autor}` : ""} · www.fypstore.online`);
  paginas.forEach((p, i) => {
    p.drawText(pie, { x: M, y: 20, size: 7.5, font: normal, color: GRIS });
    const n = `Página ${i + 1} de ${paginas.length}`;
    p.drawText(n, { x: W - M - normal.widthOfTextAtSize(n, 7.5), y: 20, size: 7.5, font: normal, color: GRIS });
  });
  return doc.save();
}
