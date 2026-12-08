let catalogo = [];
let marcaElegida = "todos";
let categoriaElegida = "__mas-vendidos";
let paginaActual = 1;

const productosPorPagina = 25;
const rutaImagenAlternativa = "../img/cuadros/german-art/sin-imagen.jpg";

const grilla = document.querySelector("#productos");
const estado = document.querySelector("#estado-productos");
const categorias = document.querySelector("#categorias-productos");
const paginacion = document.querySelector("#paginacion");
const campoBusqueda = document.querySelector("#buscar-producto");

// Normaliza el texto para comparar categorías ignorando tildes y mayúsculas.
function normalizar(texto = "") {
  return String(texto)
    .trim()
    .toLocaleLowerCase("es-AR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// Acepta "Más vendido", "Más vendidos" o la versión sin tildes.
function esMasVendido(producto) {
  const categoria = normalizar(producto.categoria);
  return categoria === "mas vendido" ||
         categoria === "mas vendidos" ||
         categoria === "mas-vendido" ||
         categoria === "mas-vendidos";
}

// Carga el JSON publicado por el conversor.
async function cargarCatalogo() {
  try {
    const respuesta = await fetch("../datos_locales/productos.json");

    if (!respuesta.ok) {
      throw new Error(`No se pudo cargar el catálogo (${respuesta.status}).`);
    }

    catalogo = await respuesta.json();

    // Al inicio se muestran más vendidos; las categorías aparecen como botones.
    crearBotonesCategorias();
    mostrarProductos();
  } catch (error) {
    estado.textContent =
      "No se pudo cargar el catálogo. Abrí la página con Live Server.";
    // No imprimimos errores esperables de carga en la consola.
  }
}

// Crea botones en este orden: Más vendidos, Todos y luego las bandas.
function crearBotonesCategorias() {
  categorias.replaceChildren();

  const bandas = [...new Set(
    catalogo.map(producto => producto.banda).filter(Boolean)
  )].sort((a, b) => a.localeCompare(b, "es"));

  const opciones = [
    { texto: "Más vendidos", valor: "__mas-vendidos" },
    { texto: "Todos", valor: "__todos" },
    ...bandas.map(banda => ({ texto: banda, valor: banda }))
  ];

  opciones.forEach((opcion, indice) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = indice === 0
      ? "btn btn-dark"
      : "btn btn-outline-dark";
    boton.textContent = opcion.texto;
    boton.dataset.categoria = opcion.valor;
    boton.setAttribute("aria-pressed", String(indice === 0));

    boton.addEventListener("click", () => {
      categoriaElegida = opcion.valor;
      paginaActual = 1;

      categorias.querySelectorAll("button").forEach(otro => {
        const activo = otro === boton;
        otro.classList.toggle("btn-dark", activo);
        otro.classList.toggle("btn-outline-dark", !activo);
        otro.setAttribute("aria-pressed", String(activo));
      });

      mostrarProductos();
    });

    categorias.append(boton);
  });
}

// Elige una ruta existente antes de asignarla a la imagen.
// Si falta la foto, conserva la imagen alternativa sin crear un elemento roto.
async function usarImagenDisponible(imagen, rutas) {
  for (const ruta of rutas) {
    try {
      const respuesta = await fetch(ruta, { method: "HEAD" });
      if (respuesta.ok) {
        imagen.src = ruta;
        return;
      }
    } catch {
      // Si una foto no se puede comprobar, continúa con la siguiente.
    }
  }

  imagen.src = rutaImagenAlternativa;
}

// Construye una tarjeta de producto.
function crearTarjeta(producto) {
  const columna = document.createElement("div");
  columna.className = "col";

  const tarjeta = document.createElement("article");
  tarjeta.className = "card h-100";

  const imagen = document.createElement("img");
  imagen.className = "product-image card-img-top";
  imagen.alt = producto.nombre || "Producto";
  imagen.loading = "lazy";

  // El JSON del catálogo guarda las dos rutas dentro de "imagenes".
  const rutas = Array.isArray(producto.imagenes)
    ? producto.imagenes.filter(Boolean)
    : [];

  usarImagenDisponible(imagen, rutas);
  tarjeta.append(imagen);

  const cuerpo = document.createElement("div");
  cuerpo.className = "card-body";

  const nombre = document.createElement("h2");
  nombre.className = "h5 card-title";
  nombre.textContent = producto.nombre || "Producto";

  const marca = document.createElement("p");
  marca.className = "text-muted mb-2";
  marca.textContent = producto.marca === "mini-arte" ? "MiniArte" : "German Art";
  cuerpo.append(nombre, marca);

  if (producto.banda) {
    const banda = document.createElement("p");
    banda.className = "card-text";
    banda.textContent = producto.banda;
    cuerpo.append(banda);
  }

  if (producto.precio !== null && producto.precio !== "") {
    const precio = document.createElement("p");
    precio.className = "fw-bold mb-0";
    precio.textContent = new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 0
    }).format(Number(producto.precio));
    cuerpo.append(precio);
  }

  if (esMasVendido(producto)) {
    const etiqueta = document.createElement("span");
    etiqueta.className = "badge text-bg-dark mt-2";
    etiqueta.textContent = "Más vendido";
    cuerpo.append(etiqueta);
  }

  tarjeta.append(cuerpo);
  columna.append(tarjeta);
  return columna;
}

