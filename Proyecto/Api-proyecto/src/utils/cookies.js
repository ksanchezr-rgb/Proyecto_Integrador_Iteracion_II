function leer(req, nombre) {
  const cabecera = req.headers.cookie;

  if (!cabecera) {
    return null;
  }

  for (const par of cabecera.split(';')) {
    const posicion = par.indexOf('=');

    if (posicion !== -1 && par.slice(0, posicion).trim() === nombre) {
      return decodeURIComponent(par.slice(posicion + 1).trim());
    }
  }

  return null;
}

function escribir(res, nombre, valor, segundos) {
  const partes = [
    `${nombre}=${encodeURIComponent(valor)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${segundos}`
  ];

  if (process.env.NODE_ENV === 'production') {
    partes.push('Secure');
  }

  res.append('Set-Cookie', partes.join('; '));
}

function borrar(res, nombre) {
  escribir(res, nombre, '', 0);
}

module.exports = { leer, escribir, borrar };
