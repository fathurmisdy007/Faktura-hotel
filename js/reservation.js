/**
 * reservation.js
 * Mengatur form simulasi reservasi pada Beranda (meneruskan parameter ke kontak.html)
 * dan form simulasi lengkap pada kontak.html (pemilih nomor kamar, estimasi biaya,
 * validasi tanggal, serta penyimpanan simulasi di localStorage browser).
 */

import { ROOMS, ROOM_BY_SLUG, formatRupiah } from './data.js';

const STORAGE_KEY = 'fakturaHotelSimulations';

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDaysIso(baseIso, days) {
  const date = new Date(`${baseIso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function calcNights(checkin, checkout) {
  if (!checkin || !checkout) return 0;
  const diff = Date.parse(`${checkout}T00:00:00Z`) - Date.parse(`${checkin}T00:00:00Z`);
  return Math.round(diff / 86400000);
}

export function initReservations() {
  initHeroReservationForm();
  initFullSimulationForm();
}

function initHeroReservationForm() {
  const form = document.querySelector('#hero-reservation-form');
  if (!form) return;

  const checkinInput = form.querySelector('#hero-checkin');
  const checkoutInput = form.querySelector('#hero-checkout');
  const guestsSelect = form.querySelector('#hero-tamu');
  const roomSelect = form.querySelector('#hero-kamar');
  const feedbackEl = form.querySelector('#hero-form-feedback');

  const todayIso = getTodayIso();
  const tomorrowIso = addDaysIso(todayIso, 1);

  if (checkinInput) {
    checkinInput.min = todayIso;
    if (!checkinInput.value) checkinInput.value = todayIso;
  }

  if (checkoutInput) {
    checkoutInput.min = tomorrowIso;
    if (!checkoutInput.value) checkoutInput.value = addDaysIso(todayIso, 2);
  }

  checkinInput?.addEventListener('change', () => {
    if (!checkinInput.value || !checkoutInput) return;
    const minCheckout = addDaysIso(checkinInput.value, 1);
    checkoutInput.min = minCheckout;
    if (checkoutInput.value <= checkinInput.value) {
      checkoutInput.value = minCheckout;
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const checkin = checkinInput?.value || '';
    const checkout = checkoutInput?.value || '';
    const tamu = guestsSelect?.value || '2';
    const kamar = roomSelect?.value || '';

    if (checkin < todayIso) {
      if (feedbackEl) feedbackEl.textContent = 'Tanggal check-in tidak boleh sebelum hari ini.';
      checkinInput?.focus();
      return;
    }

    if (!checkout || checkout <= checkin) {
      if (feedbackEl) feedbackEl.textContent = 'Tanggal check-out harus setelah tanggal check-in.';
      checkoutInput?.focus();
      return;
    }

    const selectedRoom = ROOM_BY_SLUG[kamar];
    if (selectedRoom && Number(tamu) > selectedRoom.maxGuests) {
      if (feedbackEl) {
        feedbackEl.textContent = `${selectedRoom.name} menampung maksimal ${selectedRoom.maxGuests} tamu.`;
      }
      guestsSelect?.focus();
      return;
    }

    const params = new URLSearchParams({
      checkin,
      checkout,
      tamu,
      kamar
    });
    window.location.assign(`kontak.html?${params.toString()}#formulir-reservasi`);
  });
}

