// =========================================================
// JUEGO: ¿No sabés de qué hacer cosplay?
// API pública usada: Jikan v4 (datos de MyAnimeList, sin clave)
// =========================================================

// Dirección base de la API
const API = "https://api.jikan.moe/v4";

// ---------------------------------------------------------
// 1. DATOS: personajes candidatos (lista propia con etiquetas)
//    La API no informa el género de un personaje, por eso las
//    etiquetas las definimos nosotros. Podés agregar más.
//    dificultad: 1 = casual, 2 = intermedio, 3 = épico
// ---------------------------------------------------------
const personajes = [
  { nombre: "Naruto Uzumaki", serie: "Naruto", alias: ["naruto"], genero: "masculino", generoAnime: "shonen", personalidad: "alocada", dificultad: 1, peluca: true },
  { nombre: "Sasuke Uchiha", serie: "Naruto", alias: ["naruto"], genero: "masculino", generoAnime: "shonen", personalidad: "seria", dificultad: 1, peluca: true },
  { nombre: "Kakashi Hatake", serie: "Naruto", alias: ["naruto"], genero: "masculino", generoAnime: "shonen", personalidad: "misteriosa", dificultad: 1, peluca: true },
  { nombre: "Monkey D. Luffy", serie: "One Piece", alias: ["one piece"], genero: "masculino", generoAnime: "shonen", personalidad: "alocada", dificultad: 1, peluca: false },
  { nombre: "Roronoa Zoro", serie: "One Piece", alias: ["one piece"], genero: "masculino", generoAnime: "shonen", personalidad: "seria", dificultad: 2, peluca: true },
  { nombre: "Nami", serie: "One Piece", alias: ["one piece"], genero: "femenino", generoAnime: "shonen", personalidad: "alocada", dificultad: 1, peluca: true },
  { nombre: "Satoru Gojo", serie: "Jujutsu Kaisen", alias: ["jujutsu kaisen"], genero: "masculino", generoAnime: "shonen", personalidad: "alocada", dificultad: 1, peluca: true },
  { nombre: "Nobara Kugisaki", serie: "Jujutsu Kaisen", alias: ["jujutsu kaisen"], genero: "femenino", generoAnime: "shonen", personalidad: "seria", dificultad: 1, peluca: true },
  { nombre: "Denji", serie: "Chainsaw Man", alias: ["chainsaw man"], genero: "masculino", generoAnime: "terror", personalidad: "alocada", dificultad: 2, peluca: true },
  { nombre: "Makima", serie: "Chainsaw Man", alias: ["chainsaw man"], genero: "femenino", generoAnime: "terror", personalidad: "misteriosa", dificultad: 1, peluca: true },
  { nombre: "Power", serie: "Chainsaw Man", alias: ["chainsaw man"], genero: "femenino", generoAnime: "terror", personalidad: "alocada", dificultad: 2, peluca: true },
  { nombre: "Mikasa Ackerman", serie: "Attack on Titan", alias: ["attack on titan", "shingeki no kyojin"], genero: "femenino", generoAnime: "shonen", personalidad: "seria", dificultad: 2, peluca: true },
  { nombre: "Levi Ackerman", serie: "Attack on Titan", alias: ["attack on titan", "shingeki no kyojin"], genero: "masculino", generoAnime: "shonen", personalidad: "seria", dificultad: 1, peluca: true },
  { nombre: "Tanjiro Kamado", serie: "Demon Slayer", alias: ["demon slayer", "kimetsu no yaiba"], genero: "masculino", generoAnime: "shonen", personalidad: "tranquila", dificultad: 2, peluca: true },
  { nombre: "Nezuko Kamado", serie: "Demon Slayer", alias: ["demon slayer", "kimetsu no yaiba"], genero: "femenino", generoAnime: "fantasia", personalidad: "tranquila", dificultad: 2, peluca: true },
  { nombre: "Saitama", serie: "One Punch Man", alias: ["one punch man"], genero: "masculino", generoAnime: "comedia", personalidad: "tranquila", dificultad: 1, peluca: false },
  { nombre: "Genos", serie: "One Punch Man", alias: ["one punch man"], genero: "masculino", generoAnime: "scifi", personalidad: "seria", dificultad: 3, peluca: true },
  { nombre: "Jotaro Kujo", serie: "JoJo's Bizarre Adventure", alias: ["jojo"], genero: "masculino", generoAnime: "shonen", personalidad: "seria", dificultad: 2, peluca: false },
  { nombre: "Rem", serie: "Re:Zero", alias: ["re zero", "rezero"], genero: "femenino", generoAnime: "fantasia", personalidad: "tranquila", dificultad: 2, peluca: true },
  { nombre: "Misa Amane", serie: "Death Note", alias: ["death note"], genero: "femenino", generoAnime: "terror", personalidad: "alocada", dificultad: 2, peluca: true },
  { nombre: "Light Yagami", serie: "Death Note", alias: ["death note"], genero: "masculino", generoAnime: "terror", personalidad: "misteriosa", dificultad: 1, peluca: false },
  { nombre: "Usagi Tsukino (Sailor Moon)", serie: "Sailor Moon", alias: ["sailor moon"], genero: "femenino", generoAnime: "romance", personalidad: "alocada", dificultad: 2, peluca: true },
  { nombre: "Asuka Langley", serie: "Neon Genesis Evangelion", alias: ["evangelion"], genero: "femenino", generoAnime: "scifi", personalidad: "alocada", dificultad: 2, peluca: true },
  { nombre: "Spike Spiegel", serie: "Cowboy Bebop", alias: ["cowboy bebop"], genero: "masculino", generoAnime: "scifi", personalidad: "tranquila", dificultad: 1, peluca: false },
  { nombre: "Edward Elric", serie: "Fullmetal Alchemist", alias: ["fullmetal alchemist"], genero: "masculino", generoAnime: "fantasia", personalidad: "alocada", dificultad: 2, peluca: true },
  { nombre: "Kaguya Shinomiya", serie: "Kaguya-sama: Love is War", alias: ["kaguya"], genero: "femenino", generoAnime: "romance", personalidad: "seria", dificultad: 1, peluca: true },
  { nombre: "Marin Kitagawa", serie: "My Dress-Up Darling", alias: ["dress up darling", "sono bisque doll"], genero: "femenino", generoAnime: "romance", personalidad: "alocada", dificultad: 1, peluca: true },
  { nombre: "Shoyo Hinata", serie: "Haikyu!!", alias: ["haikyu"], genero: "masculino", generoAnime: "deportes", personalidad: "alocada", dificultad: 1, peluca: true },
  { nombre: "Frieren", serie: "Frieren: Beyond Journey's End", alias: ["frieren", "sousou no frieren"], genero: "femenino", generoAnime: "fantasia", personalidad: "tranquila", dificultad: 2, peluca: true },
  { nombre: "Anya Forger", serie: "Spy x Family", alias: ["spy x family", "spy family"], genero: "femenino", generoAnime: "comedia", personalidad: "alocada", dificultad: 1, peluca: true },
  { nombre: "Yor Forger", serie: "Spy x Family", alias: ["spy x family", "spy family"], genero: "femenino", generoAnime: "comedia", personalidad: "misteriosa", dificultad: 2, peluca: true },
  { nombre: "Son Goku", serie: "Dragon Ball", alias: ["dragon ball"], genero: "masculino", generoAnime: "shonen", personalidad: "alocada", dificultad: 2, peluca: true },
  { nombre: "Vegeta", serie: "Dragon Ball", alias: ["dragon ball"], genero: "masculino", generoAnime: "shonen", personalidad: "seria", dificultad: 2, peluca: true }
];

