// "Mi viaje": los lugares que el visitante guarda con el corazón. No hay
// backend ni cuentas: la lista vive en localStorage, o sea en el navegador de
// cada persona.
const CLAVE = 'mi-viaje';

// Respaldo por si el navegador bloquea localStorage (ej. ciertos modos
// privados): la lista funciona igual, pero solo hasta cambiar de página.
let enMemoria: string[] = [];

export function leerViaje(): string[] {
	try {
		const datos: unknown = JSON.parse(localStorage.getItem(CLAVE) ?? '[]');
		return Array.isArray(datos) ? datos.filter((id) => typeof id === 'string') : [];
	} catch {
		return enMemoria;
	}
}

export function guardarViaje(ids: string[]) {
	enMemoria = [...new Set(ids)];
	try {
		localStorage.setItem(CLAVE, JSON.stringify(enMemoria));
	} catch {
		// Ya quedó en memoria.
	}
	// Avisa a todo lo que muestre la lista en esta página (corazones, contador).
	document.dispatchEvent(new CustomEvent('viaje:cambio'));
}

export function alternarLugar(id: string) {
	const ids = leerViaje();
	guardarViaje(ids.includes(id) ? ids.filter((otro) => otro !== id) : [...ids, id]);
}
