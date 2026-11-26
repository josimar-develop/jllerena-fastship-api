const mongoose = require("mongoose");
const Envio = require("../models/envio.model");
const campos = [
  "idPedido",
  "remitente",
  "destinatario",
  "direccionEntrega",
  "estado",
];
const permitidos = (body) =>
  Object.fromEntries(Object.entries(body).filter(([k]) => campos.includes(k)));
const idValido = (id) => mongoose.isObjectIdOrHexString(id);
const errorId = (res) =>
  res.status(400).json({ mensaje: "ID de MongoDB inválido" });
const controller = {
  async crear(req, res, next) {
    try {
      const envio = await Envio.create(permitidos(req.body));
      return res.status(201).json({ mensaje: "Envío registrado", envio });
    } catch (e) {
      next(e);
    }
  },
  async listar(req, res, next) {
    try {
      const envios = await Envio.find().sort({ createdAt: -1 });
      return res.json({ total: envios.length, envios });
    } catch (e) {
      next(e);
    }
  },
  async activos(req, res, next) {
    try {
      const envios = await Envio.find({
        estado: { $in: ["pendiente", "en tránsito"] },
      }).sort({ createdAt: -1 });
      return res.json({ total: envios.length, envios });
    } catch (e) {
      next(e);
    }
  },
  async porPedido(req, res, next) {
    try {
      const envio = await Envio.findOne({ idPedido: req.params.idPedido });
      return envio
        ? res.json(envio)
        : res.status(404).json({ mensaje: "Envío no encontrado" });
    } catch (e) {
      next(e);
    }
  },
  async porId(req, res, next) {
    if (!idValido(req.params.id)) return errorId(res);
    try {
      const envio = await Envio.findById(req.params.id);
      return envio
        ? res.json(envio)
        : res.status(404).json({ mensaje: "Envío no encontrado" });
    } catch (e) {
      next(e);
    }
  },
  async actualizar(req, res, next) {
    if (!idValido(req.params.id)) return errorId(res);
    try {
      const data = permitidos(req.body);
      if (!Object.keys(data).length)
        return res
          .status(400)
          .json({ mensaje: "Proporcione campos válidos para actualizar" });
      const envio = await Envio.findByIdAndUpdate(
        req.params.id,
        { $set: data },
        { new: true, runValidators: true },
      );
      return envio
        ? res.json({ mensaje: "Envío actualizado", envio })
        : res.status(404).json({ mensaje: "Envío no encontrado" });
    } catch (e) {
      next(e);
    }
  },
  async cambiarEstado(req, res, next) {
    if (!idValido(req.params.id)) return errorId(res);
    if (
      !req.body ||
      Object.keys(req.body).length !== 1 ||
      typeof req.body.estado !== "string"
    )
      return res
        .status(400)
        .json({ mensaje: "Envíe únicamente el campo estado" });
    try {
      const envio = await Envio.findByIdAndUpdate(
        req.params.id,
        { $set: { estado: req.body.estado } },
        { new: true, runValidators: true },
      );
      return envio
        ? res.json({ mensaje: "Estado actualizado", envio })
        : res.status(404).json({ mensaje: "Envío no encontrado" });
    } catch (e) {
      next(e);
    }
  },
  async eliminar(req, res, next) {
    if (!idValido(req.params.id)) return errorId(res);
    try {
      const envio = await Envio.findByIdAndDelete(req.params.id);
      return envio
        ? res.json({ mensaje: "Envío eliminado" })
        : res.status(404).json({ mensaje: "Envío no encontrado" });
    } catch (e) {
      next(e);
    }
  },
};
module.exports = controller;
