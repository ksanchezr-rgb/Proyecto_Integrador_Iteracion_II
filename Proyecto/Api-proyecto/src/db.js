const mongoose = require('mongoose');

async function conectarDB() {

    mongoose.set('sanitizeFilter', true);

    await mongoose.connect(process.env.MONGODB_URI);

    console.log(`Conectado a MongoDB, base: ${mongoose.connection.name}`);
}

module.exports = conectarDB;