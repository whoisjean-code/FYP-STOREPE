"use client";
import { useEffect, useState } from "react";
import { CheckCircle2, KeyRound, Mail, ShieldCheck } from "lucide-react";
import { CampoClave } from "@/components/CampoClave";
import { supabaseNavegador } from "@/lib/supabase/client";
import {
  codigoCompleto, correoValido, ESPERA_REENVIO_SEG, limpiarCodigo, limpiarCorreo, mensajeErrorClave, problemaClave,
} from "@/lib/recuperarClave";

type Paso = "correo" | "codigo" | "clave" | "hecho";

const TITULOS: Record<Paso, string> = {
  correo: "Recupera tu contraseña",
  codigo: "Escribe el código",
  clave: "Crea tu contraseña nueva",
  hecho: "Contraseña actualizada",
};

const BOTON = "mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-amber-400 to-yellow-500 py-2.5 font-semibold text-black transition hover:brightness-110 disabled:opacity-50";
const ENLACE = "py-1 text-sm text-amber-300 underline-offset-4 hover:underline disabled:text-amber-200/50 disabled:no-underline";

/** Devuelve null si salió bien, o el mensaje de error. */
async function enviar(ruta: string, cuerpo: unknown): Promise<string | null> {
  const r = await fetch(ruta, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cuerpo),
  }).catch(() => null);
  if (!r) return "No se pudo conectar. Revisa tu internet.";
  if (r.ok) return null;
  const datos = (await r.json().catch(() => ({}))) as { error?: string; reintentar_en_seg?: number };
  const minutos = datos.reintentar_en_seg ? Math.ceil(datos.reintentar_en_seg / 60) : 0;
  if (r.status === 429 && minutos) return `Demasiados intentos. Vuelve a intentar en ${minutos} min.`;
  return datos.error ?? "Algo salió mal. Inténtalo de nuevo.";
}

