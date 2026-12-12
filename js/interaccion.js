// Interacciones visuales de la interfaz:
// 1. Selector de modo claro / oscuro (cambia data-theme en <html> para activar light-dark() en CSS).
// 2. Asistente interactivo paso a paso de la vista de Guía (herramientas + 4 pasos con barra <progress>).
// 3. Menú hamburguesa desplegable en pantallas móviles (controlado con aria-expanded).

const CLAVE_TEMA = 'mygaraje_tema';

// Iconos vectoriales SVG en línea (heredan el color del botón con currentColor)
const ICONO_SOL = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path></svg>';
const ICONO_LUNA = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>';
const ICONO_MENU = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"></path></svg>';
const ICONO_CERRAR = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"></path></svg>';

// Datos de los 4 pasos de la guía de mantenimiento
const PASOS_MANTENIMIENTO = [
    {
        titulo: 'Paso 1: Templar el motor y asegurar la moto',
        texto: 'Arranca la moto durante 2 o 3 minutos para que el aceite coja fluidez, apágala y colócala recta sobre el caballete en suelo plano. Abre el tapón superior de llenado para facilitar que salga todo.',
        consejo: 'Consejo de seguridad: no calientes el motor demasiado tiempo para no quemarte con el escape ni con el aceite al aflojar el cárter.'
    },
    {
        titulo: 'Paso 2: Vaciar el aceite usado del cárter',
        texto: 'Coloca la bandeja debajo del cárter, afloja el tornillo inferior con la llave de 17 mm y deja escurrir el aceite viejo por completo durante unos 5 minutos.',
        consejo: 'Importante: retira la arandela vieja pegada al tornillo o al bloque motor para no montar dos arandelas juntas.'
    },
    {
        titulo: 'Paso 3: Sustituir el filtro y cerrar el cárter',
        texto: 'Desenrosca el filtro de aceite usado, limpia la base con un trapo limpio y unta una gota de aceite nuevo en la goma del filtro nuevo antes de enroscarlo. Pon la arandela de cobre nueva en el tornillo del cárter.',
        consejo: 'Par de apriete orientativo: filtro a 17 Nm (o tres cuartos de vuelta tras apoyar) y tornillo de vaciado a 25–30 Nm sin forzar la rosca.'
    },
    {
        titulo: 'Paso 4: Rellenar aceite nuevo y comprobar el nivel',
        texto: 'Vierte el aceite 10W-40 poco a poco mirando el ojo de buey o la varilla con la moto vertical. Arranca 1 minuto para que se llene el filtro nuevo, apaga, espera 2 minutos y enrasa al nivel entre mínimo y máximo.',
        consejo: 'Revisa que no sude ni una gota por el filtro ni por el tornillo inferior antes de salir a rodar.'
    }
];

