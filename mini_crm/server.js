const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const clientRoutes = require('./routes/clientes');
const oppRoutes = require('./routes/oportunidades');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Rutas de API
app.use('/clientes', clientRoutes);
app.use('/oportunidades', oppRoutes);

// Servir frontend
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(3000, () => console.log('Servidor corriendo en http://localhost:3000'));
