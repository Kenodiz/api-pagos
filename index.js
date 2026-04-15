let pagosActivos = true;

const express = require('express');
const app = express();

app.use(express.json());

// Ruta de prueba
app.get('/', (req, res) => {
    res.send('API de pagos funcionando 🚀');
});

// 🔥 Simulación de pago con FEATURE TOGGLE
app.post('/pago', (req, res) => {

    // 🚫 CONTROL ON/OFF
    if (!pagosActivos) {
        return res.status(403).json({
            mensaje: 'Pagos desactivados temporalmente'
        });
    }

    const { monto } = req.body;

    if (!monto) {
        return res.status(400).json({ error: 'Monto requerido' });
    }

    res.json({
        mensaje: 'Pago procesado correctamente',
        monto: monto
    });
});

// 🔁 TOGGLE (encender/apagar pagos)
app.post('/toggle', (req, res) => {
    pagosActivos = !pagosActivos;

    res.json({
        estado: pagosActivos ? 'ACTIVADO' : 'DESACTIVADO'
    });
});

app.listen(4000, () => {
    console.log('Servidor corriendo en http://localhost:4000');
});