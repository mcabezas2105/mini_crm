const express = require('express');
const router = express.Router();
const db = require('../db');

// Crear cliente
router.post('/', async (req, res) => {
    const { nombre, email, telefono, empresa } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO clientes (nombre, email, telefono, empresa) VALUES (?, ?, ?, ?)',
            [nombre, email, telefono, empresa]
        );
        res.json({ id: result.insertId, nombre, email, telefono, empresa });
    } catch (err) {
        if(err.code === 'ER_DUP_ENTRY'){
            res.status(400).json({ error: 'El email ya existe' });
        } else {
            res.status(500).json({ error: err.message });
        }
    }
});

// Listar clientes
router.get('/', async (req, res) => {
    const [rows] = await db.query('SELECT * FROM clientes');
    res.json(rows);
});

module.exports = router;