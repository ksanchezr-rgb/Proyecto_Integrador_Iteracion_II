// notificaciones.js: muestra notificaciones del sistema (Windows o macOS)
// con los avisos que envía la API.

const opcionNotificaciones = document.getElementById('opcion-notificaciones');
const botonNotificaciones = document.getElementById('boton-notificaciones');

// ¿El navegador permite notificaciones y la persona ya dio permiso?
function notificacionesActivas() {
  return 'Notification' in window && Notification.permission === 'granted';
}

// Muestra una notificación del sistema. Sin permiso, no hace nada.
function notificar(titulo, cuerpo) {
  if (!notificacionesActivas()) {
    return;
  }
  const notificacion = new Notification(titulo, {
    body: cuerpo,
    icon: '/img/images-removebg-preview.png'
  });
  // Al hacer clic en la notificación, vuelve a la página.
  notificacion.addEventListener('click', () => {
    window.focus();
    notificacion.close();
  });
}

// La opción del menú solo se ve mientras falte pedir el permiso.
function actualizarBoton() {
  if (!opcionNotificaciones) return;
  opcionNotificaciones.hidden = !('Notification' in window)
    || Notification.permission !== 'default';
}

// Pide el permiso. El navegador solo lo permite después de un clic.
async function activarNotificaciones() {
  const permiso = await Notification.requestPermission();
  if (permiso === 'granted') {
    notificar('Notificaciones activadas', 'Así se verán los avisos.');
  } else {
    mostrarMensaje('Sin permiso no se pueden mostrar notificaciones', 'error');
  }
  actualizarBoton();
}

// Escucha los avisos de la API. EventSource abre la conexión
// y se vuelve a conectar solo si se corta.
function escucharAvisos() {
  const fuente = new EventSource(`${URL_API}/eventos`, { withCredentials: true });
  fuente.addEventListener('curso', (evento) => {
    const datos = JSON.parse(evento.data);
    notificar(`Curso ${datos.accion}`, datos.nombre);
  });
}

// Inicio
if (botonNotificaciones) {
  botonNotificaciones.addEventListener('click', activarNotificaciones);
}
actualizarBoton();
escucharAvisos();