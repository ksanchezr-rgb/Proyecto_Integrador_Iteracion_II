const crypto = require('crypto');

function crearHash(contrasena) {
  const sal = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(contrasena, sal, 64).toString('hex');
  return `${sal}:${hash}`;
}

function esHash(texto) {
  return /^[0-9a-f]{32}:[0-9a-f]{128}$/.test(String(texto ?? ''));
}

function verificar(contrasena, almacenada) {
  const texto = String(almacenada ?? '');

  if (esHash(texto)) {
    const [sal, hash] = texto.split(':');
    const calculado = crypto.scryptSync(contrasena, sal, 64);
    return crypto.timingSafeEqual(calculado, Buffer.from(hash, 'hex'));
  }

  const a = crypto.createHash('sha256').update(contrasena).digest();
  const b = crypto.createHash('sha256').update(texto).digest();
  return crypto.timingSafeEqual(a, b);
}

const HASH_FALSO = crearHash(crypto.randomBytes(8).toString('hex'));

module.exports = { crearHash, esHash, verificar, HASH_FALSO };
