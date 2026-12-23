"use client";
import { useEffect } from "react";
import { usePermissions } from "./Permisos";
import { sb } from "@/lib/consultas";
import { enviarCola, leerCola } from "@/lib/ventaRapida";

/** Envía en segundo plano las ventas rápidas guardadas en el celular, desde cualquier página del panel. */
export function EnvioVentasRapidas() {
  const { perfil, can } = usePermissions();
  const usuario = can("ventas", "crear") ? perfil?.id : undefined;
  useEffect(() => {
    if (!usuario) return;
    const enviar = (todo = false) => {
      if (!navigator.onLine || leerCola(usuario).length === 0) return;
      void enviarCola(usuario, (filas) => sb().from("ventas").insert(filas), todo);
    };
    enviar();
    const t = setInterval(enviar, 2500);
    const alVolver = () => enviar();
    // Al bloquear el celular o cambiar de app no se espera el tiempo para deshacer
    const alOcultar = () => { if (document.visibilityState === "hidden") enviar(true); };
    window.addEventListener("online", alVolver);
    document.addEventListener("visibilitychange", alOcultar);
    return () => {
      clearInterval(t);
      window.removeEventListener("online", alVolver);
      document.removeEventListener("visibilitychange", alOcultar);
    };
  }, [usuario]);
  return null;
}
