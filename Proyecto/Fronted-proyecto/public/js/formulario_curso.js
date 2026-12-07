/* ===== FORMULARIO DE CURSO (REGISTRAR Y MODIFICAR) ===== */
 
const formularioCurso = document.getElementById('formulario_curso');
const casillaGenerarCodigo = document.getElementById('generar_codigo');
const campoCodigo = document.getElementById('codigo');
const selectEscuela = document.getElementById('escuela');
const selectCarrera = document.getElementById('carrera');
const idCursoEditando = new URLSearchParams(window.location.search).get('editar');
let cursoEditando = null;
let usuarioCurso;
let formularioListo = false;
 
const CAMPOS_CON_ERROR = [
    'escuela', 'carrera', 'programa', 'periodo_ecommerce',
    'codigo', 'nombre', 'estado', 'nombre_pc',
    'descripcion', 'desc_corta', 'desc_larga', 'meta_desc',
    'modalidad', 'nivel', 'creditos', 'horas',
    'horas_extraclase', 'requisitos', 'requisitos_deseables',
    'moneda', 'casa_certificadora', 'certificacion',
    'tematica', 'area_sfia', 'metodologias',
    'descripcion_metodologia', 'palabras_clave', 'metadatos',
    'competencias', 'capacidades', 'perfiles', 'perfil_salida'
];

const LIMITES_TEXTO = [
    ['nombre_pc', 40, 'El nombre en Power Campus'],
    ['descripcion', 200, 'La descripción del curso'],
    ['desc_corta', 250, 'La descripción corta'],
    ['meta_desc', 155, 'La meta descripción'],
    ['requisitos', 500, 'Los requisitos indispensables'],
    ['requisitos_deseables', 500, 'Los requisitos deseables'],
    ['metadatos', 300, 'Los metadatos'],
    ['competencias', 800, 'Las competencias'],
    ['capacidades', 800, 'Las capacidades'],
    ['perfiles', 800, 'El perfil de ingreso'],
    ['perfil_salida', 800, 'El perfil de salida']
];

const CAMPOS_DEL_CURSO = [
    ['programa', 'programa'],
    ['periodo_ecommerce', 'periodoEcommerce'],
    ['codigo', 'codigo'],
    ['nombre', 'nombre'],
    ['estado', 'estado'],
    ['nombre_pc', 'nombrePowerCampus'],
    ['descripcion', 'descripcion'],
    ['desc_corta', 'descripcionCorta'],
    ['desc_larga', 'descripcionLarga'],
    ['meta_desc', 'metaDescripcion'],
    ['modalidad', 'modalidad'],
    ['nivel', 'nivel'],
    ['creditos', 'creditos'],
    ['horas', 'horas'],
    ['horas_extraclase', 'horasExtraclase'],
    ['requisitos', 'requisitosIndispensables'],
    ['requisitos_deseables', 'requisitosDeseables'],
    ['moneda', 'moneda'],
    ['casa_certificadora', 'casaCertificadora'],
    ['certificacion', 'certificacion'],
    ['tematica', 'tematica'],
    ['area_sfia', 'areaSfia'],
    ['descripcion_metodologia', 'descripcionMetodologia'],
    ['palabras_clave', 'palabrasClave'],
    ['metadatos', 'metadatos'],
    ['competencias', 'competencias'],
    ['capacidades', 'capacidades'],
    ['perfiles', 'perfilIngreso'],
    ['perfil_salida', 'perfilSalida']
];
// Datos obtenidos desde la API.
let catalogos;
let cursos = [];
 
/* ---------- Carga de listas desplegables ---------- */
 
function agregarOpcion(select, valor, texto) {
    const opcion = document.createElement('option');
    opcion.value = valor;
    opcion.textContent = texto;
    select.appendChild(opcion);
}
 
function llenarSelect(id, opciones, textoVacio) {
    const select = document.getElementById(id);
    select.innerHTML = '';
    if (textoVacio !== null) { agregarOpcion(select, '', textoVacio); }
    opciones.forEach(opcion => agregarOpcion(select, opcion.valor, opcion.texto));
}
 
