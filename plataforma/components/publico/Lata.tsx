/* eslint-disable @next/next/no-img-element */
import type { Producto } from "@/lib/tipos";

/** Foto de la lata; si no hay foto, dibuja una lata SVG del color del sabor */
export function Lata({ producto, className = "" }: { producto: Pick<Producto, "imagen_url" | "color_hex" | "nombre">; className?: string }) {
  if (producto.imagen_url) {
    return <img src={producto.imagen_url} alt={`Lata ${producto.nombre}`} className={`object-contain drop-shadow-xl ${className}`} />;
  }
  return (
    <svg viewBox="0 0 100 180" className={className} role="img" aria-label={`Lata ${producto.nombre}`}>
      <rect x="14" y="8" width="72" height="164" rx="14" fill={producto.color_hex} />
      <rect x="20" y="4" width="60" height="10" rx="5" fill="#cbd5e1" />
      <rect x="20" y="166" width="60" height="10" rx="5" fill="#cbd5e1" />
      <rect x="22" y="60" width="56" height="50" rx="8" fill="white" opacity=".9" />
      <text x="50" y="90" textAnchor="middle" fontSize="10" fontWeight="700" fill={producto.color_hex}>
        {producto.nombre.split(" ")[0]}
      </text>
    </svg>
  );
}