// ---------------------------------------------------------
// 2. PREGUNTAS
//    "valor" es lo que se guarda como respuesta y se compara
//    con las etiquetas de cada personaje.
// ---------------------------------------------------------
const preguntas = [
  {
    id: "genero",
    texto: "¿Con qué tipo de personaje te sentís más cómodo/a?",
    opciones: [
      { texto: "Un personaje femenino", valor: "femenino" },
      { texto: "Un personaje masculino", valor: "masculino" },
      { texto: "Me da igual (crossplay incluido)", valor: "cualquiera" }
    ]
  },
  {
    id: "anime",
    tipo: "buscador", // esta pregunta usa la API para buscar el anime
    texto: "¿Cuál es tu anime favorito?"
  },
  {
    id: "generoAnime",
    texto: "¿Qué género de anime preferís?",
    opciones: [
      { texto: "Shonen / acción", valor: "shonen" },
      { texto: "Romance", valor: "romance" },
      { texto: "Terror / suspenso", valor: "terror" },
      { texto: "Comedia", valor: "comedia" },
      { texto: "Fantasía", valor: "fantasia" },
      { texto: "Ciencia ficción", valor: "scifi" },
      { texto: "Deportes", valor: "deportes" }
    ]
  },
  {
    id: "personalidad",
    texto: "¿Cómo describirías tu personalidad?",
    opciones: [
      { texto: "Seria y determinada", valor: "seria" },
      { texto: "Alocada y divertida", valor: "alocada" },
      { texto: "Tranquila y amable", valor: "tranquila" },
      { texto: "Misteriosa e inteligente", valor: "misteriosa" }
    ]
  },
  {
    id: "dificultad",
    texto: "¿Qué tan complejo querés que sea el cosplay?",
    opciones: [
      { texto: "Fácil: ropa casual y pocos accesorios", valor: 1 },
      { texto: "Intermedio: algo de confección", valor: 2 },
      { texto: "Épico: armaduras, props grandes, luces", valor: 3 }
    ]
  },
  {
    id: "peluca",
    texto: "¿Te animás a usar peluca o maquillaje especial?",
    opciones: [
      { texto: "¡Sí, el que sea!", valor: "si" },
      { texto: "Prefiero algo sin peluca", valor: "no" }
    ]
  },
  {
    id: "ocasion",
    texto: "¿Para qué ocasión lo querés?",
    opciones: [
      { texto: "Una convención", valor: "convencion" },
      { texto: "Una sesión de fotos", valor: "foto" },
      { texto: "Halloween o una fiesta", valor: "halloween" }
    ]
  }
];

