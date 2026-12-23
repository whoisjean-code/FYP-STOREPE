"use client";
import { CampoClave } from "@/components/CampoClave";
import { useEffect, useState } from "react";
import { Lock } from "lucide-react";
import clsx from "clsx";
import { RecuperarClave } from "@/components/admin/RecuperarClave";

export default function Login() {
  const [email, setEmail] = useState("");
  const [clave, setClave] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);
  const [fase, setFase] = useState<"cerrada" | "abriendo" | "lista">("cerrada");
  // Recuperación de contraseña: null = ingreso normal.
  const [recuperar, setRecuperar] = useState<"correo" | "codigo" | null>(null);
  function abrir() {
    const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducido) return setFase("lista");
    setFase("abriendo");
    setTimeout(() => setFase("lista"), 1900);
  }
  useEffect(() => {
    const parametros = new URLSearchParams(window.location.search);
    const motivo = parametros.get("error");
    // El correo del código trae a /admin/login?recuperar=codigo: se abre directo en ese paso.
    const paso = parametros.get("recuperar");
    if (paso) {
      setRecuperar(paso === "codigo" ? "codigo" : "correo");
      setFase("lista");
    }
    if (motivo === "cuenta_suspendida") setError("Tu cuenta está suspendida. Habla con el administrador de FYP CORP.");
    if (motivo === "sin_permisos") setError("Tu correo no tiene un rol asignado en el panel. Pide acceso al administrador.");
  }, []);
  const configurado = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

  async function entrar(e: React.FormEvent) {
    e.preventDefault();
    setCargando(true);
    setError(null);
    // El login pasa por el servidor (/api/auth/login), que limita los intentos fallidos.
    const r = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.trim(), password: clave }),
    }).catch(() => null);
    if (!r || !r.ok) {
      const datos = (await r?.json().catch(() => ({}))) as { error?: string; reintentar_en_seg?: number } | undefined;
      const minutos = datos?.reintentar_en_seg ? Math.ceil(datos.reintentar_en_seg / 60) : 0;
      setError(!r ? "No se pudo conectar. Revisa tu internet."
        : r.status === 429 && minutos ? `Demasiados intentos fallidos. Vuelve a intentar en ${minutos} min.`
        : datos?.error ?? "No se pudo iniciar sesión.");
      setCargando(false);
      return;
    }
    window.location.href = "/admin";
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black p-4">
      <div className={clsx("escena-tienda", fase !== "cerrada" && "abriendo", fase === "lista" && "oculta")} aria-hidden="true">
        <div className="lienzo-tienda">
          <picture>
            <source media="(orientation: portrait)" srcSet="/panel/tienda-9x16.jpg" />
            <img src="/panel/tienda-16x9.jpg" alt="" className="h-full w-full" />
          </picture>
          <div className="puerta-tienda">
            <div className="luz-puerta" />
            <div className="hoja-puerta"><span className="ventana-puerta" /><span className="pomo-puerta" /></div>
          </div>
        </div>
      </div>
      {fase === "cerrada" && (
        <div className="absolute inset-x-0 bottom-[12vh] flex justify-center">
        <button type="button" onClick={abrir}
          className="boton-entrar-tienda rounded-full border border-amber-300/70 bg-gradient-to-r from-amber-400 to-yellow-500 px-8 py-3 font-semibold text-black shadow-[0_0_30px_rgba(251,191,36,0.45)] transition hover:brightness-110">
          Iniciar sesión
        </button>
        </div>
      )}
      {fase === "lista" && recuperar && (
        <RecuperarClave correoInicial={email.trim()} pasoInicial={recuperar}
          onVolver={(correo) => { setEmail(correo); setClave(""); setError(null); setRecuperar(null); }} />
      )}
      {fase === "lista" && !recuperar && <form onSubmit={entrar}
        className="login-dorado aparecer-login relative w-full max-w-sm rounded-3xl border border-amber-400/50 bg-black/70 p-8 text-white shadow-[0_0_40px_rgba(251,191,36,0.25)] backdrop-blur-md">
        <div className="mb-6 flex items-center gap-3">
          <img src="/media/img/logo-fyp-icono.png" alt="" className="h-11 w-11 rounded-full object-cover" />
          <div>
            <p className="font-display text-xl font-extrabold text-amber-300">FYP CORP</p>
            <p className="text-xs text-amber-300/80">Panel administrativo</p>
          </div>
        </div>
        {!configurado && (
          <p className="mb-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
            Falta conectar Supabase: completa NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY (ver README).
          </p>
        )}
        <label className="block">
          <span className="etiqueta">Correo</span>
          <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="campo" />
        </label>
        <label className="mt-4 block">
          <span className="etiqueta">Contraseña</span>
          <CampoClave required autoComplete="current-password" value={clave} onChange={(e) => setClave(e.target.value)} className="campo" />
        </label>
        {error && <p className="mt-3 text-sm font-medium text-rose-400">{error}</p>}
        <button disabled={cargando || !configurado}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-amber-400 to-yellow-500 py-2.5 font-semibold text-black transition hover:brightness-110 disabled:opacity-50">
          <Lock className="h-4 w-4" /> {cargando ? "Entrando…" : "Entrar"}
        </button>
        <button type="button" onClick={() => setRecuperar("correo")}
          className="mt-4 block w-full py-1 text-center text-sm font-medium text-amber-300 underline-offset-4 hover:underline">
          ¿Olvidaste tu contraseña?
        </button>
        <a href="/" className="mt-3 block text-center text-xs text-amber-200/70 hover:text-amber-300">← Volver a la web</a>
      </form>}
    </main>
  );
}
