// Cloudflare Turnstile (antispam opcional). Se activa solo cuando están las DOS variables:
//   TURNSTILE_SITE_KEY   → pública, la pone scripts/copiar-assets.mjs en la web
//   TURNSTILE_SECRET_KEY → secreta, solo la lee el servidor
const URL_VERIFICAR = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export async function turnstileValido(token: string, ip: string, pedir: typeof fetch = fetch): Promise<boolean> {
  const secreto = process.env.TURNSTILE_SECRET_KEY;
  if (!secreto || !process.env.TURNSTILE_SITE_KEY) return true; // sin configurar: no se exige
  if (!token) return false;
  try {
    const r = await pedir(URL_VERIFICAR, {
      method: "POST",
      body: new URLSearchParams({ secret: secreto, response: token, ...(ip !== "desconocida" ? { remoteip: ip } : {}) }),
      signal: AbortSignal.timeout(5000),
    });
    return ((await r.json()) as { success?: boolean }).success === true;
  } catch {
    // Cloudflare caído: no se pierde un cliente real; quedan el campo trampa y el límite de envíos.
    return true;
  }
}
