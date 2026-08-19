/* ==================================================
   DUULE TOURISM — DESTINATIONS
   Renders destination cards from data/destinations.json (with an
   embedded fallback so the page still works when opened directly
   from disk, where local fetch() requests are blocked by the browser).
   ================================================== */

(function () {
  const FALLBACK_DESTINATIONS = [
    { "id": "berbera", "name": "Berbera", "location": "Woqooyi Galbeed Coast", "category": "Coast", "motif": "boat", "description": "A historic Red Sea port where turquoise water meets golden shoreline, once a trading harbor on the ancient incense route.", "image": "assets/images/destinations/berbera.webp", "alt": "Sunset over Berbera's coastline with a traditional wooden boat anchored near shore" },
    { "id": "laas-geel", "name": "Laas Geel", "location": "Near Hargeisa", "category": "Heritage", "motif": "rockart", "description": "One of Africa's best-preserved rock art sites, with vivid paintings of cattle and herders dating back thousands of years.", "image": "assets/images/destinations/laas-geel.webp", "alt": "Ancient painted rock art of cattle and herders at Laas Geel, Somaliland" },
    { "id": "daallo", "name": "Daallo Mountains", "location": "Sanaag Region", "category": "Mountains", "motif": "mountains", "description": "Misty highland forests and dramatic escarpments rising above the coastal plain.", "image": "assets/images/destinations/daallo-mountains.webp", "alt": "Dramatic highland escarpment and forested cliffs of the Daallo mountain range" },
    { "id": "zeila", "name": "Zeila", "location": "Awdal Region", "category": "Heritage", "motif": "coral", "description": "A weathered coral-stone port town tracing centuries of trade with the Arabian Peninsula.", "image": "assets/images/destinations/zeila.webp", "alt": "Weathered coral-stone arches of the historic ruins of Zeila at dusk" },
    { "id": "sheikh", "name": "Sheikh", "location": "Sahil Region", "category": "Mountains", "motif": "mountains", "description": "A cool highland town known for pine-covered slopes and colonial-era architecture.", "image": "assets/images/destinations/sheikh.webp", "alt": "The winding mountain road through the Sheikh pass, Somaliland" },
    { "id": "maydh", "name": "Maydh", "location": "Sanaag Coast", "category": "Coast", "motif": "boat", "description": "A remote fishing village with a striking blue-domed shrine on the Gulf of Aden." },
    { "id": "hargeisa", "name": "Hargeisa", "location": "Capital City", "category": "Cities", "motif": "city", "description": "The capital and cultural heart of Somaliland, alive with markets and poetry.", "image": "assets/images/destinations/hargeisa.webp", "alt": "Aerial view of Hargeisa with its mountain backdrop at golden hour" },
    { "id": "borama", "name": "Borama", "location": "Awdal Region", "category": "Cities", "motif": "city", "description": "A green, tree-lined university town in the western highlands." },
    { "id": "lughaya", "name": "Lughaya", "location": "Awdal Coast", "category": "Coast", "motif": "boat", "description": "A quiet coastal town with wide beaches largely untouched by development.", "image": "assets/images/destinations/lughaya.webp", "alt": "A wide, undeveloped sandy beach along the coast near Lughaya" },
    { "id": "las-qorey", "name": "Las Qorey", "location": "Sanaag Coast", "category": "Coast", "motif": "coral", "description": "A small eastern coastal town where mountains meet the sea.", "image": "assets/images/destinations/las-qorey.webp", "alt": "Coastal mountains meeting the sea near Las Qorey, Somaliland" }
  ];

  const grid = document.querySelector('[data-destinations-grid]');
  if (!grid) return;

  const isPreview = grid.hasAttribute('data-preview');
  const pathPrefix = isPreview ? '' : '../';
  const filterBar = document.querySelector('[data-filter-bar]');
  const params = new URLSearchParams(window.location.search);
  const query = (params.get('q') || '').toLowerCase().trim();

  function mediaTemplate(d) {
    if (d.image) {
      const alt = d.alt || `${d.name}, ${d.location}`;
      return `<img class="dest-card-media" src="${pathPrefix}${d.image}" alt="${alt}" loading="lazy" decoding="async">`;
    }
    return `<div class="dest-card-media motif" data-motif="${d.motif}"></div>`;
  }

  function cardTemplate(d) {
    return `
      <article class="dest-card" data-category="${d.category}">
        ${mediaTemplate(d)}
        <div class="dest-card-overlay"></div>
        <div class="dest-card-body">
          <span class="dest-card-category">${d.category}</span>
          <h3>${d.name}</h3>
          <div class="dest-card-location">${icon('pin')}<span>${d.location}</span></div>
          <p class="dest-card-desc">${d.description}</p>
          <a class="dest-card-link" href="#" aria-label="Explore ${d.name}">Explore ${icon('arrowRight')}</a>
        </div>
      </article>`;
  }

  function render(list) {
    grid.innerHTML = list.map(cardTemplate).join('');
    grid.querySelectorAll('.motif[data-motif]').forEach((el) => {
      el.innerHTML = motifSVG(el.getAttribute('data-motif'));
    });
    grid.querySelectorAll('.dest-card').forEach((el, i) => {
      el.classList.add('card-enter');
      el.style.animationDelay = `${i * 45}ms`;
    });
  }

  function applyFilter(category) {
    let list = FALLBACK_DESTINATIONS;
    if (category && category !== 'All') {
      list = list.filter((d) => d.category === category);
    }
    render(list);
  }

  function setupFilters() {
    if (!filterBar) return;
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      filterBar.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilter(btn.dataset.filter);
    });
  }

  async function loadData() {
    try {
      const path = isPreview ? 'data/destinations.json' : '../data/destinations.json';
      const res = await fetch(path);
      if (!res.ok) throw new Error('fetch failed');
      const data = await res.json();
      return data;
    } catch (err) {
      return FALLBACK_DESTINATIONS;
    }
  }

  loadData().then((data) => {
    FALLBACK_DESTINATIONS.splice(0, FALLBACK_DESTINATIONS.length, ...data);
    let initial = FALLBACK_DESTINATIONS;
    if (isPreview) {
      initial = FALLBACK_DESTINATIONS.slice(0, 5);
    } else if (query) {
      initial = FALLBACK_DESTINATIONS.filter(
        (d) => d.name.toLowerCase().includes(query) || d.location.toLowerCase().includes(query) || d.category.toLowerCase().includes(query)
      );
    }
    render(initial);
    if (!isPreview) setupFilters();
  });
})();
