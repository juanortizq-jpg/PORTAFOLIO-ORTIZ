// 1. Abrir y cerrar la navegación móvil.
const botonMenu = document.querySelector('.menu');
const navegacion = document.querySelector('#navegacion');
function cerrarMenu() {
  navegacion.classList.remove('abierto');
  botonMenu.setAttribute('aria-expanded', 'false');
  botonMenu.setAttribute('aria-label', 'Abrir menú');
}
botonMenu.addEventListener('click', () => {
  const abierto = navegacion.classList.toggle('abierto');
  botonMenu.setAttribute('aria-expanded', String(abierto));
  botonMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
});
navegacion.querySelectorAll('a').forEach(enlace => enlace.addEventListener('click', cerrarMenu));
document.addEventListener('keydown', evento => { if (evento.key === 'Escape') cerrarMenu(); });

// 2. Resaltar la sección visible en el menú.
const enlaces = navegacion.querySelectorAll('a');
const observador = new IntersectionObserver(entradas => {
  entradas.forEach(entrada => {
    if (!entrada.isIntersecting) return;
    enlaces.forEach(enlace => {
      const activo = enlace.hash === '#' + entrada.target.id;
      enlace.classList.toggle('activo', activo);
      if (activo) enlace.setAttribute('aria-current', 'location');
      else enlace.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-15% 0px -60% 0px', threshold: 0 });
document.querySelectorAll('main > section').forEach(seccion => observador.observe(seccion));

// 3. Filtrar las imágenes de la galería por categoría.
const filtros = document.querySelectorAll('[data-filtro]');
const obras = document.querySelectorAll('.obra');
filtros.forEach(boton => boton.addEventListener('click', () => {
  filtros.forEach(filtro => {
    filtro.classList.toggle('seleccionado', filtro === boton);
    filtro.setAttribute('aria-pressed', String(filtro === boton));
  });
  obras.forEach(obra => {
    obra.hidden = boton.dataset.filtro !== 'todos' && obra.dataset.categoria !== boton.dataset.filtro;
  });
}));

// 4. Ampliar imágenes con un diálogo accesible. Escape lo cierra.
const visor = document.querySelector('#visor');
obras.forEach(obra => obra.addEventListener('click', () => {
  const imagen = obra.querySelector('img');
  document.querySelector('#imagen-visor').src = imagen.src;
  document.querySelector('#imagen-visor').alt = imagen.alt;
  document.querySelector('#titulo-visor').textContent = obra.dataset.titulo;
  visor.showModal();
}));
document.querySelector('#cerrar-visor').addEventListener('click', () => visor.close());
visor.addEventListener('click', evento => {
  const caja = visor.getBoundingClientRect();
  if (evento.clientX < caja.left || evento.clientX > caja.right || evento.clientY < caja.top || evento.clientY > caja.bottom) {
    visor.close();
  }
});

// 5. Validar el formulario (versión demostrativa sin backend).
const formulario = document.querySelector('#formulario');
formulario.addEventListener('submit', evento => {
  evento.preventDefault();
  const nombre = document.querySelector('#nombre');
  const mensaje = document.querySelector('#mensaje');
  nombre.value = nombre.value.trim();
  mensaje.value = mensaje.value.trim();
  if (!formulario.reportValidity()) return;
  document.querySelector('#estado').textContent = `¡Gracias, ${nombre.value}! Tu mensaje pasó la validación correctamente (modo demostración).`;
});
formulario.addEventListener('input', () => { document.querySelector('#estado').textContent = ''; });
document.querySelector('#anio').textContent = new Date().getFullYear();
