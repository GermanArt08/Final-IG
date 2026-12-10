let catalogo = [];
let marcaElegida = "todos";
let categoriaElegida = "__todos";
let paginaActual = 1;

const productosPorPagina = 25;
const rutaImagenAlternativa = "../img/cuadros/german-art/sin-imagen.jpg";

const grilla = document.querySelector("#productos");
const estado = document.querySelector("#estado-productos");
const categorias = document.querySelector("#categorias-productos");
const paginacion = document.querySelector("#paginacion");
const campoBusqueda = document.querySelector("#buscar-producto");
const modalDetalle = document.querySelector("#modalDetalleProducto");
const detalleCarrusel = document.querySelector("#detalleCarrusel");
const detalleImagenes = document.querySelector("#detalleImagenes");
const modalAcerca = document.querySelector("#modalAcercaDe");
const enlaceMapas = modalAcerca?.querySelector('a[href="#mapas"]');

// Cierra el modal antes de desplazar la página hasta el título de los mapas.
if (modalAcerca && enlaceMapas) {
  enlaceMapas.addEventListener("click", evento => {
    evento.preventDefault();

    const tituloMapas = document.querySelector("#mapas");
    if (!tituloMapas) return;

    modalAcerca.addEventListener("hidden.bs.modal", () => {
      history.pushState(null, "", "#mapas");
      tituloMapas.scrollIntoView({ behavior: "smooth", block: "start" });
      tituloMapas.focus({ preventScroll: true });
    }, { once: true });

    bootstrap.Modal.getOrCreateInstance(modalAcerca).hide();
  });
}

// Número internacional sin +, espacios ni guiones.
const numeroWhatsApp = "5491153856084";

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

    // Al inicio se muestran todos los productos.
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

  opciones.forEach(opcion => {
    const boton = document.createElement("button");
    boton.type = "button";
    const seleccionada = opcion.valor === categoriaElegida;
    boton.className = seleccionada
      ? "btn btn-dark"
      : "btn btn-outline-dark";
    boton.textContent = opcion.texto;
    boton.dataset.categoria = opcion.valor;
    boton.setAttribute("aria-pressed", String(seleccionada));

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

// Crea una imagen con reemplazo local si el archivo se quitó después de exportar.
function crearImagen(ruta, textoAlternativo, clases = "") {
  const imagen = document.createElement("img");
  imagen.src = ruta || rutaImagenAlternativa;
  imagen.alt = textoAlternativo;
  imagen.className = clases;
  imagen.onerror = () => {
    imagen.onerror = null;
    imagen.src = rutaImagenAlternativa;
  };
  return imagen;
}

// Llena y abre la ficha con el carrusel de frente y lateral.
function abrirDetalle(producto) {
  const rutas = Array.isArray(producto.imagenes)
    ? producto.imagenes.filter(Boolean)
    : [];
  const rutasParaMostrar = rutas.length ? rutas : [rutaImagenAlternativa];

  document.querySelector("#detalleNombre").textContent = producto.nombre || "Producto";
  document.querySelector("#detalleBanda").textContent = producto.banda || "";
  document.querySelector("#detallePrecio").textContent =
    producto.precio !== null && producto.precio !== ""
      ? new Intl.NumberFormat("es-AR", {
          style: "currency",
          currency: "ARS",
          maximumFractionDigits: 0
        }).format(Number(producto.precio))
      : "Consultar precio";

  // Enlace a un chat directo con un mensaje que incluye el producto.
  const enlaceWhatsapp = document.querySelector("#detalleWhatsapp");
  const mensaje = `Hola, me interesa el cuadro ${producto.nombre || ""}.`;
  enlaceWhatsapp.href = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

  detalleImagenes.replaceChildren();
  rutasParaMostrar.forEach((ruta, indice) => {
    const elemento = document.createElement("div");
    elemento.className = `carousel-item${indice === 0 ? " active" : ""}`;
    const alt = indice === 0
      ? `Vista frontal de ${producto.nombre || "producto"}`
      : `Vista lateral de ${producto.nombre || "producto"}`;
    elemento.append(crearImagen(ruta, alt, "product-detail-image d-block w-100"));
    detalleImagenes.append(elemento);
  });

  // Oculta las flechas si solo hay una foto disponible.
  detalleCarrusel.querySelectorAll(".carousel-control-prev, .carousel-control-next")
    .forEach(control => control.classList.toggle("d-none", rutasParaMostrar.length < 2));

  bootstrap.Carousel.getOrCreateInstance(detalleCarrusel).to(0);
  bootstrap.Modal.getOrCreateInstance(modalDetalle).show();
}

// Construye una tarjeta de producto.
function crearTarjeta(producto) {
  const columna = document.createElement("div");
  columna.className = "col";

  const tarjeta = document.createElement("article");
  tarjeta.className = "card h-100";

  // El JSON contiene hasta dos rutas dentro de "imagenes".
  const rutas = Array.isArray(producto.imagenes)
    ? producto.imagenes.filter(Boolean)
    : [];
  const botonImagen = document.createElement("button");
  botonImagen.type = "button";
  botonImagen.className = "product-image-button p-0 border-0 w-100";
  botonImagen.setAttribute("aria-label", `Ver detalles de ${producto.nombre || "producto"}`);
  const imagen = crearImagen(rutas[0] || rutaImagenAlternativa,
    `Ver ${producto.nombre || "producto"}`, "product-image card-img-top");
  imagen.loading = "lazy";
  botonImagen.append(imagen);
  botonImagen.addEventListener("click", () => abrirDetalle(producto));
  tarjeta.append(botonImagen);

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
