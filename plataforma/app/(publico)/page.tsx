import { supabaseConfigurado, supabaseServidor } from "@/lib/supabase/server";
import type { Escala, Producto, PuntoVenta, Video } from "@/lib/tipos";
import { Encabezado } from "@/components/publico/Encabezado";
import { Hero } from "@/components/publico/Hero";
import { Catalogo } from "@/components/publico/Catalogo";
import { GaleriaVideos } from "@/components/publico/GaleriaVideos";
import { Planes } from "@/components/publico/Planes";
import { PuntosVenta } from "@/components/publico/PuntosVenta";
import { Pie } from "@/components/publico/Pie";
import { BotonWhatsApp } from "@/components/publico/BotonWhatsApp";
import { Marca } from "@/components/publico/Marca";

export const dynamic = "force-dynamic";

const WHATSAPP_RESPALDO = "51989072351";

async function cargarDatos() {
  if (!supabaseConfigurado()) return null;
  const sb = await supabaseServidor();
  const [productos, escalas, videos, puntos, config] = await Promise.all([
    sb.from("productos").select("*").eq("activo", true).order("orden").order("sku"),
    sb.from("escalas_precio").select("*").eq("activo", true).order("orden"),
    sb.from("videos_web").select("*").eq("activo", true).order("orden"),
    sb.from("puntos_venta_web").select("*").eq("activo", true).order("orden"),
    sb.from("v_config_publica").select("whatsapp_oficial").maybeSingle(),
  ]);
  return {
    productos: (productos.data ?? []) as Producto[],
    escalas: (escalas.data ?? []) as Escala[],
    videos: (videos.data ?? []) as Video[],
    puntos: (puntos.data ?? []) as PuntoVenta[],
    whatsapp: (config.data?.whatsapp_oficial as string | undefined) || WHATSAPP_RESPALDO,
  };
}

export default async function Inicio() {
  const datos = (await cargarDatos()) ?? {
    productos: [], escalas: [], videos: [], puntos: [], whatsapp: WHATSAPP_RESPALDO,
  };
  const { productos, escalas, videos, puntos, whatsapp } = datos;
  const hero = videos.find((v) => v.ubicacion === "PORTADA_HERO") ?? null;

  return (
    <>
      <Encabezado whatsapp={whatsapp} />
      <main>
        <Hero video={hero} productos={productos} whatsapp={whatsapp} />
        <Catalogo productos={productos} whatsapp={whatsapp} />
        <GaleriaVideos
          id="videos"
          titulo="Mira cómo explotan las perlas"
          subtitulo="Reels, degustaciones y spots de POPPING JACKY."
          videos={videos.filter((v) => v.ubicacion === "GALERIA_SABORES")}
        />
        <Planes escalas={escalas} whatsapp={whatsapp} />
        <GaleriaVideos
          id="eventos"
          titulo="Ferias y eventos"
          subtitulo="Participamos en eventos universitarios, juveniles y corporativos de todo el Perú."
          videos={videos.filter((v) => v.ubicacion === "FERIAS_EVENTOS")}
          fondo="niebla"
        />
        <PuntosVenta puntos={puntos} productos={productos} whatsapp={whatsapp} />
        <Marca />
      </main>
      <Pie whatsapp={whatsapp} />
      <BotonWhatsApp whatsapp={whatsapp} />
    </>
  );
}