function opcionesCatalogo(lista) {
    return lista.map(item => ({ valor: item.codigo, texto: item.nombre }));
}
 
function opcionesPorNombre(lista) {
    return lista.map(item => ({ valor: item.nombre, texto: item.nombre }));
}
 
function opcionesMoneda(lista) {
    return lista.map(item => ({ valor: item.nombre, texto: item.nombre + ' (' + item.simbolo + ')' }));
}
 
// Igual que en Carreras: según la escuela elegida se cargan sus carreras
function actualizarCarreras() {
    const codigoEscuela = selectEscuela.value;
    selectCarrera.innerHTML = '';
 
    if (codigoEscuela === '') {
        agregarOpcion(selectCarrera, '', 'Seleccione primero una escuela');
        selectCarrera.disabled = true;
        return;
    }
 
    const carrerasDeLaEscuela = catalogos.carreras.filter(carrera => carrera.escuela === codigoEscuela);
 
    if (carrerasDeLaEscuela.length === 0) {
        agregarOpcion(selectCarrera, '', 'Esta escuela no tiene carreras registradas');
        selectCarrera.disabled = true;
        return;
    }
 
    selectCarrera.disabled = false;
    agregarOpcion(selectCarrera, '', 'Sin carrera asociada');
    carrerasDeLaEscuela.forEach(carrera => agregarOpcion(selectCarrera, carrera.codigo, carrera.nombre));
}
 
function cargarMetodologias() {
    const contenedor = document.getElementById('lista_metodologias');
    contenedor.innerHTML = '';
 
    if (catalogos.metodologias.length === 0) {
        const mensaje = document.createElement('span');
        mensaje.className = 'sin_datos';
        mensaje.textContent = 'No hay metodologías registradas.';
        contenedor.appendChild(mensaje);
        return;
    }
 
    catalogos.metodologias.forEach(function (metodologia, indice) {
        const idCasilla = 'metodologia_' + indice;
        const etiqueta = document.createElement('label');
        etiqueta.className = 'check_linea';
        etiqueta.setAttribute('for', idCasilla);
        const casilla = document.createElement('input');
        casilla.type = 'checkbox';
        casilla.id = idCasilla;
        casilla.value = metodologia.codigo;
        etiqueta.appendChild(casilla);
        etiqueta.appendChild(document.createTextNode(metodologia.nombre));
        contenedor.appendChild(etiqueta);
    });
}
 
function avisarCatalogosVacios() {
    const catalogosRevisados = [['Escuelas', catalogos.escuelas], ['Carreras', catalogos.carreras], ['Estados', catalogos.estados], ['Modalidades', catalogos.modalidades], ['Niveles', catalogos.niveles], ['Monedas', catalogos.monedas], ['Temáticas', catalogos.tematicas], ['Áreas SFIA', catalogos.areas], ['Metodologías', catalogos.metodologias], ['Certificaciones', catalogos.certificaciones]];
    const nombresVacios = catalogosRevisados.filter(par => par[1].length === 0).map(par => par[0]);
    if (nombresVacios.length === 0) { return; }
 
    const caja = document.getElementById('aviso_catalogos');
    let mensaje = 'Aún no hay registros en: ' + nombresVacios.join(', ') + '. ';
    mensaje += 'Regístrelos en <a href="inicio_para_catalogos.html">Catálogos</a> para poder seleccionarlos.';
    caja.innerHTML = mensaje;
    caja.classList.remove('oculto');
}
 
