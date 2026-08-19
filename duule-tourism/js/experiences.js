/* ==================================================
   DUULE TOURISM — EXPERIENCES
   ================================================== */

(function () {
  const FALLBACK_EXPERIENCES = [
    { "id": "beach-ocean", "name": "Beach & Ocean", "motif": "boat", "short": "Relax beside clear waters and endless horizons.", "long": "From the calm shallows of Berbera to the wide, empty sands of Lughaya, Somaliland's coastline offers warm water, quiet beaches and dramatic sunsets over the Gulf of Aden.", "image": "assets/images/experiences/beach-ocean.webp", "alt": "Sunset over the Berbera coastline, Somaliland" },
    { "id": "nature-mountains", "name": "Nature & Mountains", "motif": "mountains", "short": "Explore dramatic landscapes and highland scenery.", "long": "Climb from the coastal plain into the cool highlands of Daallo and Sheikh, where juniper forest, mist and sweeping escarpment views feel worlds away from the desert below.", "image": "assets/images/experiences/nature-mountains.webp", "alt": "Forested escarpment in the Somaliland highlands" },
    { "id": "history-heritage", "name": "History & Heritage", "motif": "rockart", "short": "Step into ancient stories preserved across generations.", "long": "Somaliland's past is written into its landscape, from the painted rock shelters of Laas Geel to the coral-stone ruins of Zeila.", "image": "assets/images/experiences/history-heritage.webp", "alt": "Historic coral-stone ruins of Zeila, Somaliland" },
    { "id": "culture", "name": "Culture", "motif": "city", "short": "Experience traditions, hospitality and everyday life.", "long": "Poetry, tea houses, bustling markets and generous hospitality define daily life across Somaliland's towns and cities.", "image": "assets/images/experiences/culture.webp", "alt": "A woman in traditional dress walking a camel across the Somaliland countryside" },
    { "id": "adventure", "name": "Adventure", "motif": "mountains", "short": "For travelers seeking unforgettable landscapes.", "long": "Mountain roads, coastal cliffs and remote villages reward travelers willing to venture beyond the capital.", "image": "assets/images/experiences/adventure.webp", "alt": "Travelers exploring a rock shelter overlook near Laas Geel, Somaliland" },
    { "id": "photography", "name": "Photography", "motif": "coral", "short": "Capture places, people and moments worth remembering.", "long": "Golden coastal light, ancient rock art and dramatic mountain vistas make Somaliland a rewarding destination for photographers." }
  ];

  const grid = document.querySelector('[data-experiences-grid]');
  if (!grid) return;

  const isPreview = grid.hasAttribute('data-preview');
  const pathPrefix = isPreview ? '' : '../';

  function mediaTemplate(x) {
    if (x.image) {
      const alt = x.alt || x.name;
      return `<img class="dest-card-media" src="${pathPrefix}${x.image}" alt="${alt}" loading="lazy" decoding="async">`;
    }
    return `<div class="dest-card-media motif" data-motif="${x.motif}"></div>`;
  }

  function cardTemplate(x) {
    const text = isPreview ? x.short : x.long;
    return `
      <article class="exp-card">
        ${mediaTemplate(x)}
        <div class="dest-card-overlay"></div>
        <div class="exp-card-body">
          <h3>${x.name}</h3>
          <p>${text}</p>
          <div class="exp-card-arrow">${icon('arrowUpRight')}</div>
        </div>
      </article>`;
  }

  function render(list) {
    grid.innerHTML = list.map(cardTemplate).join('');
    grid.querySelectorAll('.motif[data-motif]').forEach((el) => {
      el.innerHTML = motifSVG(el.getAttribute('data-motif'));
    });
  }

  async function loadData() {
    try {
      const path = isPreview ? 'data/experiences.json' : '../data/experiences.json';
      const res = await fetch(path);
      if (!res.ok) throw new Error('fetch failed');
      return await res.json();
    } catch (err) {
      return FALLBACK_EXPERIENCES;
    }
  }

  loadData().then((data) => {
    const list = isPreview ? data.slice(0, 6) : data;
    render(list);
  });
})();
