const express = require('express');
const cors = require('cors');
const filmeRoutes = require('./routes/filmeRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/v1', filmeRoutes);

app.use((req, res) => {
    res.status(404).json({
        erro: 'Rota não encontrada'
    });
});

module.exports = app;
