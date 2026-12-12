// Módulo de renderizado de interfaz (DOM).
// Genera HTML5 100% semántico (usando solo etiquetas con significado) y con clases BEM iguales que el resto del proyecto.

// Devuelve el modificador BEM del badge según el estado de la moto o revisión
function obtenerClaseEstado(estado) {
    if (estado === 'Al día' || estado === 'Completado') {
        return 'badge--success';
    }
    if (estado === 'Revisión próxima' || estado === 'Pendiente') {
        return 'badge--warning';
    }
    return 'badge--error';
}

export function formatearNombreMoto(moto) {
    if (!moto) {
        return 'Moto';
    }
    return moto.marca + ' ' + moto.modelo;
}

// Pinta las tarjetas de motos dentro de <ul id="contenedor-motos" class="grid">
export function renderListadoMotos(listaMotos, contenedor, pendientesPorMoto) {
    if (listaMotos.length === 0) {
        contenedor.innerHTML = '<li class="alert alert--info">No hay motos que mostrar con esos filtros.</li>';
        return;
    }

    let html = '';

    for (let i = 0; i < listaMotos.length; i++) {
        const moto = listaMotos[i];
        const claseEstado = obtenerClaseEstado(moto.estado);
        const nombreVisible = formatearNombreMoto(moto);
        let totalPendientes = 0;
        if (pendientesPorMoto && pendientesPorMoto[moto.id] !== undefined) {
            totalPendientes = pendientesPorMoto[moto.id];
        }

        html += `
      <li class="card-slot">
        <article class="card">
          <figure class="card__media">
            <img class="card__image" src="${moto.imagen || 'img/moto-4.jpg'}" alt="Motocicleta ${nombreVisible}" width="640" height="360" loading="lazy">
          </figure>
          <header class="card__header cluster">
            <h2 class="card__title">${nombreVisible}</h2>
            <span class="badge ${claseEstado}">${moto.estado}</span>
          </header>
          <p class="card__meta">${moto.kmActuales.toLocaleString('es-ES')} km · Año ${moto.anio}</p>
          <p class="card__meta">Mantenimientos pendientes: ${totalPendientes}</p>
          <footer class="card__actions">
            <button type="button" class="button button--full" data-action="view-moto" data-id="${moto.id}">
              Ver mantenimientos
            </button>
          </footer>
        </article>
      </li>
    `;
    }

    contenedor.innerHTML = html;
}

// Pinta la lista inferior de alertas con los mantenimientos que están en estado "Pendiente"
export function renderAlertas(listaMantenimientos, listaMotos, contenedor) {
    let html = '';

    for (let i = 0; i < listaMantenimientos.length; i++) {
        const alerta = listaMantenimientos[i];

        if (alerta.estado === 'Pendiente') {
            const motoEncontrada = listaMotos.find(function (m) {
                return m.id === Number(alerta.motoId);
            });

            const nombreMoto = motoEncontrada
                ? formatearNombreMoto(motoEncontrada)
                : 'Moto no encontrada (ID ' + alerta.motoId + ')';

            html += `
        <li class="alert alert--warning">
          <span><strong>${nombreMoto}:</strong> ${alerta.titulo} (${alerta.km.toLocaleString('es-ES')} km)</span>
          <span class="badge badge--warning">${alerta.modalidad}</span>
        </li>
      `;
        }
    }

    if (html === '') {
        contenedor.innerHTML = '<li class="alert alert--info">No tienes alertas pendientes ahora mismo.</li>';
    } else {
        contenedor.innerHTML = html;
    }
}

