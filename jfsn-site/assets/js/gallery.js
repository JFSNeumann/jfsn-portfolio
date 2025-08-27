// === CONFIG & PATHS ===
const METADATA_URL = 'metadata.json';
const WEB_PATH     = 'web/';
const THUMB_PATH   = 'thumbs/';
const BLUR_PATH    = 'thumbs-blur/';
const BATCH_SIZE   = 30;

// === STATE ===
let allData = [];
let filteredData = [];
let index = 0;
let glightbox;
let currentDecade = 'All';
let currentCategory = 'All';
let searchTerm = '';
let currentView = 'grid';

// === CATEGORY ICONS & LIST ===
const CATEGORY_ICONS = {
  "Collaboration Pieces": "👥",
  "Faces & Torsos": "🧑‍🎨",
  "Gallery Images": "🖼️",
  "Guernica Inspired": "🌀",
  "Mr. Snowmann": "⛄",
  "Palm Trees": "🌴",
  "Studio Images": "🏢",
  "Videos": "🎬"
};
const CATEGORY_LIST = Object.keys(CATEGORY_ICONS);

// === DROPDOWN NAVIGATION ===
function setupDropdownFilters() {
  const decadeDropdown = document.getElementById('decade-dropdown');
  const categoryDropdown = document.getElementById('category-dropdown');

  decadeDropdown.addEventListener('change', () => {
    currentDecade = decadeDropdown.value;
    filterData();
    resetGallery();
    renderActiveFilters(); // 🆕
  });

  categoryDropdown.addEventListener('change', () => {
    currentCategory = categoryDropdown.value;
    filterData();
    resetGallery();
    renderActiveFilters(); // 🆕
  });
}

// === ACTIVE FILTER PILLS BAR ===
function renderActiveFilters() {
  const bar = document.getElementById('active-filters');
  let pills = '';
  if (currentDecade !== 'All') {
    pills += `<span class="filter-pill">${currentDecade}<button onclick="clearDecade(event)" title="Remove Decade Filter">×</button></span>`;
  }
  if (currentCategory !== 'All') {
    pills += `<span class="filter-pill">${currentCategory}<button onclick="clearCategory(event)" title="Remove Category Filter">×</button></span>`;
  }
  if (searchTerm) {
    pills += `<span class="filter-pill">"${searchTerm}"<button onclick="clearSearch(event)" title="Clear Search">×</button></span>`;
  }
  bar.innerHTML = pills;
}
window.clearDecade = e => { currentDecade = 'All'; filterData(); resetGallery(); renderActiveFilters(); };
window.clearCategory = e => { currentCategory = 'All'; filterData(); resetGallery(); renderActiveFilters(); };
window.clearSearch = e => { searchTerm = ''; document.getElementById('search').value = ''; filterData(); resetGallery(); renderActiveFilters(); };

// === CLEAR FILTER BUTTON (legacy) ===
function renderClearFilterBtn() {
  let bar = document.getElementById('clear-filter-bar');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'clear-filter-bar';
    bar.style = 'text-align:center;margin-bottom:1.1em;';
    // document.getElementById('category-bar').after(bar); // If you want to keep this, ensure #category-bar exists
  }
  if (currentCategory !== 'All' || currentDecade !== 'All' || searchTerm) {
    bar.innerHTML = `
      <button id="clear-filters-btn" class="filter-btn" style="background:#fff;color:#6366f1;border:1.5px solid #6366f1;font-weight:bold;margin-top:.3em;">
        × Clear
      </button>`;
    document.getElementById('clear-filters-btn').onclick = () => {
      currentCategory = 'All';
      currentDecade = 'All';
      searchTerm = '';
      document.getElementById('search').value = '';
      document.querySelectorAll('.category-btn, .timeline-decade').forEach(b => b.classList.remove('active'));
      filterData();
      resetGallery();
      renderClearFilterBtn();
      renderActiveFilters(); // 🆕
    };
  } else {
    bar.innerHTML = '';
  }
}

