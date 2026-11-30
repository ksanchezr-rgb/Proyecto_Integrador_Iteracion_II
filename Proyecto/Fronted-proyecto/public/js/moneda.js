
/* ===== CATÁLOGO DE MONEDAS ===== */
let monedas = [];

function normalizar(texto) {
    return String(texto).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function aviso(texto, tipo = 'info') {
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

async function cargarMonedas() {
    try {
        monedas = await pedirApi('GET', '/monedas');
        listar();
    } catch (error) {
        aviso(error.message, 'error');
		document.getElementById('cuerpo_tabla').innerHTML =
        '<tr><td colspan="4" class="vacio text-center text-danger py-3">' +
        esc(error.message || 'No se pudieron cargar los datos.') +
        '</td></tr>';
		document.getElementById('conteo').textContent = 'Mostrando 0 de 0 monedas';
    }
}

function listar() {
    const filtro = normalizar(document.getElementById('buscador').value.trim());
    let html = '';
    let mostradas = 0;

    for (let i = 0; i < monedas.length; i++) {
        const moneda = monedas[i];
        if (filtro !== '' && !normalizar(moneda.nombre + ' ' + moneda.simbolo).includes(filtro)) { continue; }
        mostradas++;
        html += '<tr><td>' + moneda.nombre + '</td><td>' + moneda.simbolo + '</td></tr>';
    }

    if (mostradas === 0) {
        html = '<tr><td class="vacio" colspan="2">No se encontraron monedas.</td></tr>';
    }

    document.getElementById('cuerpo_tabla').innerHTML = html;
    document.getElementById('conteo').textContent = 'Mostrando ' + mostradas + ' de ' + monedas.length + ' monedas';
}

document.getElementById('buscador').addEventListener('input', listar);

cargarMonedas();
