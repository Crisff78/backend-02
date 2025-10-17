const express = require('express');
const router = express.Router();
const db = require('./db');

router.get('/', async (req, res) => {
    try {
        // MEJORA: Se ordena por ID descendente para mostrar los más nuevos primero.
        const query = 'SELECT id, nombre, edad, curso FROM public.estudiantes ORDER BY id DESC;';
        const result = await db.query(query);
        res.status(200).json(result.rows);
    } catch (error) {
        console.error('Error al obtener estudiantes:', error.message);
        res.status(500).json({ message: 'Error interno del servidor' });
    }
});

router.post('/', async (req, res) => {
    const { nombre, edad, curso } = req.body;

    if (!nombre || !edad || !curso) {
        return res.status(400).json({ message: 'Todos los campos son obligatorios.' });
    }

    try {
        const query = 'INSERT INTO public.estudiantes (nombre, edad, curso) VALUES ($1, $2, $3) RETURNING *;';
        const values = [nombre, edad, curso];
        const result = await db.query(query, values);
        res.status(201).json({
            message: 'Estudiante creado con éxito',
            data: result.rows[0]
        });
    } catch (error) {
        console.error('Error al crear estudiante:', error.message);
        res.status(500).json({ message: 'Error interno del servidor' });
    }
});

module.exports = router;