import type { ImageMetadata } from 'astro';
import cofre from './assets/sorteo.webp';
import anuncio from './assets/novedades.webp';
import clanes from './assets/eventos.webp';

export const portadaNota: Record<string, ImageMetadata> = {
  'primera-temporada-skyblock': clanes,
  'recompensas-y-fronteras': cofre,
  'mejoras-survival-15-noviembre': anuncio,
  'survival-26-3': clanes,
};

import { getCollection } from 'astro:content';

export const fecha = new Intl.DateTimeFormat('es', { dateStyle: 'long', timeZone: 'UTC' });

export const iconos: Record<string, string> = {
  Actualización: 'pico', Evento: 'corona', Aviso: 'antorcha', Mundo: 'bloque', Economía: 'esmeralda', PvP: 'espada',
};

export async function novedadesPublicadas() {
  const lista = await getCollection('novedades', ({ data }) => !data.borrador);
  return lista.sort((a, b) => +b.data.fecha - +a.data.fecha);
}

// Cada línea de lista del texto cuenta como un cambio; una novedad sin lista cuenta como uno.
export const cambios = (cuerpo = '') => Math.max(1, cuerpo.split('\n').filter((l) => /^\s*[-*]\s/.test(l)).length);
