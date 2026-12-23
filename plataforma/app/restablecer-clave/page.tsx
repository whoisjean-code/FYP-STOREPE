"use client";
import { CampoClave } from "@/components/CampoClave";
import { useEffect, useState } from "react";
import { KeyRound } from "lucide-react";
import { supabaseNavegador } from "@/lib/supabase/client";
import { mensajeErrorClave, problemaClave } from "@/lib/recuperarClave";

// Página a la que lleva el correo de "restablecer contraseña".
export default function RestablecerClave() {
  const [estado, setEstado] = useState<"cargando" | "listo" | "invalido" | "hecho">("cargando");
  const [clave, setClave] = useState("");
  const [clave2, setClave2] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    (async () => {
      // Se lee el enlace antes de crear el cliente (que también intenta leer la URL).
      const hash = new URLSearchParams(window.location.hash.slice(1));
      const sb = supabaseNavegador();
      const access_token = hash.get("access_token");
      const refresh_token = hash.get("refresh_token");
      if (access_token && refresh_token) {
        const { error } = await sb.auth.setSession({ access_token, refresh_token });
        history.replaceState(null, "", window.location.pathname);
        setEstado(error ? "invalido" : "listo");
        return;
      }
      const code = new URLSearchParams(window.location.search).get("code");
      if (code) {
        const { error } = await sb.auth.exchangeCodeForSession(code);
        setEstado(error ? "invalido" : "listo");
        return;
      }
      const { data } = await sb.auth.getUser();
      setEstado(data.user ? "listo" : "invalido");
    })();
  }, []);

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const problema = problemaClave(clave, clave2);
    if (problema) return setError(problema);
    setGuardando(true);
    const { error } = await supabaseNavegador().auth.updateUser({ password: clave });
    setGuardando(false);
    if (error) return setError(mensajeErrorClave(error));
    setEstado("hecho");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-niebla p-4">
      <div className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
        <div className="mb-6 flex items-center gap-3">
          <img src="/media/img/logo-fyp-icono.png" alt="" className="h-11 w-11 rounded-full object-cover" />
          <div>
            <p className="font-display text-xl font-extrabold">FYP CORP</p>
            <p className="text-xs text-slate-500">Nueva contraseña</p>
          </div>
        </div>
        {estado === "cargando" && <p className="text-sm text-slate-500">Verificando enlace…</p>}
        {estado === "invalido" && (
          <>
            <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">El enlace no es válido o ya venció.</p>
            <a href="/admin/login?recuperar=1" className="mt-6 flex w-full items-center justify-center rounded-lg bg-marino py-2.5 font-semibold text-white hover:bg-slate-700">Pedir un código nuevo</a>
          </>
        )}
        {estado === "hecho" && (
          <>
            <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">Contraseña actualizada.</p>
            <a href="/admin" className="mt-6 flex w-full items-center justify-center rounded-lg bg-marino py-2.5 font-semibold text-white hover:bg-slate-700">Ir al panel</a>
          </>
        )}
        {estado === "listo" && (
          <form onSubmit={guardar}>
            <label className="block">
              <span className="etiqueta">Nueva contraseña</span>
              <CampoClave required autoComplete="new-password" value={clave} onChange={(e) => setClave(e.target.value)} className="campo" />
            </label>
            <label className="mt-4 block">
              <span className="etiqueta">Repite la contraseña</span>
              <CampoClave required autoComplete="new-password" value={clave2} onChange={(e) => setClave2(e.target.value)} className="campo" />
            </label>
            {error && <p className="mt-3 text-sm font-medium text-rose-600">{error}</p>}
            <button disabled={guardando}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-marino py-2.5 font-semibold text-white transition hover:bg-slate-700 disabled:opacity-50">
              <KeyRound className="h-4 w-4" /> {guardando ? "Guardando…" : "Guardar contraseña"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