// "¿Olvidaste tu contraseña?": correo → código → contraseña nueva, en la misma tarjeta del login.
export function RecuperarClave({ correoInicial, pasoInicial, onVolver }: {
  correoInicial: string; pasoInicial: "correo" | "codigo"; onVolver: (correo: string) => void;
}) {
  const [paso, setPaso] = useState<Paso>(pasoInicial);
  const [correo, setCorreo] = useState(correoInicial);
  const [codigo, setCodigo] = useState("");
  const [clave, setClave] = useState("");
  const [clave2, setClave2] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);
  const [espera, setEspera] = useState(0);
  // Si llega desde el correo ya tiene un código, pero aquí aún no se sabe para qué cuenta.
  const [pedido, setPedido] = useState(false);

  useEffect(() => {
    if (espera <= 0) return;
    const t = setTimeout(() => setEspera((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [espera]);

  async function pedirCodigo() {
    const email = limpiarCorreo(correo);
    setError(null);
    if (!correoValido(email)) return setError("Escribe un correo válido.");
    setCargando(true);
    const fallo = await enviar("/api/auth/recuperar", { email });
    setCargando(false);
    if (fallo) return setError(fallo);
    setCorreo(email);
    setCodigo("");
    setPedido(true);
    setEspera(ESPERA_REENVIO_SEG);
    setPaso("codigo");
  }

  async function verificar() {
    setError(null);
    if (!codigoCompleto(codigo)) return setError("Escribe el código completo.");
    setCargando(true);
    const fallo = await enviar("/api/auth/verificar-codigo", { email: correo, codigo });
    setCargando(false);
    if (fallo) return setError(fallo);
    setPaso("clave");
  }

  async function guardar() {
    setError(null);
    const problema = problemaClave(clave, clave2);
    if (problema) return setError(problema);
    setCargando(true);
    try {
      const sb = supabaseNavegador();
      const { error: fallo } = await sb.auth.updateUser({ password: clave });
      if (fallo) return setError(mensajeErrorClave(fallo));
      // Quien tuviera la contraseña anterior queda fuera en sus otros dispositivos.
      await sb.auth.signOut({ scope: "others" }).catch(() => null);
      setPaso("hecho");
    } catch {
      setError("No se pudo conectar. Revisa tu internet.");
    } finally {
      setCargando(false);
    }
  }

  function alEnviar(e: React.FormEvent) {
    e.preventDefault();
    if (cargando) return;
    if (paso === "correo") pedirCodigo();
    if (paso === "codigo") verificar();
    if (paso === "clave") guardar();
  }

  return (
    <form onSubmit={alEnviar} noValidate
      className="login-dorado aparecer-login relative w-full max-w-sm rounded-3xl border border-amber-400/50 bg-black/70 p-8 text-white shadow-[0_0_40px_rgba(251,191,36,0.25)] backdrop-blur-md">
      <div className="mb-6 flex items-center gap-3">
        <img src="/media/img/logo-fyp-icono.png" alt="" className="h-11 w-11 rounded-full object-cover" />
        <div>
          <p className="font-display text-xl font-extrabold text-amber-300">FYP CORP</p>
          <h1 className="text-xs text-amber-300/80">{TITULOS[paso]}</h1>
        </div>
      </div>

      {paso === "correo" && (
        <p className="mb-4 text-sm text-amber-100/80">Escribe el correo con el que entras al panel y te enviaremos un código.</p>
      )}
      {paso === "codigo" && pedido && (
        <p className="mb-4 text-sm text-amber-100/80" role="status">
          Si <b className="break-all text-amber-200">{correo}</b> tiene cuenta, le llegará un código. Revisa también tu carpeta de spam.
        </p>
      )}

      {(paso === "correo" || (paso === "codigo" && !pedido)) && (
        <label className="mb-4 block">
          <span className="etiqueta">Correo</span>
          <input type="email" required autoFocus autoComplete="email" value={correo}
            onChange={(e) => setCorreo(e.target.value)} className="campo" />
        </label>
      )}
      {paso === "codigo" && (
        <label className="block">
          <span className="etiqueta">Código</span>
          <input inputMode="numeric" autoComplete="one-time-code" required autoFocus={pedido} value={codigo}
            onChange={(e) => { setCodigo(limpiarCodigo(e.target.value)); setError(null); }}
            className="campo text-center !text-2xl font-semibold tracking-[0.3em]" />
        </label>
      )}
      {paso === "clave" && (
        <>
          {/* Para que el gestor de contraseñas guarde la nueva en la cuenta correcta. */}
          <input type="email" autoComplete="username" value={correo} readOnly hidden />
          <label className="block">
            <span className="etiqueta">Contraseña nueva</span>
            <CampoClave required autoFocus autoComplete="new-password" value={clave} onChange={(e) => setClave(e.target.value)} className="campo" />
          </label>
          <label className="mt-4 block">
            <span className="etiqueta">Repite la contraseña</span>
            <CampoClave required autoComplete="new-password" value={clave2} onChange={(e) => setClave2(e.target.value)} className="campo" />
          </label>
        </>
      )}
      {paso === "hecho" && (
        <p className="flex items-center gap-2 text-sm text-emerald-300" role="status">
          <CheckCircle2 className="h-5 w-5 shrink-0" /> Ya puedes usar tu contraseña nueva.
        </p>
      )}

      {error && <p className="mt-3 text-sm font-medium text-rose-400" role="alert">{error}</p>}

      {paso === "correo" && (
        <button disabled={cargando} className={BOTON}><Mail className="h-4 w-4" /> {cargando ? "Enviando…" : "Enviar código"}</button>
      )}
      {paso === "codigo" && (
        <button disabled={cargando} className={BOTON}><ShieldCheck className="h-4 w-4" /> {cargando ? "Revisando…" : "Continuar"}</button>
      )}
      {paso === "clave" && (
        <button disabled={cargando} className={BOTON}><KeyRound className="h-4 w-4" /> {cargando ? "Guardando…" : "Guardar contraseña"}</button>
      )}
      {paso === "hecho" && <a href="/admin" className={BOTON}>Ir al panel</a>}

      {(paso === "correo" || paso === "codigo") && (
        <div className="mt-4 flex flex-col items-center gap-1">
          {paso === "codigo" && (
            <button type="button" onClick={pedirCodigo} disabled={cargando || espera > 0} className={ENLACE}>
              {espera > 0 ? `Enviar otro código en ${espera} s` : "Enviar otro código"}
            </button>
          )}
          <button type="button" onClick={() => onVolver(limpiarCorreo(correo))} className={ENLACE}>← Volver a iniciar sesión</button>
        </div>
      )}
    </form>
  );
}
