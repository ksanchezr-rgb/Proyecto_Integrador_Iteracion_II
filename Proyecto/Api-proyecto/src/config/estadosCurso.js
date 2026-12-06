const BORRADOR = 'Desarrollo / Borrador';
const APROBADO = 'Producción / Aprobado';
const INACTIVO = 'Inactivo';
function estadoCurso(valor) {
    const texto = String(valor || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (['borrador','desarrollo','desarrollo / borrador','desarrollo / en proceso de creacion'].includes(texto)) return BORRADOR;
    if (['produccion','aprobado','produccion / aprobado'].includes(texto)) return APROBADO;
    if (texto === 'inactivo') return INACTIVO;
    return null;
}
module.exports = { BORRADOR, APROBADO, INACTIVO, estadoCurso };
