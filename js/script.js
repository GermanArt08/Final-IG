const siteHeader = document.querySelector(".site-header");

if (siteHeader) {
  const updateHeaderSize = () => {
    siteHeader.classList.toggle("is-compact", window.scrollY > 64);
  };

  window.addEventListener("scroll", updateHeaderSize, { passive: true });
  updateHeaderSize();
}
