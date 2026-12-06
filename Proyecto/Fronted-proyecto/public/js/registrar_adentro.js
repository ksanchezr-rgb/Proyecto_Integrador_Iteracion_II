
var usuarios = [];

function aviso(texto, tipo) {
    var caja = document.getElementById('aviso');
    var mensajeExito = document.getElementById('formulario_mensaje-exito');

    if (!caja) {
        return;
    }

    if (tipo === 'exito') {
        caja.textContent = '';
        caja.className = 'error campo_completo oculto';
        if (mensajeExito) {
            mensajeExito.textContent = texto;
            mensajeExito.classList.remove('oculto');
            mensajeExito.style.setProperty('display', 'block', 'important');
            mensajeExito.style.setProperty('color', '#16A34A', 'important');
        }
    } else {
        caja.textContent = texto;
        caja.className = 'error campo_completo';
        caja.classList.remove('oculto');
        if (mensajeExito) {
            mensajeExito.textContent = '';
            mensajeExito.style.setProperty('display', 'none', 'important');
        }
    }

    if (typeof mostrarMensaje === 'function') {
        mostrarMensaje(texto, tipo);
    }
}

async function cargarUsuarios() {
    try {
        var respuesta = await pedirApi('GET', '/usuarios');
        usuarios = Array.isArray(respuesta)
            ? respuesta
            : (respuesta.usuarios || respuesta.data || []);
    } catch (error) {
        usuarios = [];
        aviso(error.message, 'error');
        document.getElementById('cuerpo_tabla').innerHTML =
        '<tr><td colspan="4" class="vacio text-center text-danger py-3">' 
        '</td></tr>';
        document.getElementById('conteo').textContent = 'Mostrando 0 de 0 registros';
    }
}

function calcularEdad(fechaNacimientoStr) {
    if (!fechaNacimientoStr) {
        return '';
    }

    var hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    var fechaNac = new Date(fechaNacimientoStr + 'T00:00:00');

    if (isNaN(fechaNac.getTime()) || fechaNac >= hoy) {
        return '';
    }

    var edad = hoy.getFullYear() - fechaNac.getFullYear();
    var mes = hoy.getMonth() - fechaNac.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNac.getDate())) {
        edad--;
    }

    return edad + ' años';
}

function actualizarEdad() {
    var inputFechaNacimiento = document.getElementById('fechaNacimiento');
    var inputEdadCalculada = document.getElementById('edad_calculada');

    if (!inputFechaNacimiento || !inputEdadCalculada) {
        return;
    }

    if (!inputFechaNacimiento.value) {
        inputEdadCalculada.textContent = 'Seleccione su fecha de nacimiento';
        return;
    }

    var edadStr = calcularEdad(inputFechaNacimiento.value);
    inputEdadCalculada.textContent = edadStr ? edadStr : 'Seleccione una fecha válida';
}

function alternarPassword() {
    var togglePassword = document.getElementById('togglePassword');
    var inputContrasena = document.getElementById('contrasena');

    if (!togglePassword || !inputContrasena) {
        return;
    }

    var esPassword = inputContrasena.type === 'password';
    inputContrasena.type = esPassword ? 'text' : 'password';

    if (esPassword) {
        togglePassword.classList.replace('bx-show', 'bx-hide');
    } else {
        togglePassword.classList.replace('bx-hide', 'bx-show');
    }
}

function validarCampoGrupo(idElemento, esValido) {
    var elemento = document.getElementById(idElemento);
    if (!elemento) {
        return false;
    }

    var grupo = elemento.closest('.formulario_grupo');
    if (!grupo) {
        return false;
    }

    if (esValido) {
        grupo.classList.remove('formulario_grupo-incorrecto');
        grupo.classList.add('formulario_grupo-correcto');
        return true;
    }

    grupo.classList.remove('formulario_grupo-correcto');
    grupo.classList.add('formulario_grupo-incorrecto');
    return false;
}

function limpiarFormularioRegistro() {
    var formulario = document.getElementById('formulario_registro');
    var caja = document.getElementById('aviso');
    var inputEdadCalculada = document.getElementById('edad_calculada');

    if (formulario) {
        formulario.reset();
    }

    if (caja) {
        caja.textContent = '';
        caja.className = 'error campo_completo oculto';
    }

    document.querySelectorAll('.formulario_grupo').forEach(function (grupo) {
        grupo.classList.remove('formulario_grupo-correcto', 'formulario_grupo-incorrecto');
    });

    if (inputEdadCalculada) {
        inputEdadCalculada.textContent = 'Seleccione su fecha de nacimiento';
    }
}