function cargarListas() {
    llenarSelect('escuela', opcionesCatalogo(catalogos.escuelas), 'Seleccione una escuela');
    actualizarCarreras();
    llenarSelect('estado', opcionesPorNombre(catalogos.estados), 'Seleccione un estado');
    llenarSelect('modalidad', opcionesPorNombre(catalogos.modalidades), 'Seleccione una modalidad');
    llenarSelect('nivel', opcionesCatalogo(catalogos.niveles), 'Seleccione un nivel');
    llenarSelect('moneda', opcionesMoneda(catalogos.monedas), 'Seleccione una moneda');
    llenarSelect('certificacion', opcionesCatalogo(catalogos.certificaciones), 'No aplica');
    llenarSelect('tematica', opcionesCatalogo(catalogos.tematicas), 'Seleccione una temática');
    llenarSelect('area_sfia', opcionesCatalogo(catalogos.areas), 'Sin área SFIA');
    cargarMetodologias();
    avisarCatalogosVacios();
}
 
/* ---------- Modo modificar ---------- */
 
function cargarCursoEnFormulario(curso) {
    selectEscuela.value = curso.escuela;
    actualizarCarreras();
    selectCarrera.value = curso.carrera;
    CAMPOS_DEL_CURSO.forEach(par => {

    let valor = curso[par[1]];

    if (par[0] === 'requisitos') {
        valor = curso.requisitosIndispensables ?? curso.requisitos;
    }

    if (par[0] === 'perfiles') {
        valor = curso.perfilIngreso ?? curso.perfiles;
    }

    if (Array.isArray(valor)) {
        valor = valor.join(', ');
    }

    document.getElementById(par[0]).value = valor ?? '';
});
    document.querySelectorAll('#lista_metodologias input').forEach(casilla => { casilla.checked = (curso.metodologias || []).includes(casilla.value); });
 
    casillaGenerarCodigo.checked = curso.generarCodigo;
    campoCodigo.disabled = curso.generarCodigo;
 
    // Igual que en los catálogos: un código ya asignado no se puede cambiar
    if (!curso.generarCodigo) {
        campoCodigo.readOnly = true;
        casillaGenerarCodigo.disabled = true;
    }
}
 
function iniciarModoModificar() {
    if (idCursoEditando === null) {
        return;
    }

    cursoEditando = cursos.find(
        curso => curso._id === idCursoEditando
    ) || null;

    if (cursoEditando === null) {
        const caja = document.getElementById('aviso_edicion');

        caja.textContent =
            'No se encontró el curso que desea modificar.';

        caja.classList.remove('oculto');
        formularioCurso.classList.add('oculto');
        return;
    }

    document.title = 'Modificar curso';

    document.getElementById('titulo_formulario').textContent =
        'MODIFICAR CURSO';

    document.getElementById('btn_guardar').textContent =
        'GUARDAR CAMBIOS';

    cargarCursoEnFormulario(cursoEditando);
    mostrarDocumentosActuales(cursoEditando);
}
 
/* ---------- Contadores de caracteres ---------- */
 
function activarContador(idCampo, idContador, maximo) {
    const campo = document.getElementById(idCampo);
    const contador = document.getElementById(idContador);
 
    function actualizar() {
        const cantidad = campo.value.length;
        contador.textContent = cantidad + ' / ' + maximo;
        contador.classList.toggle('limite', cantidad >= maximo);
    }
 
    campo.addEventListener('input', actualizar);
    actualizar();
}
 
