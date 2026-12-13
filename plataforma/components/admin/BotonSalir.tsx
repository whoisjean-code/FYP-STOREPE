"use client";
import { LogOut } from "lucide-react";
import { supabaseNavegador } from "@/lib/supabase/client";

export function BotonSalir({ compacto = false }: { compacto?: boolean }) {
  return (
    <button
      onClick={async () => { await supabaseNavegador().auth.signOut(); window.location.href = "/admin/login"; }}
      className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
    >
      <LogOut className="h-4 w-4" /> {!compacto && "Cerrar sesión"}
    </button>
  );
}
