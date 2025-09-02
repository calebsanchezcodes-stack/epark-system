// sensorServer.js
const { MongoClient } = require("mongodb");
const { SerialPort, ReadlineParser } = require("serialport");

const uri =
  "mongodb+srv://eparksystem4:12345@cluster0.c8homtk.mongodb.net/E-Park_System?retryWrites=true&w=majority";
const client = new MongoClient(uri);
let collection;

// ================================
// 🔗 Conexión a MongoDB
// ================================
async function connectDB() {
  try {
    await client.connect();
    const db = client.db("E-Park_System");
    collection = db.collection("estacionamiento");
    console.log("✅ Conectado a MongoDB Atlas");
  } catch (err) {
    console.error("❌ Error al conectar a MongoDB:", err);
  }
}
connectDB();

// ================================
// 📌 Exportar como función que recibe IO
// ================================
module.exports = function (io) {
  // ================================
  // 📌 SERIAL (Arduino)
  // ================================
  const port = new SerialPort({
    path: "COM8", // Ajusta tu puerto COM según corresponda
    baudRate: 9600,
  });

  const parser = port.pipe(new ReadlineParser({ delimiter: "\n" }));

  parser.on("data", async (line) => {
    line = line.trim();

    // Si la colección aún no está lista, ignoramos hasta que conecte
    if (!collection) {
      console.warn("⚠️ MongoDB no está listo aún, ignorando:", line);
      return;
    }

    // Formato esperado: "Lugar X OCUPADO" o "Lugar X LIBRE"
    const match = line.match(/Lugar\s+(\d+)\s+(OCUPADO|LIBRE)/i);
    if (match) {
      const lugarId = parseInt(match[1]);
      const estado = match[2].toUpperCase();

      const update = {
        $set: {
          lugarId,
          estado,
          actualizadoEn: new Date(),
        },
      };

      if (estado === "OCUPADO") {
        update.$set.horaEntrada = new Date();
        update.$set.horaSalida = null;
      }

      if (estado === "LIBRE") {
        update.$set.horaSalida = new Date();
      }

      try {
        await collection.updateOne({ lugarId }, update, { upsert: true });

        console.log(`📡 Lugar ${lugarId} ${estado}`);
        io.emit("estadoSensor", { lugarId, estado, ...update.$set });
      } catch (err) {
        console.error("❌ Error al guardar en BD:", err);
      }
    }
  });
};
