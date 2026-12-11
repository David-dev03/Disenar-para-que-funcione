const URL_API = 'http://localhost:3000';
const CLAVE_LOCAL = 'mygaraje_db_v2';
const ES_LOCAL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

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

function filtrarLocal(lista, parametros) {
    let resultado = [...lista];
    if (!parametros) return resultado;

    const texto = parametros.get('q');
    const estado = parametros.get('estado');
    const motoId = parametros.get('motoId');
    const campoOrden = parametros.get('_sort');
    const direccion = parametros.get('_order') || 'asc';

    if (motoId) {
        resultado = resultado.filter((item) => String(item.motoId) === String(motoId));
    }
    if (estado) {
        resultado = resultado.filter((item) => item.estado === estado);
    }
    if (texto) {
        const busq = texto.toLowerCase();
        resultado = resultado.filter((item) =>
            Object.values(item).some((valor) => String(valor).toLowerCase().includes(busq))
        );
    }
    if (campoOrden) {
        resultado.sort((a, b) => {
            if (a[campoOrden] < b[campoOrden]) return direccion === 'desc' ? 1 : -1;
            if (a[campoOrden] > b[campoOrden]) return direccion === 'desc' ? -1 : 1;
            return 0;
        });
    }
    return resultado;
}

export async function obtenerTodos(coleccion, parametros) {
    if (ES_LOCAL) {
        try {
            let url = `${URL_API}/${coleccion}`;
            if (parametros && parametros.toString() !== '') {
                url += `?${parametros.toString()}`;
            }
            const respuesta = await fetch(url);
            if (respuesta.ok) return respuesta.json();
        } catch {
            // Si la API local está apagada, pasa al respaldo de db.json
        }
    }
    const db = await obtenerBaseLocal();
    return filtrarLocal(db[coleccion] || [], parametros);
}

export async function obtenerPorId(coleccion, id) {
    if (ES_LOCAL) {
        try {
            const respuesta = await fetch(`${URL_API}/${coleccion}/${id}`);
            if (respuesta.ok) return respuesta.json();
        } catch {
            // Pasa al respaldo local
        }
    }
    const db = await obtenerBaseLocal();
    return (db[coleccion] || []).find((item) => Number(item.id) === Number(id)) || null;
}

export async function crear(coleccion, dato) {
    if (ES_LOCAL) {
        try {
            const respuesta = await fetch(`${URL_API}/${coleccion}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dato),
            });
            if (respuesta.ok) return respuesta.json();
        } catch {
            // Pasa al respaldo local
        }
    }
    const db = await obtenerBaseLocal();
    const lista = db[coleccion] || [];
    const maxId = lista.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0);
    const nuevo = { ...dato, id: maxId + 1 };
    db[coleccion] = [...lista, nuevo];
    guardarBaseLocal(db);
    return nuevo;
}

export async function actualizar(coleccion, id, dato) {
    if (ES_LOCAL) {
        try {
            const respuesta = await fetch(`${URL_API}/${coleccion}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dato),
            });
            if (respuesta.ok) return respuesta.json();
        } catch {
            // Pasa al respaldo local
        }
    }
    const db = await obtenerBaseLocal();
    const lista = db[coleccion] || [];
    const actualizado = { ...dato, id: Number(id) };
    db[coleccion] = lista.map((item) => (Number(item.id) === Number(id) ? actualizado : item));
    guardarBaseLocal(db);
    return actualizado;
}

export async function borrar(coleccion, id) {
    if (ES_LOCAL) {
        try {
            const respuesta = await fetch(`${URL_API}/${coleccion}/${id}`, {
                method: 'DELETE',
            });
            if (respuesta.ok) return respuesta.json();
        } catch {
            // Pasa al respaldo local
        }
    }
    const db = await obtenerBaseLocal();
    db[coleccion] = (db[coleccion] || []).filter((item) => Number(item.id) !== Number(id));
    guardarBaseLocal(db);
    return {};
}