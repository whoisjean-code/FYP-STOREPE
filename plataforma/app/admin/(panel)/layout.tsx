import { Suspense } from "react";
import { redirect } from "next/navigation";
import { supabaseConfigurado } from "@/lib/supabase/server";
import { obtenerSesion } from "@/lib/supabase/sesion";
import { BarraLateral } from "@/components/admin/BarraLateral";
import { ProveedorAvisos } from "@/components/admin/ui";
import { InstalarApp } from "@/components/admin/InstalarApp";
import { BotonSalir } from "@/components/admin/BotonSalir";
import { PermissionsProvider } from "@/components/admin/Permisos";
import { BarraInferior } from "@/components/admin/BarraInferior";
import { Subtemas } from "@/components/admin/Subtemas";
import { BarraSuperior } from "@/components/admin/BarraSuperior";
import { BuscadorComandos } from "@/components/admin/BuscadorComandos";
import { EnvioVentasRapidas } from "@/components/admin/EnvioVentasRapidas";
import { AsistenteIA } from "@/components/admin/ia/AsistenteIA";

export const dynamic = "force-dynamic";
export const metadata = { title: "Panel", robots: { index: false, follow: false } };

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  if (!supabaseConfigurado()) redirect("/admin/login");
  const { user, perfil, lotes } = await obtenerSesion();
  if (!user) redirect("/admin/login");
  if (perfil && !perfil.activo) redirect("/admin/login?error=cuenta_suspendida");

  if (!perfil) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-niebla p-4">
        <div className="max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl">
          <h1 className="font-display text-xl font-extrabold">Sin permisos asignados</h1>
          <p className="mt-3 text-sm text-slate-600">
            El usuario <b>{user.email}</b> inició sesión, pero todavía no tiene un rol. Pide a un administrador que lo
            registre en <b>Usuarios y permisos</b>.
          </p>
          <div className="mt-6"><BotonSalir /></div>
        </div>
      </main>
    );
  }

  return (
    <PermissionsProvider perfil={perfil} lotesAsignados={lotes}>
      <ProveedorAvisos>
        <div className="fondo-panel min-h-screen lg:flex">
          <Suspense fallback={null}><BarraLateral /></Suspense>
          <div className="min-w-0 flex-1">
            <InstalarApp />
            <BarraSuperior />
            <Suspense fallback={null}><Subtemas /></Suspense>
            <main className="px-4 pb-28 pt-5 md:px-8 lg:py-7">{children}</main>
          </div>
        </div>
        <Suspense fallback={null}><BarraInferior /></Suspense>
        <BuscadorComandos />
        <EnvioVentasRapidas />
        <AsistenteIA />
      </ProveedorAvisos>
    </PermissionsProvider>
  );
}
