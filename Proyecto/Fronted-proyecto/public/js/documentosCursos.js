const camposDocumentosCurso = ['programaWord','programaPdf'];
function enlaceDocumentoCurso(id,campo) {
    return URL_API + '/cursos/' + encodeURIComponent(id) + '/documentos/' + (campo === 'programaWord' ? 'word' : 'pdf');
}
function mostrarDocumentosActuales(curso) {
    for (const campo of camposDocumentosCurso) {
        const caja = document.getElementById('actual_'+campo);
        caja.replaceChildren();
        if (!curso[campo]?.archivoId) continue;
        const enlace = document.createElement('a');
        enlace.href = enlaceDocumentoCurso(curso._id,campo);
        enlace.textContent = 'Descargar actual: ' + curso[campo].nombre;
        caja.append(enlace);
    }
}
function validarDocumentosCurso(curso, exigir) {
    const errores = [];
    for (const campo of camposDocumentosCurso) {
        const archivo = document.getElementById(campo).files[0];
        const formato = campo === 'programaWord' ? /\.docx?$/i : /\.pdf$/i;
        if (archivo && (!formato.test(archivo.name) || archivo.size > 5*1024*1024 || !archivo.size)) errores.push({id:campo,mensaje:'Seleccione un archivo válido de hasta 5 MB.'});
        else if (exigir && !archivo && !curso?.[campo]?.archivoId) errores.push({id:campo,mensaje:'Adjunte el programa del curso.'});
    }
    return errores;
}
function prepararDocumentosCurso(datos) {
    const form = new FormData();
    form.append('datos',JSON.stringify(datos));
    let tiene = false;
    for (const campo of camposDocumentosCurso) {
        const archivo = document.getElementById(campo).files[0];
        if (archivo) {form.append(campo,archivo); tiene = true;}
    }
    return tiene ? form : datos;
}
