require('dotenv').config({ quiet: true });

const express = require('express');
const cors = require('cors');
const carrerasRoutes = require('./routes/carreras.routes');
const metodologiasRoutes = require('./routes/metodologias.routes');
const certificacionesRoutes = require('./routes/certificaciones.routes');
const usuariosRoutes = require('./routes/usuarios.routes');
const sesionRoutes = require('./routes/sesion.routes');
const areaSfiaRoutes = require('./routes/area_sfia.routes');
const tematicasRoutes = require('./routes/tematicas.routes');
const nivelesRoutes = require('./routes/niveles.routes');
const rutaNoEncontrada = require('./middlewares/rutaNoEncontrada');
const manejarErrores = require('./middlewares/manejarErrores');
const escuelasRoutes = require('./routes/escuelas.routes');
const cursosRoutes = require('./routes/cursos.routes');
const sfiaRoutes = require('./routes/area_sfia.routes');
const tematicaRoutes = require('/routes/tematicas.routes');
const nivelesRoutes = require('/routes/niveles.routes');

const app = express();

// 1. Permite las peticiones del frontend.
app.use(cors({
    origin: process.env.ORIGEN_FRONTEND,
    credentials: true
}));

// 2. Lee los datos en formato JSON.
app.use(express.json());

// 3. Ruta de prueba.
app.get('/api', (req, res) => {
    res.json({
        mensaje: 'API de Desarrollo Curricular funcionando'
    });
});

// Rutas para registrar los catalogos y forms.
app.use('/api/carreras', carrerasRoutes);
app.use('/api/metodologias', metodologiasRoutes);
app.use('/api/certificaciones', certificacionesRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/sesion', sesionRoutes);
app.use('/api/area_sfia', areaSfiaRoutes);
app.use('/api/escuelas', escuelasRoutes);
app.use('/api/cursos', cursosRoutes);
app.use('/api/area-sfia', sfiaRoutes);
app.use('/api/tematicas', tematicasRoutes);
app.use('/api/niveles', nivelesRoutes);

// 5. Manejo de errores.
app.use(rutaNoEncontrada);
app.use(manejarErrores);

// 6. Inicia el servidor.
const puerto = process.env.PORT || 4000;

app.listen(puerto, () => {
    console.log(`API en http://localhost:${puerto}`);
});