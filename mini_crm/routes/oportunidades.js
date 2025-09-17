const express = require('express');
const router = express.Router();
const db = require('../db');

// Crear oportunidad
router.post('/', async (req, res) => {
    const { cliente_id, titulo, monto, estado } = req.body;

    // Validación de campos obligatorios
    if (!cliente_id || !titulo || !monto) {
        return res.status(400).json({ error: 'Cliente, título y monto son obligatorios' });
    }

    try {
        const nuevoEstado = estado || 'nueva';

        const [result] = await db.query(
            'INSERT INTO oportunidades (cliente_id, titulo, monto, estado) VALUES (?, ?, ?, ?)',
            [cliente_id, titulo, monto, nuevoEstado]
        );

        res.json({ id: result.insertId, cliente_id, titulo, monto, estado: nuevoEstado });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

// Listar oportunidades
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT o.id, o.titulo, o.monto, o.estado, c.nombre AS cliente_nombre FROM oportunidades o JOIN clientes c ON o.cliente_id = c.id'
        );
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

// Exportar oportunidades como CSV
router.get('/export', async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT o.id, o.titulo, o.monto, o.estado, c.nombre AS cliente_nombre FROM oportunidades o JOIN clientes c ON o.cliente_id = c.id'
        );

        const csv = rows
            .map(r => `${r.id},${r.cliente_nombre},${r.titulo},${r.monto},${r.estado}`)
            .join('\n');

        res.setHeader('Content-Type', 'text/csv');
        res.send('ID,Cliente,Titulo,Monto,Estado\n' + csv);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error al generar CSV: ' + err.message);
    }
});

module.exports = router;