// Filtra, pagina y actualiza el texto de resultados.
function mostrarProductos() {
  const texto = normalizar(campoBusqueda.value);
  const resultados = catalogo.filter(producto => {
    const coincideMarca =
      marcaElegida === "todos" || producto.marca === marcaElegida;

    let coincideCategoria = true;

    if (categoriaElegida === "__mas-vendidos") {
      coincideCategoria = esMasVendido(producto);
    } else if (categoriaElegida !== "__todos") {
      coincideCategoria = producto.banda === categoriaElegida;
    }

    const textoProducto = normalizar(
      `${producto.nombre || ""} ${producto.banda || ""}`
    );
    const coincideBusqueda = textoProducto.includes(texto);

    return coincideMarca && coincideCategoria && coincideBusqueda;
  });

  const totalPaginas = Math.max(
    1,
    Math.ceil(resultados.length / productosPorPagina)
  );

  paginaActual = Math.min(paginaActual, totalPaginas);

  const inicio = (paginaActual - 1) * productosPorPagina;
  const productosPagina = resultados.slice(
    inicio,
    inicio + productosPorPagina
  );

  grilla.replaceChildren(...productosPagina.map(crearTarjeta));

  const desde = resultados.length === 0 ? 0 : inicio + 1;
  const hasta = Math.min(inicio + productosPorPagina, resultados.length);
  estado.textContent =
    `Página ${paginaActual}/${totalPaginas} · ` +
    `Mostrando ${desde}–${hasta} de ${resultados.length} resultados`;

  dibujarPaginacion(totalPaginas);
}

// Dibuja los botones Anterior/Siguiente de Bootstrap.
function dibujarPaginacion(totalPaginas) {
  paginacion.replaceChildren();

  const agregarBoton = (texto, pagina, deshabilitado, etiqueta) => {
    const item = document.createElement("li");
    item.className = `page-item${deshabilitado ? " disabled" : ""}`;

    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = `page-link${pagina === paginaActual ? " active" : ""}`;
    boton.textContent = texto;
    if (etiqueta) boton.setAttribute("aria-label", etiqueta);
    boton.disabled = deshabilitado;

    boton.addEventListener("click", () => {
      paginaActual = pagina;
      mostrarProductos();
      grilla.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    item.append(boton);
    paginacion.append(item);
  };

  agregarBoton("Anterior", paginaActual - 1, paginaActual === 1, "Página anterior");
  agregarBoton("Siguiente", paginaActual + 1,
    paginaActual === totalPaginas, "Página siguiente");
}

// Cambiar marca vuelve a la primera página y conserva la categoría elegida.
document.querySelectorAll("[data-marca]").forEach(boton => {
  boton.addEventListener("click", () => {
    marcaElegida = boton.dataset.marca;
    paginaActual = 1;

    document.querySelectorAll("[data-marca]").forEach(otro => {
      const activo = otro === boton;
      otro.classList.toggle("active", activo);
      otro.setAttribute("aria-pressed", String(activo));
    });

    mostrarProductos();
  });
});

campoBusqueda.addEventListener("input", () => {
  paginaActual = 1;
  mostrarProductos();
});

cargarCatalogo();