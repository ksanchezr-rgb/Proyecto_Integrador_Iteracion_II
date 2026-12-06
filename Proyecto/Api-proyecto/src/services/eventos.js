// eventos.js: envía avisos a las páginas abiertas, en el momento en que algo cambia.
// Usa Server-Sent Events (SSE): cada página abre una conexión que no se cierra,
// y la API escribe en ella un aviso cada vez que quiere.

// Las conexiones abiertas: una respuesta (res) por cada página.
const conexiones = new Set();

function agregar(res) {
  conexiones.add(res);
}

function quitar(res) {
  conexiones.delete(res);
}

// Envía un aviso a todas las páginas abiertas.
//   tipo:  el nombre del aviso, por ejemplo 'curso'
//   datos: un objeto; viaja como texto JSON
function avisar(tipo, datos) {
  const mensaje = `event: ${tipo}\ndata: ${JSON.stringify(datos)}\n\n`;
  conexiones.forEach((res) => res.write(mensaje));
}

module.exports = { agregar, quitar, avisar };