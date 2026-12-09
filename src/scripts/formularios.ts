// Envío de formularios a /api/contacto.php (PHP en el hosting de la clínica).
// En la copia de GitHub Pages no hay PHP: se muestra el aviso con el teléfono.
const TEL = '956 51 32 54';

export function activarFormulario(form: HTMLFormElement) {
  const estado = form.querySelector<HTMLElement>('[data-form-estado]');
  const boton = form.querySelector<HTMLButtonElement>('button[type=submit]');
  const pintar = (ok: boolean, texto: string) => {
    if (!estado) return;
    estado.textContent = texto;
    estado.classList.remove('hidden', 'bg-card', 'bg-red-50', 'text-red-800', 'text-deep');
    estado.classList.add(...(ok ? ['bg-card', 'text-deep'] : ['bg-red-50', 'text-red-800']));
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    boton?.setAttribute('disabled', '');
    try {
      const base = (document.documentElement.dataset.base || '/').replace(/\/?$/, '/');
      const r = await fetch(base + 'api/contacto.php', { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      const j = r.ok ? await r.json().catch(() => null) : null;
      if (j?.ok) {
        form.reset();
        pintar(true, j.mensaje || 'Mensaje enviado. Te contestaremos lo antes posible.');
      } else {
        pintar(false, j?.error || `No se ha podido enviar. Llámanos al ${TEL} y te atendemos.`);
      }
    } catch {
      pintar(false, `No se ha podido enviar. Llámanos al ${TEL} y te atendemos.`);
    } finally {
      boton?.removeAttribute('disabled');
    }
  });
}
