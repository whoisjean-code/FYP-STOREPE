import { redirect } from "next/navigation";

// /login?error=... → /admin/login?error=...
export default async function LoginAlias({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  redirect(error ? `/admin/login?error=${encodeURIComponent(error)}` : "/admin/login");
}