// === FILTER LOGIC ===
function filterData() {
  filteredData = allData.filter(item => {
    const matchDecade = currentDecade === 'All' || (Math.floor(item.year / 10) * 10 + 's') === currentDecade;
    const itemCats = Array.isArray(item.categories) ? item.categories : item.category ? [item.category] : [];
    const matchCategory = currentCategory === 'All' || itemCats.includes(currentCategory);
    const matchSearch = !searchTerm ||
      (item.title && item.title.toLowerCase().includes(searchTerm)) ||
      (item.year && String(item.year).includes(searchTerm)) ||
      (item.keywords && item.keywords.join(' ').toLowerCase().includes(searchTerm));
    return matchDecade && matchCategory && matchSearch;
  });
  index = 0;
}

// === GALLERY RENDERING (BATCH) ===
function renderBatch() {
  const gallery = document.getElementById('gallery');
  if (filteredData.length === 0) {
    gallery.innerHTML = `
      <div class="empty-state">
        <div style="font-size:3rem; opacity:.3; margin-bottom:.5em;">&#9785;</div>
        <h3>No artworks found</h3>
        <p>Try a different search, or pick another decade/category above.</p>
      </div>
    `;
    document.getElementById('load-more').style.display = 'none';
    return;
  }
  const end = Math.min(index + BATCH_SIZE, filteredData.length);
  for (; index < end; index++) {
    const item = filteredData[index];
    const card = document.createElement('div');
    card.className = 'artwork-card';
    card.style.setProperty('--i', index);

    // 🆕 Make whole card clickable (2)
    card.onclick = (e) => {
      if (!e.target.closest('a')) {
        const link = card.querySelector('a.glightbox');
        if (link) link.click();
      }
    };
    card.style.cursor = 'pointer';

    // Lightbox meta
    const lightboxMeta = [
      `<strong>${item.title || ''}</strong>`,
      item.year || '',
      item.medium || '',
      item.dimensions || ''
    ].filter(Boolean).join('<br>');

    // Card meta
    const metaHTML = [
      `<strong>${item.title || ''}</strong>`,
      item.year ? `<div><span title="Year" style="font-size:1.12em;color:#6366f1;">📅</span> ${item.year}</div>` : '',
      item.medium ? `<div><span title="Medium" style="font-size:1.12em;color:#6366f1;">🎨</span> ${item.medium}</div>` : '',
      item.dimensions ? `<div><span title="Dimensions" style="font-size:1.12em;color:#6366f1;">↔️</span> ${item.dimensions}</div>` : ''
    ].filter(Boolean).join('');

    card.innerHTML = `
      <a href="${WEB_PATH}${item.file}" class="glightbox" data-title="${lightboxMeta}" data-description="${item.description || ''}">
        <img
          src="${THUMB_PATH}${item.file}"
          data-blur="${BLUR_PATH}${item.file.replace('.avif', '.jpg')}"
          data-sharp="${THUMB_PATH}${item.file}"
          alt="${item.title || ''} (${item.year || ''}${item.medium ? ', ' + item.medium : ''}${item.dimensions ? ', ' + item.dimensions : ''})"
          class="gallery-thumb"
          loading="lazy"
        />
      </a>
      <div class="meta">${metaHTML}</div>
    `;
    gallery.appendChild(card);

    // Progressive loading: blur-to-sharp if blur thumbnail exists
    const img = card.querySelector('img.gallery-thumb');
    if (img) {
      const blurSrc = img.getAttribute('data-blur');
      const sharpSrc = img.getAttribute('data-sharp');
      
      // Only attempt blur-to-sharp if blur thumbnail exists
      if (blurSrc && blurSrc !== sharpSrc) {
        img.onload = function () {
          if (sharpSrc) {
            const sharpImg = new Image();
            sharpImg.src = sharpSrc;
            sharpImg.onload = function () {
              img.src = sharpImg.src;
              img.classList.add('loaded');
              img.style.transition = 'opacity 0.5s ease';
              img.style.opacity = '1';
            };
          }
        };
      } else {
        // No blur thumbnail, just show sharp image
        img.classList.add('loaded');
        img.style.opacity = '1';
      }

      if (img.complete) img.onload();
    }
  }

  // 🆕 Animate card fade-in (6)
  setTimeout(() => {
    document.querySelectorAll('.gallery-grid .artwork-card').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), 40 * i);
    });
  }, 50);

  if (glightbox) glightbox.destroy();
  glightbox = GLightbox({
    selector: '.glightbox',
    touchNavigation: true,
    loop: false,
    closeButton: true
  });
  document.getElementById('load-more').style.display = index < filteredData.length ? 'block' : 'none';
}

