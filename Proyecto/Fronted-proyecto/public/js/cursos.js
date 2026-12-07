/* ===== LISTADO DE CURSOS ===== */
 
const COLUMNAS = 8;
let cursos = [];
let catalogos;
let usuarioCurso;
 
// Cada pestaña es solo un filtro sobre la misma lista guardada en localStorage
const FILTROS_PESTANA = {
    todos: function () { return true; },
    pendientes: function (curso) { return ESTADOS_PENDIENTES.includes(curso.estado); },
    produccion: function (curso) { return curso.estado === ESTADO_PRODUCCION; },
    inactivos: function (curso) { return curso.estado === ESTADO_INACTIVO; }
};
 
const AYUDA_PESTANA = {
    todos: 'Todos los cursos registrados.',
    pendientes: 'Cursos aún sin ejecutar: ' + ESTADOS_PENDIENTES.join(', ') + '.',
    produccion: 'Cursos que ya se están ejecutando.',
    inactivos: 'Cursos detenidos o dados de baja.'
};
 
let pestanaActiva = 'todos';
const detallesAbiertos = new Set();
let temporizadorAviso = null;
 
const campoBuscador = document.getElementById('buscador');
const cuerpoTabla = document.getElementById('cuerpo_tabla');
 
function aviso(texto, tipo) {
    const caja = document.getElementById('aviso');
    caja.textContent = texto;
    caja.className = 'aviso ' + tipo;
 
    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(function () {
        caja.className = 'aviso oculto';
    }, 5000);
}
 
function claseEstado(estado) {
    return 'estado_' + (estado === ESTADO_PRODUCCION ? 'produccion' : estado === ESTADO_INACTIVO ? 'inactivo' : 'desarrollo');
}
 
function dato(titulo, valor) {
    const contenido = (valor === undefined || valor === null || valor === '') ? '—' : valor;
    return '<div><dt>' + titulo + '</dt><dd>' + contenido + '</dd></div>';
}
 
function nombreCertificacion(codigo, certificaciones) {
    if (!codigo || codigo === 'NO_APLICA') {
        return 'No aplica';
    }
    return esc(nombreDe(certificaciones, codigo) || codigo);
}
 
function enlacePrograma(curso, campo, tipo) {
    if (!curso[campo]?.archivoId) return 'Sin adjuntar';
    const url = URL_API + '/cursos/' + encodeURIComponent(curso._id) + '/documentos/' + tipo;
    return '<a href="' + esc(url) + '">' + esc(curso[campo].nombre) + '</a>';
}

function filaDetalle(curso, catalogos) {
    const metodologias = (curso.metodologias || []).map(function (codigo) {
        return esc(nombreDe(catalogos.metodologias, codigo) || codigo);
    }).join(', ');
 
    return '<tr class="fila_detalle"><td colspan="' + COLUMNAS + '"><dl class="detalle_lista">' +
        dato('Nombre Power Campus', esc(curso.nombrePowerCampus)) +
        dato('Modalidad', esc(curso.modalidad)) +
        dato('Nivel de complejidad', esc(nombreDe(catalogos.niveles, curso.nivel))) +
        dato('Créditos', esc(curso.creditos)) +
        dato('Horas', esc(curso.horas)) +
        dato('Moneda', esc(etiquetaMoneda(curso.moneda, catalogos.monedas))) +
        dato('Certificación', nombreCertificacion(curso.certificacion, catalogos.certificaciones)) +
        dato('Área SFIA', esc(nombreDe(catalogos.areas, curso.areaSfia))) +
        dato('Metodologías', metodologias) +
        dato('Descripción corta', esc(curso.descripcionCorta)) +
        dato('Meta descripción', esc(curso.metaDescripcion)) +
        dato('Requisitos', esc(curso.requisitos)) +
        dato('Competencias', esc(curso.competencias)) +
        dato('Capacidades', esc(curso.capacidades)) +
        dato('Perfiles', esc(curso.perfiles)) +
        dato('Metadatos', esc(curso.metadatos)) +
        dato('Programa Word', enlacePrograma(curso, 'programaWord', 'word')) +
        dato('Programa PDF', enlacePrograma(curso, 'programaPdf', 'pdf')) +
        '</dl></td></tr>';
}
 
