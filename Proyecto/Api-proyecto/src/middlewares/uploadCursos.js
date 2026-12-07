const multer = require('multer');
const path = require('node:path');

const upload = multer({
    storage: multer.memoryStorage(),

    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 2,
        fields: 1,
        fieldSize: 256 * 1024
    },

    fileFilter(req, file, cb) {
        const ext = path.extname(file.originalname).toLowerCase();

        const permitido = file.fieldname === 'programaWord'
            ? ['.doc', '.docx'].includes(ext)
            : file.fieldname === 'programaPdf' && ext === '.pdf';

        cb(
            permitido ? null : new Error('Formato de documento no permitido'),
            permitido
        );
    }

}).fields([
    { name: 'programaWord', maxCount: 1 },
    { name: 'programaPdf', maxCount: 1 }
]);

module.exports = function (req, res, next) {
    if (!req.is('multipart/form-data')) {
        return next();
    }

    upload(req, res, error => {
        if (error) {
            return res.status(400).json({
                mensaje: error.code === 'LIMIT_FILE_SIZE'
                    ? 'Cada documento admite máximo 5 MB'
                    : error.message
            });
        }

        try {
            const datos = JSON.parse(req.body.datos);

            if (!datos || typeof datos !== 'object' || Array.isArray(datos)) {
                throw new Error();
            }

            req.body = datos;

        } catch {
            return res.status(400).json({
                mensaje: 'Datos del curso no válidos'
            });
        }

        // Comprobación básica de firma; no sustituye un análisis antivirus.
        for (const file of Object.values(req.files || {}).flat()) {
            const ext = path.extname(file.originalname).toLowerCase();
            const firma = file.buffer.subarray(0, 8);

            const valido = ext === '.pdf'
                ? firma.subarray(0, 5).toString() === '%PDF-'
                : ext === '.doc'
                    ? firma.toString('hex') === 'd0cf11e0a1b11ae1'
                    : firma.subarray(0, 4).toString('hex') === '504b0304';

            if (!valido) {
                return res.status(400).json({
                    mensaje: 'El contenido del documento no coincide con su formato'
                });
            }
        }

        next();
    });
};