function initFullSimulationForm() {
  const form = document.querySelector('#reservation-form');
  if (!form) return;

  const checkinInput = form.querySelector('#sim-checkin');
  const checkoutInput = form.querySelector('#sim-checkout');
  const roomSelect = form.querySelector('#sim-kamar');
  const guestsSelect = form.querySelector('#sim-tamu');
  const roomNumberInput = form.querySelector('#sim-nomor-kamar');
  const roomRangeLabel = form.querySelector('#sim-room-range');
  const roomButtonsContainer = form.querySelector('#sim-room-grid');
  const roomFeedback = form.querySelector('#sim-room-feedback');
  const estimateBox = form.querySelector('#sim-estimate');
  const feedbackEl = form.querySelector('#sim-form-feedback');
  const submitBtn = form.querySelector('button[type="submit"]');

  const todayIso = getTodayIso();

  if (checkinInput) checkinInput.min = todayIso;
  if (checkoutInput) checkoutInput.min = addDaysIso(todayIso, 1);

  function renderRoomNumbers(room) {
    if (!roomButtonsContainer) return;
    roomButtonsContainer.innerHTML = '';
    if (roomNumberInput) roomNumberInput.value = '';

    if (!room) {
      if (roomRangeLabel) roomRangeLabel.textContent = '(Pilih tipe kamar terlebih dahulu)';
      if (roomFeedback) roomFeedback.textContent = 'Pilih tipe kamar untuk memilih nomor unit ilustratif.';
      return;
    }

    if (roomRangeLabel) {
      roomRangeLabel.textContent = `(Unit ${room.roomRange.first}–${room.roomRange.last})`;
    }
    if (roomFeedback) {
      roomFeedback.textContent = `Pilih salah satu nomor unit untuk ${room.name}.`;
    }

    for (let num = room.roomRange.first; num <= room.roomRange.last; num++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'room-number-btn';
      btn.textContent = String(num);
      btn.dataset.roomNumber = String(num);
      btn.setAttribute('aria-pressed', 'false');

      btn.addEventListener('click', () => {
        roomButtonsContainer.querySelectorAll('.room-number-btn').forEach((other) => {
          other.setAttribute('aria-pressed', String(other === btn));
        });
        if (roomNumberInput) roomNumberInput.value = String(num);
        if (roomFeedback) {
          roomFeedback.textContent = `Unit nomor ${num} (${room.name}) dipilih untuk simulasi.`;
        }
      });

      roomButtonsContainer.appendChild(btn);
    }
  }

  function updateEstimate() {
    if (!estimateBox) return;
    const room = ROOM_BY_SLUG[roomSelect?.value || ''];
    const nights = calcNights(checkinInput?.value, checkoutInput?.value);

    if (!room || nights <= 0) {
      estimateBox.innerHTML = '<p class="text-xs text-charcoal/65">Pilih tipe kamar serta tanggal check-in dan check-out untuk melihat estimasi tarif ilustratif.</p>';
      return;
    }

    const total = room.rate * nights;
    estimateBox.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span class="text-charcoal/75">${room.name} &times; ${nights} malam</span>
        <strong class="font-serif text-xl text-forest">${formatRupiah(total)}</strong>
      </div>
      <p class="mt-1 text-[11px] text-charcoal/55">Tarif di atas bersifat ilustratif untuk simulasi frontend (bukan tagihan atau konfirmasi ketersediaan real-time).</p>
    `;
  }

  // Prefill otomatis dari query string yang diteruskan oleh Beranda atau Halaman Kamar
  const urlParams = new URLSearchParams(window.location.search);
  const paramCheckin = urlParams.get('checkin');
  const paramCheckout = urlParams.get('checkout');
  const paramTamu = urlParams.get('tamu');
  const paramKamar = urlParams.get('kamar');

  if (checkinInput) {
    checkinInput.value = paramCheckin && paramCheckin >= todayIso ? paramCheckin : todayIso;
  }
  if (checkoutInput) {
    const minOut = addDaysIso(checkinInput?.value || todayIso, 1);
    checkoutInput.min = minOut;
    checkoutInput.value = paramCheckout && paramCheckout > (checkinInput?.value || todayIso)
      ? paramCheckout
      : addDaysIso(checkinInput?.value || todayIso, 2);
  }
  if (guestsSelect && paramTamu) {
    const matchingOption = Array.from(guestsSelect.options).find((opt) => opt.value === paramTamu);
    if (matchingOption) guestsSelect.value = paramTamu;
  }
  if (roomSelect && paramKamar && ROOM_BY_SLUG[paramKamar]) {
    roomSelect.value = paramKamar;
  }

  renderRoomNumbers(ROOM_BY_SLUG[roomSelect?.value || '']);
  updateEstimate();

  checkinInput?.addEventListener('change', () => {
    if (!checkinInput.value || !checkoutInput) return;
    const minOut = addDaysIso(checkinInput.value, 1);
    checkoutInput.min = minOut;
    if (checkoutInput.value <= checkinInput.value) {
      checkoutInput.value = minOut;
    }
    updateEstimate();
  });

  checkoutInput?.addEventListener('change', updateEstimate);

  roomSelect?.addEventListener('change', () => {
    const room = ROOM_BY_SLUG[roomSelect.value];
    renderRoomNumbers(room);
    updateEstimate();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (feedbackEl) feedbackEl.textContent = '';

    const data = new FormData(form);
    const nama = String(data.get('nama') || '').trim();
    const email = String(data.get('email') || '').trim();
    const checkin = String(data.get('checkin') || '');
    const checkout = String(data.get('checkout') || '');
    const kamarSlug = String(data.get('kamar') || '');
    const tamuCount = Number(data.get('tamu') || 0);
    const nomorKamar = Number(data.get('nomor_kamar') || 0);
    const catatan = String(data.get('catatan') || '').trim();

    if (!nama || !email) {
      if (feedbackEl) feedbackEl.textContent = 'Mohon lengkapi nama dan alamat email Anda.';
      return;
    }

    if (checkin < todayIso) {
      if (feedbackEl) feedbackEl.textContent = 'Tanggal check-in tidak boleh sebelum hari ini.';
      checkinInput?.focus();
      return;
    }

    const nights = calcNights(checkin, checkout);
    if (nights <= 0) {
      if (feedbackEl) feedbackEl.textContent = 'Tanggal check-out harus minimal 1 hari setelah tanggal check-in.';
      checkoutInput?.focus();
      return;
    }

    const room = ROOM_BY_SLUG[kamarSlug];
    if (!room) {
      if (feedbackEl) feedbackEl.textContent = 'Silakan pilih tipe kamar terlebih dahulu.';
      roomSelect?.focus();
      return;
    }

    if (tamuCount < 1 || tamuCount > room.maxGuests) {
      if (feedbackEl) {
        feedbackEl.textContent = `${room.name} memiliki kapasitas maksimal ${room.maxGuests} tamu. Silakan sesuaikan jumlah tamu atau pilih ruang yang lebih luas.`;
      }
      guestsSelect?.focus();
      return;
    }

    if (!nomorKamar || nomorKamar < room.roomRange.first || nomorKamar > room.roomRange.last) {
      if (roomFeedback) {
        roomFeedback.textContent = `Silakan pilih salah satu nomor unit (${room.roomRange.first}–${room.roomRange.last}).`;
      }
      roomButtonsContainer?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Menyiapkan Ringkasan Simulasi...';
    }

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      const randomBytes = new Uint8Array(3);
      crypto.getRandomValues(randomBytes);
      const hex = Array.from(randomBytes, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
      const code = `SIM-${todayIso.replaceAll('-', '')}-${hex}`;

      const simulationRecord = {
        simulation_code: code,
        nama,
        email,
        checkin,
        checkout,
        nights,
        room_slug: room.slug,
        room_name: room.name,
        room_number: nomorKamar,
        guest_count: tamuCount,
        rate_per_night: room.rate,
        total_price: room.rate * nights,
        notes: catatan,
        mode: 'Simulasi Frontend (Tugas Literasi Digital)',
        created_at: new Date().toISOString()
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, simulationRecord]));
      window.location.assign(`confirmation.html?simulasi=${encodeURIComponent(code)}`);
    } catch (error) {
      if (feedbackEl) {
        feedbackEl.textContent = 'Terjadi kendala saat menyimpan draf simulasi pada browser ini.';
      }
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Buat Ringkasan Simulasi';
      }
    }
  });
}
