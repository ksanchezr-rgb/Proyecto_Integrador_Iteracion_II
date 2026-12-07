require('dotenv').config();

const express = require('express');
const cors = require('cors');
const conectarDB = require('./db');
const eventosRoutes = require('./routes/eventos.routes');

const carrerasRoutes = require('./routes/carreras.routes');
const metodologiasRoutes = require('./routes/metodologias.routes');
const certificacionesRoutes = require('./routes/certificaciones.routes');
const usuariosRoutes = require('./routes/usuarios.routes');
const sesionRoutes = require('./routes/sesion.routes');
const areaSfiaRoutes = require('./routes/area_sfia.routes');
const tematicasRoutes = require('./routes/tematicas.routes');
const nivelesRoutes = require('./routes/niveles.routes');
const sugerenciasRoutes = require('./routes/sugerencias.routes');
const escuelasRoutes = require('./routes/escuelas.routes');
const correosRoutes = require('./routes/correos.routes');
const { BORRADOR, APROBADO, INACTIVO } = require('./config/estadosCurso');
const cursosRoutes = require('./routes/cursos.routes');

const rutaNoEncontrada = require('./middlewares/rutaNoEncontrada');
const manejarErrores = require('./middlewares/manejarErrores');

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

// 4. Conecta las rutas de los catálogos y formularios.
app.use('/api/eventos', eventosRoutes);
app.use('/api/carreras', carrerasRoutes);
app.use('/api/metodologias', metodologiasRoutes);
app.use('/api/certificaciones', certificacionesRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/sesion', sesionRoutes);
app.use('/api/area_sfia', areaSfiaRoutes);
app.use('/api/area-sfia', areaSfiaRoutes);
app.use('/api/tematicas', tematicasRoutes);
app.use('/api/niveles', nivelesRoutes);
app.use('/api/escuelas', escuelasRoutes);
app.use('/api/cursos', cursosRoutes);
app.use('/api/correos', correosRoutes);
app.use('/api/sugerencias', sugerenciasRoutes);
// Catálogos fijos
app.get('/api/estados-curso', (req,res)=>res.json([BORRADOR,APROBADO,INACTIVO].map(nombre=>({nombre}))));
app.get('/api/modalidades', (req,res)=>res.json(['Virtual','Presencial','Híbrida'].map(nombre=>({nombre}))));
app.get('/api/monedas', (req,res)=>res.json([{nombre:'DOLARES',simbolo:'$'},{nombre:'COLONES',simbolo:'₡'}]));

// 5. Manejo de errores.
app.use(rutaNoEncontrada);
app.use(manejarErrores);



// 6. Conecta con MongoDB y, si lo logra, inicia el servidor.
async function iniciar() {
    try {
        await conectarDB();
    } catch (error) {
        console.error('No se pudo conectar con MongoDB:', error.message);
        process.exit(1);
    }

    const puerto = process.env.PORT || 4000;

    app.listen(puerto, () => {
        console.log(`API en http://localhost:${puerto}`);
    });
}

iniciar();