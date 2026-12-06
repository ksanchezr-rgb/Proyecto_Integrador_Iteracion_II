// Servicio SMTP del laboratorio 18.
const nodemailer = require('nodemailer');
const puerto = Number(process.env.CORREO_PUERTO);
const transporte = nodemailer.createTransport({
    host: process.env.CORREO_HOST,
    port: puerto,
    secure: puerto === 465,
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
    auth: { user: process.env.CORREO_USUARIO, pass: process.env.CORREO_CONTRASENA }
});
async function enviarCorreo({ para, asunto, html, texto }) {
    if (!process.env.CORREO_HOST || !process.env.CORREO_USUARIO || !process.env.CORREO_CONTRASENA || !process.env.CORREO_REMITENTE) throw new Error("Falta configurar SMTP en .env");
    const info = await transporte.sendMail({
        from: process.env.CORREO_REMITENTE, to: para, subject: asunto, html, text: texto
    });
    return nodemailer.getTestMessageUrl(info) || null;
}
module.exports = { enviarCorreo };
