function agregarSugerencias(campo) {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'btn btn-outline-primary btn-sm btn_sugerir';
    boton.textContent = 'Sugerir mejora';

    const aviso = document.createElement('p');
    aviso.className = 'sugerencia_aviso text-danger small';
    aviso.setAttribute('role', 'alert');
    aviso.hidden = true;

    const panel = document.createElement('div');
    panel.className = 'sugerencia';
    panel.hidden = true;

    const titulo = document.createElement('p');
    titulo.className = 'sugerencia_titulo';
    titulo.textContent = 'Sugerencia de Gemini';

    const texto = document.createElement('p');
    texto.setAttribute('data-no-traducir', '');

    const cantidad = document.createElement('p');
    cantidad.className = 'sugerencia_cantidad';

    const botonUsar = document.createElement('button');
    botonUsar.type = 'button';
    botonUsar.className = 'btn btn-primary btn-sm';
    botonUsar.textContent = 'Usar sugerencia';

    const botonDescartar = document.createElement('button');
    botonDescartar.type = 'button';
    botonDescartar.className = 'btn btn-outline-secondary btn-sm';
    botonDescartar.textContent = 'Descartar';

    const botones = document.createElement('div');
    botones.className = 'sugerencia_botones';
    botones.append(botonUsar, botonDescartar);
    panel.append(titulo, texto, cantidad, botones);

    const contenedor = document.createElement('div');
    contenedor.className = 'sugerir';
    contenedor.append(boton, aviso, panel);
    campo.parentElement.append(contenedor);

    boton.addEventListener('click', async function () {
        aviso.hidden = true;

        if (campo.value.trim() === '') {
            aviso.textContent = 'Escriba un texto antes de pedir una sugerencia';
            aviso.hidden = false;
            campo.focus();
            return;
        }

        const maximo = campo.maxLength > 0 ? campo.maxLength : undefined;

        boton.disabled = true;
        boton.textContent = 'Pidiendo sugerencia…';

        try {
            const resultado = await pedirApi('POST', '/sugerencias', {
                texto: campo.value,
                contexto: campo.dataset.sugerir,
                maximo: maximo
            });

            texto.textContent = resultado.sugerencia;

            if (maximo && resultado.sugerencia.length > maximo) {
                cantidad.textContent = 'La sugerencia tiene ' + resultado.sugerencia.length + ' caracteres y el máximo es ' + maximo + '. Pida otra sugerencia.';
                botonUsar.disabled = true;
            } else {
                cantidad.textContent = maximo ? resultado.sugerencia.length + ' / ' + maximo : '';
                botonUsar.disabled = false;
            }

            panel.hidden = false;
            (botonUsar.disabled ? botonDescartar : botonUsar).focus();
        } catch (error) {
            aviso.textContent = error.message;
            aviso.hidden = false;
        } finally {
            boton.disabled = false;
            boton.textContent = 'Sugerir mejora';
        }
    });

    botonUsar.addEventListener('click', function () {
        campo.value = texto.textContent;
        campo.dispatchEvent(new Event('input', { bubbles: true }));
        panel.hidden = true;
        campo.focus();
    });

    botonDescartar.addEventListener('click', function () {
        panel.hidden = true;
        campo.focus();
    });
}

document.querySelectorAll('[data-sugerir]').forEach(agregarSugerencias);