// === GALLERY RESET ===
function resetGallery() {
  const gallery = document.getElementById('gallery');
  gallery.innerHTML = '';
  gallery.classList.toggle('masonry', currentView === 'masonry');
  gallery.classList.toggle('grid-view', currentView !== 'masonry');
  renderBatch();
}

// === DOM READY ===
document.addEventListener('DOMContentLoaded', () => {
  setupDropdownFilters();

  // Shuffle
  document.getElementById('shuffle-btn').onclick = () => {
    filteredData.sort(() => Math.random() - 0.5);
    index = 0;
    resetGallery();
  };

  // Search
  document.getElementById('search').oninput = (e) => {
    searchTerm = e.target.value.trim().toLowerCase();
    filterData();
    resetGallery();
    renderActiveFilters(); // 🆕
  };

  // Load more
  document.getElementById('load-more').onclick = renderBatch;

  // View toggles
  document.getElementById('grid-view-btn').onclick = () => {
    currentView = 'grid';
    document.getElementById('grid-view-btn').classList.add('active');
    document.getElementById('masonry-view-btn').classList.remove('active');
    resetGallery();
  };
  document.getElementById('masonry-view-btn').onclick = () => {
    currentView = 'masonry';
    document.getElementById('grid-view-btn').classList.remove('active');
    document.getElementById('masonry-view-btn').classList.add('active');
    resetGallery();
  };

  // Infinite scroll (intersection observer)
  new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && index < filteredData.length) renderBatch();
  }).observe(document.getElementById('scroll-sentinel'));

  // 🆕 Back to top button: fade/bounce
  const backBtn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 200) backBtn.classList.add('show');
    else backBtn.classList.remove('show');
  });
  backBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  // Load metadata and initialize gallery
  fetch(METADATA_URL)
    .then(r => r.json())
    .then(data => {
      allData = data;
      filterData();
      resetGallery();
      renderActiveFilters(); // 🆕
      // Initialize hero fade grid
      const thumbFiles = data.map(item => item.file);
      const uniqueThumbs = [...new Set(thumbFiles)];
      if (uniqueThumbs.length) initFadeGrid(uniqueThumbs);
    })
    .catch(e => {
      document.getElementById('gallery').innerHTML = '<p style="text-align:center;color:#b00">Could not load metadata.json.</p>';
      console.error(e);
    });
});

// === KEYBOARD NAVIGATION ===
document.addEventListener('keydown', e => {
  if (document.body.classList.contains('glightbox-open')) return;
  const active = document.activeElement;
  if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) return;
  if (e.key === 'ArrowRight') document.getElementById('gallery').scrollBy({ left: 320, behavior: 'smooth' });
  if (e.key === 'ArrowLeft') document.getElementById('gallery').scrollBy({ left: -320, behavior: 'smooth' });
  if (e.key === 'Home') document.getElementById('gallery').scrollTo({ left: 0, behavior: 'smooth' });
  if (e.key === 'End') document.getElementById('gallery').scrollTo({ left: 99999, behavior: 'smooth' });
});

// === HERO FADE GRID ===
const FADE_GRID_ROWS = 3;
const FADE_GRID_COLS = 6;
const FADE_GRID_SIZE = FADE_GRID_ROWS * FADE_GRID_COLS;
const FADE_GRID_INTERVAL = 4800;
const FADE_GRID_FADE_COUNT = 7;

let fadeGridImages = [];
let fadeGridCurrent = [];

