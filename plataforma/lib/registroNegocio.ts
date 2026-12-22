// Validación del formulario "Para negocios" de la web pública (ver app/api/registro-negocio).

export type RegistroNegocio = {
  negocio: string; rubro: string; ruc: string; departamento: string; provincia: string;
  distrito: string; contacto: string; whatsapp: string; interes: string;
};

export const texto = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");

/** Valida y limpia lo que manda el navegador. Devuelve el registro o el motivo del rechazo. */
export function validarRegistro(b: Record<string, unknown>): RegistroNegocio | string {
  const r: RegistroNegocio = {
    negocio: texto(b.negocio, 120),
    rubro: texto(b.rubro, 40),
    ruc: texto(b.ruc, 11).replace(/\D/g, ""),
    departamento: texto(b.departamento, 60),
    provincia: texto(b.provincia, 60),
    distrito: texto(b.distrito, 60),
    contacto: texto(b.contacto, 80),
    whatsapp: texto(b.whatsapp, 15).replace(/\D/g, "").slice(-9),
    interes: texto(b.interes, 40),
  };
  if (r.negocio.length < 2) return "Falta el nombre del negocio";
  if (!r.rubro) return "Falta el rubro";
  if (!r.departamento || !r.provincia || !r.distrito) return "Falta la ubicación";
  if (r.ruc && !/^(10|20)\d{9}$/.test(r.ruc)) return "RUC no válido";
  if (!/^9\d{8}$/.test(r.whatsapp)) return "WhatsApp no válido";
  // Ley 29733: sin la casilla de la Política de Privacidad no se guarda nada.
  if (b.acepta !== true) return "Falta aceptar la Política de Privacidad";
  return r;
}

/** Una persona tarda más que esto en llenar el formulario; un bot lo manda al instante. */
export const MS_MINIMO = 3000;
export const pareceBot = (b: Record<string, unknown>) =>
  !!texto(b.sitio, 200) || (typeof b.ms === "number" && b.ms < MS_MINIMO);

/** El navegador manda Origin en los POST: si viene de otra web se rechaza. */
export function mismoOrigen(headers: Headers): boolean {
  const origen = headers.get("origin");
  if (!origen) return true;
  try {
    return new URL(origen).host === (headers.get("x-forwarded-host") ?? headers.get("host"));
  } catch {
    return false;
  }
}
