import type { Metadata } from "next";

// Página 404 de toda la web, con la identidad de FYP CORP.
export const metadata: Metadata = { title: "Página no encontrada", robots: { index: false } };

const WA = "https://wa.me/12674401343?text=" + encodeURIComponent("Hola FYP CORP, deseo información y catálogo de productos");

export default function NoEncontrada() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-white px-5 py-12 text-center text-[#1A1A1A]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/assets/img/logo-fyp-icono.webp" alt="FYP CORP" width={72} height={72} />
      <p aria-hidden="true" className="mt-6 bg-[linear-gradient(135deg,#9C7A23,#D4AF37_40%,#F1D27A_55%,#C9A13B_75%,#9C7A23)] bg-clip-text text-[7rem] font-extrabold leading-none text-transparent sm:text-[10rem]">404</p>
      <h1 className="mt-4 text-2xl font-extrabold sm:text-3xl">Esta página no existe</h1>
      <p className="mt-3 max-w-md text-[#52525b]">Puede que el enlace haya cambiado o esté mal escrito. Desde el inicio encuentras nuestras marcas, precios y puntos de venta</p>
      {/* Enlaces normales: "/" es la web estática, no una página de React */}
      <a href="/" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[linear-gradient(135deg,#C9A13B,#D4AF37_40%,#F1D27A_55%,#C9A13B)] px-8 font-extrabold uppercase tracking-wide">Volver al inicio</a>
      <p className="mt-5 flex flex-wrap justify-center gap-x-6 text-sm font-semibold">
        <a href="/popping-jacky.html" className="inline-flex min-h-11 items-center underline underline-offset-4">Ver POPPING JACKY</a>
        <a href={WA} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center underline underline-offset-4">Escribir por WhatsApp</a>
      </p>
    </main>
  );
}