function initFadeGrid(thumbFilenames) {
  const grid = document.getElementById('fade-grid');
  grid.innerHTML = '';
  fadeGridImages = [...thumbFilenames];
  fadeGridCurrent = Array.from({ length: FADE_GRID_SIZE }, (_, i) => thumbFilenames[i % thumbFilenames.length]);
  for (let i = 0; i < FADE_GRID_SIZE; i++) {
    const cell = document.createElement('div');
    cell.className = 'fade-grid-cell';

    const file = fadeGridCurrent[i];
    const isVideo = /\.(mp4|mov|webm)$/i.test(file);

    let mediaElemA, mediaElemB;
    if (isVideo) {
      mediaElemA = document.createElement('video');
      mediaElemA.src = THUMB_PATH + file;
      mediaElemA.autoplay = true;
      mediaElemA.muted = true;
      mediaElemA.loop = true;
      mediaElemA.playsInline = true;
      mediaElemA.className = 'active';
      mediaElemB = mediaElemA.cloneNode(true);
      mediaElemB.className = '';
    } else {
      mediaElemA = document.createElement('img');
      mediaElemA.src = THUMB_PATH + file;
      mediaElemA.className = 'active';
      mediaElemB = document.createElement('img');
      mediaElemB.src = THUMB_PATH + file;
      mediaElemB.className = '';
    }

    const caption = document.createElement('div');
    caption.className = 'fade-grid-caption';
    const meta = allData.find(item => item.file === file);
    caption.textContent = meta && meta.title ? meta.title : file.replace(/\.[^/.]+$/, '');

    cell.appendChild(mediaElemB);
    cell.appendChild(mediaElemA);
    cell.appendChild(caption);
    grid.appendChild(cell);
    cell.dataset.top = 'A';
  }
  setInterval(() => randomFadeGridCells(FADE_GRID_FADE_COUNT), FADE_GRID_INTERVAL);
}

function randomFadeGridCells(count) {
  const grid = document.getElementById('fade-grid');
  const cells = Array.from(grid.children);
  if (!cells.length || !fadeGridImages.length) return;
  const indices = [];
  while (indices.length < count) {
    const idx = Math.floor(Math.random() * cells.length);
    if (!indices.includes(idx)) indices.push(idx);
  }
  indices.forEach(idx => {
    const cell = cells[idx];
    const isATop = cell.dataset.top === 'A';
    const used = new Set(fadeGridCurrent);
    const currentSrc = (() => {
      const el = isATop ? cell.children[1] : cell.children[0];
      return el.tagName === 'VIDEO' ? el.src.split('/').pop() : el.src.split('/').pop();
    })();
    const available = fadeGridImages.filter(f => !used.has(f) || f === currentSrc);
    if (!available.length) return;
    const newFile = available[Math.floor(Math.random() * available.length)];
    fadeGridCurrent[idx] = newFile;
    const meta = allData.find(item => item.file === newFile);
    cell.querySelector('.fade-grid-caption').textContent =
      meta && meta.title ? meta.title : newFile.replace(/\.[^/.]+$/, '');

    const isVideo = /\.(mp4|mov|webm)$/i.test(newFile);
    let nextMedia;
    if (isVideo) {
      nextMedia = document.createElement('video');
      nextMedia.src = THUMB_PATH + newFile;
      nextMedia.autoplay = true;
      nextMedia.muted = true;
      nextMedia.loop = true;
      nextMedia.playsInline = true;
      nextMedia.className = '';
    } else {
      nextMedia = document.createElement('img');
      nextMedia.src = THUMB_PATH + newFile;
      nextMedia.className = '';
    }

    const topElem = isATop ? cell.children[1] : cell.children[0];
    const bottomElem = isATop ? cell.children[0] : cell.children[1];

    cell.replaceChild(nextMedia, bottomElem);

    setTimeout(() => {
      nextMedia.classList.add('active');
      topElem.classList.remove('active');
      cell.dataset.top = isATop ? 'B' : 'A';
    }, 60);
  });
}
