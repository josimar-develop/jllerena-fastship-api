require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const app = express();
const PORT = Number(process.env.PORT) || 3000;
app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:4200" }));
app.use(express.json({ limit: "20kb" }));
app.get("/", (req, res) => res.json({ mensaje: "API FastShip operativa" }));
app.use("/api/envios", require("./routes/envios"));
app.use((req, res) => res.status(404).json({ mensaje: "Ruta no encontrada" }));
app.use(require("./middleware/errorHandler"));
async function iniciar() {
  if (!process.env.MONGO_URI) throw new Error("Falta MONGO_URI en .env");
  await mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 10000,
  });
  console.log("Conectado a MongoDB");
  app.listen(PORT, () => console.log(`FastShip: http://localhost:${PORT}`));
}
if (require.main === module)
  iniciar().catch((e) => {
    console.error("No se pudo iniciar:", e.message);
    process.exit(1);
  });
module.exports = app;
