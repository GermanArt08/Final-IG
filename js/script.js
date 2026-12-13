const siteHeader = document.querySelector(".site-header");

if (siteHeader) {
  const updateHeaderSize = () => {
    const isCompact = siteHeader.classList.contains("is-compact");
    const threshold = isCompact ? 28 : 72;

    siteHeader.classList.toggle("is-compact", window.scrollY > threshold);
  };

  window.addEventListener("scroll", updateHeaderSize, { passive: true });
  updateHeaderSize();
}
// Marca en el menú el link de la página actual (clase "active" de Bootstrap)
function marcarPaginaActualEnMenu() {
  const quitarIndex = ruta => ruta.replace(/index\.html$/, "");
  const rutaActual = quitarIndex(window.location.pathname);

  document.querySelectorAll(".site-navbar .nav-link, .site-navbar .dropdown-item").forEach(enlace => {
    // Se ignoran los links vacíos (los que solo abren un dropdown)
    if (enlace.getAttribute("href") === "#") return;

    // enlace.href ya viene como dirección completa, así que sirve con rutas como ../
    const rutaEnlace = quitarIndex(new URL(enlace.href).pathname);
    if (rutaEnlace !== rutaActual) return;

    enlace.classList.add("active");
    enlace.setAttribute("aria-current", "page"); // para lectores de pantalla

    // Si está dentro de un dropdown, también se marca el botón del menú ("Portafolio", etc.)
    const botonMenu = enlace.closest(".dropdown")?.querySelector(".dropdown-toggle");
    if (botonMenu) botonMenu.classList.add("active");
  });
}

marcarPaginaActualEnMenu();