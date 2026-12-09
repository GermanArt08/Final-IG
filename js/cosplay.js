const datosCosplays = {
  "chainsaw-man": {
    nombre: "Chainsaw Man",
    serie: "Chainsaw Man",
    anio: "2022",
    fotos: [
      "../img/cosplay/chainsaw-man1.jpg",
      "../img/cosplay/chainsaw-man2.jpg",
      "../img/cosplay/chainsaw-man3.jpg"
    ],
    proceso:
      "El casco motosierra está hecho con cartón y foam. La sierra y la mandíbula se pueden desmontar con velcro para facilitar el transporte."
  },

  "katana-man": {
    nombre: "Katana Man",
    serie: "Chainsaw Man",
    anio: "2023",
    fotos: [
        "../img/cosplay/katana1.jpg",
        "../img/cosplay/katana2.jpg",
        "../img/cosplay/katana3.jpg",
        "../img/cosplay/katana4.jpg",
        "../img/cosplay/katana5.jpg"],
    proceso:
      "El casco combina cartón, porcelana fría y tela. La espada se puede retirar para trasladar el cosplay. El saco y la mitad del cuerpo de Chainsaw Man fueron realizados a mano; para el cuerpo se usaron foam y cartapesta."
  },

  jotaro: {
    nombre: "Jotaro Kujo",
    serie: "JoJo's Bizarre Adventure",
    anio: "2024",
    fotos: [
      "../img/cosplay/jotaro1.jpeg",
      "../img/cosplay/jotaro2.jpg",
      "../img/cosplay/jotaro3.jpeg",
      "../img/cosplay/jotaro4.jpg"
    ],
    proceso:
      "El pelo y el casco se construyeron con cartón y foam. El saco y los cinturones se hicieron a mano. La mitad del torso de Star Platinum se esculpió con foam y goma eva, se dividió en secciones para facilitar el transporte y se unió con velcro. La pintura se realizó a mano con acrílicos."
  },

  sukuna: {
    nombre: "Sukuna, era Heian",
    serie: "Jujutsu Kaisen",
    anio: "2025",
    fotos: [
      "../img/cosplay/sukuna1.jpg",
      "../img/cosplay/sukuna2.jpg",
      "../img/cosplay/sukuna3.jpg",
      "../img/cosplay/sukuna4.jpg",
      "../img/cosplay/sukuna5.jpg"
    ],
    proceso:
      "La peluca y la mitad de la máscara se hicieron con goma eva y se pintaron con aerógrafo. El torso, con sus dos brazos extra, se construyó con goma espuma y tela, y se pintó a mano. Las articulaciones de los brazos combinan cartón y goma espuma. El pantalón también se confeccionó a mano."
  },

  genos: {
    nombre: "Genos",
    serie: "One Punch Man",
    anio: "2026",
    fotos: [
      "../img/cosplay/genos1.jpg",
      "../img/cosplay/genos2.jpg",
      "../img/cosplay/genos3.jpg",
      "../img/cosplay/genos4.jpg",
      "../img/cosplay/genos5.jpg",
    ],
    proceso:
      "Aún en proceso. Los brazos están seccionados en distintas partes, hechas en goma eva e impresión 3D con iluminación LED programada con arduino, las conexiones fueron hechos a mano. La peluca también fue realizada por mí."
  }
};

const modalCosplay = document.querySelector("#modalCosplay");
const carruselCosplay = document.querySelector("#cosplayCarrusel");
const fotosCosplay = document.querySelector("#cosplayFotos");

function abrirFichaCosplay(id) {
  const cosplay = datosCosplays[id];
  if (!cosplay) return;

  document.querySelector("#cosplayTitulo").textContent = cosplay.nombre;
  document.querySelector("#cosplayDatos").textContent =
    `${cosplay.serie} · ${cosplay.anio}`;
  document.querySelector("#cosplayProceso").textContent = cosplay.proceso;

  fotosCosplay.replaceChildren();

  cosplay.fotos.forEach((ruta, indice) => {
    const diapositiva = document.createElement("div");
    diapositiva.className =
      `carousel-item${indice === 0 ? " active" : ""}`;

    const foto = document.createElement("img");
    foto.src = ruta;
    foto.alt = `${cosplay.nombre}, foto ${indice + 1}`;
    foto.className = "cosplay-detail-image d-block w-100";

    diapositiva.append(foto);
    fotosCosplay.append(diapositiva);
  });

  // Si el cosplay tiene una sola foto, no hacen falta las flechas.
  carruselCosplay
    .querySelectorAll(".carousel-control-prev, .carousel-control-next")
    .forEach(flecha => {
      flecha.classList.toggle("d-none", cosplay.fotos.length < 2);
    });

  bootstrap.Carousel.getOrCreateInstance(carruselCosplay).to(0);
  bootstrap.Modal.getOrCreateInstance(modalCosplay).show();
}

document.querySelectorAll("[data-cosplay]").forEach(boton => {
  boton.addEventListener("click", () => {
    abrirFichaCosplay(boton.dataset.cosplay);
  });
});