// ---------------------------------------------------------
// 3. ESTADO DEL JUEGO
// ---------------------------------------------------------
const juego = document.querySelector("#juego");
let indice = 0;        // número de la pregunta actual
let respuestas = {};   // acá se guardan las respuestas del usuario

// ---------------------------------------------------------
// 4. FUNCIONES AUXILIARES
// ---------------------------------------------------------

// Crea un elemento HTML con clases y texto (textContent evita
// inyectar HTML que venga de la API)
function crear(etiqueta, clases = "", texto = "") {
  const elemento = document.createElement(etiqueta);
  if (clases) elemento.className = clases;
  if (texto) elemento.textContent = texto;
  return elemento;
}

// Vacía la zona del juego
function limpiar() {
  juego.replaceChildren();
}

// Pasa un texto a minúsculas, sin tildes ni símbolos
function normalizar(texto) {
  return String(texto)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

// Consulta la API Jikan. Si tarda más de 8 segundos o falla, lanza error.
async function pedirApi(ruta) {
  const control = new AbortController();
  const temporizador = setTimeout(() => control.abort(), 8000);

  try {
    const respuesta = await fetch(API + ruta, { signal: control.signal });
    if (!respuesta.ok) throw new Error("Error " + respuesta.status);
    const json = await respuesta.json();
    return json.data;
  } finally {
    clearTimeout(temporizador);
  }
}

// Busca animes por nombre (para la pregunta del anime favorito)
function buscarAnimes(texto) {
  return pedirApi(`/anime?q=${encodeURIComponent(texto)}&limit=5&sfw=true`);
}

// Busca la foto de un personaje por su nombre
async function traerImagenPersonaje(nombre) {
  const datos = await pedirApi(
    `/characters?q=${encodeURIComponent(nombre)}&order_by=favorites&sort=desc&limit=1`
  );
  return datos.length > 0 ? datos[0].images.jpg.image_url : null;
}

// Trae el personaje principal más popular de un anime
async function traerPersonajePrincipal(malId) {
  const datos = await pedirApi(`/anime/${malId}/characters`);
  const principales = datos
    .filter(item => item.role === "Main")
    .sort((a, b) => b.favorites - a.favorites);

  if (principales.length === 0) return null;
  return {
    nombre: principales[0].character.name,
    imagen: principales[0].character.images.jpg.image_url
  };
}

// ¿El personaje pertenece al anime que eligió el usuario?
// Se compara el nombre de la serie con todos los títulos que da la API.
function coincideSerie(personaje, anime) {
  if (!anime) return false;

  return anime.titulos.some(titulo => {
    const t = normalizar(titulo);
    return t.length >= 4 && personaje.alias.some(alias => t.includes(alias) || alias.includes(t));
  });
}

// ---------------------------------------------------------
// 5. PUNTAJE: decide qué personaje recomendar
// ---------------------------------------------------------
function puntuar(personaje, r) {
  let puntos = 0;
  const motivos = []; // frases que se muestran al final

  // Anime favorito (+5)
  if (coincideSerie(personaje, r.anime)) {
    puntos += 5;
    motivos.push(`Es de ${personaje.serie}, tu anime favorito.`);
  }

  // Género de anime (+3)
  if (personaje.generoAnime === r.generoAnime) {
    puntos += 3;
    motivos.push("Es de un tipo de historia que te gusta.");
  }

  // Personalidad (+3)
  if (personaje.personalidad === r.personalidad) {
    puntos += 3;
    motivos.push(`Su personalidad (${personaje.personalidad}) se parece a la tuya.`);
  }

  // Dificultad: exacta (+3), cercana (+1)
  const diferencia = Math.abs(personaje.dificultad - r.dificultad);
  if (diferencia === 0) {
    puntos += 3;
    motivos.push("Tiene la dificultad que buscabas.");
  } else if (diferencia === 1) {
    puntos += 1;
  }

  // Sin peluca (+2)
  if (r.peluca === "no" && !personaje.peluca) {
    puntos += 2;
    motivos.push("No necesita peluca.");
  }

  // Ocasión (+1)
  if (r.ocasion === "convencion" && personaje.dificultad >= 2) {
    puntos += 1;
    motivos.push("Se luce mucho en una convención.");
  }
  if (r.ocasion === "foto" && personaje.dificultad <= 2) {
    puntos += 1;
    motivos.push("Queda genial en fotos.");
  }
  if (r.ocasion === "halloween" && (personaje.generoAnime === "terror" || personaje.personalidad === "misteriosa")) {
    puntos += 1;
    motivos.push("Va perfecto para Halloween.");
  }

  return { personaje, puntos, motivos };
}

// Filtra por género, puntúa a todos y elige al mejor
// (si hay empate, elige al azar entre los que empatan)
function calcularResultado() {
  const candidatos = personajes.filter(p =>
    respuestas.genero === "cualquiera" || p.genero === respuestas.genero
  );

  const puntuados = candidatos.map(p => puntuar(p, respuestas));
  const maximo = Math.max(...puntuados.map(p => p.puntos));
  const mejores = puntuados.filter(p => p.puntos === maximo);

  return mejores[Math.floor(Math.random() * mejores.length)];
}

// ---------------------------------------------------------
// 6. PANTALLAS
// ---------------------------------------------------------

// Pantalla de inicio
function mostrarInicio() {
  indice = 0;
  respuestas = {};
  limpiar();

  const tarjeta = crear("div", "card card-body text-center p-4");
  const texto = crear(
    "p",
    "fs-5",
    "Respondé 7 preguntas y te recomendamos de qué personaje hacer cosplay."
  );
  const boton = crear("button", "btn btn-dark btn-lg", "¡Empezar!");
  boton.type = "button";
  boton.addEventListener("click", mostrarPregunta);

  tarjeta.append(texto, boton);
  juego.append(tarjeta);
}

// Muestra la pregunta actual con su barra de progreso
function mostrarPregunta() {
  const pregunta = preguntas[indice];
  limpiar();

  // Barra de progreso
  const porcentaje = Math.round((indice / preguntas.length) * 100);
  const progreso = crear("div", "progress juego-progreso mb-3");
  progreso.setAttribute("role", "progressbar");
  progreso.setAttribute("aria-label", "Progreso del juego");
  progreso.setAttribute("aria-valuenow", porcentaje);
  progreso.setAttribute("aria-valuemin", "0");
  progreso.setAttribute("aria-valuemax", "100");
  const barra = crear("div", "progress-bar");
  barra.style.width = porcentaje + "%";
  progreso.append(barra);

  const contador = crear("p", "text-body-secondary mb-1", `Pregunta ${indice + 1} de ${preguntas.length}`);
  const titulo = crear("h2", "h4 lato-bold mb-3", pregunta.texto);
  titulo.tabIndex = -1; // permite enfocarlo para lectores de pantalla

  juego.append(progreso, contador, titulo);

  if (pregunta.tipo === "buscador") {
    mostrarBuscadorAnime();
  } else {
    // Un botón por cada opción
    const lista = crear("div", "d-grid gap-2");
    pregunta.opciones.forEach(opcion => {
      const boton = crear("button", "btn btn-outline-dark juego-opcion", opcion.texto);
      boton.type = "button";
      boton.addEventListener("click", () => responder(pregunta.id, opcion.valor));
      lista.append(boton);
    });
    juego.append(lista);
  }

  titulo.focus();
}

// Pregunta del anime favorito: buscador conectado a la API
function mostrarBuscadorAnime() {
  const formulario = crear("form", "d-flex gap-2 mb-3");
  const campo = crear("input", "form-control");
  campo.type = "search";
  campo.placeholder = "Escribí el nombre (ej: Naruto)";
  campo.setAttribute("aria-label", "Nombre del anime");
  campo.required = true;

  const botonBuscar = crear("button", "btn btn-dark", "Buscar");
  botonBuscar.type = "submit";
  formulario.append(campo, botonBuscar);

  const resultados = crear("div", "d-grid gap-2 mb-3");

  // Botón para saltear la pregunta
  const omitir = crear("button", "btn btn-link text-dark", "No tengo uno favorito / omitir");
  omitir.type = "button";
  omitir.addEventListener("click", () => responder("anime", null));

  formulario.addEventListener("submit", async evento => {
    evento.preventDefault(); // evita que la página se recargue
    const texto = campo.value.trim();
    if (texto.length < 2) return;

    resultados.replaceChildren(crear("p", "text-body-secondary mb-0", "Buscando..."));

    try {
      const animes = await buscarAnimes(texto);
      resultados.replaceChildren();

      if (animes.length === 0) {
        resultados.append(crear("p", "mb-0", "No encontramos ese anime. Probá con otro nombre."));
        return;
      }

      // Un botón por cada anime encontrado
      animes.forEach(anime => {
        const boton = crear("button", "btn btn-outline-dark juego-opcion", anime.title_english || anime.title);
        boton.type = "button";
        boton.addEventListener("click", () => {
          // Guardamos el id y todos los títulos para compararlos después
          const titulos = [anime.title, anime.title_english, anime.title_japanese]
            .concat((anime.titles || []).map(t => t.title))
            .filter(Boolean);
          responder("anime", { malId: anime.mal_id, titulos });
        });
        resultados.append(boton);
      });
    } catch (error) {
      // Si la API falla, el juego puede continuar igual
      resultados.replaceChildren(
        crear("p", "text-danger mb-0", "No pudimos conectar con la API. Probá de nuevo o tocá \"omitir\".")
      );
    }
  });

  juego.append(formulario, resultados, omitir);
}

// Guarda la respuesta y pasa a la siguiente pregunta (o al resultado)
function responder(id, valor) {
  respuestas[id] = valor;
  indice++;

  if (indice < preguntas.length) {
    mostrarPregunta();
  } else {
    mostrarResultado();
  }
}

// Pantalla final: calcula el resultado y pide las fotos a la API
async function mostrarResultado() {
  const { personaje, motivos } = calcularResultado();

  limpiar();
  juego.append(crear("p", "text-center fs-5", "Armando tu recomendación..."));

  // Se piden a la vez la foto del ganador y (si hace falta) un
  // personaje principal del anime favorito. Si alguna falla, no pasa nada.
  const [resImagen, resExtra] = await Promise.allSettled([
    traerImagenPersonaje(personaje.nombre),
    respuestas.anime && !coincideSerie(personaje, respuestas.anime)
      ? traerPersonajePrincipal(respuestas.anime.malId)
      : Promise.resolve(null)
  ]);

  const imagen = resImagen.status === "fulfilled" ? resImagen.value : null;
  const extra = resExtra.status === "fulfilled" ? resExtra.value : null;

  dibujarResultado(personaje, motivos, imagen, extra);
}

// Dibuja la tarjeta con la recomendación
function dibujarResultado(personaje, motivos, imagen, extra) {
  limpiar();

  const tarjeta = crear("article", "card text-center");

  // Foto del personaje (o un ícono si no se pudo cargar)
  if (imagen) {
    const foto = crear("img", "card-img-top juego-resultado-imagen");
    foto.src = imagen;
    foto.alt = `Imagen de ${personaje.nombre}`;
    tarjeta.append(foto);
  } else {
    const icono = crear("i", "bi bi-person-circle display-1 py-4");
    icono.setAttribute("aria-hidden", "true");
    tarjeta.append(icono);
  }

  const cuerpo = crear("div", "card-body p-4");
  cuerpo.append(
    crear("p", "text-body-secondary mb-1", "Tu cosplay ideal es..."),
    crear("h2", "h3 lato-bold", personaje.nombre),
    crear("p", "text-body-secondary", personaje.serie)
  );

  // Motivos de la recomendación
  if (motivos.length > 0) {
    const lista = crear("ul", "list-unstyled text-start mb-3");
    motivos.forEach(motivo => lista.append(crear("li", "mb-1", "✔ " + motivo)));
    cuerpo.append(lista);
  }

  // Dificultad en palabras
  const nivel = ["", "Fácil", "Intermedio", "Épico"][personaje.dificultad];
  cuerpo.append(crear("p", "fw-bold", `Dificultad: ${nivel}`));

  // Sugerencia extra con un personaje del anime favorito (viene de la API)
  if (extra) {
    const caja = crear("div", "border rounded p-3 mb-3 text-start");
    caja.append(crear("p", "mb-0", `Si preferís quedarte con tu anime favorito, también podrías hacer a ${extra.nombre}.`));
    cuerpo.append(caja);
  }

  // Botones finales
  const acciones = crear("div", "d-flex flex-wrap justify-content-center gap-2");

  const verCosplays = crear("a", "btn btn-dark", "Ver mis cosplays");
  verCosplays.href = "portafolio/cosplay.html";

  const contacto = crear("a", "btn btn-outline-dark", "Quiero que me lo hagan");
  contacto.href = "contacto.html";

  const reiniciar = crear("button", "btn btn-outline-dark", "Volver a jugar");
  reiniciar.type = "button";
  reiniciar.addEventListener("click", mostrarInicio);

  acciones.append(verCosplays, contacto, reiniciar);
  cuerpo.append(acciones);

  tarjeta.append(cuerpo);
  juego.append(tarjeta);
}

// ---------------------------------------------------------
// 7. INICIO
// ---------------------------------------------------------
if (juego) {
  mostrarInicio();
}