// Pinta la ficha técnica completa de una moto (<dl>) y su historial de mantenimientos
export function renderDetalleMoto(moto, mantenimientosMoto, contenedor) {
    let htmlMantenimientos = '';
    const nombreVisible = formatearNombreMoto(moto);

    if (mantenimientosMoto.length === 0) {
        htmlMantenimientos = '<li class="alert alert--info">Esta moto aún no tiene mantenimientos registrados.</li>';
    } else {
        for (let i = 0; i < mantenimientosMoto.length; i++) {
            const m = mantenimientosMoto[i];
            const claseEstado = obtenerClaseEstado(m.estado);

            htmlMantenimientos += `
        <li>
          <article class="card stack">
            <header class="card__header cluster">
              <h4 class="card__title">${m.titulo}</h4>
              <span class="badge ${claseEstado}">${m.estado}</span>
            </header>
            <dl class="data-grid">
              <dt>Fecha</dt>
              <dd>${m.fecha}</dd>
              <dt>Kilómetros</dt>
              <dd>${m.km.toLocaleString('es-ES')} km</dd>
              <dt>Modalidad</dt>
              <dd>${m.modalidad}</dd>
              <dt>Coste</dt>
              <dd>${m.coste} €</dd>
            </dl>
            <p class="card__meta">${m.notas}</p>
          </article>
        </li>
      `;
        }
    }

    contenedor.innerHTML = `
    <header class="cluster">
      <button type="button" id="btn-volver" class="button button--secondary">← Volver a Mis motos</button>
    </header>
    <article class="panel stack">
      <header class="detail-header">
        <figure class="detail-header__media">
          <img class="card__image" src="${moto.imagen || 'img/moto-4.jpg'}" alt="Motocicleta ${nombreVisible}" width="640" height="360">
        </figure>
        <section class="stack" aria-labelledby="detalle-moto-titulo">
          <h2 id="detalle-moto-titulo">${nombreVisible} (${moto.anio})</h2>
          <p><span class="badge ${obtenerClaseEstado(moto.estado)}">${moto.estado}</span></p>
          <dl class="spec-list">
            <dt>Matrícula</dt>
            <dd>${moto.matricula}</dd>
            <dt>Kilómetros actuales</dt>
            <dd>${moto.kmActuales.toLocaleString('es-ES')} km</dd>
            <dt>Aceite recomendado</dt>
            <dd>${moto.aceiteRecomendado}</dd>
            <dt>Tipo de seguimiento</dt>
            <dd>${moto.seguimiento}</dd>
          </dl>
        </section>
      </header>

      <section class="stack" aria-labelledby="historial-moto-titulo">
        <h3 id="historial-moto-titulo">Historial y revisiones pendientes</h3>
        <ul class="stack">
          ${htmlMantenimientos}
        </ul>
      </section>
    </article>
  `;
}

// Pinta la lista de usuarios registrados en la pestaña Acceso -> Usuarios
export function renderUsuarios(listaUsuarios, contenedor, idUsuarioActivo, haySesion) {
    if (listaUsuarios.length === 0) {
        contenedor.innerHTML = '<li class="alert alert--info">No hay usuarios registrados todavía.</li>';
        return;
    }

    let html = '';
    for (let i = 0; i < listaUsuarios.length; i++) {
        const u = listaUsuarios[i];
        const esActivo = u.id === idUsuarioActivo;
        const etiquetaActivo = esActivo ? '<span class="badge badge--success">Sesión activa</span>' : '';
        const botonBorrar = haySesion
            ? `<button type="button" class="button button--danger" data-action="delete-user" data-id="${u.id}">Borrar</button>`
            : '';

        html += `
      <li>
        <article class="card stack">
          <header class="card__header cluster">
            <h3 class="card__title">${u.nombre}</h3>
            ${etiquetaActivo}
          </header>
          <p class="card__meta"><strong>Correo:</strong> ${u.correo} · <strong>Nacimiento:</strong> ${u.fechaNacimiento}</p>
          <footer class="card__actions cluster">
            <button type="button" class="button button--secondary" data-action="edit-user" data-id="${u.id}">Editar</button>
            ${botonBorrar}
          </footer>
        </article>
      </li>
    `;
    }

    contenedor.innerHTML = html;
}

