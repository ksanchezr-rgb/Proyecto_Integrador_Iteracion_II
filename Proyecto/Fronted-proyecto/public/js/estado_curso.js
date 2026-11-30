/* ===== CATÁLOGO DE ESTADOS DEL CURSO ===== */

let estados = [];

function normalizar(texto) {
    return String(texto)
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}
function aviso(texto, tipo) {
	const caja = document.getElementById('aviso');
	if (!caja) return;
	caja.textContent = texto;
	caja.className = 'aviso ' + tipo;
}

function esc(texto) {
	return String(texto ?? '')
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');
}

async function cargarEstados() {
    try {
        const datos = await pedirApi('GET', '/estados-curso');

        estados = datos.map(estado => estado.nombre);

        listar();

    } catch (error) {
        aviso(error.message, 'error');
		document.getElementById('cuerpo_tabla').innerHTML =
        '<tr><td colspan="4" class="vacio text-center text-danger py-3">' +
        esc(error.message || 'No se pudieron cargar los datos.') +
        '</td></tr>';
		document.getElementById('conteo').textContent = 'Mostrando 0 de 0 estados';
    }
}

function listar() {
    const filtro = normalizar(
        document.getElementById('buscador').value.trim()
    );

    let html = '';
    let mostrados = 0;

    for (let i = 0; i < estados.length; i++) {
        const estado = estados[i];

        if (filtro !== '' && !normalizar(estado).includes(filtro)) {
            continue;
        }

        mostrados++;

        html += '<tr>' +
            '<td>' + estado.toUpperCase() + '</td>' +
        '</tr>';
    }

    if (mostrados === 0) {
        const mensaje = filtro === ''
            ? 'No hay estados para mostrar.'
            : 'No se encontraron estados con esa búsqueda.';

        html = '<tr><td class="vacio">' + mensaje + '</td></tr>';
    }

    document.getElementById('cuerpo_tabla').innerHTML = html;

    document.getElementById('conteo').textContent =
        'Mostrando ' + mostrados + ' de ' + estados.length + ' estados';
}

document.getElementById('buscador').addEventListener('input', listar);

cargarEstados();