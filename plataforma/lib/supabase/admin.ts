import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Cliente con la llave service_role: SOLO en el servidor (Route Handlers).
// Nunca uses NEXT_PUBLIC_ para esta llave: se filtraría al navegador.
let cliente: SupabaseClient | null = null;

export function supabaseAdminConfigurado() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export function supabaseAdmin(): SupabaseClient {
  if (typeof window !== "undefined") {
    throw new Error("supabaseAdmin() solo puede usarse en el servidor.");
  }
  if (!supabaseAdminConfigurado()) {
    throw new Error("Falta SUPABASE_SERVICE_ROLE_KEY en las variables de entorno del servidor (Vercel).");
  }
  if (!cliente) {
    cliente = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
  }
  return cliente;
}
