// Guarda el catálogo y las opciones de filtro elegidas.
let catalogo = [];
let marcaElegida = "todos";

const grilla = document.querySelector("#productos");
const estado = document.querySelector("#estado-productos");
const filtroBanda = document.querySelector("#filtro-banda");
const filtroCategoria = document.querySelector("#filtro-categoria");
const campoBusqueda = document.querySelector("#buscar-producto");

// Carga los datos JSON generados por exportar-productos.mjs.
async function cargarCatalogo() {
  try {
    const respuesta = await fetch("../datos_locales/productos.json");

    if (!respuesta.ok) {
      throw new Error("No se pudo cargar productos.json");
    }

    catalogo = await respuesta.json();
    cargarBandas();
    mostrarProductos();
  } catch (error) {
    estado.textContent = "No se pudo cargar el catálogo.";
    console.error(error);
  }
}

// Agrega al filtro las bandas presentes entre los productos activos.
function cargarBandas() {
  const bandas = [...new Set(
    catalogo
      .filter(producto => producto.activo !== false && producto.banda)
      .map(producto => producto.banda)
  )].sort((a, b) => a.localeCompare(b, "es"));

  bandas.forEach(banda => {
    const opcion = document.createElement("option");
    opcion.value = banda;
    opcion.textContent = banda;
    filtroBanda.append(opcion);
  });
}

// Crea una tarjeta sin insertar texto de productos como HTML.
function crearTarjeta(producto) {
  const columna = document.createElement("div");
  columna.className = "col";

  const tarjeta = document.createElement("article");
  tarjeta.className = "card h-100";

  // Las rutas del catálogo son relativas a shop/index.html.
  // Si no existe ninguna de las fotos del producto, usa la imagen general.
  const imagenes = (producto.imagenes || []).filter(Boolean);
  const imagen = document.createElement("img");
  const imagenAlternativa = "../img/cuadros/german-art/sin-imagen.jpg";

  imagen.className = "product-image card-img-top";
  imagen.alt = producto.nombre;
  imagen.loading = "lazy";
  imagen.src = imagenAlternativa;

  // Comprueba cada archivo antes de asignarlo para reducir errores 404 en consola.
  async function cargarPrimeraImagenDisponible() {
    for (const ruta of imagenes) {
      try {
        const respuesta = await fetch(ruta, { method: "HEAD" });
        if (respuesta.ok) {
          imagen.src = ruta;
          return;
        }
      } catch {
        // Si una ruta falla, prueba la siguiente sin imprimir el error.
      }
    }
  }

  // Si una imagen desaparece entre la comprobación y la carga, vuelve al reemplazo.
  imagen.addEventListener("error", () => {
    if (!imagen.src.endsWith("/sin-imagen.jpg")) {
      imagen.src = imagenAlternativa;
    }
  });
  cargarPrimeraImagenDisponible();
  tarjeta.append(imagen);

  const cuerpo = document.createElement("div");
  cuerpo.className = "card-body";

  const nombre = document.createElement("h2");
  nombre.className = "h5 card-title";
  nombre.textContent = producto.nombre;

  const marca = document.createElement("p");
  marca.className = "text-muted mb-2";
  marca.textContent = producto.marca === "mini-arte" ? "Mini Arte" : "German Art";

  cuerpo.append(nombre, marca);

  // Muestra banda/artista solo si el producto tiene ese dato.
  if (producto.banda) {
    const banda = document.createElement("p");
    banda.className = "card-text";
    banda.textContent = producto.banda;
    cuerpo.append(banda);
  }

  // Formatea el precio como pesos argentinos.
  if (producto.precio !== null && producto.precio !== "") {
    const precio = document.createElement("p");
    precio.className = "fw-bold mb-0";
    precio.textContent = new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 0
    }).format(producto.precio);
    cuerpo.append(precio);
  }

  // La categoría se publica, pero no la cantidad que la determinó.
  if (producto.categoria === "Más vendido") {
    const etiqueta = document.createElement("span");
    etiqueta.className = "badge text-bg-dark mt-2";
    etiqueta.textContent = "Más vendido";
    cuerpo.append(etiqueta);
  }

  tarjeta.append(cuerpo);
  columna.append(tarjeta);
  return columna;
}

// Aplica todos los filtros activos y vuelve a dibujar las tarjetas.
function mostrarProductos() {
  const texto = campoBusqueda.value.trim().toLocaleLowerCase("es-AR");
  const banda = filtroBanda.value;
  const categoria = filtroCategoria.value;

  const resultados = catalogo.filter(producto => {
    const coincideMarca =
      marcaElegida === "todos" || producto.marca === marcaElegida;

    const coincideBanda =
      banda === "todas" || producto.banda === banda;

    const coincideCategoria =
      categoria === "todos" || producto.categoria === categoria;

    const textoProducto =
      `${producto.nombre} ${producto.banda || ""}`.toLocaleLowerCase("es-AR");
    const coincideBusqueda = textoProducto.includes(texto);

    return coincideMarca && coincideBanda && coincideCategoria && coincideBusqueda;
  });

  grilla.replaceChildren(...resultados.map(crearTarjeta));
  estado.textContent = resultados.length
    ? `${resultados.length} productos`
    : "No se encontraron productos con esos filtros.";
}

// Actualiza la marca elegida y la apariencia del botón activo.
document.querySelectorAll("[data-marca]").forEach(boton => {
  boton.addEventListener("click", () => {
    marcaElegida = boton.dataset.marca;

    document.querySelectorAll("[data-marca]").forEach(otroBoton => {
      const activo = otroBoton === boton;
      otroBoton.classList.toggle("active", activo);
      otroBoton.setAttribute("aria-pressed", String(activo));
    });

    mostrarProductos();
  });
});

// Vuelve a filtrar al escribir o al cambiar los selectores.
filtroBanda.addEventListener("change", mostrarProductos);
filtroCategoria.addEventListener("change", mostrarProductos);
campoBusqueda.addEventListener("input", mostrarProductos);

// Inicia la carga del catálogo al abrir la página.
cargarCatalogo();
