// Fotos del sitio. Todas son de Wikimedia Commons, con licencia libre: se
// pueden usar gratis, pero hay que nombrar al autor y la licencia (eso lo hace
// la página /creditos, que se arma sola con esta lista).
//
// Antes se enlazaban fotos de Google Maps, pero esas URLs vencen: el
// 2026-12-31 las 35 daban error 403.
//
// Para sumar una foto: buscarla en commons.wikimedia.org, agregarla acá y poner
// su clave en el campo `foto` del .md del lugar.
const LICENCIAS = {
	'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0',
	'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0',
	'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0',
	'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0',
} as const;

interface Foto {
	carpeta: string; // las dos partes que Commons usa en la URL, ej. "f/f0"
	archivo: string; // nombre exacto del archivo en Commons
	alt: string;
	autor: string;
	licencia: keyof typeof LICENCIAS;
	ancho: number; // ancho del original: no se puede pedir una versión más grande
}

const CULTURA = { autor: 'Ministerio de Cultura de la Nación', licencia: 'CC BY-SA 2.0' } as const;
const CARLA = { autor: 'Carla Antonini', licencia: 'CC BY-SA 4.0' } as const;

const definirFotos = <T extends Record<string, Foto>>(fotos: T) => fotos;

export const FOTOS = definirFotos({
	carambola: {
		...CARLA,
		carpeta: '8/8d',
		archivo: 'YaguareteCora Sundown Puerto Carambola.jpg',
		alt: 'Atardecer en Puerto Carambola, con el muelle y las lanchas reflejados en el agua',
		ancho: 1600,
	},
	belgrano: {
		...CARLA,
		carpeta: '1/1a',
		archivo: 'YaguareteCora Museum of History.jpg',
		alt: 'Museo Histórico: antigua iglesia blanca con galería y campanario de madera',
		ancho: 1600,
	},
	retablo: {
		...CULTURA,
		carpeta: '0/0a',
		archivo: 'Museo Histórico,Concepción de Yaguareté Corá, Corrientes.jpg',
		alt: 'Retablo de madera tallada en el interior del Museo Histórico',
		ancho: 2473,
	},
	pilarcita: {
		...CARLA,
		carpeta: 'b/b5',
		archivo: 'YaguareteCora MuseumofDolls.jpg',
		alt: 'Fachada blanca del museo La Pilarcita, con su cartel de madera',
		ancho: 1200,
	},
	parroquia: {
		...CARLA,
		carpeta: 'f/f0',
		archivo: 'YaguareteCora Church.jpg',
		alt: 'Parroquia Inmaculada Concepción, blanca y ocre, con dos torres',
		ancho: 1600,
	},
	terminal: {
		...CARLA,
		carpeta: '5/59',
		archivo: 'Concepción del Yaguareté Corá Bus Station.jpg',
		alt: 'Terminal de ómnibus del pueblo, con un micro estacionado',
		ancho: 1600,
	},
	nido: {
		...CULTURA,
		carpeta: '2/2c',
		archivo: 'Hotel Nido de Pájaros, Concepción de Yaguareté Corá, Corrientes.jpg',
		alt: 'Fachada antigua del hotel Nido de Pájaros con luz de tarde',
		ancho: 4032,
	},
	alondra: {
		...CULTURA,
		carpeta: '6/6b',
		archivo: 'Hotel La Alondra, Concepción de Yaguareté Corá, Corrientes - 37880928281.jpg',
		alt: 'Patio de La Alondra, con fogón de piedra y galería',
		ancho: 4032,
	},
	calle: {
		...CULTURA,
		carpeta: '4/46',
		archivo: 'Ex asilo de ancianos, Concepción de Yaguareté Corá, Corrientes.jpg',
		alt: 'Calle de arena al atardecer junto al ex asilo de ancianos',
		ancho: 4032,
	},
	fader: {
		...CULTURA,
		carpeta: '2/2e',
		archivo: 'Casa Fader, Concepción de Yaguareté Corá, Corrientes.jpg',
		alt: 'Columnas gastadas de la Casa Fader, con un perro en la vereda',
		ancho: 3264,
	},
	chipa: {
		autor: 'Horacio Cambeiro',
		licencia: 'CC BY-SA 3.0',
		carpeta: '5/52',
		archivo: 'Chipas de almidón de mandioca y queso servidas en un plato.jpg',
		alt: 'Chipás de almidón de mandioca y queso en un plato con flores',
		ancho: 4000,
	},
	ciervo: {
		autor: 'Beatriz Violeta Calderon',
		licencia: 'CC BY-SA 3.0',
		carpeta: 'c/cf',
		archivo: '092 Ciervo de los Pantanos, "Esteros del Iberá", Corrientes, Argentina.JPG',
		alt: 'Ciervo de los pantanos entre los pastos altos del Iberá',
		ancho: 4608,
	},
	carpincho: {
		autor: 'Beatriz Violeta Calderon',
		licencia: 'CC BY-SA 3.0',
		carpeta: '8/8a',
		archivo: '132 Carpincho tomando sol en "Esteros del Iberá" Corrientes Argentina.JPG',
		alt: 'Carpincho tomando sol en el Iberá',
		ancho: 4608,
	},
	tormenta: {
		autor: 'Phillip Capper',
		licencia: 'CC BY 2.0',
		carpeta: '0/0d',
		archivo: 'Esteros Del Ibera, Corrientes, Argentina, 2nd. Jan 2011 - Flickr - PhillipC (1).jpg',
		alt: 'Nubes encendidas por el atardecer sobre una laguna del Iberá',
		ancho: 2855,
	},
});

export type FotoId = keyof typeof FOTOS;
export const FOTO_IDS = Object.keys(FOTOS) as [FotoId, ...FotoId[]];

// Commons solo genera estos anchos; cualquier otro lo rechaza.
const ANCHOS = [500, 960, 1280, 1920];

const codificar = (archivo: string) =>
	encodeURIComponent(archivo.replaceAll(' ', '_')).replace(
		/[()]/g,
		(c) => `%${c.charCodeAt(0).toString(16)}`
	);

export function urlFoto(id: FotoId, ancho: number): string {
	const { carpeta, archivo } = FOTOS[id];
	const nombre = codificar(archivo);
	return `https://thumb.wikimedia.org/wikipedia/commons/thumb/${carpeta}/${nombre}/${ancho}px-${nombre}`;
}

// El navegador elige de esta lista el tamaño justo para cada pantalla.
export function srcsetFoto(id: FotoId): string {
	return ANCHOS.filter((ancho) => ancho < FOTOS[id].ancho)
		.map((ancho) => `${urlFoto(id, ancho)} ${ancho}w`)
		.join(', ');
}

export const paginaFoto = (id: FotoId) =>
	`https://commons.wikimedia.org/wiki/File:${codificar(FOTOS[id].archivo)}`;

export const urlLicencia = (id: FotoId) => LICENCIAS[FOTOS[id].licencia];
