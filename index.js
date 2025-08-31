const express = require('express');
const { Pool } = require('pg');
require('dotenv').config(); // 👈 carga las variables de .env

const app = express();

// Configuración conexión PostgreSQL usando .env
const pool = new Pool({
    user: process.env.PGUSER,
    host: process.env.PGHOST,
    database: process.env.PGDATABASE,
    password: process.env.PGPASSWORD,
    port: process.env.PGPORT,
    ssl: {
      rejectUnauthorized: false
    }
  });

// Endpoint GET para obtener todos los usuarios
app.get('/api/usuarios', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM usuarios;');
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Error al obtener los usuarios' });
  }
});

// Iniciar servidor con puerto desde .env
app.listen(process.env.APP_PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${process.env.APP_PORT}`);
});