/* ---------- Navegación y errores de pestañas ---------- */
const pestanasCurso = Array.from(formularioCurso.querySelectorAll('[data-bs-toggle="tab"]'));
const panelesCurso = document.getElementById('paneles_curso');
const anteriorCurso = document.getElementById('tab_anterior');
const siguienteCurso = document.getElementById('tab_siguiente');
function activarPestana(pestana) {
    if (pestana) bootstrap.Tab.getOrCreateInstance(pestana).show();
}
function actualizarNavegacion() {
    const indice = pestanasCurso.findIndex(p => p.classList.contains('active'));
    anteriorCurso.disabled = indice <= 0;
    siguienteCurso.disabled = indice >= pestanasCurso.length - 1;
    document.getElementById('paso_curso').textContent = `${indice + 1} de ${pestanasCurso.length}`;
    panelesCurso.scrollTop = 0;
}
pestanasCurso.forEach(p => p.addEventListener('shown.bs.tab', actualizarNavegacion));
anteriorCurso.addEventListener('click', () => activarPestana(pestanasCurso[pestanasCurso.findIndex(p => p.classList.contains('active')) - 1]));
siguienteCurso.addEventListener('click', () => activarPestana(pestanasCurso[pestanasCurso.findIndex(p => p.classList.contains('active')) + 1]));
actualizarNavegacion();
function actualizarPestanasError() {
    pestanasCurso.forEach(p => {
        const panel = document.getElementById(p.getAttribute('aria-controls'));
        const tieneError = !!panel.querySelector('.invalida') || Array.from(panel.querySelectorAll('.error')).some(e => e.textContent.trim());
        p.classList.toggle('pestana-error', tieneError);
        p.querySelector('.marca-error').hidden = !tieneError;
    });
}
function campoDeError(id) {
    return document.getElementById(id) || (id === 'metodologias' ? document.getElementById('lista_metodologias') : null);
}
/* ---------- Errores por campo (en rojo) ---------- */
 
function limpiarError(id) {
    const mensaje = document.getElementById('error_' + id);
    const campo = campoDeError(id);
    if (mensaje) { mensaje.textContent = ''; }
    if (campo) { campo.classList.remove('invalida'); campo.removeAttribute('aria-invalid'); }
    actualizarPestanasError();
}
 
function limpiarErrores() {
    [...CAMPOS_CON_ERROR, ...camposDocumentosCurso].forEach(limpiarError);
    document.getElementById('error_formulario').textContent = '';
}
 
function mostrarErrores(errores, enfocar = true) {
    errores.forEach(function (error) {
        const mensaje = document.getElementById('error_' + error.id);
        const campo = campoDeError(error.id);
        if (mensaje) { mensaje.textContent = error.mensaje; }
        if (campo) { campo.classList.add('invalida'); campo.setAttribute('aria-invalid', 'true'); }
    });
 
    document.getElementById('error_formulario').textContent = 'Revise los campos marcados antes de guardar el curso.';
    actualizarPestanasError();
    const primerCampo = campoDeError(errores[0].id);
    if (primerCampo && enfocar) {
        const panel = primerCampo.closest('.tab-pane');
        if (panel) activarPestana(document.getElementById(panel.getAttribute('aria-labelledby')));
        primerCampo.focus();
    }
}
 
/* ---------- Lectura y validación ---------- */
 
function leerDatos() {

    const valor = id => document.getElementById(id).value.trim();

    const metodologias = Array.from(
        document.querySelectorAll('#lista_metodologias input:checked')
    ).map(casilla => casilla.value);

    const palabrasClave = valor('palabras_clave')
        .split(',')
        .map(palabra => palabra.trim())
        .filter(palabra => palabra !== '');

    return {
        escuela: valor('escuela'),
        carrera: valor('carrera'),
        programa: valor('programa'),
        periodoEcommerce: valor('periodo_ecommerce'),
        codigo: valor('codigo').toUpperCase(),
        generarCodigo: casillaGenerarCodigo.checked,
        nombre: valor('nombre'),
        estado: valor('estado'),
        nombrePowerCampus: valor('nombre_pc'),

        descripcion: valor('descripcion'),
        descripcionCorta: valor('desc_corta'),
        descripcionLarga: valor('desc_larga'),
        metaDescripcion: valor('meta_desc'),

        modalidad: valor('modalidad'),
        nivel: valor('nivel'),
        creditos: valor('creditos'),
        horas: valor('horas'),
        horasExtraclase: valor('horas_extraclase'),

        requisitos: valor('requisitos'),
        requisitosIndispensables: valor('requisitos'),
        requisitosDeseables: valor('requisitos_deseables'),

        moneda: valor('moneda'),
        casaCertificadora: valor('casa_certificadora'),
        certificacion: valor('certificacion'),

        tematica: valor('tematica'),
        areaSfia: valor('area_sfia'),
        metodologias: metodologias,
        descripcionMetodologia: valor('descripcion_metodologia'),

        palabrasClave: palabrasClave,
        metadatos: valor('metadatos'),

        competencias: valor('competencias'),
        capacidades: valor('capacidades'),

        perfiles: valor('perfiles'),
        perfilIngreso: valor('perfiles'),
        perfilSalida: valor('perfil_salida')
    };
}
 
