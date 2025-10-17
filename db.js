require('dotenv').config();

const { Pool } = require('pg');

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    // --- CORRECCIÓN CLAVE AQUÍ ---
    password: process.env.DB_PASS, // Usaba DB_PASSWORD, ahora coincide con .env
});

pool.on('error', (err, client) => {
    console.error('Error inesperado en el pool de conexión:', err);
    process.exit(-1);
});

console.log('✅ Conectado al Pool de PostgreSQL.');

module.exports = {
    query: (text, params) => pool.query(text, params),
};