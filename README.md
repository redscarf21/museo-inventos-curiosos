# Museo de Inventos Curiosos

This is a static website for a fictional museum.
It uses HTML, CSS and JavaScript without external libraries.
Visitors can browse rooms, filter inventions and open a detail card for each one.

**Museo ficticio.** El museo, los inventos, los inventores, las fechas, los precios y la dirección son inventados.

- [Visitar el museo](https://redscarf21.github.io/museo-inventos-curiosos/)
- [Ejecutar las pruebas](https://redscarf21.github.io/museo-inventos-curiosos/tests/tests.html)

## Qué se puede hacer

- Ver las salas y cuántos inventos tiene cada una.
- Filtrar la colección por época y por sala, o por ambas a la vez.
- Abrir la ficha de un invento con el ratón o con el teclado.
- Consultar los horarios, las entradas y la dirección.

## Capturas

Inicio:

![Página de inicio con el nombre del museo y las salas](docs/capturas/inicio.png)

Colección con dos filtros:

![Colección filtrada por época y por sala, con dos inventos](docs/capturas/filtros-combinados.png)

Combinación sin resultados:

![Mensaje que indica que no hay inventos con esa combinación](docs/capturas/sin-resultados.png)

Ficha de un invento:

![Ficha abierta del Paraguas para gatos](docs/capturas/ficha-detalle.png)

Menú en una pantalla pequeña:

![Menú desplegado en una pantalla de 390 píxeles](docs/capturas/menu-movil.png)

## Tecnologías

HTML, CSS y JavaScript con módulos. No usa librerías ni necesita compilarse. Está publicado con GitHub Pages desde la rama `main`.

## Estructura

```text
museo-inventos-curiosos/
├── index.html          # secciones de la página y ventana de detalle
├── css/styles.css      # diseño
├── js/
│   ├── main.js         # conecta el menú, los filtros y la ficha
│   ├── render.js       # crea las tarjetas y las tablas
│   ├── filtros.js      # filtra y cuenta, sin tocar la página
│   ├── detalle.js      # abre y cierra la ficha
│   └── data/           # salas, inventos y datos de la visita
├── assets/img/         # dibujos SVG
├── tests/tests.html    # pruebas
├── docs/capturas/      # imágenes de este README
└── PROGRESO.md         # registro del trabajo
```

## Ver en local

Los módulos de JavaScript necesitan un servidor: no basta con abrir `index.html` con doble clic. Con Python instalado, desde esta carpeta:

```bash
python -m http.server 8123 --bind 127.0.0.1
```

Después, abrir `http://localhost:8123/`.

## Pruebas

Con el servidor encendido, abrir `http://localhost:8123/tests/tests.html`. Arriba aparece cuántas pruebas pasan y cuántas fallan. Revisan los datos, los filtros, las tarjetas y la ficha. El menú y el cierre con Escape se revisaron aparte, en el navegador.

## Agregar un invento

1. Abrir `js/data/inventos.js` y agregar un objeto al arreglo `inventos`:

```js
{
  id: 'reloj-timido',
  nombre: 'Reloj tímido',
  inventor: 'Nombre inventado',
  anio: 1900,
  epoca: 'Era eléctrica',
  sala: 'hogar',
  descripcion: 'Hasta 140 caracteres.',
  historia: 'Entre 300 y 800 caracteres.',
},
```

2. Revisar estas reglas:
   - El `id` no se repite y tiene hasta 30 caracteres. `nombre` e `inventor` tienen hasta 60.
   - `epoca` es el nombre de una época del mismo archivo y `anio` está dentro de su rango.
   - `sala` es el `id` de una sala de `salas.js`.
   - `imagen` es opcional. Si se agrega, debe ser un SVG de `assets/img/` y llevar `imagenAlt`. Sin imagen se muestra un dibujo genérico.
3. Abrir las pruebas: indican qué dato no cumple.

Una prueba exige que al menos una combinación de época y sala quede vacía, para poder ver el mensaje sin resultados. Hoy es la Era atómica en la Sala del Tiempo Libre.

## Agregar una sala

1. Abrir `js/data/salas.js` y agregar un objeto al arreglo `salas`:

```js
{
  id: 'cocina',
  nombre: 'Sala de la Cocina',
  descripcion: 'Hasta 200 caracteres.',
  orden: 4,
},
```

2. El `id` y el `orden` no se repiten. La tarjeta y la opción del filtro aparecen sin tocar el HTML.
3. Agregar al menos tres inventos en esa sala. Hasta entonces, una prueba avisa que faltan.

## Decisiones

- **`<dialog>` para la ficha:** el navegador resuelve el fondo inactivo y el cierre con Escape. Hacerlo con un `<div>` pediría más código.
- **Sin librerías:** para una página con estos datos bastan las funciones del navegador.
- **Rutas relativas:** GitHub Pages publica el sitio en una subcarpeta. Una ruta como `/css/styles.css` buscaría en el lugar equivocado.
- **`textContent` en lugar de `innerHTML`:** los datos se muestran como texto aunque tengan símbolos como `<`.

## Limitaciones

- Sin JavaScript no se ven las salas, la colección ni los datos de la visita; aparece un aviso.
- Siete de los doce inventos usan el dibujo genérico.
- Con el texto al 200 % en un teléfono, algunos títulos se cortan a mitad de palabra.
- Se probó en el navegador integrado de una aplicación y en un teléfono. No se probó en otros navegadores ni con lector de pantalla.

## Mejoras futuras

- Dibujar los inventos que faltan.
- Agregar un buscador por nombre.
- Guardar los filtros en la dirección de la página para poder compartirlos.

## Créditos

Todas las imágenes son propias, hechas para este proyecto. Proyecto de Ariel Juárez.
