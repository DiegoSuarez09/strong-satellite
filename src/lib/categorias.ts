// Lista de categorías que existen en el sitio. Cada `id` tiene que coincidir
// exacto con un valor del enum `categoria` en src/content.config.ts — son dos
// listas separadas que no se validan entre sí automáticamente.
// Este array maneja el orden y el contenido de: los botones de filtro de la
// home, las páginas /[categoria] y los íconos usados en tarjetas/mapa/detalle.
// `color` pinta los marcadores del mapa y `foto` (clave de fotos.ts) es la
// imagen que representa a la categoría.
export const CATEGORIAS = [
	{ id: 'museo', label: 'Museos', icono: '🏛️', color: '#a3472c', foto: 'retablo' },
	{ id: 'gastronomia', label: 'Gastronomía', icono: '🍽️', color: '#b8660b', foto: 'chipa' },
	{ id: 'alojamiento', label: 'Alojamientos', icono: '🛏️', color: '#2f5f8a', foto: 'alondra' },
	{ id: 'punto_interes', label: 'Puntos de interés', icono: '🗺️', color: '#1e6b52', foto: 'calle' },
] as const;

// Tipo derivado del array de arriba: 'museo' | 'gastronomia' | 'alojamiento' | 'punto_interes'.
// Así, si mañana se agrega o saca una categoría acá, este tipo se actualiza solo.
export type CategoriaId = (typeof CATEGORIAS)[number]['id'];

// Busca el label legible de una categoría a partir de su id.
// El "?? id" es un respaldo: si el id no está en la lista, muestra el id tal
// cual en vez de romper.
export function etiquetaCategoria(id: string): string {
	return CATEGORIAS.find((c) => c.id === id)?.label ?? id;
}

// Igual que la de arriba, pero para el ícono. Si la categoría no está en la
// lista, cae en el pin genérico 📍.
export function iconoCategoria(id: string): string {
	return CATEGORIAS.find((c) => c.id === id)?.icono ?? '📍';
}
