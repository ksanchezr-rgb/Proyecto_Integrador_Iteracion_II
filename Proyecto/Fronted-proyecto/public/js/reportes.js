// reportes.js: consulta los cursos y envía las notificaciones del laboratorio 18.
(function () {

    const acceso = document.getElementById('acceso-reportes');
    const panel = document.getElementById('panel-reportes');
    const vista = document.getElementById('vista-previa');
    const enlaces = document.getElementById('enlaces-vista');

    const configuracion = [
        {
            p: 'conf',
            form: 'form-confirmacion',
            estado: 'Desarrollo / Borrador',
            ruta: '/correos/confirmacion',
            roles: ['administrador', 'director_escuela']
        },
        {
            p: 'res',
            form: 'form-resultado',
            estado: 'Producción / Aprobado',
            ruta: '/correos/resultado',
            roles: ['administrador', 'desarrollo_curricular']
        }
    ];

    let usuario;
    let cursos = [];
    let enviando = false;
    const consultas = {};

    function el(prefijo, campo) {
        return document.getElementById(prefijo + '-' + campo);
    }

    // Muestra los enlaces de los correos de prueba.
    function mostrarVistas(urls) {
        enlaces.replaceChildren();

        (urls || []).forEach((url, indice) => {
            try {
                const direccion = new URL(url);

                if (direccion.protocol !== 'https:' ||
                    !(direccion.hostname === 'ethereal.email' ||
                    direccion.hostname.endsWith('.ethereal.email'))) {
                    return;
                }

                const elemento = document.createElement('li');
                const enlace = document.createElement('a');
                enlace.href = direccion.href;
                enlace.target = '_blank';
                enlace.rel = 'noopener noreferrer';
                enlace.textContent = 'Ver correo ' + (indice + 1);
                elemento.append(enlace);
                enlaces.append(elemento);
            } catch (error) {
                console.error('Enlace de correo no válido:', error.message);
            }
        });

        vista.hidden = !enlaces.children.length;
    }

    // Carga los cursos disponibles según el estado de la pestaña.
    function cargarOpciones(config) {
        const select = el(config.p, 'curso');
        const anterior = select.value;
        select.replaceChildren(new Option('Seleccione un curso', ''));

        cursos.filter(curso => curso.estado === config.estado).forEach(curso => {
            select.add(new Option(
                (curso.codigo || 'Código pendiente') + ' — ' + curso.nombre,
                curso._id
            ));
        });

        select.value = Array.from(select.options).some(opcion => opcion.value === anterior)
            ? anterior
            : '';
    }

    // Completa los datos ya disponibles sin esperar la consulta de destinatarios.
    function completarCampos(prefijo, curso, escuela) {
        el(prefijo, 'codigo').value = curso.codigo || Idioma.traducir('Pendiente de asignación manual');
        el(prefijo, 'estado').value = Idioma.traducir(curso.estado || '');
        el(prefijo, 'nombre').value = curso.nombre || '';
        el(prefijo, 'escuela').value = escuela || curso.escuela || '';
    }

    async function seleccionar(config) {
        const prefijo = config.p;
        const id = el(prefijo, 'curso').value;
        const boton = document.getElementById(config.form).querySelector('[type=submit]');
        const destinatarios = el(prefijo, 'destinatarios');
        const consulta = (consultas[prefijo] || 0) + 1;
        consultas[prefijo] = consulta;
        boton.disabled = true;

        ['codigo', 'estado', 'nombre', 'escuela'].forEach(campo => {
            el(prefijo, campo).value = '';
        });
        destinatarios.textContent = '';

        if (!id) {
            return;
        }

        const curso = cursos.find(item => String(item._id) === id);

        if (curso) {
            completarCampos(prefijo, curso);
        }

        destinatarios.textContent = 'Consultando destinatarios...';

        try {
            const respuesta = await pedirApi('GET', '/correos/curso/' + encodeURIComponent(id));

            if (consultas[prefijo] !== consulta) {
                return;
            }

            completarCampos(prefijo, respuesta.curso, respuesta.escuela);

            const nombres = respuesta.destinatarios.map(usuario =>
                usuario.nombre + ' (' + usuario.rol + ')'
            );

            destinatarios.textContent = nombres.join(', ') || 'No hay destinatarios disponibles.';

            if (respuesta.faltantes.length) {
                destinatarios.textContent += ' — Faltan usuarios activos para: ' +
                    respuesta.faltantes.join(', ');
            }

            const autorizado = config.roles.includes(usuario.rol);
            boton.disabled = !autorizado || enviando || !nombres.length;

            if (!autorizado) {
                destinatarios.textContent += ' — Su rol solo permite consultar.';
            }
        } catch (error) {
            if (consultas[prefijo] !== consulta) {
                return;
            }

            destinatarios.textContent = 'No se pudieron consultar los destinatarios: ' + error.message;
            mostrarMensaje(error.message, 'error');
            console.error('Error al consultar el curso:', error);
        }
    }

    document.addEventListener('idioma:cambio', function () {
        configuracion.forEach(function (config) {
            const curso = cursos.find(item => String(item._id) === el(config.p, 'curso').value);
            if (!curso) return;
            el(config.p, 'estado').value = Idioma.traducir(curso.estado || '');
            if (!curso.codigo) el(config.p, 'codigo').value = Idioma.traducir('Pendiente de asignación manual');
        });
    });

    configuracion.forEach(config => {
        const form = document.getElementById(config.form);

        el(config.p, 'curso').addEventListener('change', () => seleccionar(config));
        form.addEventListener('reset', () => setTimeout(() => seleccionar(config), 0));

        form.addEventListener('submit', async evento => {
            evento.preventDefault();

            if (enviando || !usuario || !config.roles.includes(usuario.rol) ||
                form.querySelector('[type=submit]').disabled) {
                return;
            }

            const cursoId = el(config.p, 'curso').value;

            if (!cursoId) {
                return;
            }

            enviando = true;
            panel.querySelectorAll('[type=submit]').forEach(boton => boton.disabled = true);
            mostrarVistas([]);

            try {
                const respuesta = await pedirApi('POST', config.ruta, {
                    cursoId,
                    observaciones: el(config.p, 'observaciones').value.trim()
                });

                mostrarMensaje(respuesta.mensaje,
                    respuesta.faltantes?.length || respuesta.fallidos?.length ? 'error' : 'exito');
                mostrarVistas(respuesta.vistasPrevias);
                cursos = await pedirApi('GET', '/cursos');
                configuracion.forEach(cargarOpciones);
            } catch (error) {
                mostrarMensaje(error.message, 'error');
            } finally {
                enviando = false;
                await Promise.all(configuracion.map(seleccionar));
            }
        });
    });

    async function iniciar() {
        try {
            usuario = (await pedirApi('GET', '/sesion')).usuario;
            cursos = await pedirApi('GET', '/cursos');
            configuracion.forEach(cargarOpciones);
            acceso.hidden = true;
            panel.hidden = false;

            const id = new URLSearchParams(location.search).get('curso');

            if (id) {
                const config = configuracion.find(item =>
                    cursos.some(curso => String(curso._id) === id && curso.estado === item.estado)
                );

                if (config) {
                    if (config.p === 'res') {
                        bootstrap.Tab.getOrCreateInstance(document.getElementById('tab-res')).show();
                    }
                    el(config.p, 'curso').value = id;
                    await seleccionar(config);
                }
            }
        } catch (error) {
            acceso.textContent = error.message;

            if (error.estado === 401) {
                acceso.textContent += ' Inicie sesión para continuar.';
            }
        }
    }

    iniciar();
})();
