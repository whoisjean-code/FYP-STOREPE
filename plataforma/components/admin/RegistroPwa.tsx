"use client";
import { useEffect } from "react";

/** Activa el service worker del panel. app/admin/layout.tsx solo lo usa en producción. */
export function RegistroPwa() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/panel-sw.js", { scope: "/admin" })
      .catch((e) => console.warn("No se pudo activar la app del panel:", e));
  }, []);
  return null;
}