async function guardarUsuario(evento) {
    evento.preventDefault();

    var nombre = document.getElementById('nombre').value.trim();
    var primerApellido = document.getElementById('primer_apellido').value.trim();
    var segundoApellido = document.getElementById('segundo_apellido').value.trim();
    var identificacion = document.getElementById('identificacion').value.trim();
    var correo = document.getElementById('correo').value.trim();
    var telefono = document.getElementById('telefono').value.trim();
    var fechaNacimiento = document.getElementById('fechaNacimiento').value.trim();
    var edadCalculada = document.getElementById('edad_calculada').textContent.trim();
    var sexo = document.getElementById('sexo').value;
    var inputImagen = document.getElementById('imagen_perfil');
    var imagenPerfil = (inputImagen && inputImagen.files[0])
        ? inputImagen.files[0].name
        : 'avatar_default.png';
    var contrasena = document.getElementById('contrasena').value.trim();

    var formularioValido = true;

    if (!validarCampoGrupo('nombre', nombre.length >= 3)) formularioValido = false;
    if (!validarCampoGrupo('primer_apellido', primerApellido.length >= 3)) formularioValido = false;
    if (!validarCampoGrupo('segundo_apellido', segundoApellido.length >= 3)) formularioValido = false;
    if (!validarCampoGrupo('identificacion', identificacion !== '' && /^\d+$/.test(identificacion))) formularioValido = false;
    if (!validarCampoGrupo('correo', correo !== '' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo))) formularioValido = false;
    if (!validarCampoGrupo('telefono', telefono !== '' && /^\d{8}$/.test(telefono))) formularioValido = false;

    var esFechaValida = false;
    if (fechaNacimiento !== '') {
        var fechaNacimientoDate = new Date(fechaNacimiento + 'T00:00:00');
        var hoy = new Date();
        hoy.setHours(0, 0, 0, 0);
        if (!isNaN(fechaNacimientoDate.getTime()) && fechaNacimientoDate < hoy && fechaNacimientoDate.getFullYear() >= 1900) {
            esFechaValida = true;
        }
    }
    if (!validarCampoGrupo('fechaNacimiento', esFechaValida)) formularioValido = false;
    if (!validarCampoGrupo('sexo', sexo !== '')) formularioValido = false;
    if (!validarCampoGrupo('contrasena', contrasena !== '' && /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,15}$/.test(contrasena))) {
        formularioValido = false;
    }

    if (!formularioValido) {
        aviso('Por favor, verifique los campos marcados en rojo en el formulario.', 'error');
        return;
    }

    var usuarioExiste = usuarios.some(function (u) {
        return String(u.identificacion) === identificacion ||
            (u.correo && u.correo.toLowerCase() === correo.toLowerCase());
    });

    if (usuarioExiste) {
        validarCampoGrupo('identificacion', false);
        validarCampoGrupo('correo', false);
        aviso('Ya existe una cuenta registrada con esta identificación o correo.', 'error');
        return;
    }

    // Estructura de datos del usuario
    const usuario = {
        nombre: nombre,
        primerApellido: primerApellido,
        segundoApellido: segundoApellido,
        identificacion: identificacion,
        correo: correo,
        telefono: telefono,
        contrasena: contrasena,
        fechaNacimiento: fechaNacimiento,
        edadCalculada: edadCalculada,
        sexo: sexo,
        imagenPerfil: imagenPerfil
    };

    try {
        var resultado = await pedirApi('POST', '/usuarios', usuario);
        await cargarUsuarios();

        aviso(resultado.mensaje || '¡Su cuenta fue creada con éxito!', 'exito');
        limpiarFormularioRegistro();

        setTimeout(function () {
            window.location.href = 'inicio_para_catalogos.html';
        }, 2000);
    } catch (error) {
        aviso(error.message || 'No se pudo registrar el usuario en la API.', 'error');
    }
}

// Acción
document.addEventListener('DOMContentLoaded', function () {
    var caja = document.getElementById('aviso');
    if (caja) {
        caja.textContent = '';
        caja.className = 'error campo_completo oculto';
    }

    var inputFechaNacimiento = document.getElementById('fechaNacimiento');
    if (inputFechaNacimiento) {
        actualizarEdad();
        inputFechaNacimiento.addEventListener('change', actualizarEdad);
    }

    var togglePassword = document.getElementById('togglePassword');
    if (togglePassword) {
        togglePassword.addEventListener('click', alternarPassword);
    }

    var formulario = document.getElementById('formulario_registro');
    if (formulario) {
        formulario.addEventListener('submit', guardarUsuario);
    }

    cargarUsuarios();
});