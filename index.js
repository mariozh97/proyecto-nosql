const express = require('express');
const { connect } = require('./utils/db');
const movieRoutes = require('./routes/movie.routes');

// Conexión a la DB
connect();

// Configuración del servidor
const PORT = 3000;
const server = express();

// Middlewares para parsear JSON y URL-encoded
server.use(express.json());
server.use(express.urlencoded({ extended: false }));

// Ruta principal de películas
server.use('/movies', movieRoutes);

// Ruta de bienvenida
server.get('/', (req, res) => {
  return res.status(200).json('Bienvenido a la API de películas. Usa /movies para acceder a los endpoints');
});

// Middleware para rutas no encontradas (404)
server.use((req, res, next) => {
  const error = new Error('Ruta no encontrada');
  error.status = 404;
  next(error);
});

// Middleware de manejo de errores
server.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || 'Error inesperado';
  return res.status(status).json({ error: message });
});

// Iniciar servidor
server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});