"use client";
import { LogOut } from "lucide-react";
import { supabaseNavegador } from "@/lib/supabase/client";

export function BotonSalir({ compacto = false, oscuro = false }: { compacto?: boolean; oscuro?: boolean }) {
  return (
    <button
      aria-label="Cerrar sesión" title="Cerrar sesión"
      onClick={async () => { await supabaseNavegador().auth.signOut(); window.location.href = "/admin/login"; }}
      className={oscuro ? "inline-flex items-center gap-2 rounded-lg p-3 text-sm font-semibold text-slate-400 transition hover:bg-white/5 hover:text-white" : "inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"}
    >
      <LogOut className="h-4 w-4" /> {!compacto && "Cerrar sesión"}
    </button>
  );
}
