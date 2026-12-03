// Ficha de detalle. Se usa un solo <dialog> para todos los inventos.
import { crearImagen } from './render.js';

function crearDato(nombre, valor) {
  const termino = document.createElement('dt');
  termino.textContent = nombre;
  const descripcion = document.createElement('dd');
  descripcion.textContent = valor;
  return [termino, descripcion];
}

// Recibe el <dialog> y devuelve la función que lo abre.
export function prepararDetalle(dialogo, salas) {
  const titulo = dialogo.querySelector('h2');
  const contenido = dialogo.querySelector('.detalle-contenido');
  let origen = null;

  dialogo.querySelector('.detalle-cerrar').addEventListener('click', () => dialogo.close());

  // "close" ocurre tanto con el botón como con Escape, pero puede llegar tarde:
  // si ya se abrió otra ficha, no hay que tocar nada.
  dialogo.addEventListener('close', () => {
    if (dialogo.open) {
      return;
    }
    if (origen && origen.isConnected) {
      origen.focus();
    }
    origen = null;
  });

  return function abrirDetalle(invento, boton) {
    const sala = salas.find((opcion) => opcion.id === invento.sala);
    const datos = document.createElement('dl');
    datos.append(
      ...crearDato('Inventor', invento.inventor),
      ...crearDato('Año', String(invento.anio)),
      ...crearDato('Época', invento.epoca),
      ...crearDato('Sala', sala ? sala.nombre : 'Sin sala'),
    );
    const historia = document.createElement('p');
    historia.textContent = invento.historia;

    titulo.textContent = invento.nombre;
    contenido.replaceChildren(crearImagen(invento), datos, historia);
    origen = boton;
    dialogo.showModal();
    dialogo.scrollTop = 0;
  };
}
