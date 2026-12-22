import { afterEach, test } from "node:test";
import assert from "node:assert/strict";
import { turnstileValido } from "../lib/seguridad/turnstile.ts";

const responde = (success: boolean) => (async () => new Response(JSON.stringify({ success }))) as unknown as typeof fetch;
const activar = () => { process.env.TURNSTILE_SITE_KEY = "sitio"; process.env.TURNSTILE_SECRET_KEY = "secreto"; };
afterEach(() => { delete process.env.TURNSTILE_SITE_KEY; delete process.env.TURNSTILE_SECRET_KEY; });

test("Turnstile: sin las dos claves no se exige", async () => {
  assert.equal(await turnstileValido("", "1.1.1.1"), true);
  process.env.TURNSTILE_SECRET_KEY = "secreto";
  assert.equal(await turnstileValido("", "1.1.1.1"), true);
});

test("Turnstile: configurado, exige un token que Cloudflare apruebe", async () => {
  activar();
  assert.equal(await turnstileValido("", "1.1.1.1", responde(true)), false);
  assert.equal(await turnstileValido("t", "1.1.1.1", responde(false)), false);
  assert.equal(await turnstileValido("t", "1.1.1.1", responde(true)), true);
});

test("Turnstile: si Cloudflare no responde no se pierde el registro", async () => {
  activar();
  const cae = (async () => { throw new Error("red"); }) as unknown as typeof fetch;
  assert.equal(await turnstileValido("t", "1.1.1.1", cae), true);
});
