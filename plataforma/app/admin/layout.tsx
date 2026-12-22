import type { Metadata, Viewport } from "next";
import { RegistroPwa } from "@/components/admin/RegistroPwa";
import { SCRIPT_CAPTURA } from "@/lib/pwa";

// Todo /admin (login y panel) se puede instalar como app. La web pública no.
export const metadata: Metadata = {
  manifest: "/panel.webmanifest",
  appleWebApp: { capable: true, title: "FYP CORP", statusBarStyle: "black" },
  // El iPhone guarda el icono por dirección: si cambias la imagen, sube el número de ?v=.
  icons: { icon: "/media/img/logo-fyp-icono.png", apple: { url: "/panel/icono-apple-180.png?v=2", sizes: "180x180" } },
};

export const viewport: Viewport = { themeColor: "#0b0b10" };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT_CAPTURA }} />
      {children}
      {process.env.NODE_ENV === "production" && <RegistroPwa />}
    </>
  );
}