// Pinta los mensajes enviados desde el formulario de Contacto
export function renderMensajes(listaMensajes, contenedor, haySesion) {
    if (listaMensajes.length === 0) {
        contenedor.innerHTML = '<li class="alert alert--info">Todavía no has enviado ningún mensaje.</li>';
        return;
    }

    let html = '';
    for (let i = 0; i < listaMensajes.length; i++) {
        const m = listaMensajes[i];
        const textoTelefono = m.telefono !== '' ? m.telefono : 'No indicado';
        const etiquetaLlamada = m.prefieroLlamada
            ? '<span class="badge badge--warning">Prefiere llamada</span>'
            : '';
        const botonBorrar = haySesion
            ? `<footer class="card__actions"><button type="button" class="button button--danger" data-action="delete-message" data-id="${m.id}">Borrar</button></footer>`
            : '';

        html += `
      <li>
        <article class="card stack">
          <header class="card__header cluster">
            <h3 class="card__title">${m.motivo}</h3>
            ${etiquetaLlamada}
          </header>
          <p class="card__meta"><strong>De:</strong> ${m.nombre} (${m.correo}) · <strong>Tel:</strong> ${textoTelefono} · <strong>Fecha:</strong> ${m.fecha}</p>
          <p>${m.mensaje}</p>
          ${botonBorrar}
        </article>
      </li>
    `;
    }

    contenedor.innerHTML = html;
}

// Construye los enlaces del menú superior marcando la página activa con aria-current="page"
export function renderMenu(listaEnlaces, contenedor, vistaActiva) {
    contenedor.innerHTML = '';
    const enlacesCreados = [];

    for (let i = 0; i < listaEnlaces.length; i++) {
        const item = listaEnlaces[i];
        const li = document.createElement('li');
        const enlace = document.createElement('a');

        enlace.href = item.href;
        enlace.className = 'navbar__link';
        enlace.textContent = item.texto;
        enlace.setAttribute('data-vista', item.vista);

        if (item.vista === vistaActiva) {
            enlace.setAttribute('aria-current', 'page');
        }

        li.appendChild(enlace);
        contenedor.appendChild(li);
        enlacesCreados.push(enlace);
    }

    return enlacesCreados;
}

export function resaltarEnlaceActivo(contenedor, vistaActiva) {
    const enlaces = contenedor.querySelectorAll('a');
    let enlaceMarcado = null;

    for (let i = 0; i < enlaces.length; i++) {
        enlaces[i].removeAttribute('aria-current');
        if (enlaces[i].dataset.vista === vistaActiva) {
            enlaces[i].setAttribute('aria-current', 'page');
            enlaceMarcado = enlaces[i];
        }
    }

    return enlaceMarcado;
}

// Mensajes temporales de carga y error (usa <li> si el contenedor es una lista <ul>)
export function renderEstadoCarga(contenedor, texto = 'Cargando...') {
    const etiqueta = contenedor.tagName === 'UL' ? 'li' : 'p';
    contenedor.innerHTML = `<${etiqueta} class="alert alert--info">${texto}</${etiqueta}>`;
}

export function renderEstadoError(contenedor, mensaje) {
    const etiqueta = contenedor.tagName === 'UL' ? 'li' : 'p';
    contenedor.innerHTML = `<${etiqueta} class="alert alert--error" role="alert">${mensaje}</${etiqueta}>`;
}

export function renderTextoAyuda(texto, contenedor) {
    const pre = document.createElement('pre');
    pre.className = 'prose';
    pre.textContent = texto;
    contenedor.innerHTML = '';
    contenedor.appendChild(pre);
}

// Muestra en la cabecera el usuario conectado o el botón para iniciar sesión
export function renderEstadoSesion(usuario, contenedor) {
    if (usuario) {
        contenedor.innerHTML = `
      <span class="navbar__user">Hola, <strong>${usuario.nombre}</strong></span>
      <button type="button" id="btn-cerrar-sesion" class="button button--secondary">Cerrar sesión</button>
    `;
    } else {
        contenedor.innerHTML = `
      <button type="button" class="button button--secondary" data-vista="vista-login">Iniciar sesión</button>
    `;
    }
}
