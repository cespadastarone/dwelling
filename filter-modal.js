(function () {
  const mount = document.body;
  if (!mount || document.getElementById("filter-modal")) return;

  const backdrop = document.createElement("div");
  backdrop.className = "modal-backdrop";
  backdrop.id = "filter-backdrop";
  backdrop.hidden = true;

  const modal = document.createElement("div");
  modal.className = "modal filter-modal";
  modal.id = "filter-modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "filter-title");
  modal.hidden = true;
  modal.innerHTML = `
    <div class="modal-header">
      <button class="modal-back" type="button" id="filter-back" aria-label="Volver">←</button>
      <h3 id="filter-title">Buscar inmueble</h3>
      <button class="modal-close" type="button" id="filter-close" aria-label="Cerrar">×</button>
    </div>
    <div class="modal-body">
      <div class="visit-field">
        <label for="filter-zone">Zona</label>
        <div class="multi-select" id="filter-zone">
          <button class="multi-select-trigger" type="button" aria-haspopup="listbox" aria-expanded="false">
            <span class="multi-select-label">Elegir zona</span>
          </button>
          <div class="multi-select-panel" role="listbox" aria-multiselectable="true">
            <label class="multi-select-option">
              <input type="checkbox" value="Salamanca" />
              <span>Salamanca</span>
            </label>
            <label class="multi-select-option">
              <input type="checkbox" value="Chamberí" />
              <span>Chamberí</span>
            </label>
            <label class="multi-select-option">
              <input type="checkbox" value="Retiro" />
              <span>Retiro</span>
            </label>
            <label class="multi-select-option">
              <input type="checkbox" value="Centro" />
              <span>Centro</span>
            </label>
          </div>
        </div>
      </div>
      <div>
        <div class="visit-field">
          <label>Precio</label>
        </div>
        <div class="filter-row">
          <div class="visit-field">
            <input type="number" inputmode="numeric" placeholder="Mínimo" />
          </div>
          <div class="visit-field">
            <input type="number" inputmode="numeric" placeholder="Máximo" />
          </div>
        </div>
      </div>
      <div>
        <div class="visit-field">
          <label>Tamaño m²</label>
        </div>
        <div class="filter-row">
          <div class="visit-field">
            <input type="number" inputmode="numeric" placeholder="Mínimo" />
          </div>
          <div class="visit-field">
            <input type="text" placeholder="Indiferente" />
          </div>
        </div>
      </div>
      <div>
        <div class="visit-field">
          <label>Tipo de vivienda</label>
        </div>
        <div class="filter-options">
          <label class="filter-check">
            <input type="checkbox" />
            <span>Piso</span>
          </label>
          <label class="filter-check">
            <input type="checkbox" />
            <span>Ático</span>
          </label>
          <label class="filter-check">
            <input type="checkbox" />
            <span>Dúplex</span>
          </label>
          <label class="filter-check">
            <input type="checkbox" />
            <span>Loft</span>
          </label>
        </div>
      </div>
      <div>
        <div class="visit-field">
          <label>Habitaciones</label>
        </div>
        <div class="filter-pills" role="group" aria-label="Habitaciones">
          <button class="pill-option" type="button">Todo</button>
          <button class="pill-option" type="button">1+</button>
          <button class="pill-option is-selected" type="button">2+</button>
          <button class="pill-option" type="button">3+</button>
          <button class="pill-option" type="button">4+</button>
        </div>
      </div>
      <div>
        <div class="visit-field">
          <label>Baños</label>
        </div>
        <div class="filter-pills" role="group" aria-label="Baños">
          <button class="pill-option is-selected" type="button">Todo</button>
          <button class="pill-option" type="button">1+</button>
          <button class="pill-option" type="button">2+</button>
          <button class="pill-option" type="button">3+</button>
          <button class="pill-option" type="button">4+</button>
        </div>
      </div>
      <div>
        <div class="visit-field">
          <label>Estado</label>
        </div>
        <div class="filter-options">
          <label class="filter-check">
            <input type="checkbox" />
            <span>Obra nueva</span>
          </label>
          <label class="filter-check">
            <input type="checkbox" checked />
            <span>Buen estado</span>
          </label>
          <label class="filter-check">
            <input type="checkbox" checked />
            <span>Reformado</span>
          </label>
          <label class="filter-check">
            <input type="checkbox" />
            <span>A reformar</span>
          </label>
        </div>
      </div>
      <div>
        <div class="visit-field">
          <label>Otras características</label>
        </div>
        <div class="filter-options">
          <label class="filter-check">
            <input type="checkbox" />
            <span>Portería</span>
          </label>
          <label class="filter-check">
            <input type="checkbox" checked />
            <span>Terraza</span>
          </label>
        </div>
      </div>
      <div class="filter-actions">
        <button class="ghost filter-clear" type="button" id="filter-clear">
          <span aria-hidden="true">
            <svg viewBox="0 0 24 24" role="presentation">
              <path d="M4 7h16"></path>
              <path d="M9 7V5h6v2"></path>
              <path d="M9 10v7"></path>
              <path d="M15 10v7"></path>
              <rect x="6" y="7" width="12" height="12" rx="2"></rect>
            </svg>
          </span>
          Borrar filtros
        </button>
        <button class="filter-apply" type="button" id="filter-apply">
          <span aria-hidden="true">
            <svg viewBox="0 0 24 24" role="presentation">
              <circle cx="11" cy="11" r="6"></circle>
              <path d="M16.5 16.5L21 21"></path>
            </svg>
          </span>
          Aplicar
        </button>
      </div>
    </div>
  `;

  mount.appendChild(backdrop);
  mount.appendChild(modal);

  const open = () => {
    modal.hidden = false;
    backdrop.hidden = false;
    document.body.classList.add("modal-open");
  };

  const close = () => {
    modal.hidden = true;
    backdrop.hidden = true;
    document.body.classList.remove("modal-open");
  };

  window.openFilterModal = open;
  window.closeFilterModal = close;

  modal.querySelector("#filter-back")?.addEventListener("click", close);
  modal.querySelector("#filter-close")?.addEventListener("click", close);
  backdrop.addEventListener("click", close);

  modal.querySelector("#filter-clear")?.addEventListener("click", () => {
    modal.querySelectorAll("input").forEach((el) => {
      if (el.type === "checkbox") el.checked = false;
      else el.value = "";
    });
    const zoneLabel = modal.querySelector(".multi-select-label");
    if (zoneLabel) zoneLabel.textContent = "Elegir zona";
  });

  modal.querySelector("#filter-apply")?.addEventListener("click", close);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
  setupMultiSelect(modal);
})();

function setupMultiSelect(modal) {
  const multi = modal.querySelector(".multi-select");
  if (!multi) return;
  const trigger = multi.querySelector(".multi-select-trigger");
  const panel = multi.querySelector(".multi-select-panel");
  const label = multi.querySelector(".multi-select-label");
  const checkboxes = Array.from(multi.querySelectorAll("input[type=\"checkbox\"]"));

  const updateLabel = () => {
    const selected = checkboxes.filter((cb) => cb.checked).map((cb) => cb.value);
    label.textContent = selected.length ? selected.join(", ") : "Elegir zona";
  };

  const closePanel = () => {
    trigger.setAttribute("aria-expanded", "false");
    panel.classList.remove("is-open");
  };

  trigger.addEventListener("click", () => {
    const isOpen = trigger.getAttribute("aria-expanded") === "true";
    trigger.setAttribute("aria-expanded", isOpen ? "false" : "true");
    panel.classList.toggle("is-open", !isOpen);
  });

  checkboxes.forEach((cb) => {
    cb.addEventListener("change", updateLabel);
  });

  document.addEventListener("click", (event) => {
    if (!multi.contains(event.target)) closePanel();
  });

  updateLabel();
}
