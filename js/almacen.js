// Módulo de acceso a datos (motos, mantenimientos, usuarios y mensajes).
// - En local (si tienes encendido "npm run api" con json-server) usa http://localhost:3000.
// - En Vercel o sin servidor local, carga automáticamente ./db.json y guarda los cambios en localStorage.

const URL_API = 'http://localhost:3000';
const CLAVE_LOCAL = 'mygaraje_db_v2';
const ES_LOCAL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

// Carga la base de datos desde localStorage, o desde el archivo db.json la primera vez
async function obtenerBaseLocal() {
    const guardada = localStorage.getItem(CLAVE_LOCAL);
    if (guardada) {
        return JSON.parse(guardada);
    }

    const respuesta = await fetch('./db.json');
    const datos = await respuesta.json();
    localStorage.setItem(CLAVE_LOCAL, JSON.stringify(datos));
    return datos;
}

function guardarBaseLocal(datos) {
    localStorage.setItem(CLAVE_LOCAL, JSON.stringify(datos));
}

// Aplica los filtros del garaje (texto, estado, id de moto y ordenación) cuando no hay servidor json-server
function filtrarLocal(listaOriginal, parametros) {
    const resultado = [];

    const texto = parametros ? parametros.get('q') : null;
    const estado = parametros ? parametros.get('estado') : null;
    const motoId = parametros ? parametros.get('motoId') : null;
    const campoOrden = parametros ? parametros.get('_sort') : null;
    const direccion = parametros && parametros.get('_order') ? parametros.get('_order') : 'asc';

    for (let i = 0; i < listaOriginal.length; i++) {
        const item = listaOriginal[i];

        // Filtro por motoId (usado al pedir los mantenimientos de una moto concreta)
        if (motoId && String(item.motoId) !== String(motoId)) {
            continue;
        }

        // Filtro por estado ("Al día", "Revisión próxima", "Alerta urgente")
        if (estado && item.estado !== estado) {
            continue;
        }

        // Filtro por texto libre del buscador (comprueba marca, modelo y matrícula)
        if (texto) {
            const busqueda = texto.toLowerCase();
            const textoItem = `${item.marca || ''} ${item.modelo || ''} ${item.matricula || ''}`.toLowerCase();
            if (!textoItem.includes(busqueda)) {
                continue;
            }
        }

        resultado.push(item);
    }

    // Ordenación ascendente o descendente (por kilómetros o año)
    if (campoOrden) {
        resultado.sort(function (a, b) {
            if (a[campoOrden] < b[campoOrden]) {
                return direccion === 'desc' ? 1 : -1;
            }
            if (a[campoOrden] > b[campoOrden]) {
                return direccion === 'desc' ? -1 : 1;
            }
            return 0;
        });
    }

    return resultado;
}

// Obtiene todos los registros de una colección (con filtros opcionales)
export async function obtenerTodos(coleccion, parametros) {
    if (ES_LOCAL) {
        try {
            let url = `${URL_API}/${coleccion}`;
            if (parametros && parametros.toString() !== '') {
                url += `?${parametros.toString()}`;
            }
            const respuesta = await fetch(url);
            if (respuesta.ok) {
                return respuesta.json();
            }
        } catch {
            // Si la API local no está encendida, usa db.json automáticamente
        }
    }

    const db = await obtenerBaseLocal();
    const lista = db[coleccion] || [];
    return filtrarLocal(lista, parametros);
}

// Busca un único registro por su id numérico
export async function obtenerPorId(coleccion, id) {
    if (ES_LOCAL) {
        try {
            const respuesta = await fetch(`${URL_API}/${coleccion}/${id}`);
            if (respuesta.ok) {
                return respuesta.json();
            }
        } catch {
            // Pasa al respaldo local
        }
    }

    const db = await obtenerBaseLocal();
    const lista = db[coleccion] || [];

    for (let i = 0; i < lista.length; i++) {
        if (Number(lista[i].id) === Number(id)) {
            return lista[i];
        }
    }
    return null;
}

// Crea un registro nuevo calculando el siguiente id disponible
export async function crear(coleccion, dato) {
    if (ES_LOCAL) {
        try {
            const respuesta = await fetch(`${URL_API}/${coleccion}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dato)
            });
            if (respuesta.ok) {
                return respuesta.json();
            }
        } catch {
            // Pasa al respaldo local
        }
    }

    const db = await obtenerBaseLocal();
    const lista = db[coleccion] || [];

    let maxId = 0;
    for (let i = 0; i < lista.length; i++) {
        const idActual = Number(lista[i].id) || 0;
        if (idActual > maxId) {
            maxId = idActual;
        }
    }

    const nuevo = Object.assign({}, dato, { id: maxId + 1 });
    lista.push(nuevo);
    db[coleccion] = lista;
    guardarBaseLocal(db);
    return nuevo;
}

// Actualiza un registro existente por su id
export async function actualizar(coleccion, id, dato) {
    if (ES_LOCAL) {
        try {
            const respuesta = await fetch(`${URL_API}/${coleccion}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dato)
            });
            if (respuesta.ok) {
                return respuesta.json();
            }
        } catch {
            // Pasa al respaldo local
        }
    }

    const db = await obtenerBaseLocal();
    const lista = db[coleccion] || [];
    const actualizado = Object.assign({}, dato, { id: Number(id) });

    for (let i = 0; i < lista.length; i++) {
        if (Number(lista[i].id) === Number(id)) {
            lista[i] = actualizado;
        }
    }

    db[coleccion] = lista;
    guardarBaseLocal(db);
    return actualizado;
}

// Elimina un registro por su id
export async function borrar(coleccion, id) {
    if (ES_LOCAL) {
        try {
            const respuesta = await fetch(`${URL_API}/${coleccion}/${id}`, {
                method: 'DELETE'
            });
            if (respuesta.ok) {
                return respuesta.json();
            }
        } catch {
            // Pasa al respaldo local
        }
    }

    const db = await obtenerBaseLocal();
    const lista = db[coleccion] || [];
    const nuevaLista = [];

    for (let i = 0; i < lista.length; i++) {
        if (Number(lista[i].id) !== Number(id)) {
            nuevaLista.push(lista[i]);
        }
    }

    db[coleccion] = nuevaLista;
    guardarBaseLocal(db);
    return {};
}
