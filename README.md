# German Art

**Sitio web de portafolio y tienda** que reúne en un mismo lugar el trabajo creativo de Germán Zariz Lüchter: dibujo, cosplay y construcción de props, trabajos audiovisuales y venta de cuadros decorativos de música y cultura pop. El sitio funciona como punto de encuentro entre las distintas ramas de su trabajo y sus redes sociales, y permite conocer su obra, comprar, jugar y ponerse en contacto.

**Temática:** arte multidisciplinario (dibujo, cosplay, video y cuadros decorativos).

## Datos del trabajo

| | |
|---|---|
| **Estudiante** | Germán Zariz Lüchter |
| **Universidad** | Universidad Nacional de las Artes |
| **Carrera** | Licenciatura en Artes Multimediales |
| **Materia** | Informática General — Cátedra Drelichman, Paleo, Nadel, Morales |
| **Trabajo** | Trabajo Práctico Final · 2026 |

## Enlaces

- **Sitio publicado:** <https://germanart08.github.io/Final-IG/>
- **Repositorio:** <https://github.com/GermanArt08/Final-IG>
- **Documentación en PDF:** [`Documentacion_German_Art.pdf`](Documentacion_German_Art.pdf)
- **Archivo de apoyo de la presentación:** [COMPLETAR: enlace o ruta al archivo de la presentación]

## Tecnologías utilizadas

- HTML5, CSS3 (hoja de estilos única con variables CSS) y JavaScript (ES6+).
- [Bootstrap 5.3.3](https://getbootstrap.com/) (CSS y JS) y [Bootstrap Icons 1.13.2](https://icons.getbootstrap.com/), desde CDN.
- [Leaflet 1.9.4](https://leafletjs.com/) y [OpenStreetMap](https://www.openstreetmap.org/) para los mapas.
- Google Fonts: Lato y Mukta Vaani.
- [Jikan API v4](https://docs.api.jikan.moe) (API pública de datos de MyAnimeList, sin clave) para el juego.
- [Supabase](https://supabase.com/) (función Edge, tabla y Storage) para recibir los mensajes del formulario.
- Node.js y [SheetJS (xlsx)](https://sheetjs.com/) como herramienta de desarrollo para generar el catálogo.
- Git, GitHub y GitHub Pages.

## Funcionalidades principales

- **Inicio:** carrusel con accesos a la tienda, los dibujos, los cosplays y los videos, y tarjetas de presentación.
- **Shop:** catálogo de 43 cuadros cargado desde un JSON, con filtros por banda y por más vendidos, buscador, paginación (25 por página), contador de resultados, ficha en modal con carrusel de fotos, consulta por WhatsApp y mapas interactivos (feria de San Telmo y retiro en Ramos Mejía).
- **Acerca de:** trayectoria y página “Mis redes”.
- **Portafolio:** galería de dibujos (28 obras), galería de cosplays con el proceso de construcción en un modal, y videos con reproductor de YouTube incrustado.
- **Juego “¿No sabés de qué hacer cosplay?”:** siete preguntas (género, anime favorito, etc.) que terminan en la recomendación de un personaje; el anime favorito se busca con la API Jikan.
- **Contacto:** formulario con validación en JavaScript, campos que cambian según el motivo, adjunto opcional y botón de WhatsApp.
- Diseño responsive, menú con página activa marcada y encabezado que se compacta al desplazarse.

## API pública utilizada

**Jikan API v4** — <https://docs.api.jikan.moe> (no requiere clave ni instalación).

| Consulta | Para qué se usa |
|---|---|
| `/anime?q=…&limit=5&sfw=true` | Buscar el anime favorito de la persona. |
| `/characters?q=…&order_by=favorites` | Obtener la foto del personaje recomendado. |
| `/anime/{id}/characters` | Sugerir un personaje principal del anime favorito. |

Si la API no responde (límite de 8 segundos), devuelve un error o no encuentra resultados, el juego muestra un mensaje y permite reintentar u omitir la pregunta; si falla la foto, se muestra un ícono y la recomendación se mantiene.

## Estructura del proyecto

```
├── index.html            Inicio
├── shop.html             Tienda
├── juego.html            Juego de recomendación
├── contacto.html         Formulario de contacto
├── creditos.html         Créditos
├── acerca-de/            Trayectoria y Mis redes
├── portafolio/           Dibujos, Cosplay y Videos
├── css/estilos.css       Hoja de estilos
├── js/                   Scripts (shop, mapa, cosplay, dibujos, contacto, juego, script)
├── datos_locales/        productos.json (catálogo publicado)
├── img/                  Imágenes
├── docs/                 Documentación en PDF
└── convertir-catalogo.js Conversor de Excel a JSON (Node.js)
```

## Declaración resumida del uso de IA

Se utilizaron dos asistentes. **ChatGPT (OpenAI)** ayudó a planificar la tienda, a diseñar el Excel y el conversor a JSON, a corregir el problema de las fotos de productos, a configurar el envío del formulario con Supabase y a explorar ideas iniciales para el juego (descartadas). **Claude (Anthropic)** propuso el juego definitivo con la API Jikan, los estilos y el código del menú, ayudó a depurar errores, a revisar el proyecto frente a la consigna. Cada propuesta fue probada, corregida y decidida por el estudiante; los errores y las limitaciones detectados (APIs descartadas, un conflicto de variables, estilos duplicados) y la reflexión completa figuran en la Parte 5 del [PDF de documentación](Documentacion_German_Art.pdf).

## Créditos y licencias

- Textos, dibujos, fotografías, cosplays, props, videos y cuadros: obra de Germán Zariz Lüchter. Los personajes y las series representados pertenecen a sus respectivos creadores y titulares; los trabajos sobre ellos son obras de fans.
- Bootstrap y Bootstrap Icons (MIT), Leaflet (BSD-2-Clause), mapas © colaboradores de OpenStreetMap, tipografías de Google Fonts (SIL Open Font License), datos de personajes provistos por Jikan / MyAnimeList.
- Reproductores incrustados de YouTube.