// Copia los textos legales de la web en WordPress a src/content/legal/*.html (solo si siguen pendientes).
import { readFile, writeFile } from 'node:fs/promises';
import { parse } from 'node-html-parser';

const PAGINAS = ['aviso-legal', 'politica-de-privacidad', 'politica-de-cookies'];
const limpiar = (html) => html
  .replace(/\s(style|class|id|data-[\w-]+)="[^"]*"/g, '')
  .replace(/<\/?(span|div)[^>]*>/g, '')
  .replace(/&nbsp;/g, ' ')
  .replace(/\s+/g, ' ')
  .replace(/https?:\/\/clinicafisioatencia\.com\//g, '/')
  .trim();

let fallos = 0;
for (const slug of PAGINAS) {
  const destino = new URL(`../src/content/legal/${slug}.html`, import.meta.url);
  const actual = await readFile(destino, 'utf8').catch(() => '');
  if (actual && !actual.includes('[PENDIENTE]')) continue;
  const r = await fetch(`https://clinicafisioatencia.com/${slug}/`);
  if (!r.ok) { console.log('No se pudo leer', slug, r.status); fallos++; continue; }
  const doc = parse(await r.text());
  const raiz = doc.querySelector('[data-elementor-type="wp-page"]') || doc.querySelector('main');
  const partes = raiz.querySelectorAll('.elementor-widget-text-editor .elementor-widget-container, .elementor-widget-heading .elementor-heading-title')
    .map((e) => e.classNames.includes('elementor-heading-title') ? `<h2>${e.innerHTML}</h2>` : e.innerHTML)
    .filter((h, i) => !(i === 0 && /^<h2>/.test(h))); // el H1 lo pone la plantilla
  const html = limpiar(partes.join('\n')).replace(/<h1>/g, '<h2>').replace(/<\/h1>/g, '</h2>');
  await writeFile(destino, html + '\n');
  console.log('Texto legal copiado:', slug, html.length, 'caracteres');
}
if (fallos) process.exitCode = 1;
