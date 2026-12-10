const mapaSanTelmo = L.map('mapaSanTelmo').setView([-34.6159, -58.3711], 19);

// Agrega el mapa base de OpenStreetMap y muestra el crédito requerido en la esquina.
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(mapaSanTelmo);

const mapaRamos = L.map('mapaRamos').setView([-34.65, -58.56], 14);

// Agrega el mapa base de OpenStreetMap y muestra el crédito requerido en la esquina.
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(mapaRamos);

