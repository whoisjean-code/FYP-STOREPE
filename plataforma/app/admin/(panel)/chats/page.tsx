"use client";
import { Encabezado } from "@/components/admin/ui";
import { ChatsWhatsApp } from "@/components/admin/ChatsWhatsApp";

export default function Chats() {
  return (
    <>
      <Encabezado titulo="Chats de WhatsApp" descripcion="Mensajes que llegan al WhatsApp de FYP CORP por Kapso, en vivo." />
      <ChatsWhatsApp />
    </>
  );
}
