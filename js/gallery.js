/**
 * gallery.js
 * Mengatur filter kategori galeri di galeri.html dan lightbox foto interaktif
 * yang dapat dibuka dari galeri.html maupun carousel Beranda.
 */

import { GALLERY_ITEMS } from './data.js';

export function initGallery() {
  const lightboxController = createLightboxController();
  initGalleryGrid(lightboxController.open);
  return lightboxController;
}

function createLightboxController() {
  const lightbox = document.querySelector('#gallery-lightbox');
  if (!lightbox) {
    return { open: () => {} };
  }

  const imgEl = lightbox.querySelector('#lightbox-image');
  const titleEl = lightbox.querySelector('#lightbox-title');
  const locationEl = lightbox.querySelector('#lightbox-location');
  const captionEl = lightbox.querySelector('#lightbox-caption');
  const creditEl = lightbox.querySelector('#lightbox-credit');
  const counterEl = lightbox.querySelector('#lightbox-counter');
  const prevBtn = lightbox.querySelector('#lightbox-prev');
  const nextBtn = lightbox.querySelector('#lightbox-next');
  const closeBtns = lightbox.querySelectorAll('[data-close-lightbox]');

  let activeItems = GALLERY_ITEMS;
  let currentIndex = 0;
  let lastFocused = null;

  function renderSlide() {
    const item = activeItems[currentIndex];
    if (!item) return;

    if (imgEl) {
      imgEl.src = item.image;
      imgEl.alt = item.alt;
      imgEl.width = item.width;
      imgEl.height = item.height;
    }
    if (titleEl) titleEl.textContent = item.title;
    if (locationEl) locationEl.textContent = item.location;
    if (captionEl) captionEl.textContent = item.caption;
    if (creditEl) creditEl.textContent = `Sumber foto: ${item.credit}`;
    if (counterEl) {
      counterEl.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(activeItems.length).padStart(2, '0')}`;
    }
  }

  function open(items = GALLERY_ITEMS, startIndex = 0) {
    activeItems = items.length ? items : GALLERY_ITEMS;
    currentIndex = Math.max(0, Math.min(startIndex, activeItems.length - 1));
    lastFocused = document.activeElement;
    renderSlide();
    lightbox.hidden = false;
    document.body.classList.add('overflow-hidden');
    lightbox.querySelector('[data-close-lightbox]')?.focus();
  }

  function close() {
    lightbox.hidden = true;
    document.body.classList.remove('overflow-hidden');
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  prevBtn?.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + activeItems.length) % activeItems.length;
    renderSlide();
  });

  nextBtn?.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % activeItems.length;
    renderSlide();
  });

  closeBtns.forEach((btn) => btn.addEventListener('click', close));

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) close();
  });

  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') prevBtn?.click();
    if (event.key === 'ArrowRight') nextBtn?.click();
  });

  return { open };
}

function initGalleryGrid(openLightbox) {
  const filterBtns = document.querySelectorAll('[data-gallery-filter]');
  const cards = document.querySelectorAll('[data-gallery-card]');
  const countEl = document.querySelector('#gallery-filter-count');

  if (!cards.length) return;

  let activeFilter = 'semua';

  function getVisibleItems() {
    return GALLERY_ITEMS.filter(
      (item) => activeFilter === 'semua' || item.category === activeFilter
    );
  }

  function updateFilterUI() {
    let visible = 0;
    cards.forEach((card) => {
      const matches = activeFilter === 'semua' || card.dataset.category === activeFilter;
      card.hidden = !matches;
      if (matches) visible++;
    });

    if (countEl) {
      countEl.textContent = `Menampilkan ${visible} dokumentasi fotografi`;
    }

    if (window.FakturaMotion && typeof window.FakturaMotion.refresh === 'function') {
      window.FakturaMotion.refresh();
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.galleryFilter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.setAttribute('aria-pressed', String(active));
        b.className = active
          ? 'rounded-full bg-forest px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-ivory transition-colors'
          : 'rounded-full border border-charcoal/20 bg-white px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-charcoal/75 transition-colors hover:border-forest hover:text-forest';
      });
      updateFilterUI();
    });
  });

  cards.forEach((card) => {
    const trigger = card.querySelector('[data-open-lightbox]');
    trigger?.addEventListener('click', () => {
      const visibleItems = getVisibleItems();
      const targetId = card.dataset.galleryId;
      const idx = Math.max(0, visibleItems.findIndex((item) => item.id === targetId));
      openLightbox(visibleItems, idx);
    });
  });

  updateFilterUI();
}
