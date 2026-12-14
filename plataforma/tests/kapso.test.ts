import { test } from "node:test";
import assert from "node:assert/strict";
import { eventoDeMensaje, extraerMensajes, mismoTelefono, telefonoWhatsApp, ultimos9 } from "../lib/kapso.ts";

test("teléfonos: últimos 9 dígitos y formato WhatsApp", () => {
  assert.equal(ultimos9("+51 987 654 321"), "987654321");
  assert.ok(mismoTelefono("51987654321", "987-654-321"));
  assert.ok(!mismoTelefono("123", "123"));
  assert.equal(telefonoWhatsApp("987654321"), "51987654321");
  assert.equal(telefonoWhatsApp("+51987654321"), "51987654321");
});

test("webhook simple: mensaje entrante de texto", () => {
  const [m] = extraerMensajes({
    phone_number_id: "111",
    message: { id: "wamid.1", from: "51987654321", type: "text", timestamp: "1765700000", text: { body: "Hola" }, kapso: { direction: "inbound" } },
    conversation: { id: "conv-1", contact_name: "Bodega Lucía", phone_number: "+51 987654321" },
  }, "whatsapp.message.received");
  assert.equal(m.telefono, "51987654321");
  assert.equal(m.direccion, "entrante");
  assert.equal(m.contenido, "Hola");
  assert.equal(m.nombreContacto, "Bodega Lucía");
  assert.equal(m.phoneNumberId, "111");
  assert.equal(m.kapsoMessageId, "wamid.1");
});

test("webhook en lote y mensaje con imagen", () => {
  const xs = extraerMensajes({
    batch: true,
    data: [
      { message: { id: "a", from: "51911111111", type: "image", image: { caption: "Mi tienda" } }, conversation: {} },
      { message: { id: "b", from: "51911111111", type: "audio" }, conversation: {} },
      { message: {}, conversation: {} },
    ],
  });
  assert.equal(xs.length, 2);
  assert.equal(xs[0].contenido, "Mi tienda");
  assert.equal(xs[1].contenido, "🎤 Audio");
});

test("solo eventos de mensajes", () => {
  assert.ok(eventoDeMensaje("whatsapp.message.received"));
  assert.ok(!eventoDeMensaje("whatsapp.message.delivered"));
  assert.ok(eventoDeMensaje(null));
});
