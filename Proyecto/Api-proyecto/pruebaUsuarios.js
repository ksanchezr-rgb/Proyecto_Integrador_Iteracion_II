require('dotenv').config();

const mongoose = require('mongoose');
const crypto = require('crypto');
const conectarDB = require('./src/db');
const Usuario = require('./src/models/Usuario');
const Escuela = require('./src/models/Escuela');
const { crearHash } = require('./src/utils/contrasenas');

async function crearUsuarios() {

    try {

        await conectarDB();

        const escuela = await Escuela.findOne();

        if (!escuela) {
            console.log('Debe existir al menos una escuela');
            return;
        }

        const identificador = crypto.randomBytes(4).toString('hex');
        const contrasena = 'PruebaA' + identificador;

        const cuentas = [
            {
                nombre: 'Administrador de prueba',
                rol: 'administrador'
            },
            {
                nombre: 'Desarrollo Curricular de prueba',
                rol: 'desarrollo_curricular'
            },
            {
                nombre: 'Director de prueba',
                rol: 'director_escuela',
                escuela: escuela.codigo
            },
            {
                nombre: 'Rectoría de prueba',
                rol: 'rectoria'
            },
            {
                nombre: 'Vicerrectoría de prueba',
                rol: 'vicerrectoria'
            }
        ];

        for (const cuenta of cuentas) {

            const correo = `prueba.${cuenta.rol}.${identificador}@example.com`;

            await Usuario.create({
                nombre: cuenta.nombre,
                correo,
                contrasena: crearHash(contrasena),
                rol: cuenta.rol,
                escuela: cuenta.escuela || null,
                activo: true
            });

            console.log('Usuario creado:', correo);
        }

        console.log('Contraseña de prueba:', contrasena);
        console.log('Escuela de prueba:', escuela.codigo);

    } catch (error) {

        console.error('Error:', error.message);

    } finally {

        await mongoose.disconnect();
    }
}

crearUsuarios();