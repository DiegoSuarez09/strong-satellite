interface Punto {
	lat: number;
	lng: number;
}

// Distancia en metros entre dos coordenadas, en línea recta (fórmula de
// Haversine, que tiene en cuenta la curvatura de la Tierra). Caminando por
// las calles siempre es un poco más: por eso la UI aclara "en línea recta".
export function distanciaMetros(a: Punto, b: Punto): number {
	const rad = (grados: number) => (grados * Math.PI) / 180;
	const dLat = rad(b.lat - a.lat);
	const dLng = rad(b.lng - a.lng);
	const h =
		Math.sin(dLat / 2) ** 2 +
		Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
	return 2 * 6371000 * Math.asin(Math.sqrt(h));
}

// 87 → "90 m", 1234 → "1,2 km".
export function formatearDistancia(metros: number): string {
	if (metros < 995) return `${Math.max(10, Math.round(metros / 10) * 10)} m`;
	return `${(metros / 1000).toFixed(1).replace('.', ',')} km`;
}

// Google Maps acepta hasta 3 paradas intermedias en el navegador del celular,
// o sea 5 puntos contando salida y llegada.
export const MAX_PUNTOS_RUTA = 5;

// Link común (no la API paga) que abre Google Maps con la ruta ya armada.
export function urlRuta(puntos: Punto[], modo?: 'walking' | 'driving'): string {
	const texto = puntos.map((p) => `${p.lat},${p.lng}`);
	const params = new URLSearchParams({
		api: '1',
		origin: texto[0],
		destination: texto[texto.length - 1],
	});
	if (texto.length > 2) params.set('waypoints', texto.slice(1, -1).join('|'));
	if (modo) params.set('travelmode', modo);
	return `https://www.google.com/maps/dir/?${params}`;
}
