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

    let mensaje = 'Ese valor ya está registrado';

    if (campo === 'codigo') {

        if (req.originalUrl.startsWith('/api/escuelas')) {
            mensaje = 'Ya existe una escuela con ese código';

        } else if (req.originalUrl.startsWith('/api/carreras')) {
            mensaje = 'Ya existe una carrera con ese código';

        } else if (req.originalUrl.startsWith('/api/cursos')) {
            mensaje = 'Ya existe un curso con ese código';

        } else {
            mensaje = 'Ya existe un registro con ese código';
        }
    }

    return res.status(409).json({ mensaje });
}

    // 5. Cualquier otro error.
    console.error(error);

    res.status(500).json({
        mensaje: 'Ocurrió un error en el servidor'
    });
}

module.exports = manejarErrores;