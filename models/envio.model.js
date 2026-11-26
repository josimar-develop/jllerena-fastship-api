const mongoose = require("mongoose");
const envioSchema = new mongoose.Schema(
  {
    idPedido: {
      type: String,
      required: [true, "El ID del pedido es obligatorio"],
      trim: true,
      minlength: 3,
      maxlength: 40,
      unique: true,
    },
    remitente: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    destinatario: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    direccionEntrega: {
      type: String,
      required: true,
      trim: true,
      minlength: 5,
      maxlength: 200,
    },
    estado: {
      type: String,
      enum: ["pendiente", "en tránsito", "entregado"],
      default: "pendiente",
      required: true,
    },
  },
  { timestamps: true, versionKey: false, collection: "envios" },
);
envioSchema.index({ estado: 1, createdAt: -1 });
module.exports = mongoose.model("Envio", envioSchema);
