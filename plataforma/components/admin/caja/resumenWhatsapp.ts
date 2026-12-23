// Pide al servidor que mande el resumen del evento. En un evento la señal falla: reintenta antes de rendirse.
export type EstadoResumen = { estado?: "APAGADO" | "ENVIADO" | "ENVIANDO" | "FALLIDO"; motivo?: string };

export async function pedirResumen(cierre_id: string, esperas = [0, 3000, 10000]): Promise<EstadoResumen> {
  for (const ms of esperas) {
    if (ms) await new Promise((r) => setTimeout(r, ms));
    try {
      // keepalive: el pedido sale aunque cierren la pantalla
      const r = await fetch("/api/caja/resumen", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ cierre_id }), keepalive: true });
      const c = await r.json().catch(() => ({}));
      if (r.ok) return c;
      if (r.status < 500) return { estado: "FALLIDO", motivo: c.error };
    } catch { /* sin señal: se vuelve a intentar */ }
  }
  return { estado: "FALLIDO", motivo: "No hubo señal para enviarlo" };
}
