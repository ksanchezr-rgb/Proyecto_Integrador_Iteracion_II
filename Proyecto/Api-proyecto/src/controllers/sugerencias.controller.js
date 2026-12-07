const { mejorarTexto } = require('../services/gemini');

const LARGO_MAXIMO = 2000;

async function sugerir(req, res) {
  const { texto, contexto, maximo } = req.body || {};

  if (typeof texto !== 'string' || texto.trim() === '') {
    return res.status(400).json({ mensaje: 'Falta el texto' });
  }

  if (texto.length > LARGO_MAXIMO) {
    return res.status(400).json({
      mensaje: `El texto es muy largo: el máximo es ${LARGO_MAXIMO} caracteres`
    });
  }

  if (contexto !== undefined && (typeof contexto !== 'string' || contexto.length > 200)) {
    return res.status(400).json({ mensaje: 'El contexto no es válido' });
  }

  if (maximo !== undefined && (!Number.isInteger(maximo) || maximo < 1 || maximo > LARGO_MAXIMO)) {
    return res.status(400).json({ mensaje: 'El máximo de caracteres no es válido' });
  }

  try {
    const sugerencia = await mejorarTexto(texto, contexto, maximo);
    res.json({ sugerencia });
  } catch (error) {
    console.error('Error de Gemini:', error.message);

    if (error.status === 429) {
      return res.status(429).json({
        mensaje: 'Se alcanzó el límite de consultas a Gemini. Espere un minuto.'
      });
    }

    res.status(502).json({ mensaje: 'No se pudo obtener una sugerencia' });
  }
}

module.exports = { sugerir };