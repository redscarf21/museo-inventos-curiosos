import { epocas, inventos } from './data/inventos.js';
import { salas } from './data/salas.js';
import { visita } from './data/visita.js';
import { prepararDetalle } from './detalle.js';
import { filtrarInventos } from './filtros.js';
import {
  llenarOpciones, mostrarColeccion, mostrarSalas, mostrarVisita, textoContador,
} from './render.js';

// Menú móvil. Sin JavaScript, el botón sigue oculto y los enlaces se ven.
const boton = document.querySelector('.menu-boton');
const menu = document.querySelector('#menu');
const detalle = document.querySelector('#detalle');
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
  // Con la ficha abierta, Escape solo cierra la ficha
  if (evento.key === 'Escape' && estaAbierto() && !detalle.open) {
    cambiarMenu(false);
    boton.focus();
  }
});

// Evita que el menú reaparezca abierto al volver a una pantalla pequeña
pantallaAncha.addEventListener('change', () => cambiarMenu(false));

// Ficha de detalle
const abrirDetalle = prepararDetalle(detalle, salas);

// Filtros
const filtros = document.querySelector('#filtros');
const filtroEpoca = document.querySelector('#filtro-epoca');
const filtroSala = document.querySelector('#filtro-sala');
const listaInventos = document.querySelector('#lista-inventos');
const contador = document.querySelector('#contador');
const sinResultados = document.querySelector('#sin-resultados');

function actualizarColeccion() {
  const visibles = filtrarInventos(inventos, { epoca: filtroEpoca.value, sala: filtroSala.value });
  mostrarColeccion(listaInventos, visibles, salas, abrirDetalle);
  contador.textContent = textoContador(visibles.length, inventos.length);
  sinResultados.hidden = visibles.length > 0;
}

function limpiarFiltros() {
  filtroEpoca.value = '';
  filtroSala.value = '';
  actualizarColeccion();
}

function verSala(idSala) {
  filtroEpoca.value = '';
  filtroSala.value = idSala;
  actualizarColeccion();
  document.querySelector('#titulo-coleccion').focus({ preventScroll: true });
  document.querySelector('#coleccion').scrollIntoView();
}

llenarOpciones(filtroEpoca, epocas.map(({ nombre }) => ({ valor: nombre, texto: nombre })));
llenarOpciones(filtroSala, salas.map(({ id, nombre }) => ({ valor: id, texto: nombre })));
filtros.hidden = false;
filtroEpoca.addEventListener('change', actualizarColeccion);
filtroSala.addEventListener('change', actualizarColeccion);
document.querySelector('#limpiar').addEventListener('click', limpiarFiltros);

// Este botón desaparece al usarlo, así que el foco pasa al primer filtro
document.querySelector('#limpiar-vacio').addEventListener('click', () => {
  limpiarFiltros();
  filtroEpoca.focus();
});

// Contenido generado desde los datos
actualizarColeccion();
mostrarSalas(document.querySelector('#lista-salas'), salas, inventos, verSala);
mostrarVisita(
  document.querySelector('#horarios'),
  document.querySelector('#tarifas'),
  document.querySelector('#direccion'),
  visita,
);
