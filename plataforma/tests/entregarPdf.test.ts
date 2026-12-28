import test from "node:test";
import assert from "node:assert/strict";
import { entregarPdf } from "../lib/entregarPdf.ts";

const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) Safari/604.1";
const WINDOWS = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/140";

async function probar(userAgent: string, error?: string) {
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
  try { await entregarPdf(new Uint8Array([37, 80, 68, 70]), "Ventas.pdf"); } finally { poner("setTimeout", original); }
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
