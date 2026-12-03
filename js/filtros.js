// Lógica pura: recibe datos y devuelve resultados, sin tocar la página.

export function contarPorSala(inventos, idSala) {
  return inventos.filter((invento) => invento.sala === idSala).length;
}