function enteroEnRango(texto, minimo, maximo) {
    if (!/^\d+$/.test(texto)) { return false; }
    const numero = Number(texto);
    return numero >= minimo && numero <= maximo;
}
 
function existeEn(lista, valor, propiedad) {
    return lista.some(item => String(item[propiedad]) === String(valor));
}
 
function validar(datos) {
    const errores = [];
    const agregarError = (id, mensaje) => errores.push({ id: id, mensaje: mensaje });
 
    // Valida una lista desplegable: que traiga valor y que exista en su catálogo
    function validarSeleccion(id, valor, lista, propiedad, mensajeVacio) {
        if (valor === '') { agregarError(id, mensajeVacio); return; }
        if (!existeEn(lista, valor, propiedad)) { agregarError(id, 'La opción seleccionada no es válida.'); }
    }
 
    if (datos.escuela === '' && catalogos.escuelas.length === 0) {
        agregarError('escuela', 'No hay escuelas registradas. Regístrelas primero en Catálogos.');
    } else {
        validarSeleccion('escuela', datos.escuela, catalogos.escuelas, 'codigo', 'Seleccione la escuela del curso.');
    }
 
    if (datos.carrera !== '') {
        const carreraElegida = catalogos.carreras.find(carrera => carrera.codigo === datos.carrera);
        if (!carreraElegida || carreraElegida.escuela !== datos.escuela) { agregarError('carrera', 'La carrera no pertenece a la escuela seleccionada.'); }
    }
 
    if (datos.estado === ESTADO_PRODUCCION && datos.generarCodigo) agregarError('codigo','Asigne manualmente el código antes de aprobar.');
    if (!datos.generarCodigo) {
        if (datos.codigo === '') {
            agregarError('codigo', 'Ingrese el código del curso o solicite su generación a Desarrollo Curricular.');
        } else if (!/^[A-Z0-9][A-Z0-9_-]{1,19}$/.test(datos.codigo)) {
            agregarError('codigo', 'El código debe tener de 2 a 20 caracteres: letras, números, guion o guion bajo, sin espacios.');
        } else if (cursos.some(curso => curso._id !== idCursoEditando && !curso.generarCodigo && String(curso.codigo).toUpperCase() === datos.codigo)) {
            agregarError('codigo', 'Ya existe un curso con este código.');
        }
    }
 
    if (datos.nombre === '') {
        agregarError('nombre', 'Ingrese el nombre del curso.');
    } else if (datos.nombre.length < 3) {
        agregarError('nombre', 'El nombre debe tener al menos 3 caracteres.');
    } else if (datos.nombre.length > 100) {
        agregarError('nombre', 'El nombre admite máximo 100 caracteres.');
    }
 
    validarSeleccion('estado', datos.estado, catalogos.estados, 'nombre', 'Seleccione el estado del curso.');
    validarSeleccion('modalidad', datos.modalidad, catalogos.modalidades, 'nombre', 'Seleccione la modalidad.');
    validarSeleccion('nivel', datos.nivel, catalogos.niveles, 'codigo', 'Seleccione el nivel de complejidad.');
    validarSeleccion('moneda', datos.moneda, catalogos.monedas, 'nombre', 'Seleccione la moneda.');
    validarSeleccion('tematica', datos.tematica, catalogos.tematicas, 'codigo', 'Seleccione la temática.');
    if (datos.certificacion !== '') { validarSeleccion('certificacion', datos.certificacion, catalogos.certificaciones, 'codigo', ''); }
    if (datos.areaSfia !== '') { validarSeleccion('area_sfia', datos.areaSfia, catalogos.areas, 'codigo', ''); }
 
    if (datos.creditos === '') {
        agregarError('creditos', 'Ingrese los créditos del curso.');
    } else if (!enteroEnRango(datos.creditos, 1, 30)) {
        agregarError('creditos', 'Los créditos deben ser un número entero entre 1 y 30.');
    }
 
    if (datos.horas === '') {
        agregarError('horas', 'Ingrese las horas del curso.');
    } else if (!enteroEnRango(datos.horas, 1, 1000)) {
        agregarError('horas', 'Las horas deben ser un número entero entre 1 y 1000.');
    }
    if (datos.horasExtraclase !== '') {

    const horasExtraclase = Number(datos.horasExtraclase);

    if (!Number.isInteger(horasExtraclase) || horasExtraclase < 0) {
        agregarError(
            'horas_extraclase',
            'Las horas extraclase deben ser un número entero mayor o igual a 0.'
        );
    }
}
 
    LIMITES_TEXTO.forEach(function (limite) {
        const texto = document.getElementById(limite[0]).value.trim();
        if (texto.length > limite[1]) { agregarError(limite[0], limite[2] + ' admite máximo ' + limite[1] + ' caracteres.'); }
    });
 
    errores.push(...validarDocumentosCurso(cursoEditando, datos.estado === ESTADO_PRODUCCION));
    errores.sort((primero, segundo) => CAMPOS_CON_ERROR.indexOf(primero.id) - CAMPOS_CON_ERROR.indexOf(segundo.id));
 
    // En estado Borrador solo son obligatorios escuela, código y nombre: los demás campos pueden quedar vacíos
    // (si se llenan, igual se validan).
    if (datos.estado !== ESTADO_PRODUCCION) {
        const opcionalesEnBorrador = { modalidad: datos.modalidad, nivel: datos.nivel, creditos: datos.creditos, horas: datos.horas, moneda: datos.moneda, tematica: datos.tematica };
        return errores.filter(error => !(error.id in opcionalesEnBorrador && opcionalesEnBorrador[error.id] === ''));
    }
    return errores;
}
 
