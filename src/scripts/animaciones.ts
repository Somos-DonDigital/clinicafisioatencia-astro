// Animaciones con GSAP + ScrollTrigger: entradas suaves al hacer scroll, sin bloquear la carga.
// Si el sistema pide menos movimiento, no se anima nada.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
const raiz = document.documentElement;

function iniciar() {
  if (reducir) { raiz.classList.remove('js-anim'); return; }
  gsap.registerPlugin(ScrollTrigger);
  const sube = { y: 30, autoAlpha: 0, duration: 0.8, ease: 'power3.out' };
  const alEntrar = (el: Element, start = 'top 86%') => ({ trigger: el, start, once: true });

  // Portada: textos escalonados y la foto se destapa
  const hero = gsap.timeline({ defaults: { ease: 'power3.out' } });
  hero.fromTo('[data-hero]', { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.1, clearProps: 'transform' });
  document.querySelectorAll<HTMLElement>('[data-hero-img]').forEach((img) => {
    hero.fromTo(img, { clipPath: 'inset(0 0 0 100% round 16px)' }, { clipPath: 'inset(0 0 0 0% round 16px)', duration: 1.2, ease: 'power4.inOut', clearProps: 'clipPath' }, 0.15);
    hero.fromTo(img.querySelector('img'), { scale: 1.18 }, { scale: 1, duration: 1.6, clearProps: 'transform' }, 0.15);
  });
  raiz.classList.remove('js-anim');

  // Encabezados de sección (antetítulo, título y texto)
  gsap.utils.toArray<HTMLElement>('main [data-titulo]').forEach((t) => {
    gsap.from(t.children, { ...sube, stagger: 0.08, clearProps: 'transform,opacity,visibility', scrollTrigger: alEntrar(t) });
  });

  // Rejillas que entran escalonadas (servicios, equipo, ventajas, pasos, datos de contacto)
  gsap.utils.toArray<HTMLElement>('[data-escalonado]').forEach((c) => {
    gsap.from(c.children, { y: 40, autoAlpha: 0, duration: 0.7, ease: 'power3.out', stagger: { each: 0.06, grid: 'auto', from: 'start' }, clearProps: 'transform,opacity,visibility', scrollTrigger: alEntrar(c, 'top 85%') });
  });

  // Galería del espacio: cortinilla escalonada
  gsap.utils.toArray<HTMLElement>('[data-cortinilla]').forEach((g) => {
    const fotos = g.querySelectorAll('img');
    gsap.fromTo(fotos, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1, ease: 'power4.inOut', stagger: 0.1, clearProps: 'clipPath', scrollTrigger: alEntrar(g, 'top 80%') });
  });

  // Bloques de la página de servicios: la foto entra por su lado y la tarjeta sube
  gsap.utils.toArray<HTMLElement>('[data-bloque]').forEach((b) => {
    const [foto, texto] = [b.querySelector('[data-bloque-foto]'), b.querySelector('[data-bloque-texto]')];
    const izq = b.dataset.bloque === 'izq';
    const ancho = matchMedia('(min-width: 768px)').matches;
    if (foto) gsap.from(foto, { x: ancho ? (izq ? -50 : 50) : 0, y: ancho ? 0 : 30, autoAlpha: 0, duration: 0.9, ease: 'power3.out', clearProps: 'transform,opacity,visibility', scrollTrigger: alEntrar(b, 'top 82%') });
    if (texto) gsap.from(texto, { y: 36, autoAlpha: 0, duration: 0.8, delay: 0.12, ease: 'power3.out', clearProps: 'transform,opacity,visibility', scrollTrigger: alEntrar(b, 'top 82%') });
  });

  // Paneles a dos columnas (prevención, Readapt, Regenera, historia, filosofía)
  gsap.utils.toArray<HTMLElement>('[data-panel]').forEach((p) => {
    gsap.from(p, { y: 40, autoAlpha: 0, duration: 0.9, ease: 'power3.out', clearProps: 'transform,opacity,visibility', scrollTrigger: alEntrar(p, 'top 85%') });
  });

  // Fotos grandes: ligero parallax dentro de su marco
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((img) => {
    gsap.fromTo(img, { yPercent: -5, scale: 1.1 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: img.parentElement!, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // Estrellas de valoración: aparecen una a una
  gsap.utils.toArray<HTMLElement>('[data-estrellas]').forEach((e) => {
    gsap.from(e.children, { scale: 0, autoAlpha: 0, duration: 0.5, ease: 'back.out(2.5)', stagger: 0.07, clearProps: 'transform,opacity,visibility', scrollTrigger: alEntrar(e, 'top 92%') });
  });

  // Acordeón de zonas: el contenido se despliega con suavidad
  document.querySelectorAll<HTMLDetailsElement>('details[name="zonas"]').forEach((d) => {
    d.addEventListener('toggle', () => {
      if (!d.open) return;
      const cont = d.querySelector(':scope > div');
      if (cont) gsap.from(cont.children, { y: 16, autoAlpha: 0, duration: 0.5, ease: 'power2.out', stagger: 0.08, clearProps: 'transform,opacity,visibility' });
    });
  });

  // Cinta: se acelera al hacer scroll y se frena al pasar el ratón
  document.querySelectorAll<HTMLElement>('[data-cinta]').forEach((c) => {
    const pista = c.querySelector<HTMLElement>('[data-cinta-pista]');
    if (!pista) return;
    pista.style.animation = 'none';
    const tw = gsap.to(pista, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
    c.addEventListener('mouseenter', () => gsap.to(tw, { timeScale: 0.15, duration: 0.6 }));
    c.addEventListener('mouseleave', () => gsap.to(tw, { timeScale: 1, duration: 0.6 }));
    ScrollTrigger.create({ trigger: c, start: 'top bottom', end: 'bottom top', onUpdate: (st) => { tw.timeScale(1 + Math.min(5, Math.abs(st.getVelocity()) / 300)); gsap.to(tw, { timeScale: 1, duration: 1.2, overwrite: true }); } });
  });

  // Las imágenes diferidas cambian la altura de la página: recalcular al cargar
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
else iniciar();
