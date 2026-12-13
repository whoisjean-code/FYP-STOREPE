import type { Producto, Video } from "@/lib/tipos";
import { linkWhatsApp } from "@/lib/formato";
import { Lata } from "./Lata";
import { ReproductorVideo } from "./ReproductorVideo";

export function Hero({ video, productos, whatsapp }: { video: Video | null; productos: Producto[]; whatsapp: string }) {
  const latas = productos.slice(0, 4);
  return (
    <section className="relative overflow-hidden bg-niebla">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {latas.map((p, i) => (
          <span
            key={p.id}
            className="burbuja absolute bottom-0 rounded-full"
            style={{
              left: `${12 + i * 22}%`, width: 14 + (i % 2) * 10, height: 14 + (i % 2) * 10,
              background: p.color_hex, animationDuration: `${7 + i * 1.7}s`, animationDelay: `${i * 1.3}s`, opacity: 0.6,
            }}
          />
        ))}
      </div>
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-600 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-mango" /> Importado de Taiwán · El Tambo, Huancayo
          </p>
          <h1 className="font-display text-4xl leading-[1.05] font-extrabold tracking-tight md:text-6xl">
            Té frutal con perlas que{" "}
            <span className="bg-gradient-to-r from-mango via-fresa to-lychee bg-clip-text text-transparent">explotan</span>{" "}
            en tu boca.
          </h1>
          <p className="mt-5 max-w-lg text-lg text-slate-600">
            POPPING JACKY: 4 sabores en lata de 240 ml, hechos por POSSMEI en Taiwán. Pídelos por unidad, en pack o por caja para tu tienda.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={linkWhatsApp(whatsapp, "Hola FYP STORE, quiero pedir POPPING JACKY 🧋")}
              target="_blank" rel="noopener"
              className="rounded-full bg-whatsapp px-6 py-3 font-semibold text-white shadow-lg shadow-green-500/25 transition hover:brightness-95"
            >
              Pedir por WhatsApp
            </a>
            <a href="#sabores" className="rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold transition hover:border-marino">
              Ver sabores
            </a>
          </div>
          <div className="mt-10 flex items-end gap-1">
            {latas.map((p, i) => (
              <div key={p.id} className="flotar" style={{ animationDelay: `${i * 0.6}s` }}>
                <Lata producto={p} className="h-24 w-auto md:h-28" />
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 -z-0 rotate-3 rounded-[2rem] bg-gradient-to-br from-mango/30 via-fresa/20 to-lychee/30 blur-2xl" aria-hidden />
          <div className="relative overflow-hidden rounded-[2rem] border-4 border-white bg-marino shadow-2xl">
            {video ? (
              <ReproductorVideo video={video} autoplay className="aspect-video w-full" />
            ) : (
              <img src="/media/img/hero-latas.jpg" alt="Latas POPPING JACKY" className="aspect-video w-full object-cover" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
