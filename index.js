const express = require('express');
const app = express();

app.use(express.json());

// Ruta de prueba
app.get('/', (req, res) => {
    res.send('API de pagos funcionando 🚀');
});

// Simulación de pago
app.post('/pago', (req, res) => {
    const { monto } = req.body;

    if (!monto) {
        return res.status(400).json({ error: 'Monto requerido' });
    }

    res.json({
        mensaje: 'Pago procesado correctamente',
        monto: monto
    });
});

app.listen(4000, () => {
    console.log('Servidor corriendo en http://localhost:4000');
});