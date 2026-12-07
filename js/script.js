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
