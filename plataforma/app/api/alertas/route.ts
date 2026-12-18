import { NextResponse } from "next/server";
import { obtenerSesion } from "@/lib/supabase/sesion";
import { contextoNegocio } from "@/lib/ia/contexto";

// Alertas automáticas del Centro de alertas (stock, cobranzas, pedidos, chats, eventos),
// calculadas con la sesión del usuario: cada rol ve solo lo suyo. No usa IA.
export const dynamic = "force-dynamic";

export async function GET() {
  const { sb, user, perfil } = await obtenerSesion();
  if (!user || !perfil?.activo) return NextResponse.json({ error: "Inicia sesión para continuar." }, { status: 401 });
  const { alertas } = await contextoNegocio(sb, perfil.rol);
  return NextResponse.json({ alertas }, { headers: { "Cache-Control": "no-store" } });
}
