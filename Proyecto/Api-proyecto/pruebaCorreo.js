require('dotenv').config();

const { enviarCorreo } = require('./src/services/correo');

async function probar() {

    try {

        const vistaPrevia = await enviarCorreo({
            para: 'prueba@ejemplo.com',
            asunto: 'Prueba de Desarrollo Curricular',
            html: '<h1>Correo de prueba</h1><p>El servicio funciona correctamente.</p>',
            texto: 'El servicio funciona correctamente.'
        });

        console.log('Correo enviado correctamente');
        console.log('Vista previa:', vistaPrevia);

    } catch (error) {

        console.error('Error al enviar el correo:', error.message);
    }
}

probar();