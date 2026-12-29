// Enlace corto de un PDF del panel. Entrega el archivo en vez de redirigir, para que la barra
// de direcciones (lo que se copia y comparte) siga mostrando el enlace corto.
import { buscarPdf, DIAS_ENLACE } from "@/lib/pdfCorto";
import { supabaseAdmin } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

const PRIVADO = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" };

const aviso = (estado: number, titulo: string, texto: string) => new Response(
  `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${titulo}</title>
<body style="margin:0;min-height:100vh;display:grid;place-items:center;font-family:system-ui;background:#0a0a0a;color:#faf6ec;text-align:center">
<main style="padding:24px;max-width:420px"><h1 style="color:#d4af37;font-size:24px">${titulo}</h1><p style="line-height:1.5">${texto}</p></main></body></html>`,
  { status: estado, headers: { ...PRIVADO, "Content-Type": "text/html; charset=utf-8" } },
);

export async function GET(_: Request, { params }: { params: Promise<{ codigo: string }> }) {
  const { codigo } = await params;
  try {
    const pdf = await buscarPdf(supabaseAdmin(), codigo);
    if (!pdf) return aviso(404, "Este enlace ya no está disponible", `Los enlaces de PDF duran ${DIAS_ENLACE} días. Pide que te envíen uno nuevo`);
    return new Response(pdf.archivo.stream(), {
      headers: { ...PRIVADO, "Content-Type": "application/pdf", "Content-Length": String(pdf.archivo.size), "Content-Disposition": `inline; filename="${pdf.nombre.replace(/[^\w\-.]/g, "")}"` },
    });
  } catch (e) {
    console.error("Enlace corto de PDF:", e);
    return aviso(500, "No se pudo abrir el PDF", "Vuelve a intentarlo en unos minutos");
  }
}
