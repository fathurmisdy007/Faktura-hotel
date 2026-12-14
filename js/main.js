/**
 * main.js
 * Titik masuk utama JavaScript Faktura Hotel (ES6+ Modules -> dibundel ke js/bundle.js).
 */

import { FACILITIES } from './data.js';
import { initNavigation } from './navigation.js';
import { initAnimations } from './animations.js';
import { initRooms } from './rooms.js';
import { initGallery } from './gallery.js';
import { initCarousels } from './carousel.js';
import { initReservations } from './reservation.js';
import { initConfirmationPage } from './confirmation.js';

function initFacilityAccordion() {
  const accordion = document.querySelector('#facilities-accordion');
  if (!accordion) return;

  const items = accordion.querySelectorAll('.accordion-item');
  const visualImg = document.querySelector('#facility-active-image');
  const visualTitle = document.querySelector('#facility-active-title');
  const visualHours = document.querySelector('#facility-active-hours');

  items.forEach((item) => {
    const trigger = item.querySelector('.accordion-trigger');
    trigger?.addEventListener('click', () => {
      const facilityId = item.dataset.facilityId;
      const facility = FACILITIES.find((f) => f.id === facilityId);

      items.forEach((other) => {
        const isCurrent = other === item;
        other.dataset.open = String(isCurrent);
        other.querySelector('.accordion-trigger')?.setAttribute('aria-expanded', String(isCurrent));
      });

      if (facility && visualImg) {
        visualImg.style.opacity = '0.35';
        window.setTimeout(() => {
          visualImg.src = facility.image;
          visualImg.alt = facility.alt;
          visualImg.width = facility.width;
          visualImg.height = facility.height;
          visualImg.style.opacity = '1';
        }, 150);
      }

      if (facility && visualTitle) visualTitle.textContent = facility.title;
      if (facility && visualHours) visualHours.textContent = facility.hours;

      window.setTimeout(() => {
        window.FakturaMotion?.refresh();
      }, 440);
    });
  });
}

function initFaqAccordions() {
  const items = document.querySelectorAll('.faq-accordion-item');
  items.forEach((item) => {
    const btn = item.querySelector('.faq-trigger');
    btn?.addEventListener('click', () => {
      const isOpen = item.dataset.open === 'true';
      item.dataset.open = String(!isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
      window.setTimeout(() => {
        window.FakturaMotion?.refresh();
      }, 440);
    });
  });
}

function initYear() {
  document.querySelectorAll('[data-current-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
}

function boot() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  initYear();
  initNavigation();
  initFacilityAccordion();
  initFaqAccordions();
  initRooms();
  const lightbox = initGallery();
  initCarousels(lightbox.open);
  initReservations();
  initConfirmationPage();
  initAnimations();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
