import type { Metadata, Viewport } from "next";
import { RegistroPwa } from "@/components/admin/RegistroPwa";
import { SCRIPT_CAPTURA } from "@/lib/pwa";

// Todo /admin (login y panel) se puede instalar como app. La web pública no.
export const metadata: Metadata = {
  manifest: "/panel.webmanifest",
  appleWebApp: { capable: true, title: "FYP CORP", statusBarStyle: "black" },
  icons: { icon: "/media/img/logo-fyp-icono.png", apple: "/panel/icono-apple-180.png" },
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