function filaCurso(curso, catalogos) {
    const abierto = detallesAbiertos.has(curso._id);
 
    const codigo = curso.generarCodigo
        ? '<span class="pendiente_codigo">Por generar (Desarrollo Curricular)</span>'
        : esc(curso.codigo);
 
    const escuela = nombreDe(catalogos.escuelas, curso.escuela) || (curso.escuela + ' (no encontrada)');
    const carrera = nombreDe(catalogos.carreras, curso.carrera) || '—';
    const tematica = nombreDe(catalogos.tematicas, curso.tematica) || '—';
 
    let html = '<tr>';
    html += '<td class="codigo">' + codigo + '</td>';
    html += '<td>' + esc(curso.nombre) + '</td>';
    html += '<td>' + esc(escuela) + '</td>';
    html += '<td>' + esc(carrera) + '</td>';
    html += '<td>' + esc(tematica) + '</td>';
    html += '<td><span class="estado ' + claseEstado(curso.estado) + '">' + esc(curso.estado) + '</span></td>';
    html += '<td><button type="button" class="btn btn-sm btn_tabla" data-id="' + esc(curso._id) + '" aria-expanded="' + abierto + '">' + (abierto ? 'OCULTAR' : 'VER') + '</button></td>';
    const rol = usuarioCurso?.rol;
    const gestor = ['administrador','director_escuela','desarrollo_curricular'].includes(rol);
    const director = ['administrador','director_escuela'].includes(rol);
    const aprobador = ['administrador','desarrollo_curricular'].includes(rol);
    const btn = (accion, texto) => '<button type="button" class="btn btn-sm btn_tabla" data-'+accion+'="'+esc(curso._id)+'">'+texto+'</button>';
    html += '<td class="acciones">';
    if (gestor && curso.estado !== ESTADO_PRODUCCION) html += btn('editar','EDITAR');
    if (director && curso.estado === ESTADO_BORRADOR) {
        html += btn('eliminar','ELIMINAR');
        html += btn('revision',curso.revisionSolicitada?'REENVIAR REVISIÓN':'SOLICITAR REVISIÓN');
    }
    if (aprobador && curso.estado === ESTADO_PRODUCCION) html += btn('inactivar','INACTIVAR');
    html += '</td>';
    html += '</tr>';

    if (abierto) {
        html += filaDetalle(curso, catalogos);
    }
    return html;
}
 
function textoBusqueda(curso, catalogos) {
    return normalizar([
        curso.codigo,
        curso.generarCodigo ? 'por generar' : '',
        curso.nombre,
        curso.nombrePowerCampus,
        nombreDe(catalogos.escuelas, curso.escuela),
        nombreDe(catalogos.carreras, curso.carrera),
        nombreDe(catalogos.tematicas, curso.tematica),
        curso.estado
    ].join(' '));
}
 
async function cargarCursos() {
    try {
        cursos = await pedirApi('GET', '/cursos');
        listar();
    } catch (error) {
        aviso(error.message, 'error');
        document.getElementById('cuerpo_tabla').innerHTML =
        '<tr><td colspan="4" class="vacio text-center text-danger py-3">' 
        '</td></tr>';
        document.getElementById('conteo').textContent = 'Mostrando 0 de 0 registros';


    }
}

function listar() {
    if (!catalogos) return;

    // Contador de cada pestaña
    Object.keys(FILTROS_PESTANA).forEach(function (clave) {
        document.getElementById('cont_' + clave).textContent =
            cursos.filter(FILTROS_PESTANA[clave]).length;
    });
    document.getElementById('ayuda_pestana').textContent = AYUDA_PESTANA[pestanaActiva];
 
    const enPestana = cursos.filter(FILTROS_PESTANA[pestanaActiva]);
    const filtro = normalizar(campoBuscador.value.trim());
 
    const visibles = enPestana.filter(function (curso) {
        return filtro === '' || textoBusqueda(curso, catalogos).includes(filtro);
    });
 
    if (visibles.length === 0) {
        let mensaje = 'No hay cursos en esta categoría.';
        if (cursos.length === 0) {
            mensaje = 'Aún no hay cursos registrados. Use el botón REGISTRAR para crear el primero.';
        } else if (filtro !== '') {
            mensaje = 'No se encontraron cursos con esa búsqueda.';
        }
        cuerpoTabla.innerHTML = '<tr><td class="vacio" colspan="' + COLUMNAS + '">' + mensaje + '</td></tr>';
    } else {
        cuerpoTabla.innerHTML = visibles.map(function (curso) {
            return filaCurso(curso, catalogos);
        }).join('');
    }
 
    document.getElementById('conteo').textContent =
        'Mostrando ' + visibles.length + ' de ' + enPestana.length + ' cursos';
}
 
function cambiarPestana(clave) {
    pestanaActiva = clave;
    document.querySelectorAll('.pestana').forEach(function (boton) {
        const activa = boton.getAttribute('data-pestana') === clave;
        boton.classList.toggle('activa', activa);
        boton.setAttribute('aria-selected', activa ? 'true' : 'false');
    });
    listar();
}
 
