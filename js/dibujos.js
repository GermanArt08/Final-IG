// Obras que se encuentran en img/dibujo. La fecha corresponde a la
// última modificación del archivo, no necesariamente al momento del dibujo.
const dibujos = [
  { archivo: "animals.jpg", titulo: "Animales, Pink Floyd", fecha: "2023-12" },
  { archivo: "berserk1.jpg", titulo: "Guts", fecha: "2023-04" },
  { archivo: "berserk2.jpg", titulo: "Guts con la armadura Berserker", fecha: "2023-05" },
  { archivo: "berserk3.jpg", titulo: "Guts apreciando", fecha: "2024-01" },
  { archivo: "bugatti.jpg", titulo: "Bugatti Chiron", fecha: "2019-03" },
  { archivo: "cancha-boca.jpg", titulo: "Cancha de Boca", fecha: "2025-12" },
  { archivo: "cid.jpg", titulo: "El Cid de Capricornio", fecha: "2021-01" },
  { archivo: "cubismo.jpg", titulo: "Cubismo", fecha: "2025-08" },
  { archivo: "eddie-somewhere-in-time.jpg", titulo: "Eddie, Somewhere in Time", fecha: "2023-10" },
  { archivo: "expresionismo.jpg", titulo: "The Truth - Expresionismo", fecha: "2025-06" },
  { archivo: "ferrari-248-italia.jpg", titulo: "Ferrari 248 Italia", fecha: "2018-03" },
  { archivo: "ferrari-330-p4.jpg", titulo: "Ferrari 330 P4", fecha: "2022-11" },
  { archivo: "goku.jpg", titulo: "Gokú modo Ultra Instinto", fecha: "2021-02" },
  { archivo: "ichigo.jpg", titulo: "Ichigo Kurosaki", fecha: "2023-05" },
  { archivo: "impresionismo.jpg", titulo: "Impresionismo con el Eternauta", fecha: "2025-06" },
  { archivo: "itadori-sukuna.jpg", titulo: "Itadori y Sukuna", fecha: "2021-07" },
  { archivo: "julio-cesar.jpg", titulo: "Julio César", fecha: "2022-07" },
  { archivo: "lamborghini-aventador.jpg", titulo: "Lamborghini Aventador", fecha: "2017-08" },
  { archivo: "lamborghini-vision-gt.jpg", titulo: "Lamborghini Vision GT", fecha: "2021-08" },
  { archivo: "mercedes-benz-300sl.jpg", titulo: "Mercedes-Benz 300 SL", fecha: "2020-10" },
  { archivo: "obito.jpg", titulo: "Obito Uchiha", fecha: "2021-07" },
  { archivo: "panel-de-manga-death-note.jpg", titulo: "Panel de manga de Death Note", fecha: "2023-01" },
  { archivo: "panel-de-manga-gyro-zepelli.jpg", titulo: "Panel de manga de Gyro Zeppeli", fecha: "2023-05" },
  { archivo: "propio1.jpg", titulo: "Stahl en combate", fecha: "2024-05" },
  { archivo: "propio2.jpg", titulo: "Hino en Chongqing, China", fecha: "2024-07" },
  { archivo: "propio3.jpg", titulo: "Stahl en Alemania saltando para rescatar a Hino", fecha: "2024-11" },
  { archivo: "propio4.jpg", titulo: "Hino, Stahl y Giovanna en una persecución en un Ferrari 248 Italia", fecha: "2025-09" },
  { archivo: "torres-garcia.png", titulo: "Homenaje a Torres García", fecha: "2020-07" }
];

const carpetaDibujos = "../img/dibujo/";
const meses = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
];

const galeriaDibujos = document.querySelector("#galeriaDibujos");
const btnOrdenReciente = document.querySelector("#ordenReciente");
const btnOrdenAntiguo = document.querySelector("#ordenAntiguo");
const modalDibujo = document.querySelector("#modalDibujo");
const imagenDibujo = document.querySelector("#dibujoModalImagen");
const tituloDibujo = document.querySelector("#dibujoModalTitulo");
const fechaDibujo = document.querySelector("#dibujoModalFecha");

function abrirDibujo(dibujo) {
  const [anio, numeroMes] = dibujo.fecha.split("-").map(Number);
  const nombreMes = meses[numeroMes - 1];
  const ruta = `${carpetaDibujos}${dibujo.archivo}`;

  tituloDibujo.textContent = dibujo.titulo;
  fechaDibujo.textContent = `Fecha: ${nombreMes} de ${anio}`;
  imagenDibujo.src = ruta;
  imagenDibujo.alt = dibujo.titulo;

  bootstrap.Modal.getOrCreateInstance(modalDibujo).show();
}

// Muestra los dibujos en la galería
function mostrarDibujos(listaDibujos) {

    // Limpiamos la galería antes de volver a mostrarla
    galeriaDibujos.innerHTML = "";

    listaDibujos.forEach(dibujo => {

        const columna = document.createElement("div");
        columna.className = "col";

        const tarjeta = document.createElement("article");
        tarjeta.className = "card h-100";

        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "dibujo-card-button";
        boton.setAttribute("aria-label", `Ampliar dibujo: ${dibujo.titulo}`);
        boton.addEventListener("click", () => abrirDibujo(dibujo));

        const miniatura = document.createElement("img");
        miniatura.src = `${carpetaDibujos}${dibujo.archivo}`;
        miniatura.alt = dibujo.titulo;
        miniatura.className = "dibujo-card-imagen";
        miniatura.loading = "lazy";

        boton.append(miniatura);

        const cuerpo = document.createElement("div");
        cuerpo.className = "card-body";

        const titulo = document.createElement("h2");
        titulo.className = "h6 card-title mb-0";
        titulo.textContent = dibujo.titulo;

        cuerpo.append(titulo);

        tarjeta.append(boton, cuerpo);
        columna.append(tarjeta);

        galeriaDibujos.append(columna);

    });
}


// Ordenar del más reciente al más antiguo
btnOrdenReciente.addEventListener("click", () => {

    let dibujosOrdenados = [...dibujos];
    dibujosOrdenados.sort((a, b) => {
        return b.fecha.localeCompare(a.fecha);
    });
    mostrarDibujos(dibujosOrdenados);
    actualizarBotones(btnOrdenReciente);

});


// Ordenar del más antiguo al más reciente
btnOrdenAntiguo.addEventListener("click", () => {

    let dibujosOrdenados = [...dibujos];

    dibujosOrdenados.sort((a, b) => {
        return a.fecha.localeCompare(b.fecha);
    });

    mostrarDibujos(dibujosOrdenados);
    actualizarBotones(btnOrdenAntiguo);

});


// Mostrar inicialmente del más reciente al más antiguo
mostrarDibujos([...dibujos].sort((a, b) => {
    return b.fecha.localeCompare(a.fecha);
}));

function actualizarBotones(botonActivo) {

    btnOrdenReciente.className = "btn btn-outline-dark";
    btnOrdenAntiguo.className = "btn btn-outline-dark";

    botonActivo.className = "btn btn-dark";
}