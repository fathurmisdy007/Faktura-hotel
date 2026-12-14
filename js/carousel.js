/**
 * carousel.js
 * Mengatur carousel galeri editorial pada Beranda dan tombol geser horizontal di perangkat mobile.
 */

import { GALLERY_ITEMS } from './data.js';

export function initCarousels(onOpenLightbox) {
  initHorizontalControls();
  initStoryGalleryCarousel(onOpenLightbox);
}

function initHorizontalControls() {
  const viewport = document.querySelector('.horizontal-viewport');
  const prevBtn = document.querySelector('#horizontal-prev');
  const nextBtn = document.querySelector('#horizontal-next');
  const counterEl = document.querySelector('#horizontal-counter');
  const progressBar = document.querySelector('#horizontal-progress');
  const panels = viewport ? Array.from(viewport.querySelectorAll('.horizontal-panel')) : [];

  if (!viewport) return;

  const isDesktopPinned = () => window.innerWidth >= 900 && window.innerHeight >= 620;
  const scrollStep = () => Math.max(240, viewport.clientWidth * 0.78);

  const syncMobileHorizontalState = () => {
    if (isDesktopPinned() || !panels.length) return;
    const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
    const scrollLeft = viewport.scrollLeft;
    const vpRect = viewport.getBoundingClientRect();

    let dominantIdx = 0;
    let bestOverlap = -1;
    panels.forEach((panel, idx) => {
      const pRect = panel.getBoundingClientRect();
      const overlap = Math.max(0, Math.min(vpRect.right, pRect.right) - Math.max(vpRect.left, pRect.left));
      if (overlap > bestOverlap) {
        bestOverlap = overlap;
        dominantIdx = idx;
      }
    });

    if (scrollLeft <= 12) {
      dominantIdx = 0;
    } else if (maxScroll > 0 && scrollLeft >= maxScroll - 12) {
      dominantIdx = panels.length - 1;
    }

    if (counterEl) {
      counterEl.textContent = `${String(dominantIdx + 1).padStart(2, '0')} / ${String(panels.length).padStart(2, '0')}`;
    }

    if (progressBar) {
      const ratio = maxScroll > 0 ? Math.max(0.25, scrollLeft / maxScroll) : 0.25;
      progressBar.style.transform = `scaleX(${Math.min(1, ratio)})`;
    }

    if (prevBtn) {
      const atStart = scrollLeft <= 8;
      prevBtn.disabled = atStart;
      prevBtn.classList.toggle('opacity-40', atStart);
    }

    if (nextBtn) {
      const atEnd = maxScroll > 0 && scrollLeft >= maxScroll - 8;
      nextBtn.disabled = atEnd;
      nextBtn.classList.toggle('opacity-40', atEnd);
    }
  };

  prevBtn?.addEventListener('click', () => {
    viewport.scrollBy({ left: -scrollStep(), behavior: 'smooth' });
  });

  nextBtn?.addEventListener('click', () => {
    viewport.scrollBy({ left: scrollStep(), behavior: 'smooth' });
  });

  viewport.addEventListener('scroll', syncMobileHorizontalState, { passive: true });
  window.addEventListener('resize', syncMobileHorizontalState, { passive: true });
  syncMobileHorizontalState();
}

function initStoryGalleryCarousel(onOpenLightbox) {
  const stage = document.querySelector('#story-carousel');
  if (!stage) return;

  const featuredItems = GALLERY_ITEMS.slice(0, 6);
  const imgEl = stage.querySelector('#carousel-active-image');
  const titleEl = stage.querySelector('#carousel-active-title');
  const locEl = stage.querySelector('#carousel-active-location');
  const captionEl = stage.querySelector('#carousel-active-caption');
  const counterEl = stage.querySelector('#carousel-counter');
  const dotsContainer = stage.querySelector('#carousel-dots');
  const prevBtn = stage.querySelector('#carousel-prev');
  const nextBtn = stage.querySelector('#carousel-next');
  const zoomBtn = stage.querySelector('#carousel-zoom');

  if (!imgEl || !featuredItems.length) return;

  let currentIndex = 0;

  function renderDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    featuredItems.forEach((item, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `h-2 rounded-full transition-all duration-300 ${
        index === currentIndex ? 'w-8 bg-forest' : 'w-2 bg-charcoal/25 hover:bg-charcoal/45'
      }`;
      dot.setAttribute('aria-label', `Tampilkan foto ${index + 1}: ${item.title}`);
      dot.setAttribute('aria-current', String(index === currentIndex));
      dot.addEventListener('click', () => goToSlide(index));
      dotsContainer.appendChild(dot);
    });
  }

  function goToSlide(nextIndex) {
    currentIndex = (nextIndex + featuredItems.length) % featuredItems.length;
    const item = featuredItems[currentIndex];

    imgEl.style.opacity = '0.35';
    window.setTimeout(() => {
      imgEl.src = item.image;
      imgEl.alt = item.alt;
      imgEl.width = item.width;
      imgEl.height = item.height;
      imgEl.style.opacity = '1';
    }, 140);

    if (titleEl) titleEl.textContent = item.title;
    if (locEl) locEl.textContent = item.location;
    if (captionEl) captionEl.textContent = item.caption;
    if (counterEl) {
      counterEl.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(featuredItems.length).padStart(2, '0')}`;
    }

    renderDots();
  }

  prevBtn?.addEventListener('click', () => goToSlide(currentIndex - 1));
  nextBtn?.addEventListener('click', () => goToSlide(currentIndex + 1));

  zoomBtn?.addEventListener('click', () => {
    if (typeof onOpenLightbox === 'function') {
      onOpenLightbox(featuredItems, currentIndex);
    }
  });

  // Dukungan swipe sentuh pada perangkat mobile
  let touchStartX = 0;
  stage.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  stage.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 45) {
      goToSlide(diff < 0 ? currentIndex + 1 : currentIndex - 1);
    }
  }, { passive: true });

  goToSlide(0);
}