// Devuelve qué tema está activo ahora mismo (el guardado por el usuario o el del sistema operativo)
function obtenerTemaActivo() {
    const guardado = localStorage.getItem(CLAVE_TEMA);
    if (guardado === 'light' || guardado === 'dark') {
        return guardado;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// Actualiza el icono Sol/Luna y los atributos de accesibilidad del botón de tema
function pintarBotonTema(btnTema, esOscuro) {
    const etiqueta = esOscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
    btnTema.setAttribute('aria-pressed', String(esOscuro));
    btnTema.setAttribute('aria-label', etiqueta);
    btnTema.setAttribute('title', etiqueta);
    btnTema.innerHTML = esOscuro ? ICONO_SOL : ICONO_LUNA;
}

// Fuerza el tema elegido poniendo data-theme="light" o "dark" en la etiqueta <html>
function aplicarTema(tema) {
    document.documentElement.setAttribute('data-theme', tema);
    const btnTema = document.querySelector('#btn-tema');
    if (!btnTema) {
        return;
    }
    pintarBotonTema(btnTema, tema === 'dark');
}

// Inicializa el botón Sol/Luna de la cabecera
function iniciarSelectorTema() {
    const btnTema = document.querySelector('#btn-tema');
    const guardado = localStorage.getItem(CLAVE_TEMA);

    if (guardado === 'light' || guardado === 'dark') {
        aplicarTema(guardado);
    } else if (btnTema) {
        pintarBotonTema(btnTema, obtenerTemaActivo() === 'dark');
    }

    if (!btnTema) {
        return;
    }

    btnTema.addEventListener('click', function () {
        const siguiente = obtenerTemaActivo() === 'dark' ? 'light' : 'dark';
        localStorage.setItem(CLAVE_TEMA, siguiente);
        aplicarTema(siguiente);
    });
}

// Controla la guía paso a paso (botones Anterior/Siguiente, pestañas 1-4 y checklist de herramientas)
function iniciarGuiaInteractiva() {
    const titulo = document.querySelector('#guia-paso-titulo');
    const indicador = document.querySelector('#guia-indicador');
    const progreso = document.querySelector('#guia-progreso');
    const texto = document.querySelector('#guia-paso-texto');
    const consejo = document.querySelector('#guia-paso-consejo');
    const btnAnterior = document.querySelector('#btn-paso-anterior');
    const btnSiguiente = document.querySelector('#btn-paso-siguiente');
    const btnReiniciar = document.querySelector('#btn-reiniciar-guia');
    const avisoCompletada = document.querySelector('#guia-completada');
    const pestanas = document.querySelectorAll('[data-step-index]');
    const checksHerramientas = document.querySelectorAll('[data-tool-check]');
    const contadorHerramientas = document.querySelector('#contador-herramientas');
    const nombresCortos = ['1. Preparar', '2. Drenar', '3. Filtro', '4. Rellenar'];

    // En componentes.html no existe la vista de guía, así que salimos sin hacer nada
    if (!titulo || !btnAnterior || !btnSiguiente) {
        return;
    }

    let pasoActual = 0;
    let finalizado = false;

    function pintarPaso() {
        const datos = PASOS_MANTENIMIENTO[pasoActual];
        const numero = pasoActual + 1;
        const total = PASOS_MANTENIMIENTO.length;

        titulo.textContent = datos.titulo;
        texto.textContent = datos.texto;
        consejo.textContent = datos.consejo;
        progreso.value = numero;
        progreso.textContent = `Paso ${numero} de ${total}`;

        if (finalizado) {
            indicador.textContent = 'Completado ✓';
            indicador.className = 'badge badge--success';
        } else {
            indicador.textContent = `Paso ${numero} de ${total}`;
            indicador.className = 'badge badge--warning';
        }

        // Marca los pasos anteriores como completados y el actual con aria-current="step"
        for (let i = 0; i < pestanas.length; i++) {
            const completado = finalizado || i < pasoActual;
            pestanas[i].textContent = completado ? `✓ ${nombresCortos[i]}` : nombresCortos[i];
            pestanas[i].classList.toggle('step-guide__tab--done', completado && i !== pasoActual);

            if (i === pasoActual) {
                pestanas[i].setAttribute('aria-current', 'step');
            } else {
                pestanas[i].removeAttribute('aria-current');
            }
        }

        btnAnterior.disabled = pasoActual === 0;
        btnSiguiente.disabled = finalizado;

        if (finalizado) {
            btnSiguiente.textContent = 'Mantenimiento completado ✓';
        } else if (pasoActual === total - 1) {
            btnSiguiente.textContent = 'Finalizar mantenimiento ✓';
        } else {
            btnSiguiente.textContent = 'Siguiente paso →';
        }
    }

    btnAnterior.addEventListener('click', function () {
        if (pasoActual > 0) {
            pasoActual--;
            finalizado = false;
            avisoCompletada.classList.add('is-hidden');
            pintarPaso();
        }
    });

    btnSiguiente.addEventListener('click', function () {
        if (pasoActual < PASOS_MANTENIMIENTO.length - 1) {
            pasoActual++;
            pintarPaso();
        } else {
            finalizado = true;
            avisoCompletada.classList.remove('is-hidden');
            pintarPaso();
        }
    });

    if (btnReiniciar) {
        btnReiniciar.addEventListener('click', function () {
            pasoActual = 0;
            finalizado = false;
            avisoCompletada.classList.add('is-hidden');
            pintarPaso();
        });
    }

    for (let i = 0; i < pestanas.length; i++) {
        pestanas[i].addEventListener('click', function () {
            pasoActual = Number(pestanas[i].dataset.stepIndex);
            finalizado = false;
            avisoCompletada.classList.add('is-hidden');
            pintarPaso();
        });
    }

    // Cuenta cuántas herramientas lleva marcadas el usuario
    function actualizarHerramientas() {
        if (!contadorHerramientas) {
            return;
        }
        let marcadas = 0;
        for (let i = 0; i < checksHerramientas.length; i++) {
            if (checksHerramientas[i].checked) {
                marcadas++;
            }
        }
        const total = checksHerramientas.length;
        contadorHerramientas.textContent = `${marcadas} de ${total} listas`;
        contadorHerramientas.className = marcadas === total ? 'badge badge--success' : 'badge badge--warning';
    }

    for (let i = 0; i < checksHerramientas.length; i++) {
        checksHerramientas[i].addEventListener('change', actualizarHerramientas);
    }

    pintarPaso();
}

// Abre y cierra el menú desplegable en pantallas móviles
function iniciarMenuMovil() {
    const btnMenu = document.querySelector('#btn-menu');
    const drawer = document.querySelector('#menu-principal');
    if (!btnMenu || !drawer) {
        return;
    }

    function fijarMenu(abierto) {
        btnMenu.setAttribute('aria-expanded', String(abierto));
        btnMenu.setAttribute('aria-label', abierto ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
        btnMenu.innerHTML = abierto ? ICONO_CERRAR : ICONO_MENU;
        drawer.dataset.open = String(abierto);
    }

    fijarMenu(false);

    btnMenu.addEventListener('click', function () {
        const abierto = btnMenu.getAttribute('aria-expanded') === 'true';
        fijarMenu(!abierto);
    });

    // Al pulsar cualquier enlace del menú móvil, se pliega automáticamente
    drawer.addEventListener('click', function (event) {
        if (event.target.closest('a, [data-vista]')) {
            fijarMenu(false);
        }
    });

    // También permite cerrarlo pulsando la tecla Escape
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            fijarMenu(false);
        }
    });
}

iniciarSelectorTema();
iniciarGuiaInteractiva();
iniciarMenuMovil();
