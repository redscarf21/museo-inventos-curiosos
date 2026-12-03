// Genera el contenido de la página a partir de los datos.
import { contarPorSala } from './filtros.js';

const MARCADOR = 'assets/img/marcador.svg';

// textContent escribe el texto tal cual: un "<" no se convierte en HTML.
function crear(etiqueta, texto, clase) {
  const elemento = document.createElement(etiqueta);
  if (texto !== undefined) {
    elemento.textContent = texto;
  }
  if (clase) {
    elemento.className = clase;
  }
  return elemento;
}

export function formatearPrecio(precio) {
  return precio === 0 ? 'Gratis' : `S/ ${precio.toFixed(2)}`;
}

export function textoConteo(total) {
  return total === 1 ? '1 invento' : `${total} inventos`;
}

export function crearImagen(invento) {
  const imagen = document.createElement('img');
  imagen.width = 200;
  imagen.height = 150;
  if (invento.imagen) {
    imagen.alt = invento.imagenAlt;
    imagen.addEventListener('error', () => {
      imagen.alt = '';
      imagen.src = MARCADOR;
    }, { once: true });
    imagen.src = invento.imagen;
  } else {
    imagen.alt = '';
    imagen.src = MARCADOR;
  }
  return imagen;
}

export function mostrarSalas(contenedor, salas, inventos) {
  const ordenadas = [...salas].sort((a, b) => a.orden - b.orden);
  const tarjetas = ordenadas.map((sala) => {
    const tarjeta = crear('li', undefined, 'tarjeta');
    const total = contarPorSala(inventos, sala.id);
    tarjeta.append(
      crear('h3', sala.nombre),
      crear('p', sala.descripcion),
      crear('p', textoConteo(total), 'dato'),
    );
    return tarjeta;
  });
  contenedor.replaceChildren(...tarjetas);
}

export function mostrarColeccion(contenedor, inventos, salas) {
  const tarjetas = inventos.map((invento) => {
    const tarjeta = crear('li', undefined, 'tarjeta');
    const sala = salas.find((opcion) => opcion.id === invento.sala);
    tarjeta.append(
      crearImagen(invento),
      crear('h3', invento.nombre),
      crear('p', `${invento.epoca} · ${sala ? sala.nombre : 'Sin sala'}`, 'dato'),
      crear('p', invento.descripcion),
    );
    return tarjeta;
  });
  contenedor.replaceChildren(...tarjetas);
}

function crearFila(encabezado, ...celdas) {
  const fila = document.createElement('tr');
  const titulo = crear('th', encabezado);
  titulo.scope = 'row';
  fila.append(titulo, ...celdas.map((celda) => crear('td', celda)));
  return fila;
}

export function mostrarVisita(cuerpoHorarios, cuerpoTarifas, direccion, visita) {
  cuerpoHorarios.replaceChildren(...visita.horarios.map((horario) => crearFila(
    horario.dia,
    horario.cerrado ? 'Cerrado' : `${horario.abre} a ${horario.cierra}`,
  )));
  cuerpoTarifas.replaceChildren(...visita.tarifas.map((tarifa) => crearFila(
    tarifa.tipo,
    formatearPrecio(tarifa.precio),
    tarifa.nota,
  )));
  direccion.textContent = visita.direccion;
}
