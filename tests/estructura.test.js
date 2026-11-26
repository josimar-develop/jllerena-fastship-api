const test = require("node:test");
const assert = require("node:assert/strict");
const Envio = require("../models/envio.model");
const router = require("../routes/envios");
test("modelo define campos y estados permitidos", () => {
  for (const campo of [
    "idPedido",
    "remitente",
    "destinatario",
    "direccionEntrega",
    "estado",
  ])
    assert.ok(Envio.schema.path(campo));
  assert.deepEqual(Envio.schema.path("estado").enumValues, [
    "pendiente",
    "en tránsito",
    "entregado",
  ]);
});
test("rutas CRUD y consulta de activos están registradas", () => {
  const rutas = router.stack
    .filter((l) => l.route)
    .map(
      (l) => `${Object.keys(l.route.methods)[0].toUpperCase()} ${l.route.path}`,
    );
  for (const ruta of [
    "POST /",
    "GET /",
    "GET /activos",
    "GET /pedido/:idPedido",
    "GET /:id",
    "PUT /:id",
    "PATCH /:id/estado",
    "DELETE /:id",
  ])
    assert.ok(rutas.includes(ruta), ruta);
});
