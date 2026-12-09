// Descarga las imágenes originales de la web en WordPress a src/assets/img/ con nombres limpios.
// Astro las optimiza (AVIF/WebP y tamaños responsive) al compilar.
// Uso: npm run imagenes   (solo hace falta una vez; las ya descargadas se saltan)
import { mkdir, writeFile, access } from 'node:fs/promises';

const WP = 'https://clinicafisioatencia.com/wp-content/uploads/';
const DEST = new URL('../src/assets/img/', import.meta.url);

// nombre limpio -> ruta en uploads (se prueba también la versión "-scaled")
const IMAGENES = {
  'logo.webp': '2023/07/logotipo_clinica_fisioterapia_ceuta_rafaelatencia.webp',
  'logo-dondigital.svg': '2023/07/Logo_DonDigital_Footer.svg',
  'favicon.webp': '2023/07/favicon.webp',
  'og.jpg': '2026/09/og-clinica-rafael-atencia.jpg',
  'fachada.webp': '2026/09/img-fachada-clinica-fisio-atencia-ceuta.webp',
  // Servicios
  'terapia-manual.webp': '2026/09/Recurso-7@2x.webp',
  'osteopatia.webp': '2026/12/osteopatia-clinica-fisioterapia-rafael-atencia-ceuta.webp',
  'induccion-miofascial.webp': '2026/09/Captura-de-pantalla-2026-07-06-a-las-10.44.09.webp',
  'ecografia.webp': '2023/07/ecografia_clinica_fisioterapia_ceuta_rafael_atencia-1.webp',
  'electrolisis-percutanea.webp': '2026/12/electrolisis-percutanea-epi-clinica-fisioatencia-ceuta.webp',
  'neuromodulacion.webp': '2026/09/Recurso-2@2x.webp',
  'puncion-seca.webp': '2023/07/servicios_clinica_fisioterapia_ceuta_rafael_atencia-group-8.webp',
  'ondas-de-choque.webp': '2026/07/Piezowave2T.webp',
  'muscle-decompression.webp': '2026/12/muscle-decompression-md3-clinica-fisioatencia-ceuta.webp',
  'laser.webp': '2023/07/servicios_clinica_fisioterapia_ceuta_rafael_atencia-group-3.webp',
  'sis.webp': '2023/07/servicios_clinica_fisioterapia_ceuta_rafael_atencia-group-5.webp',
  'diatermia.webp': '2026/09/Recurso-3@2x.webp',
  'winback.webp': '2026/09/Recurso-4@2x.webp',
  'tdcs.webp': '2023/08/TDCS_Clinica_Fisioterapia_Rafael_Atencia-1.webp',
  'servicios-medicos.webp': '2026/09/Recurso-5@2x.webp',
  'readapt-tarjeta.webp': '2023/07/servicios_clinica_fisioterapia_ceuta_rafael_atencia-group-11.webp',
  'regenera-tarjeta.webp': '2026/09/Recurso-6@2x.webp',
  'readapt-logo.webp': '2026/09/Recurso-9@2x.webp',
  'regenera-foto.webp': '2026/09/Recurso-10@2x.webp',
  'regenera-logo.webp': '2026/09/Recurso-11@2x.webp',
  // Espacio
  'espacio-gimnasio.webp': '2023/07/clinica_fisioterapia_osteopatia_ceuta_rafaelatenciaca_fisioterapia_osteopatia_ceuta_rafaelatencia8.webp',
  'espacio-recepcion.webp': '2023/07/clinica_fisioterapia_osteopatia_ceuta_rafaelatenciaca_fisioterapia_osteopatia_ceuta_rafaelatencia1.webp',
  'espacio-sala-1.webp': '2023/07/clinica_fisioterapia_osteopatia_ceuta_rafaelatenciaca_fisioterapia_osteopatia_ceuta_rafaelatencia4.webp',
  'espacio-sala-2.webp': '2023/07/clinica_fisioterapia_osteopatia_ceuta_rafaelatenciaca_fisioterapia_osteopatia_ceuta_rafaelatencia3.webp',
  'espacio-despacho.webp': '2023/07/clinica_fisioterapia_osteopatia_ceuta_rafaelatenciaca_fisioterapia_osteopatia_ceuta_rafaelatencia5.webp',
  // Zonas que tratamos
  'zona-cabeza-cuello.webp': '2026/09/Recurso-8@2x.webp',
  'zona-hombro-codo-mano.webp': '2026/09/Hombro_-Codo_-mano.webp',
  'zona-espalda.webp': '2026/09/Espalda_-columna.webp',
  'zona-pelvis-cadera.webp': '2026/09/Pelvis_-Cadera.webp',
  'zona-pierna-rodilla-pie.webp': '2026/09/Pierna_-Rodilla_-Pie-1.webp',
  'zona-readaptacion.webp': '2026/09/Readaptacion-fisica.webp',
  'prevencion.webp': '2026/09/elder-woman-covid-recovery-doing-physical-exercises-with-dumbbell.webp',
  // Quiénes somos
  'filosofia.webp': '2026/09/Recurso-3@2x-1.webp',
  'equipo-rafael-atencia.webp': '2026/09/Recurso-4@2x-1.webp',
  'equipo-antonio-vallejo.webp': '2026/09/Recurso-6@2x-1.webp',
  'equipo-pablo-perez.webp': '2026/09/Recurso-7@2x-1.webp',
  'equipo-nacho-atencia.webp': '2026/09/Recurso-8@2x-1.webp',
  'equipo-antonio-pasamar.webp': '2026/09/Recurso-9@2x-1.webp',
  'equipo-javier-espinosa.webp': '2026/09/Recurso-10@2x-1.webp',
  'equipo-jorge-garcia.webp': '2026/09/Recurso-11@2x-1.webp',
  'equipo-ignacio-torres.webp': '2026/09/Recurso-12@2x.webp',
  'equipo-tamara-ortiz.webp': '2026/09/Recurso-21@2x.webp',
  'equipo-maria-conejo.webp': '2026/09/Recurso-20@2x.webp',
  'equipo-veronica-rey.webp': '2026/12/veronica-rey-auxiliar-clinica-fisioatencia-ceuta.webp',
  'equipo-isabel-ruiz.webp': '2026/12/isabel-ruiz-auxiliar-clinica-fisioatencia-ceuta.webp',
  'equipo-africa-ramirez.webp': '2026/12/africa-ramirez-auxiliar-clinica-fisioatencia-ceuta.webp',
  'equipo-ana-leon.webp': '2026/09/Recurso-18@2x.webp',
  'equipo-maria-lamorena.webp': '2026/09/Recurso-19@2x.webp',
};

const existe = (p) => access(p).then(() => true, () => false);
await mkdir(DEST, { recursive: true });
let ok = 0, fallos = [];
for (const [nombre, ruta] of Object.entries(IMAGENES)) {
  const destino = new URL(nombre, DEST);
  if (await existe(destino)) { ok++; continue; }
  const base = ruta.replace(/(\.\w+)$/, '');
  const ext = ruta.match(/\.\w+$/)[0];
  let hecho = false;
  for (const cand of [`${base}-scaled${ext}`, ruta]) {
    const r = await fetch(WP + cand);
    if (r.ok) { await writeFile(destino, Buffer.from(await r.arrayBuffer())); hecho = true; ok++; break; }
  }
  if (!hecho) fallos.push(nombre + ' <- ' + ruta);
}
console.log(`Imágenes: ${ok} correctas`);
if (fallos.length) { console.log('No encontradas:\n' + fallos.join('\n')); process.exitCode = 1; }