/* ---------- Guardado ---------- */
 
async function guardarCurso(evento) {
    evento.preventDefault();
    if (!formularioListo || document.getElementById('btn_guardar').disabled) return;
    intentoGuardar = true;
    limpiarErrores();

    const datos = leerDatos();
    const errores = validar(datos);

    if (errores.length > 0) {
        mostrarErrores(errores);

        if (datos.estado !== ESTADO_PRODUCCION) {
            document.getElementById('error_formulario').textContent =
                'Revise los campos marcados en rojo antes de guardar.';
        }

        return;
    }

    const cursoNuevo = {
    ...datos,

    codigo: datos.generarCodigo ? '' : datos.codigo,

    creditos: datos.creditos === ''
        ? undefined
        : Number(datos.creditos),

    horas: datos.horas === ''
        ? undefined
        : Number(datos.horas),

    horasExtraclase: datos.horasExtraclase === ''
        ? undefined
        : Number(datos.horasExtraclase)
};
    // El formulario original preparaba el objeto, pero no enviaba la petición.
    const boton = document.getElementById('btn_guardar');
    boton.disabled = true;
    try {
        const respuesta = await pedirApi(idCursoEditando === null ? 'POST' : 'PUT',
            idCursoEditando === null ? '/cursos' : '/cursos/' + encodeURIComponent(idCursoEditando), prepararDocumentosCurso(cursoNuevo));
        sessionStorage.setItem('avisoCurso', respuesta.mensaje);
        if (respuesta.notificacion?.vistasPrevias?.length) sessionStorage.setItem('vistasCurso', JSON.stringify(respuesta.notificacion.vistasPrevias));
        window.location.href = 'cursos.html';
    } catch (error) {
        document.getElementById('error_formulario').textContent = error.message;
    } finally {
        boton.disabled = false;
    }
}
 
/* ---------- Eventos ---------- */
 
