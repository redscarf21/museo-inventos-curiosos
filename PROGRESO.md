# Progreso

## Hecho

- 2026-12-02: carpetas y archivos base creados en local.
- 2026-12-03: repositorio público vacío creado en GitHub y vinculado a esta carpeta, rama `main`. Lectura del remoto comprobada.
- 2026-12-03: firma y correo noreply configurados y verificados en este repositorio.
- 2026-12-03: fase 0 terminada. Primer commit subido a `main` y rama `feature/estructura` creada en local.
- 2026-12-03: `index.html` con la estructura y los textos aprobados; estructura y enlaces revisados en el navegador.
- 2026-12-03: fase 1 terminada. Pull Request 1 fusionado en `main`.
- 2026-12-03: diseño responsive y menú móvil, probados en el navegador integrado a 320, 390, 768 y 1280 px.
- 2026-12-03: fase 2 terminada. Pull Request 2 fusionado en `main`.
- 2026-12-03: datos del museo, 5 SVG propios y `tests/tests.html`. Ejecución en el navegador integrado: 22 pasan, 0 fallan.
- 2026-12-03: fase 3 terminada. Pull Request 3 fusionado en `main`.
- 2026-12-03: salas, colección y visita generadas desde los datos. Pruebas en el navegador integrado: 31 pasan, 0 fallan.
- 2026-12-03: fase 4 terminada. Pull Request 4 fusionado en `main`.
- 2026-12-03: filtros combinables, contador y mensaje sin resultados. Pruebas en el navegador integrado: 40 pasan, 0 fallan.
- 2026-12-03: fase 5 terminada. Pull Request 5 fusionado en `main`.
- 2026-12-03: ficha de detalle con `<dialog>`. Pruebas en el navegador integrado: 44 pasan, 0 fallan.
- 2026-12-03: fase 6 terminada. Pull Request 6 fusionado en `main`.
- 2026-12-03: revisión de accesibilidad y teclado. Se corrigió un foco invisible y el desborde de las tablas con texto al 200 %.
- 2026-12-03: fase 7 terminada. Pull Request 7 fusionado en `main`.
- 2026-12-03: GitHub Pages activo. Sitio revisado en el navegador integrado a 390 px: archivos iguales a `main`, filtros, fichas y menú. Pruebas publicadas: 44 pasan, 0 fallan.
- 2026-12-03: Pull Request 8 fusionado en `main` y publicado. La persona dueña probó el sitio en su teléfono y lo vio bien; pidió tarjetas o imágenes más pequeñas.
- 2026-12-03: tarjetas compactas por debajo de 559 px. Comparado con y sin el cambio de 560 a 1920 px: sin diferencias. Pruebas locales: 44 pasan, 0 fallan.
- 2026-12-03: la persona dueña abrió las pruebas: 44 pasan, 0 fallan.
- 2026-12-03: fase 8 terminada. Pull Request 9 fusionado en `main` y publicado.
- 2026-12-03: README completo y cinco capturas. Enlaces comprobados e instrucciones para agregar un invento y una sala seguidas en una copia. Pruebas locales: 44 pasan, 0 fallan.
- 2026-12-03: fase 9 terminada. Pull Request 10 fusionado en `main` y etiqueta `v1.0.0` publicada en `7572aca`.

## Pendiente

- Ver el ajuste para teléfono en un teléfono real.
- Probar con un lector de pantalla y otro navegador.

## Decisiones

- 2026-12-02: trabajar un proyecto a la vez, para terminarlo y entenderlo antes de pasar al siguiente.
- 2026-12-02: firmar los commits como Ariel Juárez y publicar en la cuenta redscarf21.
- 2026-12-03: hacer el primer commit directo en `main`, porque el repositorio estaba vacío y un Pull Request necesita una rama base. El resto pasa por ramas.
- 2026-12-03: no hacer el diagnóstico inicial; las explicaciones parten de lo básico.
- 2026-12-03: no usar desplazamiento suave. Falló en una prueba, no se confirmó la causa y el proyecto no lo necesita.
- 2026-12-03: crear el contenido con `textContent` y no con `innerHTML`, para que los símbolos se muestren como texto.
- 2026-12-03: mover la Silla de los aplausos a la sala Hogar, para que una combinación de filtros quede sin inventos.
- 2026-12-03: el botón de cada sala quita el filtro de época, para no mostrar una lista vacía sin motivo visible.
- 2026-12-03: usar un solo `<dialog>` para todos los inventos y bloquear el fondo con `:has`, sin depender del evento `close`.
- 2026-12-03: leer el criterio de Tab como "no llega al contenido de fondo", porque el foco podría pasar a la barra del navegador.
- 2026-12-03: poner la imagen junto al texto solo en pantallas angostas, para acortar la lista sin cambiar la versión web.
- 2026-12-03: la prueba del botón de sala toma las salas de los datos, porque al agregar una sala fallaba sin motivo.
