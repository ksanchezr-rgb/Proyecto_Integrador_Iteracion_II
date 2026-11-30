function destino(rol) {
    return rol === 'administrador' ? 'inicio_para_catalogos.html' : 'cursos.html';
}

var sesionActual = JSON.parse(sessionStorage.getItem('sesion') || 'null');

if (sesionActual && sesionActual.rol) {
    window.location.replace(destino(sesionActual.rol));
}

async function iniciarSesion(evento) {
    evento.preventDefault();

    var correo = document.getElementById('correo').value.trim().toLowerCase();
    var contrasena = document.getElementById('contrasena').value;
    var error = document.getElementById('error_formulario');

    error.textContent = '';

    try {
        var resultado = await pedirApi('POST', '/sesion', { correo: correo, contrasena: contrasena });
        var usuario = resultado.usuario;

        sessionStorage.setItem('sesion', JSON.stringify({
            correo: usuario.correo,
            nombre: usuario.nombre,
            rol: usuario.rol,
            escuela: usuario.escuela
        }));

        window.location.replace(destino(usuario.rol));
    } catch (fallo) {
        error.textContent = fallo.message;
    }
}

document.getElementById('formulario').addEventListener('submit', iniciarSesion);
