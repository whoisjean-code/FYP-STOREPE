"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { Globe, Music2 } from "lucide-react";

/** Pestañas arriba de Videos: los de la web y los de TikTok (con aprobación). */
export function PestanasVideos() {
  const ruta = usePathname();
  const pestanas = [
    { href: "/admin/videos", txt: "Videos de la web", Ic: Globe, on: !ruta.startsWith("/admin/videos/tiktok") },
    { href: "/admin/videos/tiktok", txt: "TikTok", Ic: Music2, on: ruta.startsWith("/admin/videos/tiktok") },
  ];
  return (
    <nav className="mb-5 inline-flex gap-1 rounded-xl bg-slate-100 p-1">
      {pestanas.map(({ href, txt, Ic, on }) => (
        <Link key={href} href={href} className={clsx("inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition",
          on ? "bg-white text-marino shadow" : "text-slate-500 hover:text-marino")}>
          <Ic className="h-4 w-4" /> {txt}
        </Link>
      ))}
    </nav>
  );
}
