// Lee la hoja "Publicar" del Excel y genera datos_locales/productos.json.
const XLSX = require("xlsx");
const fs = require("fs");
const path = require("path");

const archivoExcel = path.join(__dirname, "datos_locales", "catalogo_productos.xlsx");
const archivoJson = path.join(__dirname, "datos_locales", "productos.json");

const libro = XLSX.readFile(archivoExcel);
const hoja = libro.Sheets["Publicar"];

if (!hoja) {
  throw new Error('No se encontró la hoja "Publicar" en el Excel.');
}

const filas = XLSX.utils.sheet_to_json(hoja, { defval: "" });

// Adapta las columnas de Excel al formato que consume la tienda.
const productos = filas
  .filter((fila) => fila.id && String(fila.activo).toLowerCase() !== "no")
  .map((fila) => {
    // Conserva solo las rutas cuyo archivo existe. Las rutas de Excel son
    // relativas a shop/index.html, por eso se resuelven desde la carpeta shop.
    const imagenes = [fila.imagen_1, fila.imagen_2]
      .filter(Boolean)
      .filter((ruta) => fs.existsSync(path.resolve(__dirname, "shop", ruta)));

    return {
      id: String(fila.id),
      marca: fila.marca,
      nombre: fila.nombre,
      banda: fila.banda,
      anio: fila.año,
      precio: Number(fila.precio) || 0,
      imagenes,
      categoria: fila.categoria,
      activo: fila.activo,
    };
  });

fs.writeFileSync(archivoJson, JSON.stringify(productos, null, 2), "utf8");

console.log(`Se exportaron ${productos.length} productos a datos_locales/productos.json`);
