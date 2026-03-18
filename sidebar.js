(function () {
  const mount = document.querySelector('[data-ui="sidebar"]');
  if (!mount) return;

  fetch('ui/sidebar.html')
    .then((res) => {
      if (!res.ok) throw new Error('Sidebar fetch failed');
      return res.text();
    })
    .then((html) => {
      mount.innerHTML = html;
      const currentPage = (location.pathname.split("/").pop() || "index.html").toLowerCase();

      if (currentPage === "index.html" || currentPage === "favoritos.html") {
        const nav = mount.querySelector(".nav");
        const items = nav ? Array.from(nav.querySelectorAll(".nav-item")) : [];
        const visitas = items.find((link) => (link.getAttribute("href") || "").toLowerCase() === "visitas.html");
        if (visitas) {
          const text = visitas.querySelector(".nav-text");
          if (text) text.textContent = "Colecciones";
        }

        const mapItem = items.find((link) => link.dataset.action === "map");
        if (mapItem) mapItem.remove();

        if (nav) {
          const favoritos = document.createElement("a");
          favoritos.className = "nav-item";
          favoritos.href = "favoritos.html";
          favoritos.dataset.action = "favorites";
          favoritos.innerHTML = [
            '<span class="nav-icon" aria-hidden="true">',
            '<svg viewBox="0 0 24 24" role="presentation">',
            '<path d="M12 20s-7-4.5-7-9a4 4 0 0 1 7-2.7A4 4 0 0 1 19 11c0 4.5-7 9-7 9z"></path>',
            "</svg>",
            "</span>",
            '<span class="nav-text">Favoritos</span>',
          ].join("");
          nav.appendChild(favoritos);
        }

        const pill = mount.querySelector(".actions .pill");
        if (pill) pill.setAttribute("aria-label", "Perfil");
      }

      if (window.openFilterModal) {
        setupSearchTrigger(mount);
      }

      mount.querySelectorAll(".nav-item").forEach((link) => {
        const href = (link.getAttribute("href") || "").toLowerCase();
        if (href && href === currentPage) {
          link.setAttribute("aria-current", "page");
        }
      });
    })
    .catch((err) => {
      console.warn('Sidebar render failed', err);
    });
})();

function setupSearchTrigger(mount) {
  const input = mount.querySelector(".search input");
  if (!input) return;
  input.readOnly = true;
  input.addEventListener("focus", () => {
    input.blur();
    window.openFilterModal?.();
  });
  input.addEventListener("click", (event) => {
    event.preventDefault();
    window.openFilterModal?.();
  });
}
