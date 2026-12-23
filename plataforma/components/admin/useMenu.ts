"use client";
import { useMemo } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { usePermissions } from "./Permisos";
import { enlaceActivo, menuDeRol } from "@/lib/menu";

/** Menú del rol con la sección y la opción donde está el usuario. */
export function useMenu() {
  const ruta = usePathname();
  const tab = useSearchParams().get("tab");
  const { rol } = usePermissions();
  const grupos = useMemo(() => (rol ? menuDeRol(rol) : []), [rol]);
  const hrefActivo = rol ? enlaceActivo(grupos, ruta, tab, rol) : null;
  const grupoActivo = grupos.find((g) => g.items.some((i) => i.href === hrefActivo));
  return { grupos, hrefActivo, grupoActivo };
}
