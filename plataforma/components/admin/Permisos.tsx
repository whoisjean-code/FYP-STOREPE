"use client";
import { createContext, useContext, useMemo } from "react";
import {
  etiquetaRol, puede, soloLectura, type Accion, type LoteAsignado, type Modulo, type PerfilUsuario, type Rol,
} from "@/lib/permisos";

type Ctx = {
  perfil: PerfilUsuario | null;
  rol: Rol | null;
  lotesAsignados: LoteAsignado[];
  etiqueta: string;
  can: (modulo: Modulo, accion?: Accion) => boolean;
  isReadOnly: (modulo: Modulo) => boolean;
};

const CtxPermisos = createContext<Ctx>({
  perfil: null, rol: null, lotesAsignados: [], etiqueta: "",
  can: () => false, isReadOnly: () => true,
});

export function PermissionsProvider({ perfil, lotesAsignados, children }: {
  perfil: PerfilUsuario; lotesAsignados: LoteAsignado[]; children: React.ReactNode;
}) {
  const valor = useMemo<Ctx>(() => ({
    perfil,
    rol: perfil.rol,
    lotesAsignados,
    etiqueta: etiquetaRol(perfil.rol, lotesAsignados),
    can: (m, a = "ver") => puede(perfil.rol, m, a),
    isReadOnly: (m) => soloLectura(perfil.rol, m),
  }), [perfil, lotesAsignados]);
  return <CtxPermisos.Provider value={valor}>{children}</CtxPermisos.Provider>;
}

export const usePermissions = () => useContext(CtxPermisos);

/** Muestra un aviso cuando el módulo es de solo lectura para el rol actual */
export function AvisoSoloLectura({ modulo, texto }: { modulo: Modulo; texto?: string }) {
  const { isReadOnly } = usePermissions();
  if (!isReadOnly(modulo)) return null;
  return (
    <p className="mb-4 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600">
      <span className="h-2 w-2 rounded-full bg-amber-400" /> {texto ?? "Modo solo lectura"}
    </p>
  );
}
