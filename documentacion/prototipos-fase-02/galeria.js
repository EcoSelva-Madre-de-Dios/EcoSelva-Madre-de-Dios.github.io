/* Recursos del repositorio, sin inicializar el trabajador de servicio. */
window.ecoResourceURL = ruta => new URL(ruta, new URL('/', location.href)).href;

document.addEventListener('DOMContentLoaded', () => {
  const inicio = document.querySelector('.marca');
  const buscador = document.querySelector('.eco-search-trigger');
  const cabecera = document.querySelector('.cabecera');
  const controlMenu = cabecera.querySelector('#menu');
  const aviso = document.querySelector('#piloto');
  const detalles = aviso.querySelector('details');
  const resumen = detalles.querySelector('summary');
  const cerrar = aviso.querySelector('.cerrar-aviso');
  const volver = document.querySelector('#reabrir-aviso');
  const clave = 'ecoselva-galeria-fase-02-aviso';
  let reabierto = false;

  document.body.classList.add('galeria-activa');
  document.addEventListener('focusin', event => {
    if (cabecera.contains(event.target) || event.target.closest('.eco-search-dialog')) return;
    cabecera.querySelectorAll('.menu-temas details[open]').forEach(item => { item.open = false; });
    if (controlMenu.checked) {
      controlMenu.checked = false;
      controlMenu.dispatchEvent(new Event('change'));
    }
  });

  buscador.hidden = false;
  cerrar.hidden = false;
  volver.hidden = false;
  try {
    aviso.hidden = localStorage.getItem(clave) === 'cerrado';
  } catch {
    /* El aviso sigue disponible si el almacenamiento está bloqueado. */
  }

  cerrar.addEventListener('click', () => {
    aviso.hidden = true;
    detalles.open = false;
    try { localStorage.setItem(clave, 'cerrado'); } catch { /* Cierre para esta visita. */ }
    (reabierto ? volver : inicio).focus();
    reabierto = false;
  });

  volver.addEventListener('click', () => {
    reabierto = true;
    aviso.hidden = false;
    detalles.open = true;
    resumen.focus();
  });

  const actividad = document.querySelector('#observacion');
  const respuesta = actividad.querySelector('output');
  actividad.addEventListener('submit', event => {
    event.preventDefault();
    const acierto = new FormData(actividad).get('ambiente') === 'rio';
    respuesta.dataset.estado = acierto ? 'exito' : 'error';
    respuesta.textContent = acierto
      ? 'Correcto. Es un río; el bosque crece en sus orillas.'
      : 'Inténtalo de nuevo. Observa qué ocupa la parte inferior de la fotografía.';
  });
  actividad.addEventListener('reset', () => {
    respuesta.textContent = '';
    delete respuesta.dataset.estado;
  });

  const cartografia = document.querySelector('#controles-mapa');
  const mapa = cartografia.querySelector('img');
  const escala = cartografia.querySelector('output');
  const menos = cartografia.querySelector('[data-zoom="menos"]');
  const mas = cartografia.querySelector('[data-zoom="mas"]');
  const niveles = [1, 1.25, 1.5, 2];
  let nivel = 0;
  const actualizar = siguiente => {
    nivel = Math.min(Math.max(0, siguiente), niveles.length - 1);
    mapa.style.inlineSize = niveles[nivel] * 100 + '%';
    escala.value = 'Zoom ' + niveles[nivel] * 100 + ' %';
    menos.setAttribute('aria-disabled', String(nivel === 0));
    mas.setAttribute('aria-disabled', String(nivel === niveles.length - 1));
  };
  menos.addEventListener('click', () => actualizar(nivel - 1));
  mas.addEventListener('click', () => actualizar(nivel + 1));
  cartografia.querySelector('[data-zoom="restablecer"]').addEventListener('click', () => actualizar(0));
  actualizar(0);
  document.querySelectorAll('[data-requiere-js]').forEach(elemento => { elemento.hidden = false; });
});
