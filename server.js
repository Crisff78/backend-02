require('dotenv').config();

const express = require('express');
const cors = require('cors');
const estudianteRoutes = require('./estudiantes');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use('/api/estudiantes', estudianteRoutes);

app.get('/', (req, res) => {
    res.send('Servidor de Backend de Estudiantes en funcionamiento.');
});

app.listen(PORT, () => {
    // --- CORRECCIÓN CLAVE AQUÍ ---
    console.log('🚀 Servidor Express corriendo en http://localhost:${PORT}');
    console.log(`  Endpoints disponibles:`);
    console.log(`    GET:  /api/estudiantes`);
    console.log(`    POST: /api/estudiantes`);
});