import { sb } from "@/lib/consultas";
import { NOMBRE_TIPO, ordenar, type MedioPago } from "@/lib/mediosPago";
import { req } from "@/lib/useDatos";
import { BUCKET_QR } from "./ModalMedio";
import type { MedioConQr } from "./piezas";

/** null: la tabla todavía no existe (falta la migración 23) */
export async function leerMedios(): Promise<MedioPago[] | null> {
  const r = await sb().from("medios_pago").select("*");
  if (r.error?.code === "PGRST205" || r.error?.code === "42P01") return null;
  return ordenar(req(r) as MedioPago[]);
}

/** Los QR se bajan de una vez: así "Enviar" y "Guardar" responden al primer toque (el iPhone lo exige) */
export async function conQr(m: MedioPago): Promise<MedioConQr> {
  if (!m.qr_path) return { ...m, qr: null, qrFallo: false };
  const { data } = await sb().storage.from(BUCKET_QR).download(m.qr_path);
  return { ...m, qr: data ? new File([data], `QR ${NOMBRE_TIPO[m.tipo]} ${m.titular}.png`, { type: "image/png" }) : null, qrFallo: !data };
}
