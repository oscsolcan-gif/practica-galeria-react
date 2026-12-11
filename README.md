# Galería de fotos

Práctica 4.4 de React. Se añaden categorías (naturaleza, ciudad, animales…) y cada una tiene su bloque con las fotos,
su descripción, su autor y un enlace a la fuente, de 12 en 12, con sus botones Anterior y Siguiente. La más nueva sale
arriba y las repetidas se avisan. Al abrir se ven las de «naturaleza».

- Web publicada: <https://practica-galeria-react.vercel.app>
- Repositorio: <https://github.com/oscsolcan-gif/practica-galeria-react>

El enunciado propone la API de Pexels; esta versión usa la de [Unsplash](https://unsplash.com/documentation), con el visto bueno del profesor.

## Cómo arrancarla

1. `pnpm install`
2. Copia `.env.example` como `.env.local` y pon detrás del `=` tu Access Key de Unsplash.
3. `pnpm dev` y abre la dirección que salga en la terminal.

`pnpm lint` revisa el código y `pnpm build` genera la versión de producción.

## Cómo está montada

| Fichero | Qué hace |
|---|---|
| `src/App.jsx` | `Header`, `GaleriaPage` dentro de `main` y `Footer` |
| `src/common/components/` | `Header` y `Footer`, compartidos |
| `src/galeria/pages/GaleriaPage.jsx` | Guarda la lista de categorías (`useState`) y pinta un bloque por cada una (`key`) |
| `src/galeria/components/Form.jsx` | Recoge la categoría y avisa a la página con `onAddCategoria` |
| `src/galeria/components/GridCategory.jsx` | El bloque de una categoría: cargando, error con Reintentar, fotos y paginación |
| `src/galeria/components/` | `Card` (descripción y atribución) y `Paginacion` |
| `src/galeria/hooks/useFotos.js` | Hook propio: la página que se ve y la petición (`useEffect`) |
| `src/servicios/fotos.js` | `fetch` del navegador a `/api/fotos` |
| `api/fotos.js` | Función de servidor para el despliegue en Vercel |
| `servidor/buscarFotos.js` | Llamada a Unsplash |

## Un detalle: `return` con JSX

Si el JSX empieza en la línea de abajo, el paréntesis es obligatorio:

```jsx
return (
  <article />
)
```

Con `return` solo en su línea, JavaScript pone ahí un punto y coma (inserción automática), devuelve `undefined`
y no se pinta nada. Si el JSX va en la misma línea que `return`, el paréntesis no hace falta.

## La clave no llega al navegador

Unsplash pide que la Access Key sea confidencial. Una variable `VITE_` queda escrita en el JavaScript
publicado, así que el navegador pide las fotos a `/api/fotos` y es el servidor quien añade la clave.
En local contesta el propio Vite (`vite.config.js`); en Vercel, la función `api/fotos.js`, con la
variable de entorno `UNSPLASH_ACCESS_KEY`.

## Uso de NotebookLM

Cuaderno propio en Gemini Notebook (el nombre actual de NotebookLM), hecho el 10-12-2026 y el 11-12-2026.

**Fuentes (14):** 12 páginas oficiales públicas, más el código y el CSS de esta práctica.

- React: [useEffect](https://es.react.dev/reference/react/useEffect), [useState](https://es.react.dev/reference/react/useState), [hooks propios](https://es.react.dev/learn/reusing-logic-with-custom-hooks), [listas](https://es.react.dev/learn/rendering-lists), [arrays en el estado](https://es.react.dev/learn/updating-arrays-in-state) y [compartir estado](https://es.react.dev/learn/sharing-state-between-components)
- MDN: [Fetch](https://developer.mozilla.org/es/docs/Web/API/Fetch_API/Using_Fetch) y [diseño adaptable](https://developer.mozilla.org/es/docs/Learn_web_development/Core/CSS_layout/Responsive_Design)
- Vite: [variables de entorno](https://vite.dev/guide/env-and-mode)
- Unsplash: [documentación](https://unsplash.com/documentation) y [guía de la API](https://help.unsplash.com/en/articles/2511245-unsplash-api-guidelines)
- Vercel: [Functions](https://vercel.com/docs/functions)

**Preguntas al cuaderno, de menos a más.** El texto completo y las respuestas se guardan en `galeria-chat.html`, fuera de este repositorio.

| Pregunta | Qué se sacó, contrastado con el código |
|---|---|
| 1. Recorrido de una búsqueda | `Form` → `GaleriaPage` → `GridCategory` → `useFotos` → `servicios/fotos.js` → `/api/fotos` → `buscarFotos.js` → `Card`. A `useFotos` solo le entra la categoría; la página es estado suyo |
| 2. Qué exige Unsplash | La clave en `Authorization: Client-ID`, desde el servidor; 50 peticiones por hora en demo; atribución con parámetros `utm`; usar las direcciones de imagen que da Unsplash. El registro de descargas no aplica: no hay descarga |
| 3. El efecto de `useFotos` | La limpieza (`vigente`) descarta la respuesta que llega tarde; `cargando` se calcula comparando peticiones; cada bloque tiene su propio estado |
| 4. Dónde vive la clave | Con `VITE_` acabaría en el navegador. La leen la función de Vercel (`process.env`) y, en local, `vite.config.js` (`loadEnv`) |
| 5. Auditoría contra el enunciado | Formulario, galería, paginación, avisos, `key`, arrays, limpieza, `fetch` y atribución: cumple. CSS, repositorio y despliegue: «no consta», porque no estaban en el documento auditado (el CSS está en `src/index.css`) |
| 6. Casos límite | Texto corto, repetida, más de 40 caracteres, sin resultados, sin conexión, límite, sin clave, página no válida, fallo en la página 2 y clics rápidos. El servidor no frena una página mayor que el total |

**Formatos generados:** guía de estudio, respuestas del chat, 15 fichas, infografía, presentación (PDF y PPTX), vídeo, audio y tabla de revisión. Aparte, con un guion propio, se juntó lo escrito en un dosier en PDF.

**NotebookLM se equivocó.** Al contrastar el material con el código aparecieron errores: la guía dice «no consta» de cosas que sí están, la infografía cambia el orden de dos pasos, la presentación dice que un fallo no borra nada (las fotos se vacían) y propone pruebas que no sirven. Se corrigen en el último capítulo del dosier. El audio y el vídeo no se han revisado.

## Límites

- La clave de prueba de Unsplash admite 50 peticiones por hora; cada búsqueda o cambio de página gasta una, también la carga inicial (en desarrollo, `StrictMode` la pide dos veces).
- Las descripciones vienen de Unsplash y suelen estar en inglés.
