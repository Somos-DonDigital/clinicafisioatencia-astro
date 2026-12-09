# clinicafisioatencia.com — Astro + Tailwind

Web estática de la Clínica de Fisioterapia Rafael Atencia (Ceuta), migrada desde WordPress/Elementor. Diseño a 1440 px con medidas `max(mínimo, Xvw)` y tipografía `clamp()`.

## Uso

```bash
npm install
npm run imagenes   # descarga las fotos de la web en WordPress a src/assets/img (una sola vez)
npm run dev        # http://localhost:4321
npm run build      # genera dist/
```

## Despliegue

- **GitHub Pages (pruebas):** cada push a `main` publica una copia con `noindex` en `https://somos-dondigital.github.io/clinicafisioatencia-astro/`. Ahí los formularios no envían (no hay PHP) y muestran el teléfono.
- **Producción (hosting de la clínica):** `npm run build` y subir todo `dist/` a `public_html/`, incluido `.htaccess` y `api/contacto.php`. Las URLs son las mismas que en WordPress.
  - Crear o autorizar el remitente `web@clinicafisioatencia.com` (o cambiar `REMITENTE` en `public/api/contacto.php`) y revisar el SPF.
  - En Search Console, enviar `https://clinicafisioatencia.com/sitemap-index.xml`.

## Dónde se cambia cada cosa

- `src/data/sitio.ts`: datos de la clínica, horario, servicios (textos, fotos y orden), zonas, pasos, ventajas y equipo.
- `src/content/legal/*.html`: aviso legal, privacidad y cookies.
- `public/api/contacto.php`: formularios de cita, trabaja con nosotros (con CV) y sugerencias → contacto@clinicafisioatencia.com.
- Opiniones de Google: widget de Trustindex (`EMPRESA.trustindex`).

## Cambios respecto a la web de WordPress (auditoría SEO)

- Botones «Pide tu cita» → formulario de cita propio (antes no hacían nada).
- Títulos y descripciones nuevos, texto alternativo en todas las fotos, datos estructurados `MedicalClinic` con dirección, horario (L–V 8:00–21:00) y servicios.
- Enlaces del pie y tarjetas de inicio → su bloque en /servicios/.
- Erratas: «Neurocirugía», «terapéutica», «Whiplash», «De Quervain», etc.
- Páginas legales con `noindex`.

## Pendiente de confirmar con el cliente

- Texto de la tarjeta «Experiencia clínica» (en WordPress repetía el de «Equipo multidisciplinar»).
- Facebook de Readapt Sport y Regenera-T (en WordPress apuntaban a facebook.com sin página): de momento solo se enlaza Instagram.
- Derechos de la foto de Electrólisis Percutánea (la versión grande procede de otra web).
