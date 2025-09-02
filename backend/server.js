const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { MongoClient, ObjectId } = require('mongodb');
const bcrypt = require('bcryptjs');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

// ================================
// 📌 EXPRESS + SOCKET.IO
// ================================
const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });
const PORT = process.env.PORT || 4000;

// Servir archivos estáticos del frontend (React build) - CORREGIDO
app.use(express.static(path.join(__dirname, '../../build'))); // ✅ Cambiado a ../../build

app.use(cors({ origin: '*', methods: ['GET','POST','PUT','DELETE'] }));
app.use(bodyParser.json());

// --- Conexión a MongoDB Atlas ---
const uri = process.env.MONGO_URI || "mongodb+srv://eparksystem4:12345@cluster0.c8homtk.mongodb.net/E-Park_System?retryWrites=true&w=majority";
const dbName = "E-Park_System";

let usuarios;
let estacionamiento;

async function connectMongo() {
  try {
    const client = new MongoClient(uri);
    await client.connect();
    const db = client.db(dbName);
    usuarios = db.collection("usuarios");
    estacionamiento = db.collection("estacionamiento");
    console.log("✅ Conectado a MongoDB Atlas");
  } catch (err) {
    console.error("❌ Error al conectar a MongoDB:", err);
  }
}
connectMongo();

// --- Rutas API ---
app.get('/api/test', (req, res) => res.json({ message: 'Servidor conectado!' }));

app.get('/api/usuarios', async (req, res) => {
  const allUsers = await usuarios.find({}).toArray();
  res.json(allUsers);
});

app.get('/api/usuario/:username', async (req, res) => {
  const user = await usuarios.findOne({ username: req.params.username });
  if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
  res.json({ username: user.username, email: user.email });
});

app.get('/api/parking-status', async (req, res) => {
  try {
    const lugares = await estacionamiento.find({}).sort({ lugarId: 1 }).toArray();
    res.json(lugares);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener estado de estacionamiento" });
  }
});

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  const user = await usuarios.findOne({ username });
  if (!user) return res.status(401).json({ error: 'Usuario o contraseña incorrectos' });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(401).json({ error: 'Usuario o contraseña incorrectos' });

  res.json({ username: user.username, email: user.email });
});

app.post('/api/register', async (req, res) => {
  const { username, password, confirmPassword, email } = req.body;
  if (!username || !password || !confirmPassword || !email)
    return res.status(400).json({ error: 'Completa todos los campos' });

  if (password !== confirmPassword)
    return res.status(400).json({ error: 'Las contraseñas no coinciden' });

  const existingUser = await usuarios.findOne({ username });
  if (existingUser) return res.status(400).json({ error: 'Usuario ya existe' });

  const hashed = await bcrypt.hash(password, 10);
  await usuarios.insertOne({ username, password: hashed, email });
  res.json({ message: 'Usuario registrado con éxito', username, email });
});

app.put('/api/update-user', async (req, res) => {
  const { username, email, currentPassword, newPassword } = req.body;
  const user = await usuarios.findOne({ username });
  if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });

  const isMatch = await bcrypt.compare(currentPassword, user.password);
  if (!isMatch) return res.status(400).json({ error: 'Contraseña actual incorrecta' });

  const updateData = { email: email || user.email };
  if (newPassword) {
    const hashedNew = await bcrypt.hash(newPassword, 10);
    updateData.password = hashedNew;
  }

  await usuarios.updateOne({ _id: user._id }, { $set: updateData });
  res.json({ message: 'Usuario actualizado correctamente' });
});

// Servir React para cualquier otra ruta - CORREGIDO
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../../build', 'index.html')); // ✅ Cambiado a ../../build
});

// ================================
// 🚀 Iniciar server
// ================================
server.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
});

// ================================
// 📌 Sensor Server adaptado para la nube
// ================================
if (process.env.NODE_ENV === 'production') {
  // ✅ Versión para la nube (simulación)
  console.log("🔧 Modo producción: Usando sensor server simulado");
  setInterval(() => {
    const simulatedData = {
      lugarId: Math.floor(Math.random() * 10) + 1,
      ocupado: Math.random() > 0.5,
      timestamp: new Date(),
      simulated: true // Para identificar que son datos simulados
    };
    
    io.emit('sensorData', simulatedData);
    console.log("📡 Datos simulados enviados:", simulatedData);
  }, 5000);
} else {
  // ✅ Versión para desarrollo local (hardware real)
  console.log("🔌 Modo desarrollo: Usando sensor server real");
  try {
    require('./sensors/sensorServer')(io);
  } catch (error) {
    console.log("⚠️  Sensor server real no disponible, usando simulación");
    setInterval(() => {
      const simulatedData = {
        lugarId: Math.floor(Math.random() * 10) + 1,
        ocupado: Math.random() > 0.5,
        timestamp: new Date(),
        simulated: true
      };
      io.emit('sensorData', simulatedData);
    }, 5000);
  }
}