// Lógica pura: recibe datos y devuelve resultados, sin tocar la página.

// Un filtro vacío acepta todo. Con los dos activos se deben cumplir ambos.
export function filtrarInventos(inventos, { epoca = '', sala = '' } = {}) {
  return inventos.filter((invento) => (
    (epoca === '' || invento.epoca === epoca) && (sala === '' || invento.sala === sala)
  ));
}

export function contarPorSala(inventos, idSala) {
  return inventos.filter((invento) => invento.sala === idSala).length;
}
