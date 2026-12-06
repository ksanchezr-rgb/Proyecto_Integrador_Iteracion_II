// Laboratorio 18: selección de cursos reales, dos formularios y vista previa SMTP.
(function () {
    const acceso=document.getElementById('acceso-reportes');
    const panel=document.getElementById('panel-reportes');
    const vista=document.getElementById('vista-previa');
    const enlaces=document.getElementById('enlaces-vista');
    const configuracion=[{p:'conf',form:'form-confirmacion',estado:'Desarrollo / Borrador',ruta:'/correos/confirmacion',roles:['administrador','director_escuela']},{p:'res',form:'form-resultado',estado:'Producción / Aprobado',ruta:'/correos/resultado',roles:['administrador','desarrollo_curricular']}];
    const el=(p,k)=>document.getElementById(p+'-'+k);
    let usuario,cursos=[],enviando=false;
    function mostrarVistas(urls) {
        enlaces.replaceChildren();
        (urls||[]).forEach((url,i)=>{try {const u=new URL(url);if(u.protocol!=='https:'||!(u.hostname==='ethereal.email'||u.hostname.endsWith('.ethereal.email')))return;const li=document.createElement('li'),a=document.createElement('a');a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Ver correo '+(i+1);li.append(a);enlaces.append(li);}catch(e){}});
        vista.hidden=!enlaces.children.length;
    }
    function cargarOpciones(c) {
        const select=el(c.p,'curso'); const anterior=select.value;
        select.replaceChildren(new Option('Seleccione un curso',''));
        cursos.filter(x=>x.estado===c.estado).forEach(x=>select.add(new Option((x.codigo||'Código pendiente')+' — '+x.nombre,x._id)));
        select.value=anterior;
    }
    async function seleccionar(c) {
        const p=c.p,id=el(p,'curso').value,boton=document.getElementById(c.form).querySelector('[type=submit]');
        boton.disabled=true;
        ['codigo','estado','nombre','escuela'].forEach(k=>el(p,k).value='');
        el(p,'destinatarios').textContent='';
        if(!id)return;
        try {
            const r=await pedirApi('GET','/correos/curso/'+encodeURIComponent(id));
            if(el(p,'curso').value!==id)return;
            el(p,'codigo').value=r.curso.codigo||'Pendiente de asignación manual';el(p,'estado').value=r.curso.estado;el(p,'nombre').value=r.curso.nombre;el(p,'escuela').value=r.escuela;
            el(p,'destinatarios').textContent=r.destinatarios.map(u=>u.nombre+' ('+u.rol+')').join(', ')+(r.faltantes.length?' — Faltan usuarios activos para: '+r.faltantes.join(', '):'');
            boton.disabled=!c.roles.includes(usuario.rol)||enviando;
            if(!c.roles.includes(usuario.rol))el(p,'destinatarios').textContent+=' — Su rol solo permite consultar.';
        }catch(e){mostrarMensaje(e.message,'error');}
    }
    configuracion.forEach(c=>{
        const form=document.getElementById(c.form);
        el(c.p,'curso').addEventListener('change',()=>seleccionar(c));
        form.addEventListener('reset',()=>setTimeout(()=>seleccionar(c),0));
        form.addEventListener('submit',async e=>{
            e.preventDefault(); if(enviando||!c.roles.includes(usuario.rol))return;
            const cursoId=el(c.p,'curso').value;if(!cursoId)return;
            enviando=true;panel.querySelectorAll('[type=submit]').forEach(b=>b.disabled=true);mostrarVistas([]);
            try {
                const r=await pedirApi('POST',c.ruta,{cursoId,observaciones:el(c.p,'observaciones').value.trim()});
                mostrarMensaje(r.mensaje,r.faltantes?.length||r.fallidos?.length?'error':'exito');mostrarVistas(r.vistasPrevias);
                cursos=await pedirApi('GET','/cursos');configuracion.forEach(cargarOpciones);
            }catch(error){mostrarMensaje(error.message,'error');}
            finally {enviando=false;await seleccionar(c);}
        });
    });
    async function iniciar(){try{
        usuario=(await pedirApi('GET','/sesion')).usuario;
        cursos=await pedirApi('GET','/cursos');configuracion.forEach(cargarOpciones);acceso.hidden=true;panel.hidden=false;
        const id=new URLSearchParams(location.search).get('curso');
        if(id){const c=configuracion.find(c=>cursos.some(x=>x._id===id&&x.estado===c.estado));if(c){if(c.p==='res')bootstrap.Tab.getOrCreateInstance(document.getElementById('tab-res')).show();el(c.p,'curso').value=id;await seleccionar(c);}}
    }catch(e){acceso.textContent=e.message;if(e.estado===401)acceso.textContent+=' Inicie sesión para continuar.';}}
    iniciar();
})();
