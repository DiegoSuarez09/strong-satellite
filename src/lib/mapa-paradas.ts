// Mapa con paradas numeradas. Corre en el navegador y lo comparten las
// páginas de recorridos y "Mi viaje".
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export interface Parada {
	nombre: string;
	lat: number;
	lng: number;
}

export function crearMapaParadas(contenedor: HTMLElement, conLinea = false) {
	// Sin zoom con la rueda: si no, al bajar por la página el mapa se "traga"
	// el scroll.
	const mapa = L.map(contenedor, { scrollWheelZoom: false });
	L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
		attribution:
			'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
		maxZoom: 19,
	}).addTo(mapa);
	const capa = L.layerGroup().addTo(mapa);

	// Devuelve una función que redibuja las paradas; "Mi viaje" la llama de
	// nuevo cada vez que cambia la lista.
	return function dibujar(paradas: Parada[]) {
		capa.clearLayers();
		if (paradas.length === 0) return;
		const puntos = paradas.map((p) => L.latLng(p.lat, p.lng));

		if (conLinea) {
			L.polyline(puntos, { color: '#8a5a2b', weight: 3, dashArray: '6 8' }).addTo(capa);
		}
		paradas.forEach((parada, i) => {
			// textContent (y no HTML armado a mano) para que el nombre siempre se
			// muestre como texto.
			const popup = document.createElement('strong');
			popup.textContent = parada.nombre;
			L.marker(puntos[i], {
				title: parada.nombre,
				alt: paradas.length > 1 ? `${i + 1}. ${parada.nombre}` : parada.nombre,
				icon: L.divIcon({
					className: 'pin-numerado',
					html: paradas.length > 1 ? String(i + 1) : '',
					iconSize: [30, 30],
				}),
			})
				.bindPopup(popup)
				.addTo(capa);
		});
		mapa.invalidateSize();
		mapa.fitBounds(L.latLngBounds(puntos), { padding: [40, 40], maxZoom: 17 });
	};
}
