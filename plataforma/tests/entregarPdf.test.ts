import test from "node:test";
import assert from "node:assert/strict";
import { crearEnlacePdf, entregarPdf } from "../lib/entregarPdf.ts";
import { buscarPdf, nuevoCodigo } from "../lib/pdfCorto.ts";

const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) Safari/604.1";
const WINDOWS = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/140";

async function probar(userAgent: string, error?: string, pestana: Window | null = null, enlace?: () => Promise<string>) {
  const compartidos: File[] = [], descargas: string[] = [];
  const poner = (k: string, value: unknown) => Object.defineProperty(globalThis, k, { value, configurable: true, writable: true });
  poner("navigator", {
    userAgent, maxTouchPoints: 5, canShare: () => true,
    share: async ({ files }: { files: File[] }) => { if (error) throw Object.assign(new Error(error), { name: error }); compartidos.push(...files); },
  });
  const a = { href: "", download: "", click() { descargas.push(this.download); }, remove() {} };
  poner("document", { createElement: () => a, body: { appendChild() {} } });
  const original = globalThis.setTimeout;
  poner("setTimeout", (f: () => void) => { f(); return 0; });
  try { await entregarPdf(new Uint8Array([37, 80, 68, 70]), "Ventas.pdf", pestana, enlace); } finally { poner("setTimeout", original); }
  return { compartidos: compartidos.map((f) => [f.name, f.type, f.size]), descargas };
}

test("PDF: en iPhone se comparte el archivo, no un enlace blob", async () => {
  assert.deepEqual(await probar(IPHONE), { compartidos: [["Ventas.pdf", "application/pdf", 4]], descargas: [] });
});
test("PDF: cerrar el menú de compartir no descarga nada", async () => {
  assert.deepEqual(await probar(IPHONE, "AbortError"), { compartidos: [], descargas: [] });
});
test("PDF: si el iPhone rechaza compartir, se descarga", async () => {
  assert.deepEqual((await probar(IPHONE, "NotAllowedError")).descargas, ["Ventas.pdf"]);
});
test("PDF: en laptop se descarga", async () => {
  assert.deepEqual(await probar(WINDOWS), { compartidos: [], descargas: ["Ventas.pdf"] });
});

const pestanaFalsa = () => {
  const p = { visitada: "", cerrada: false, closed: false, close() { p.cerrada = true; }, location: { replace(u: string) { p.visitada = u; } } };
  return p;
};
test("PDF: en iPhone la pestaña abre el enlace real y no se comparte ni descarga nada", async () => {
  const p = pestanaFalsa();
  assert.deepEqual(await probar(IPHONE, undefined, p as unknown as Window, async () => "https://x.supabase.co/firmado"), { compartidos: [], descargas: [] });
  assert.equal(p.visitada, "https://x.supabase.co/firmado");
  assert.equal(p.cerrada, false);
});
test("PDF: si el enlace falla, cierra la pestaña y comparte el archivo", async () => {
  const p = pestanaFalsa();
  const r = await probar(IPHONE, undefined, p as unknown as Window, async () => { throw new Error("sin permiso"); });
  assert.equal(p.cerrada, true);
  assert.equal(r.compartidos.length, 1);
});
test("PDF: el enlace es corto y el archivo va al bucket privado, sin tildes en la ruta", async () => {
  const subidos: string[][] = [];
  Object.defineProperty(globalThis, "location", { value: { origin: "https://www.fypcorp.com" }, configurable: true });
  const sb = { storage: { from: (b: string) => ({
    upload: async (ruta: string, _: Blob, o: { contentType: string }) => { subidos.push([b, ruta, o.contentType]); return { error: null }; },
  }) } };
  const url = await crearEnlacePdf(sb as never, new Uint8Array([1]), "Liquidación_año.pdf");
  assert.match(url, /^https:\/\/www\.fypcorp\.com\/pdf\/[a-z2-9]{10}$/);
  assert.deepEqual(subidos, [["documentos", `enlaces-pdf/${url.split("/").pop()}/Liquidacion_ano.pdf`, "application/pdf"]]);
});

const DIA = 86_400_000;
const almacen = (archivos: { name: string; created_at: string }[], rutas: string[] = []) => ({ storage: { from: () => ({
  list: async (r: string) => { rutas.push(r); return { data: archivos, error: null }; },
  download: async (r: string) => { rutas.push(r); return { data: new Blob(["%PDF"]), error: null }; },
}) } }) as never;
test("Enlace corto: entrega el PDF durante 7 días y después no", async () => {
  const codigo = nuevoCodigo(), rutas: string[] = [];
  const sb = almacen([{ name: "Caja.pdf", created_at: new Date(0).toISOString() }], rutas);
  assert.equal((await buscarPdf(sb, codigo, 6.9 * DIA))?.nombre, "Caja.pdf");
  assert.deepEqual(rutas, [`enlaces-pdf/${codigo}`, `enlaces-pdf/${codigo}/Caja.pdf`]);
  assert.equal(await buscarPdf(sb, codigo, 7.1 * DIA), null);
  assert.equal(await buscarPdf(almacen([]), codigo), null);
});
test("Enlace corto: un código con otra forma no llega al almacenamiento", async () => {
  const rutas: string[] = [];
  for (const c of ["", "..", "../comprobantes", "ABCDEFGHIJ", "abc", "abcdefghijk"]) assert.equal(await buscarPdf(almacen([], rutas), c), null);
  assert.deepEqual(rutas, []);
});
