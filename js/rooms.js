/**
 * rooms.js
 * Mengatur modal detail kamar ("Lihat Detail") di Beranda & Halaman Kamar,
 * serta filter kategori/kapasitas pada halaman kamar.html.
 */

import { ROOMS, formatRupiah } from './data.js';

export function initRooms() {
  initRoomDetailModal();
  initRoomFilters();
}

function initRoomDetailModal() {
  const modal = document.querySelector('#room-detail-modal');
  if (!modal) return;

  const closeBtns = modal.querySelectorAll('[data-close-room-modal]');
  const imgEl = modal.querySelector('#room-modal-image');
  const categoryEl = modal.querySelector('#room-modal-category');
  const titleEl = modal.querySelector('#room-modal-title');
  const taglineEl = modal.querySelector('#room-modal-tagline');
  const descEl = modal.querySelector('#room-modal-desc');
  const specsEl = modal.querySelector('#room-modal-specs');
  const amenitiesEl = modal.querySelector('#room-modal-amenities');
  const rateEl = modal.querySelector('#room-modal-rate');
  const pageLinkEl = modal.querySelector('#room-modal-page-link');
  const reserveLinkEl = modal.querySelector('#room-modal-reserve-link');

  let lastFocused = null;

  function openModal(roomId) {
    const room = ROOMS.find((item) => item.id === roomId || item.slug === roomId);
    if (!room) return;

    lastFocused = document.activeElement;

    if (imgEl) {
      imgEl.src = room.image;
      imgEl.alt = room.imageAlt;
      imgEl.width = room.width;
      imgEl.height = room.height;
    }
    if (categoryEl) categoryEl.textContent = `${room.categoryLabel} • Kamar ${room.roomRange.first}–${room.roomRange.last}`;
    if (titleEl) titleEl.textContent = room.name;
    if (taglineEl) taglineEl.textContent = room.tagline;
    if (descEl) descEl.textContent = room.fullDesc;
    if (rateEl) rateEl.textContent = formatRupiah(room.rate);

    if (specsEl) {
      specsEl.innerHTML = `
        <div class="rounded-xl bg-ivory p-3.5">
          <span class="block text-[10px] uppercase tracking-[0.18em] text-olive">Kapasitas</span>
          <strong class="mt-1 block text-sm font-semibold text-charcoal">Maks. ${room.maxGuests} tamu</strong>
        </div>
        <div class="rounded-xl bg-ivory p-3.5">
          <span class="block text-[10px] uppercase tracking-[0.18em] text-olive">Luas Ruang</span>
          <strong class="mt-1 block text-sm font-semibold text-charcoal">${room.area}</strong>
        </div>
        <div class="rounded-xl bg-ivory p-3.5">
          <span class="block text-[10px] uppercase tracking-[0.18em] text-olive">Tempat Tidur</span>
          <strong class="mt-1 block text-sm font-semibold text-charcoal">${room.bedType}</strong>
        </div>
      `;
    }

    if (amenitiesEl) {
      amenitiesEl.innerHTML = '';
      room.amenities.forEach((amenity) => {
        const li = document.createElement('li');
        li.className = 'flex items-center gap-2.5 text-sm text-charcoal/80';
        li.innerHTML = '<span class="h-1.5 w-1.5 rounded-full bg-gold shrink-0" aria-hidden="true"></span>';
        const span = document.createElement('span');
        span.textContent = amenity;
        li.appendChild(span);
        amenitiesEl.appendChild(li);
      });
    }

    if (pageLinkEl) {
      pageLinkEl.href = `kamar.html#${room.slug}`;
    }

    if (reserveLinkEl) {
      reserveLinkEl.href = `kontak.html?kamar=${encodeURIComponent(room.slug)}#formulir-reservasi`;
    }

    modal.hidden = false;
    document.body.classList.add('overflow-hidden');
    modal.querySelector('[data-close-room-modal]')?.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove('overflow-hidden');
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  document.querySelectorAll('[data-open-room]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.dataset.openRoom);
    });
  });

  closeBtns.forEach((btn) => btn.addEventListener('click', closeModal));

  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}

function initRoomFilters() {
  const filterButtons = document.querySelectorAll('[data-room-filter]');
  const capacitySelect = document.querySelector('#filter-kapasitas');
  const roomCards = document.querySelectorAll('[data-room-card]');
  const countEl = document.querySelector('#rooms-filter-count');
  const emptyState = document.querySelector('#rooms-empty-state');
  const resetBtn = document.querySelector('#rooms-reset-filter');

  if (!roomCards.length) return;

  let activeCategory = 'semua';

  function applyFilters() {
    const minGuests = Number(capacitySelect?.value || 0);
    let visibleCount = 0;

    roomCards.forEach((card) => {
      const cat = card.dataset.category;
      const cap = Number(card.dataset.capacity || 0);
      const matchesCategory = activeCategory === 'semua' || cat === activeCategory;
      const matchesCapacity = !minGuests || cap >= minGuests;
      const isVisible = matchesCategory && matchesCapacity;

      card.hidden = !isVisible;
      if (isVisible) visibleCount++;
    });

    if (countEl) {
      countEl.textContent = `Menampilkan ${visibleCount} dari ${roomCards.length} pilihan ruang`;
    }
    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }

    if (window.FakturaMotion && typeof window.FakturaMotion.refresh === 'function') {
      window.FakturaMotion.refresh();
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.roomFilter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.setAttribute('aria-pressed', String(active));
        b.className = active
          ? 'rounded-full bg-forest px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-ivory transition-colors'
          : 'rounded-full border border-charcoal/20 bg-white px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-charcoal/75 transition-colors hover:border-forest hover:text-forest';
      });
      applyFilters();
    });
  });

  capacitySelect?.addEventListener('change', applyFilters);

  resetBtn?.addEventListener('click', () => {
    activeCategory = 'semua';
    if (capacitySelect) capacitySelect.value = '';
    filterButtons.forEach((b) => {
      const active = b.dataset.roomFilter === 'semua';
      b.setAttribute('aria-pressed', String(active));
      b.className = active
        ? 'rounded-full bg-forest px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-ivory transition-colors'
        : 'rounded-full border border-charcoal/20 bg-white px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-charcoal/75 transition-colors hover:border-forest hover:text-forest';
    });
    applyFilters();
  });

  applyFilters();
}