casillaGenerarCodigo.addEventListener('change', function () {
    campoCodigo.disabled = casillaGenerarCodigo.checked;
    if (casillaGenerarCodigo.checked) { campoCodigo.value = ''; }
    limpiarError('codigo');
});
document.getElementById('estado').addEventListener('change', function () {
    if (this.value===ESTADO_PRODUCCION && cursoEditando?.generarCodigo && ['administrador','desarrollo_curricular'].includes(usuarioCurso?.rol)) { casillaGenerarCodigo.checked=false; campoCodigo.disabled=false; campoCodigo.readOnly=false; }
});
 
selectEscuela.addEventListener('change', actualizarCarreras);
 
// Después del primer intento, actualizar los indicadores al corregir datos.
let intentoGuardar = false;
function revisarCorreccion(evento) {
    if (!intentoGuardar || !catalogos || !evento.target.matches('input, select, textarea')) return;
    limpiarErrores();
    const errores = validar(leerDatos());
    if (errores.length) mostrarErrores(errores, false);
}
formularioCurso.addEventListener('input', revisarCorreccion);
formularioCurso.addEventListener('change', revisarCorreccion);
formularioCurso.addEventListener('submit', guardarCurso);
 
async function inicializar() {
    const botonGuardar = document.getElementById('btn_guardar');
    botonGuardar.disabled = true;
    selectEscuela.disabled = true;

    try {
        usuarioCurso = (await pedirApi("GET","/sesion")).usuario;
        if (!["administrador","director_escuela","desarrollo_curricular"].includes(usuarioCurso.rol) || (idCursoEditando===null && usuarioCurso.rol==="desarrollo_curricular")) throw new Error("No tiene permiso para usar este formulario");
        catalogos = await leerCatalogos();
        cursos = await pedirApi('GET', '/cursos');

        cargarListas();
        iniciarModoModificar();
        const aprobador = ['administrador','desarrollo_curricular'].includes(usuarioCurso.rol);
        if (idCursoEditando && !cursoEditando) throw new Error('No se encontró el curso');
        if (cursoEditando?.estado === ESTADO_PRODUCCION) throw new Error('Un curso aprobado no se puede editar');
        const anterior = cursoEditando?.estado || ESTADO_BORRADOR;
        const permitidos = [ESTADO_BORRADOR];
        if (cursoEditando) permitidos.push(ESTADO_INACTIVO);
        if (anterior === ESTADO_BORRADOR && cursoEditando?.revisionSolicitada && aprobador) permitidos.push(ESTADO_PRODUCCION);
        llenarSelect('estado', opcionesPorNombre(catalogos.estados.filter(e=>permitidos.includes(e.nombre))), 'Seleccione un estado');
        document.getElementById('estado').value = anterior;
        if (cursoEditando?.generarCodigo) {
            if (aprobador) { casillaGenerarCodigo.disabled=false; campoCodigo.readOnly=false; }
            else casillaGenerarCodigo.disabled=true;
        }
        if (usuarioCurso.rol==='director_escuela') {
            if (!usuarioCurso.escuela) throw new Error('Su usuario no tiene escuela asignada');
            selectEscuela.value=usuarioCurso.escuela; actualizarCarreras();
            if (cursoEditando) selectCarrera.value=cursoEditando.carrera || '';
        }


        activarContador('nombre', 'contador_nombre', 100);
        activarContador('nombre_pc', 'contador_nombre_pc', 40);
        activarContador('descripcion', 'contador_descripcion', 200);
        activarContador('desc_corta', 'contador_desc_corta', 250);
        activarContador('desc_larga', 'contador_desc_larga', 300);
        activarContador('meta_desc', 'contador_meta_desc', 155);

        selectEscuela.disabled = usuarioCurso.rol === "director_escuela";

        if (idCursoEditando === null || cursoEditando !== null) {
            formularioListo = true;
            botonGuardar.disabled = false;
        }

    } catch (error) {
        document.getElementById('error_formulario').textContent =
            error.message;

        mostrarMensaje(error.message, 'error');
    }
}

inicializar();