import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod'; // En Astro 7 el helper `z` se importa desde acá (astro:content lo dejó deprecado).
import { glob } from 'astro/loaders';
import { FOTO_IDS } from './lib/fotos';

// Colección "museos": a pesar del nombre, hoy guarda TODOS los lugares del
// sitio (museos, gastronomía, alojamientos, puntos de interés), diferenciados
// por el campo `categoria`. Queda pendiente renombrar la carpeta/colección
// a algo más genérico como "lugares" (ver DOCUMENTACION.md).
const museos = defineCollection({
	// El loader "glob" le dice a Astro que lea cada archivo .md dentro de
	// src/content/museos/ como una entrada de esta colección.
	loader: glob({ pattern: '**/*.md', base: './src/content/museos' }),

	// El schema valida, con Zod, que cada .md tenga estos campos con el tipo
	// correcto. Si un archivo no cumple, el build falla con un error claro
	// en vez de romper silenciosamente en producción.
	schema: z.object({
		nombre: z.string(),
		// enum: la categoría tiene que ser EXACTAMENTE uno de estos valores.
		// Agregar una categoría nueva implica sumarla acá y también a
		// CATEGORIAS en src/lib/categorias.ts (son dos listas separadas que
		// hay que mantener sincronizadas a mano).
		categoria: z.enum(['museo', 'gastronomia', 'alojamiento', 'punto_interes']),
		descripcion: z.string(),
		horario: z.string(),
		// Ambos opcionales: pensados para atractivos turísticos (museos,
		// gastronomía, alojamientos), pero varios "puntos de interés" son
		// infraestructura de servicio (hospital, comisaría, banco...) sin un
		// rating real de Google que tenga sentido mostrar.
		rating: z.number().optional(),
		resenas: z.number().optional(),
		lat: z.number(),
		lng: z.number(),
		foto: z.enum(FOTO_IDS).optional(), // clave de src/lib/fotos.ts; sin foto se muestra un dibujo
		direccion: z.string().optional(),
		entrada: z.string().optional(), // ej: "Libre y gratuita"
		fuente: z.url().optional(), // link a la fuente del dato, para citar de dónde sale
	}),
});

// Colección "recorridos": cada .md es un paseo sugerido. No repite los datos
// de los lugares, solo guarda qué paradas tiene y en qué orden: `reference`
// apunta al nombre del archivo en src/content/museos/ (sin el .md).
const recorridos = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/recorridos' }),
	schema: z.object({
		titulo: z.string(),
		foto: z.enum(FOTO_IDS),
		resumen: z.string(),
		modo: z.enum(['walking', 'driving']), // cómo conviene hacerlo
		orden: z.number(),
		consejo: z.string(),
		// Máximo 5: es lo que admite el link de ruta de Google Maps en celular.
		paradas: z
			.array(z.object({ lugar: reference('museos'), nota: z.string() }))
			.min(2)
			.max(5),
	}),
});

// Registra la colección con el nombre "museos" para que el resto del sitio
// pueda pedirla con getCollection('museos').
export const collections = { museos, recorridos };
