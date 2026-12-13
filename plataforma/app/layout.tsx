import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--fuente-display", weight: ["500", "700", "800"] });
const texto = DM_Sans({ subsets: ["latin"], variable: "--fuente-texto" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.fypstore.online"),
  title: { default: "FYP STORE · POPPING JACKY en Huancayo", template: "%s · FYP STORE" },
  description:
    "Bebidas importadas de Taiwán POPPING JACKY con perlas explosivas. Distribución en El Tambo, Huancayo y Junín. Pide por WhatsApp.",
  icons: { icon: "/media/img/logo-fyp-icono.png" },
  openGraph: {
    title: "FYP STORE · POPPING JACKY",
    description: "Bebidas importadas de Taiwán con perlas explosivas. Pide por WhatsApp.",
    url: "https://www.fypstore.online",
    siteName: "FYP STORE",
    locale: "es_PE",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0F172A" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-PE" className={`${display.variable} ${texto.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
