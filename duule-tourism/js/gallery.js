/* ==================================================
   DUULE TOURISM — GALLERY + LIGHTBOX
   ================================================== */

(function () {
  const FALLBACK_GALLERY = [
    { "id": "g1", "title": "Berbera Sunset", "category": "Coast", "motif": "boat", "image": "assets/images/hero/berbera-sunset.webp", "alt": "Sunset over the coast of Berbera, Somaliland, with a traditional boat anchored near shore" },
    { "id": "g2", "title": "Berbera Coastline", "category": "Coast", "motif": "coral" },
    { "id": "g3", "title": "Laas Geel Rock Art", "category": "Heritage", "motif": "rockart", "image": "assets/images/gallery/laas-geel-rock-art.webp", "alt": "Ancient painted rock art of cattle and herders at Laas Geel, Somaliland" },
    { "id": "g4", "title": "Daallo Escarpment", "category": "Mountains", "motif": "mountains", "image": "assets/images/gallery/daallo-mountains.webp", "alt": "Dramatic forested escarpment in the Daallo mountain range, Somaliland" },
    { "id": "g5", "title": "Zeila Ruins", "category": "Heritage", "motif": "coral", "image": "assets/images/gallery/zeila-coast.webp", "alt": "Coral-stone arches of the historic ruins of Zeila at dusk" },
    { "id": "g6", "title": "Sheikh Highlands", "category": "Mountains", "motif": "mountains", "image": "assets/images/gallery/sheikh-highlands.webp", "alt": "The winding mountain road through the Sheikh pass, Somaliland" },
    { "id": "g7", "title": "Hargeisa Streets", "category": "Culture", "motif": "city", "image": "assets/images/gallery/hargeisa-streets.webp", "alt": "Aerial view of Hargeisa with its mountain backdrop at golden hour" },
    { "id": "g8", "title": "Traditional Dhow", "category": "Coast", "motif": "boat" },
    { "id": "g9", "title": "Nomadic Life", "category": "Nature", "motif": "mountains", "image": "assets/images/gallery/traditional-life.webp", "alt": "A woman in traditional dress walking a camel across the Somaliland countryside" },
    { "id": "g10", "title": "Exploring Laas Geel", "category": "Heritage", "motif": "coral", "image": "assets/images/gallery/somaliland-culture.webp", "alt": "Travelers standing beneath a rock shelter overlook near the Laas Geel site, Somaliland" },
    { "id": "g11", "title": "Market Life", "category": "Culture", "motif": "city" },
    { "id": "g12", "title": "Las Qorey Cliffs", "category": "Coast", "motif": "mountains", "image": "assets/images/gallery/las-qorey-cliffs.webp", "alt": "Coastal mountains meeting the sea near Las Qorey, Somaliland" }
  ];

  const grid = document.querySelector('[data-gallery-grid]');
  if (!grid) return;

  const filterBar = document.querySelector('[data-filter-bar]');
  const lightbox = document.querySelector('.lightbox');
  const lightboxMedia = lightbox.querySelector('.lightbox-media');
  const lightboxTitle = lightbox.querySelector('.lightbox-info .title');
  const lightboxCat = lightbox.querySelector('.lightbox-info .cat');
  const btnClose = lightbox.querySelector('.lightbox-close');
  const btnPrev = lightbox.querySelector('.lightbox-prev');
  const btnNext = lightbox.querySelector('.lightbox-next');

  let currentList = FALLBACK_GALLERY;
  let currentIndex = 0;

  function itemMedia(item) {
    if (item.image) {
      const alt = item.alt || `${item.title}, ${item.category}, Somaliland`;
      return `<img src="../${item.image}" alt="${alt}" loading="lazy" decoding="async" width="800" height="600">`;
    }
    return `<div class="motif" data-motif="${item.motif}"></div>`;
  }

  function cardTemplate(item, i) {
    return `
      <figure class="gallery-item" data-category="${item.category}" data-index="${i}" tabindex="0" role="button" aria-label="Open ${item.title}">
        ${itemMedia(item)}
        <div class="gallery-zoom-icon">${icon('search')}</div>
        <figcaption class="gallery-caption">
          <span class="cat">${item.category}</span>
          <span class="title">${item.title}</span>
        </figcaption>
      </figure>`;
  }

  function render(list) {
    currentList = list;
    grid.innerHTML = list.map(cardTemplate).join('');
    grid.querySelectorAll('.motif[data-motif]').forEach((el) => {
      el.innerHTML = motifSVG(el.getAttribute('data-motif'));
    });
    grid.querySelectorAll('.gallery-item').forEach((el) => {
      el.addEventListener('click', () => openLightbox(parseInt(el.dataset.index, 10)));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(parseInt(el.dataset.index, 10)); }
      });
    });
  }

  function applyFilter(category) {
    const all = FALLBACK_GALLERY;
    const list = !category || category === 'All' ? all : all.filter((g) => g.category === category);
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

  function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    btnClose.focus();
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
  function updateLightbox() {
    const item = currentList[currentIndex];
    lightboxMedia.innerHTML = itemMedia(item);
    const m = lightboxMedia.querySelector('.motif[data-motif]');
    if (m) m.innerHTML = motifSVG(m.getAttribute('data-motif'));
    lightboxTitle.textContent = item.title;
    lightboxCat.textContent = item.category;
  }
  function step(delta) {
    currentIndex = (currentIndex + delta + currentList.length) % currentList.length;
    updateLightbox();
  }

  btnClose.addEventListener('click', closeLightbox);
  btnPrev.addEventListener('click', () => step(-1));
  btnNext.addEventListener('click', () => step(1));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  window.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  async function loadData() {
    try {
      const res = await fetch('../data/gallery.json');
      if (!res.ok) throw new Error('fetch failed');
      return await res.json();
    } catch (err) {
      return FALLBACK_GALLERY;
    }
  }

  loadData().then((data) => {
    FALLBACK_GALLERY.splice(0, FALLBACK_GALLERY.length, ...data);
    render(FALLBACK_GALLERY);
    setupFilters();
  });
})();
