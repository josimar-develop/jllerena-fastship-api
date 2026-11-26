module.exports = (err, req, res, next) => {
  if (err.code === 11000)
    return res.status(409).json({ mensaje: "El ID del pedido ya existe" });
  if (err.name === "ValidationError")
    return res
      .status(400)
      .json({
        mensaje: "Datos inválidos",
        errores: Object.values(err.errors).map((e) => e.message),
      });
  if (err.name === "CastError")
    return res.status(400).json({ mensaje: "Formato de dato inválido" });
  console.error(err);
  return res.status(500).json({ mensaje: "Error interno del servidor" });
};
