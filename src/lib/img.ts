import type { ImageMetadata } from 'astro';

const archivos = import.meta.glob<{ default: ImageMetadata }>('/src/assets/img/*.{webp,jpg,jpeg,png}', { eager: true });

/** Devuelve la imagen de src/assets/img por su nombre de archivo (p. ej. "fachada.webp"). */
export function img(nombre: string): ImageMetadata {
  const m = archivos[`/src/assets/img/${nombre}`];
  if (!m) throw new Error(`Falta la imagen src/assets/img/${nombre} (ejecuta «npm run imagenes»)`);
  return m.default;
}
