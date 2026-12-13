// Crea (o reutiliza) un usuario en Supabase Auth y lo registra como administrador.
// Uso:  npm run crear-admin -- correo@ejemplo.com ClaveSegura123
import { readFileSync, existsSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";

for (const f of [".env.local", ".env"]) {
  if (!existsSync(f)) continue;
  for (const linea of readFileSync(f, "utf8").split(/\r?\n/)) {
    const m = linea.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const [email, password] = process.argv.slice(2);
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!email || !password) {
  console.error("Uso: npm run crear-admin -- correo@ejemplo.com ClaveSegura123");
  process.exit(1);
}
if (!url || !service) {
  console.error("Faltan NEXT_PUBLIC_SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en .env.local");
  process.exit(1);
}
const sb = createClient(url, service, { auth: { persistSession: false } });
const correo = email.trim().toLowerCase();

const { error: errUser } = await sb.auth.admin.createUser({
  email: correo, password, email_confirm: true,
});
if (errUser && !/already|registered|exists/i.test(errUser.message)) {
  console.error("No se pudo crear el usuario:", errUser.message);
  process.exit(1);
}
const { error } = await sb.from("admin_usuarios").upsert({ email: correo, nombre: "Administrador" });
if (error) {
  console.error("No se pudo registrar como administrador:", error.message);
  process.exit(1);
}
console.log(`Listo: ${correo} ya puede entrar a /admin`);
