require('dotenv').config({ quiet: true });

const mongoose = require('mongoose');
const conectarDB = require('./db');
const Usuario = require('./models/Usuario');
const { ROLES } = require('./config/roles');
const { crearHash } = require('./utils/contrasenas');

function datosDe(numero, nombre, correo, contrasena, rol, escuela = null) {
  return {
    nombre,
    primerApellido: 'Prueba',
    segundoApellido: 'Prueba',
    identificacion: `10000000${numero}`,
    correo,
    telefono: `8888888${numero}`,
    contrasena,
    fechaNacimiento: '1990-01-01',
    edadCalculada: '',
    sexo: 'Prefiero no decir',
    imagenPerfil: 'avatar_default.png',
    rol,
    escuela
  };
}

const usuarios = [
  datosDe(1, 'Administrador', 'admin@ucenfotec.ac.cr', 'Admin123', ROLES.ADMINISTRADOR),
  datosDe(2, 'Director', 'director@ucenfotec.ac.cr', 'Director123', ROLES.DIRECTOR, 'SOF'),
  datosDe(3, 'Curricular', 'curricular@ucenfotec.ac.cr', 'Curricular123', ROLES.DESARROLLO),
  datosDe(4, 'Rectoría', 'rectoria@ucenfotec.ac.cr', 'Rectoria123', ROLES.RECTORIA),
  datosDe(5, 'Vicerrectoría', 'vicerrectoria@ucenfotec.ac.cr', 'Vicerrectoria123', ROLES.VICERRECTORIA)
];

async function sembrar() {
  await conectarDB();

  for (const datos of usuarios) {
    const existe = await Usuario.exists({ correo: datos.correo });

    if (existe) {
      console.log(`Ya existe: ${datos.correo}`);
      continue;
    }

    await Usuario.create({ ...datos, contrasena: crearHash(datos.contrasena) });
    console.log(`Creado: ${datos.correo} (${datos.rol})`);
  }

  await mongoose.disconnect();
}

sembrar().catch((error) => {
  console.error('No se pudo sembrar:', error.message);
  process.exit(1);
});