// Maneja los errores de la API y de Mongoose.

function manejarErrores(error, req, res, next) {

    // 1. JSON incorrecto.
    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({
            mensaje: 'El JSON enviado no es válido'
        });
    }

    // 2. Errores de validación del modelo.
    if (error.name === 'ValidationError') {
        const primero = Object.values(error.errors)[0];

        const mensaje = primero.name === 'CastError'
            ? `El campo ${primero.path} no tiene un valor válido`
            : primero.message;

        return res.status(400).json({ mensaje });
    }

    // 3. Identificador o tipo de dato incorrecto.
    if (error.name === 'CastError') {
        const mensaje = error.path === '_id'
            ? 'El id no es válido'
            : 'Uno de los datos enviados no es válido';

        return res.status(400).json({ mensaje });
    }

    // 4. Valores duplicados.
    if (error.code === 11000) {
        const campo = Object.keys(error.keyValue)[0];
        const ruta = req.originalUrl || req.baseUrl || '';

        let mensaje = 'Ese valor ya está registrado';

        if (campo === 'codigo' && req.baseUrl === '/api/escuelas') {
            mensaje = 'Ya existe una escuela con ese código';
        } else if (campo === 'codigo' && req.originalUrl.startsWith('/api/escuelas')) {
            mensaje = 'Ya existe una escuela con ese código';
        } else if (campo === 'codigo' && ruta.includes('/api/certificaciones')) { 
            mensaje = 'Ya existe una certificación con ese código'; 
        } else if (campo === 'codigo' && ruta.includes('/api/metodologias')) { 
            mensaje = 'Ya existe una metodología con ese código'; 
        } else if (campo === 'codigo') {
            mensaje = 'Ya existe un registro con ese código';
        } else if (campo === 'correo') { 
            mensaje = 'Ya existe una cuenta registrada con ese correo'; 
        } else if (campo === 'identificacion') { 
            mensaje = 'Ya existe una cuenta registrada con esa identificación'; 
        }

        return res.status(409).json({ mensaje });
    }

    if (error.name === 'VersionError') return res.status(409).json({mensaje:'El curso cambió; actualice la página e intente nuevamente'});
    // 5. Cualquier otro error.
    console.error(error);

    res.status(500).json({
        mensaje: 'Ocurrió un error en el servidor'
    });
}

module.exports = manejarErrores;