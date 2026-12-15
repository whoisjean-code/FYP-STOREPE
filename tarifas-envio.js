/* Tarifas de envío por agencia para la calculadora "¿Cuánto cuesta el envío?".
   En la web publicada este archivo lo arma el panel /admin/envios con los datos de
   Supabase; esta copia solo se usa si la base no responde (o en la web estática).
   Montos REFERENCIALES de la calculadora de Shalom (13-oct-2026, agencia a agencia,
   origen Lima). FYP Store despacha desde Huancayo: el costo final lo confirma un asesor.
   media = hasta 12 latas (Caja M) · caja = 1 caja x24 latas, ~7 kg (Caja L). */
window.FYP_TARIFAS_ENVIO = [
  { departamento: 'Lima', ciudad: 'Lima Metropolitana', agencia: 'Shalom', media: 14, caja: 18, cajaAdicional: null, tiempo: '1 día', nota: '', referencial: true },
  { departamento: 'Callao', ciudad: 'Callao', agencia: 'Shalom', media: 14, caja: 18, cajaAdicional: null, tiempo: '1 día', nota: '', referencial: true },
  { departamento: 'Ayacucho', ciudad: 'Ayacucho', agencia: 'Shalom', media: 13, caja: 18, cajaAdicional: null, tiempo: '1 día', nota: '', referencial: true },
  { departamento: 'La Libertad', ciudad: 'Trujillo', agencia: 'Shalom', media: 14, caja: 19, cajaAdicional: null, tiempo: '1 día', nota: '', referencial: true },
  { departamento: 'Arequipa', ciudad: 'Arequipa', agencia: 'Shalom', media: 15, caja: null, cajaAdicional: null, tiempo: '2 días', nota: 'Caja de 24 latas: te la cotiza un asesor', referencial: true },
  { departamento: 'Cajamarca', ciudad: 'Cajamarca', agencia: 'Shalom', media: 15, caja: 20, cajaAdicional: null, tiempo: '2 días', nota: '', referencial: true },
  { departamento: 'Ucayali', ciudad: 'Pucallpa', agencia: 'Shalom', media: 15, caja: 20, cajaAdicional: null, tiempo: '2 días', nota: '', referencial: true },
  { departamento: 'Lambayeque', ciudad: 'Chiclayo', agencia: 'Shalom', media: 16, caja: 22, cajaAdicional: null, tiempo: '2 días', nota: '', referencial: true },
  { departamento: 'Piura', ciudad: 'Piura', agencia: 'Shalom', media: 16, caja: 22, cajaAdicional: null, tiempo: '2 días', nota: '', referencial: true },
  { departamento: 'Tacna', ciudad: 'Tacna', agencia: 'Shalom', media: 16, caja: 22, cajaAdicional: null, tiempo: '2 días', nota: '', referencial: true },
  { departamento: 'Cusco', ciudad: 'Cusco', agencia: 'Shalom', media: 18, caja: 24, cajaAdicional: null, tiempo: '2 días', nota: '', referencial: true },
  { departamento: 'Puno', ciudad: 'Puno', agencia: 'Shalom', media: 18, caja: 24, cajaAdicional: null, tiempo: '2 días', nota: '', referencial: true },
  { departamento: 'Loreto', ciudad: 'Iquitos', agencia: 'Shalom', media: 23, caja: 46, cajaAdicional: null, tiempo: '~10 días (terrestre y fluvial)', nota: '', referencial: true }
];
