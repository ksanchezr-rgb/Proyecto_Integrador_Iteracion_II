document.addEventListener('DOMContentLoaded', () => {
    // Lista de usuarios cargada desde la API
    let usuarios = [];
    
    const cuerpoTabla = document.getElementById('cuerpo_tabla_usuarios');
    const conteoUsuarios = document.getElementById('conteo_usuarios');
    const errorFormulario = document.getElementById('error_formulario');

    const inputBuscar = document.getElementById('buscador_usuarios');
    const btnBuscar = document.getElementById('btn_buscar');
    const btnLimpiar = document.getElementById('btn_limpiar_busqueda');
    const btnRegistrar = document.getElementById('btn_registrar');

    // Ocultar mensajes al cargar
    if (errorFormulario) {
        errorFormulario.textContent = '';
        errorFormulario.className = 'error campo_completo oculto';
    }

    if (btnRegistrar) {
        btnRegistrar.addEventListener('click', () => {
            window.location.href = 'registrar_adentro.html';
        });
    }

    const normalizar = (texto) => {
        return String(texto ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    };

    const esc = (texto) => {
        return String(texto ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    };

    // Función auxiliar para calcular la edad por si algún registro no la trae guardada
        const calcularEdad = (fechaNacimientoStr) => {
            if (!fechaNacimientoStr) return 'N/D';
            const hoy = new Date();
            const fechaNac = new Date(fechaNacimientoStr);
            let edad = hoy.getFullYear() - fechaNac.getFullYear();
            const mes = hoy.getMonth() - fechaNac.getMonth();
            if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNac.getDate())) {
                edad--;
            }
            return `${edad} años`;
        };
    
    // Función para renderizar el listado en la tabla (Criterio 3)
    const renderizarTabla = () => {
        const filtro = normalizar(inputBuscar ? inputBuscar.value.trim() : '');

        cuerpoTabla.innerHTML = '';
        let mostradas = 0;

      usuarios.forEach((usuario) => {
            const primerAp = usuario.primerApellido || usuario.apellidos || '';
            const segundoAp = usuario.segundoApellido || '';
            const nombreCompleto = `${usuario.nombre || ''} ${primerAp} ${segundoAp}`.trim();

            // Unimos los campos en un solo texto normalizado para buscar de golpe
            const textoBusqueda = normalizar(
                (usuario.identificacion || '') + ' ' +
                nombreCompleto + ' ' +
                (usuario.correo || '') + ' ' +
                (usuario.telefono || '')
            );

            // Si hay un texto en el buscador y no coincide, se salta este usuario
            if (filtro !== '' && textoBusqueda.indexOf(filtro) === -1) {
                return;
            }

            mostradas++;
            const fila = document.createElement('tr');
            const edadCalculada = usuario.edadCalculada || calcularEdad(usuario.fechaNacimiento);

            fila.innerHTML = `
                <td style="font-weight: bold; color: #084599;">${esc(usuario.identificacion || 'N/D')}</td>
                <td>${esc(nombreCompleto || 'N/D')}</td>
                <td>${esc(usuario.correo || 'N/D')}</td>
                <td>${esc(usuario.telefono || 'N/D')}</td>
                <td>${esc(usuario.sexo || 'N/D')}</td>
                <td>${esc(edadCalculada)}</td>
            `;

            cuerpoTabla.appendChild(fila);
        });

        // Si no hay resultados tras la búsqueda
        if (mostradas === 0) {
            cuerpoTabla.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 20px; color: #666;">No se encontraron usuarios con esa búsqueda.</td></tr>`;
        }

        // Actualizar el contador de registros
        if (conteoUsuarios) {
            conteoUsuarios.textContent = `Total de registros en el sistema: ${mostradas} de ${usuarios.length}`;
        }
    };

   const cargarUsuarios = async () => {
        try {
            const respuesta = await pedirApi('GET', '/usuarios');
            usuarios = Array.isArray(respuesta)
                ? respuesta
                : (respuesta.usuarios || respuesta.data || []);
            renderizarTabla();
        } catch (error) {
         usuarios = [];
        const msgError = error.message || 'No se pudieron cargar los usuarios desde la API.';
        if (cuerpoTabla) {
            cuerpoTabla.innerHTML =
                '<tr><td colspan="6" class="vacio text-center text-danger py-3">' + esc(msgError) + '</td></tr>';
            }
            if (conteoUsuarios) {
                conteoUsuarios.textContent = 'Mostrando 0 de 0 usuarios';
            }

        }
    };

    if (inputBuscar) {
        inputBuscar.addEventListener('input', renderizarTabla);
    }

    if (btnBuscar) {
        btnBuscar.addEventListener('click', renderizarTabla);
    }

    if (btnLimpiar && inputBuscar) {
        btnLimpiar.addEventListener('click', () => {
            inputBuscar.value = '';
            renderizarTabla();
        });
    }

    // Inicializar la tabla cargando desde la API
    cargarUsuarios();

});