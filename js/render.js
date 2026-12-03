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

export function textoContador(visibles, total) {
  return `Mostrando ${visibles} de ${total} inventos`;
}

// Conserva la primera opción ("Todas") y agrega las demás.
export function llenarOpciones(selector, opciones) {
  selector.append(...opciones.map(({ valor, texto }) => new Option(texto, valor)));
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

export function mostrarSalas(contenedor, salas, inventos, alElegir = () => {}) {
  const ordenadas = [...salas].sort((a, b) => a.orden - b.orden);
  const tarjetas = ordenadas.map((sala) => {
    const tarjeta = crear('li', undefined, 'tarjeta');
    const total = contarPorSala(inventos, sala.id);
    const titulo = crear('h3', sala.nombre);
    titulo.id = `sala-${sala.id}`;
    const boton = crear('button', 'Ver inventos de esta sala', 'boton');
    boton.type = 'button';
    boton.setAttribute('aria-describedby', titulo.id);
    boton.addEventListener('click', () => alElegir(sala.id));
    tarjeta.append(
      titulo,
      crear('p', sala.descripcion),
      crear('p', textoConteo(total), 'dato'),
      boton,
    );
    return tarjeta;
  });
  contenedor.replaceChildren(...tarjetas);
}

export function mostrarColeccion(contenedor, inventos, salas, alAbrir = () => {}) {
  const tarjetas = inventos.map((invento) => {
    const tarjeta = crear('li', undefined, 'tarjeta');
    const sala = salas.find((opcion) => opcion.id === invento.sala);
    const titulo = document.createElement('h3');
    const boton = crear('button', invento.nombre, 'tarjeta-boton');
    boton.type = 'button';
    boton.setAttribute('aria-haspopup', 'dialog');
    boton.addEventListener('click', () => alAbrir(invento, boton));
    titulo.append(boton);
    tarjeta.append(
      crearImagen(invento),
      titulo,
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
