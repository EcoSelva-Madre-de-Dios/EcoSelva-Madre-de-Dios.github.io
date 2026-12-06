/* Mantiene la preferencia de cierre ya establecida en el portal. */
document.addEventListener('DOMContentLoaded', () => {
  const notice = document.querySelector('.eco-pilot-notice');
  if (!notice) return;
  const details = notice.querySelector('details');
  const summary = details.querySelector('summary');
  const close = notice.querySelector('.eco-pilot-close');
  const opener = document.querySelector('.eco-pilot-reopen');
  const key = 'ecoselva-aviso-piloto-v1';
  let origin = null;
  close.hidden = false;

  try {
    notice.hidden = localStorage.getItem(key) === 'entendido';
  } catch {
    /* La lectura sigue disponible si el almacenamiento está bloqueado. */
  }
  if (notice.hidden && location.hash) {
    requestAnimationFrame(() => {
      let id;
      try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
      if (id === summary.id) {
        notice.hidden = false;
        details.open = true;
        summary.scrollIntoView();
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
      }
    });
  }

  close.addEventListener('click', () => {
    notice.hidden = true;
    details.open = false;
    try { localStorage.setItem(key, 'entendido'); } catch { /* Cierre de esta visita. */ }
    (origin || document.querySelector('.menu .logo'))?.focus();
    origin = null;
  });
  opener?.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    origin = opener;
    notice.hidden = false;
    details.open = true;
    summary.focus();
  });
});
