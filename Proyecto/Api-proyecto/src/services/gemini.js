const { GoogleGenAI } = require('@google/genai');

const INSTRUCCIONES = [
  'Usted mejora textos escritos en español.',
  'Corrija la ortografía, la gramática y la puntuación, y haga el texto más claro.',
  'Conserve el significado, los datos y el tono del original. No invente información.',
  'Responda solo con el texto mejorado, sin comillas, títulos ni explicaciones.'
].join(' ');

let cliente = null;

function obtenerCliente() {
    if (!cliente) {
        cliente = new GoogleGenAI({
            vertexai: false,
            apiKey: process.env.GEMINI_API_KEY
        });
    }

    return cliente;
}

async function mejorarTexto(texto, contexto, maximo) {
  const indicaciones = [];

  if (contexto) {
    indicaciones.push(`Este texto es ${contexto}.`);
  }

  if (maximo) {
    indicaciones.push(`La versión mejorada debe tener como máximo ${maximo} caracteres.`);
  }

  const entrada = indicaciones.length > 0
    ? `${indicaciones.join(' ')}\n\n${texto}`
    : texto;

  const respuesta = await obtenerCliente().interactions.create({
    model: process.env.GEMINI_MODELO,
    system_instruction: INSTRUCCIONES,
    input: entrada,
    store: false
  });

  if (!respuesta.output_text) {
    throw new Error('Gemini no respondió ningún texto');
  }

  return respuesta.output_text.trim();
}

module.exports = { mejorarTexto };