function mostrarAvisoDeRegistro() {
    const mensajeGuardado = sessionStorage.getItem('avisoCurso');
    if (mensajeGuardado) { sessionStorage.removeItem('avisoCurso'); aviso(mensajeGuardado,'exito'); }
    const vistas = sessionStorage.getItem('vistasCurso');
    sessionStorage.removeItem('vistasCurso');
    if (vistas) {
        const caja = document.createElement('div'); caja.className='alert alert-info';
        caja.textContent='Correos de aprobación: ';
        try { JSON.parse(vistas).forEach((url,i)=>{const u=new URL(url);if(u.protocol!=='https:'||!(u.hostname==='ethereal.email'||u.hostname.endsWith('.ethereal.email')))return;const a=document.createElement('a');a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';a.className='me-3';a.textContent='Ver correo '+(i+1);caja.append(a);}); } catch(e) {}
        document.getElementById('aviso').after(caja);
    }
    const parametros = new URLSearchParams(window.location.search);
    if (parametros.get('registrado') === '1' || parametros.get('modificado') === '1') {
        aviso(parametros.get('modificado') === '1' ? 'Curso modificado correctamente.' : 'Curso registrado correctamente.', 'exito');
        try {
            window.history.replaceState(null, '', window.location.pathname);
        } catch (error) {
            /* Algunos navegadores no permiten cambiar la URL al abrir archivos locales */
        }
    }
}

async function eliminarCurso(curso) {

    try {
        const resultado = await pedirApi(
            'DELETE', `/cursos/${curso._id}`
        );

        aviso(resultado.mensaje, 'exito');

        detallesAbiertos.delete(curso._id);

        await cargarCursos();

    } catch (error) {
        aviso(error.message, 'error');
        document.getElementById('cuerpo_tabla').innerHTML =
        '<tr><td colspan="4" class="vacio text-center text-danger py-3">' 
        '</td></tr>';
        document.getElementById('conteo').textContent = 'Mostrando 0 de 0 registros';

    }
}
 
// Eventos
campoBuscador.addEventListener('input', listar);
 
document.querySelectorAll('.pestana').forEach(function (boton) {
    boton.addEventListener('click', function () {
        cambiarPestana(boton.getAttribute('data-pestana'));
    });
});
 
cuerpoTabla.addEventListener('click', function (evento) {

    const revision = evento.target.closest('[data-revision]');
    if (revision) {
        const curso = cursos.find(c => c._id === revision.dataset.revision);
        if (!curso?.programaWord?.archivoId || !curso?.programaPdf?.archivoId) { aviso('Adjunte el programa en Word y PDF antes de solicitar revisión.','error'); return; }
        location.href = 'reportes.html?curso='+encodeURIComponent(revision.dataset.revision); return;
    }
    const inactivar = evento.target.closest('[data-inactivar]');
    if (inactivar) {
        if (!confirm(Idioma.traducir('¿Marcar este curso como inactivo?'))) return;
        inactivar.disabled = true;
        pedirApi('POST','/cursos/'+encodeURIComponent(inactivar.dataset.inactivar)+'/inactivar')
            .then(r=>{aviso(r.mensaje,'exito');return cargarCursos();}).catch(e=>{aviso(e.message,'error');inactivar.disabled=false;});
        return;
    }
    const botonEditar = evento.target.closest('[data-editar]');

    if (botonEditar) {
        window.location.href = 'formulario_curso.html?editar=' +
            encodeURIComponent(botonEditar.getAttribute('data-editar'));
        return;
    }

    const botonEliminar = evento.target.closest('[data-eliminar]');

    if (botonEliminar) {
        const id = botonEliminar.getAttribute('data-eliminar');

        const curso = cursos.find(function (curso) {
            return curso._id === id;
        });

        if (curso) {
            eliminarCurso(curso);
        }

        return;
    }

    const boton = evento.target.closest('[data-id]');

    if (!boton) {
        return;
    }

    const id = boton.getAttribute('data-id');

    if (detallesAbiertos.has(id)) {
        detallesAbiertos.delete(id);
    } else {
        detallesAbiertos.add(id);
    }

    listar();
});
async function inicializar() {
    try {
        usuarioCurso = (await pedirApi("GET","/sesion")).usuario;
        document.getElementById("btn_registrar").hidden = !["administrador","director_escuela"].includes(usuarioCurso.rol);
        catalogos = await leerCatalogos();
        await cargarCursos();
        mostrarAvisoDeRegistro();
    } catch (error) {
        aviso(error.message, 'error');
        document.getElementById('cuerpo_tabla').innerHTML =
        '<tr><td colspan="4" class="vacio text-center text-danger py-3">' 
        '</td></tr>';
        document.getElementById('conteo').textContent = 'Mostrando 0 de 0 registros';

    }
}

inicializar();
 