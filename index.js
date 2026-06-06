import express from 'express';
import cors from 'cors';

// Rutas
import routeUsuario from './app/routes/routes.usuario.js';
import routeAuth from './app/routes/routes.auth.js';

const app = express();
const PORT = 3000;

// 🔐 Middleware obligatorio para leer JSON
app.use(express.json());

// 🌐 Permitir conexión desde frontend (React)
app.use(cors());

// 🔑 Rutas de autenticación (login)
app.use('/api', routeAuth);

// 👤 Rutas CRUD usuarios
app.use('/api', routeUsuario);

// 🟢 Ruta de prueba del servidor
app.get('/', (req, res) => {
  res.json({ message: 'Servidor funcionando correctamente' });
});

// 🚀 Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});