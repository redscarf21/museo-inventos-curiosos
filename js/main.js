import { inventos } from './data/inventos.js';
import { salas } from './data/salas.js';
import { visita } from './data/visita.js';
import { mostrarColeccion, mostrarSalas, mostrarVisita } from './render.js';

// Menú móvil. Sin JavaScript, el botón sigue oculto y los enlaces se ven.
const boton = document.querySelector('.menu-boton');
const menu = document.querySelector('#menu');
const pantallaAncha = window.matchMedia('(min-width: 768px)');

function estaAbierto() {
  return boton.getAttribute('aria-expanded') === 'true';
}

function cambiarMenu(abierto) {
  boton.setAttribute('aria-expanded', String(abierto));
}

boton.hidden = false;

boton.addEventListener('click', () => cambiarMenu(!estaAbierto()));

menu.addEventListener('click', (evento) => {
  if (evento.target.closest('a')) {
    cambiarMenu(false);
  }
});

document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && estaAbierto()) {
    cambiarMenu(false);
    boton.focus();
  }
});

// Evita que el menú reaparezca abierto al volver a una pantalla pequeña
pantallaAncha.addEventListener('change', () => cambiarMenu(false));

// Contenido generado desde los datos
mostrarSalas(document.querySelector('#lista-salas'), salas, inventos);
mostrarColeccion(document.querySelector('#lista-inventos'), inventos, salas);
mostrarVisita(
  document.querySelector('#horarios'),
  document.querySelector('#tarifas'),
  document.querySelector('#direccion'),
  visita,
);
