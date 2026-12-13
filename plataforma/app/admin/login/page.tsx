"use client";
import { CampoClave } from "@/components/CampoClave";
import { useEffect, useState } from "react";
import { Lock } from "lucide-react";
import { supabaseNavegador } from "@/lib/supabase/client";

export default function Login() {
  const [email, setEmail] = useState("");
  const [clave, setClave] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);
  useEffect(() => {
    const motivo = new URLSearchParams(window.location.search).get("error");
    if (motivo === "cuenta_suspendida") setError("Tu cuenta está suspendida. Habla con el administrador de FYP Store.");
    if (motivo === "sin_permisos") setError("Tu correo no tiene un rol asignado en el panel. Pide acceso al administrador.");
  }, []);
  const configurado = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

  async function entrar(e: React.FormEvent) {
    e.preventDefault();
    setCargando(true);
    setError(null);
    const { error } = await supabaseNavegador().auth.signInWithPassword({ email: email.trim(), password: clave });
    if (error) {
      setError(/invalid/i.test(error.message) ? "Correo o contraseña incorrectos."
        : /banned/i.test(error.message) ? "Tu cuenta está suspendida. Habla con el administrador de FYP Store." : error.message);
      setCargando(false);
      return;
    }
    window.location.href = "/admin";
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black p-4">
      <video className="absolute inset-0 h-full w-full object-cover" src="/panel/login-intro.mp4" poster="/panel/login-intro.jpg"
        autoPlay muted loop playsInline aria-hidden="true" />
      <div className="absolute inset-0 bg-black/45" aria-hidden="true" />
      <form onSubmit={entrar}
        className="login-dorado relative w-full max-w-sm rounded-3xl border border-amber-400/50 bg-black/70 p-8 text-white shadow-[0_0_40px_rgba(251,191,36,0.25)] backdrop-blur-md">
        <div className="mb-6 flex items-center gap-3">
          <img src="/media/img/logo-fyp-icono.png" alt="" className="h-11 w-11 rounded-full object-cover" />
          <div>
            <p className="font-display text-xl font-extrabold text-amber-300">FYP STORE</p>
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
        <a href="/" className="mt-4 block text-center text-xs text-amber-200/70 hover:text-amber-300">← Volver a la web</a>
      </form>
    </main>
  );
}
