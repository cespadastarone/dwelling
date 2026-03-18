(function () {
  const mount = document.getElementById("collections");
  if (!mount) return;

  const collections = [
    {
      id: "featured",
      type: "top",
      title: "Destacados",
      showAll: true,
      showMap: true,
      carouselClass: "carousel-featured",
      items: [
        {
          title: "Velázquez 40",
          meta: "Barrio de Salamanca · 150 m² · 3.200.000 € · 2 hab · 2 baños",
          coverClass: "warm",
          lat: "40.4269",
          lng: "-3.6826",
          link: "detalle.html",
        },
        {
          title: "Serrano 110",
          meta: "Barrio de Salamanca · 185 m² · 3.600.000 € · 3 hab · 2 baños",
          coverClass: "sand",
          lat: "40.4385",
          lng: "-3.6860",
          link: "detalle.html",
        },
        {
          title: "Génova 12",
          meta: "Chamberí · 85 m² · 2.150.000 € · 1 hab · 1 baño",
          coverClass: "warm",
          lat: "40.4292",
          lng: "-3.6925",
          link: "detalle.html",
        },
        {
          title: "Claudio Coello 88",
          meta: "Barrio de Salamanca · 120 m² · 2.400.000 € · 1 hab · 3 baños",
          coverClass: "ivory",
          lat: "40.4319",
          lng: "-3.6837",
          link: "detalle.html",
        },
        {
          title: "Goya 22",
          meta: "Barrio de Salamanca · 90 m² · 2.150.000 € · 1 hab · 1 baño",
          coverClass: "sand",
          lat: "40.4257",
          lng: "-3.6757",
          link: "detalle.html",
        },
      ],
    },
    {
      id: "recently",
      type: "featured",
      title: "Vistos recientemente",
      showAll: true,
      showMap: true,
      carouselClass: "carousel-recent",
      items: [
        {
          title: "Claudio Coello 88",
          meta: "Barrio de Salamanca · 120 m² · 2.400.000 € · 1 hab · 3 baños",
          coverClass: "warm",
          lat: "40.4319",
          lng: "-3.6837",
          link: "detalle.html",
        },
        {
          title: "Raimundo 16",
          meta: "Barrio de Salamanca · 135 m² · 2.950.000 € · 2 hab · 2 baños",
          coverClass: "sand",
          lat: "40.4375",
          lng: "-3.6845",
          link: "detalle.html",
        },
        {
          title: "Velázquez 40",
          meta: "Barrio de Salamanca · 150 m² · 3.200.000 € · 2 hab · 2 baños",
          coverClass: "ivory",
          lat: "40.4269",
          lng: "-3.6826",
          link: "detalle.html",
        },
        {
          title: "Serrano 110",
          meta: "Barrio de Salamanca · 185 m² · 3.600.000 € · 3 hab · 2 baños",
          coverClass: "warm",
          lat: "40.4385",
          lng: "-3.6860",
          link: "detalle.html",
        },
        {
          title: "Goya 22",
          meta: "Barrio de Salamanca · 90 m² · 2.150.000 € · 1 hab · 1 baño",
          coverClass: "sand",
          lat: "40.4257",
          lng: "-3.6757",
          link: "detalle.html",
        },
        {
          title: "Alcalá 41",
          meta: "Barrio de Salamanca · 140 m² · 2.750.000 € · 2 hab · 2 baños",
          coverClass: "ivory",
          lat: "40.4199",
          lng: "-3.6896",
          link: "detalle.html",
        },
      ],
    },
    {
      id: "favorites",
      type: "featured",
      title: "Favoritos",
      showAll: true,
      showMap: true,
      carouselClass: "",
      cardSize: "square",
      items: [
        {
          title: "Génova 12",
          meta: "Chamberí · 85 m² · 2.150.000 € · 1 hab · 1 baño",
          coverClass: "sand",
          lat: "40.4292",
          lng: "-3.6925",
          link: "detalle.html",
        },
        {
          title: "O'Donnell 22",
          meta: "Retiro · 120 m² · 2.800.000 € · 2 hab · 2 baños",
          coverClass: "ivory",
          lat: "40.4214",
          lng: "-3.6768",
          link: "detalle.html",
        },
        {
          title: "Velázquez 40",
          meta: "Barrio de Salamanca · 150 m² · 3.200.000 € · 2 hab · 2 baños",
          coverClass: "warm",
          lat: "40.4269",
          lng: "-3.6826",
          link: "detalle.html",
        },
        {
          title: "Claudio Coello 88",
          meta: "Barrio de Salamanca · 120 m² · 2.400.000 € · 1 hab · 3 baños",
          coverClass: "sand",
          lat: "40.4319",
          lng: "-3.6837",
          link: "detalle.html",
        },
        {
          title: "Serrano 110",
          meta: "Barrio de Salamanca · 185 m² · 3.600.000 € · 3 hab · 2 baños",
          coverClass: "ivory",
          lat: "40.4385",
          lng: "-3.6860",
          link: "detalle.html",
        },
      ],
    },
    {
      id: "ana",
      type: "coleccion",
      title: "Colección de Ana Perez",
      showAll: true,
      showMap: true,
      items: [
        {
          title: "Raimundo Fernández 8",
          meta: "Villa Verde · 120 m² · 2.400.000 €",
          tag: "Barrio de Salamanca",
          coverClass: "",
          lat: "40.4375",
          lng: "-3.6845",
        },
        {
          title: "Génova 12",
          meta: "Loft Luz · 85 m² · 2.150.000 €",
          tag: "Chamberí",
          coverClass: "alt",
          lat: "40.4292",
          lng: "-3.6925",
        },
        {
          title: "O'Donnell 22",
          meta: "Terraza Sur · 120 m² · 2.800.000 €",
          tag: "Retiro",
          coverClass: "dark",
          lat: "40.4214",
          lng: "-3.6768",
        },
        {
          title: "Serrano 110",
          meta: "Ático Prado · 185 m² · 3.600.000 €",
          tag: "Salamanca",
          coverClass: "gold",
          lat: "40.4385",
          lng: "-3.6860",
        },
      ],
    },
    {
      id: "paloma",
      type: "coleccion",
      title: "Colección de Paloma Gonzalez",
      showAll: true,
      showMap: true,
      items: [
        {
          title: "Raimundo Fernández 8",
          meta: "Villa Verde · 120 m² · 2.400.000 €",
          tag: "Barrio de Salamanca",
          coverClass: "",
          lat: "40.4375",
          lng: "-3.6845",
        },
        {
          title: "Génova 12",
          meta: "Loft Luz · 85 m² · 2.150.000 €",
          tag: "Chamberí",
          coverClass: "alt",
          lat: "40.4292",
          lng: "-3.6925",
        },
        {
          title: "O'Donnell 22",
          meta: "Terraza Sur · 120 m² · 2.800.000 €",
          tag: "Retiro",
          coverClass: "dark",
          lat: "40.4214",
          lng: "-3.6768",
        },
        {
          title: "Serrano 110",
          meta: "Ático Prado · 185 m² · 3.600.000 €",
          tag: "Salamanca",
          coverClass: "gold",
          lat: "40.4385",
          lng: "-3.6860",
        },
      ],
    },
    {
      id: "carmen",
      type: "coleccion",
      title: "Colección de Carmen Estebanez",
      showAll: true,
      showMap: true,
      items: [
        {
          title: "Raimundo Fernández 8",
          meta: "Villa Verde · 120 m² · 2.400.000 €",
          tag: "Barrio de Salamanca",
          coverClass: "",
          lat: "40.4375",
          lng: "-3.6845",
        },
        {
          title: "Génova 12",
          meta: "Loft Luz · 85 m² · 2.150.000 €",
          tag: "Chamberí",
          coverClass: "alt",
          lat: "40.4292",
          lng: "-3.6925",
        },
        {
          title: "O'Donnell 22",
          meta: "Terraza Sur · 120 m² · 2.800.000 €",
          tag: "Retiro",
          coverClass: "dark",
          lat: "40.4214",
          lng: "-3.6768",
        },
        {
          title: "Serrano 110",
          meta: "Ático Prado · 185 m² · 3.600.000 €",
          tag: "Salamanca",
          coverClass: "gold",
          lat: "40.4385",
          lng: "-3.6860",
        },
      ],
    },
  ];

  const renderSection = (collection) => {
    if (!collection || !collection.type) return null;
    const section = document.createElement("section");
    section.className = collection.type === "coleccion" ? "section" : "section cards-section";
    section.dataset.animate = "";
    section.dataset.collection = collection.id;

    const head = document.createElement("div");
    head.className = "section-head";
    head.innerHTML = `<h2>${collection.title}</h2>`;

    if (collection.showAll || collection.showMap) {
      const actions = document.createElement("div");
      actions.className = "section-actions";
      if (collection.showAll) {
        const link = document.createElement("a");
        link.href = collection.allLink || "#";
        link.textContent = "Ver todos >";
        actions.appendChild(link);
      }
      if (collection.showMap) {
        const mapBtn = document.createElement("button");
        mapBtn.className = "ghost";
        mapBtn.type = "button";
        mapBtn.dataset.mapCollection = collection.id;
        mapBtn.textContent = "Ver mapa";
        actions.appendChild(mapBtn);
      }
      head.appendChild(actions);
    }

    section.appendChild(head);

    const body = renderBody(collection);
    if (body) section.appendChild(body);

    return section;
  };

  const renderBody = (collection) => {
    switch (collection.type) {
      case "top":
        return renderTop(collection);
      case "featured":
        return renderFeatured(collection);
      case "coleccion":
        return renderColeccion(collection);
      default:
        return null;
    }
  };

  const renderTop = (collection) => {
    const carousel = document.createElement("div");
    carousel.className = `carousel ${collection.carouselClass || ""}`.trim();
    carousel.id = collection.id;

    collection.items.forEach((item, index) => {
      const wrapper = document.createElement("div");
      wrapper.className = "rank-item";
      wrapper.innerHTML = `
        <span class="rank-badge">${index + 1}</span>
        <a class="card-link" href="${item.link || "detalle.html"}">
          <article class="card wide rank-card" data-lat="${item.lat}" data-lng="${item.lng}" data-title="${item.title}">
            <div class="card-cover ${item.coverClass || ""}"></div>
            <div class="card-body">
              <h3>${item.title}</h3>
              <p>${item.meta || ""}</p>
            </div>
          </article>
        </a>
      `;
      carousel.appendChild(wrapper);
    });

    return carousel;
  };

  const renderFeatured = (collection) => {
    const carousel = document.createElement("div");
    carousel.className = `carousel ${collection.carouselClass || ""}`.trim();
    carousel.id = collection.id;
    const cardSize = collection.cardSize || "wide";

    collection.items.forEach((item) => {
      const link = document.createElement("a");
      link.className = "card-link";
      link.href = item.link || "detalle.html";
      link.innerHTML = `
        <article class="card ${cardSize}" data-lat="${item.lat}" data-lng="${item.lng}" data-title="${item.title}">
          <div class="card-cover ${item.coverClass || ""}"></div>
          <div class="card-body">
            <h3>${item.title}</h3>
            <p>${item.meta || ""}</p>
          </div>
        </article>
      `;
      carousel.appendChild(link);
    });

    return carousel;
  };

  const renderColeccion = (collection) => {
    const grid = document.createElement("div");
    grid.className = "grid";

    collection.items.forEach((item) => {
      const tile = document.createElement("article");
      const coverClass = item.coverClass ? ` ${item.coverClass}` : "";
      tile.className = "tile";
      tile.dataset.lat = item.lat;
      tile.dataset.lng = item.lng;
      tile.dataset.title = item.title;
      tile.innerHTML = `
        <div class="tile-cover${coverClass}"></div>
        <div class="tile-body">
          <p class="tile-tag">${item.tag || ""}</p>
          <h3>${item.title}</h3>
          <p>${item.meta || ""}</p>
        </div>
      `;
      grid.appendChild(tile);
    });

    return grid;
  };

  const fragment = document.createDocumentFragment();
  collections.forEach((collection) => {
    const section = renderSection(collection);
    if (section) fragment.appendChild(section);
  });

  mount.appendChild(fragment);
})();
