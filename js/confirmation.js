/**
 * confirmation.js
 * Menampilkan ringkasan draf simulasi reservasi dari localStorage browser
 * dengan label jelas bahwa halaman ini adalah simulasi frontend proyek akademik.
 */

import { formatRupiah } from './data.js';

const SIM_STORAGE_KEY = 'fakturaHotelSimulations';
const LEGACY_STORAGE_KEY = 'fakturaHotelReservations';

function formatDateId(isoDate) {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

function createDetailRow(label, value, highlight = false) {
  const row = document.createElement('div');
  row.className = 'flex items-start justify-between gap-4 border-b border-charcoal/10 py-3.5 text-sm';

  const labelEl = document.createElement('span');
  labelEl.className = 'text-charcoal/65';
  labelEl.textContent = label;

  const valueEl = document.createElement('span');
  valueEl.className = highlight
    ? 'text-right font-serif text-xl font-semibold text-forest'
    : 'text-right font-medium text-charcoal';
  valueEl.textContent = value;

  row.append(labelEl, valueEl);
  return row;
}

export function initConfirmationPage() {
  const container = document.querySelector('#confirmation-state');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const simCode = params.get('simulasi');
  const legacyCode = params.get('booking');

  if (!simCode && !legacyCode) {
    renderEmpty(container, 'Belum ada draf simulasi yang dipilih. Silakan isi formulir simulasi pada halaman Kontak & Reservasi.');
    return;
  }

  try {
    const sims = JSON.parse(localStorage.getItem(SIM_STORAGE_KEY) || '[]');
    const legacy = JSON.parse(localStorage.getItem(LEGACY_STORAGE_KEY) || '[]');
    const record = simCode
      ? sims.find((item) => item.simulation_code === simCode)
      : legacy.find((item) => item.booking_code === legacyCode);

    if (!record) {
      renderEmpty(container, 'Data ringkasan simulasi tidak ditemukan di penyimpanan browser ini.');
      return;
    }

    const code = record.simulation_code || record.booking_code;
    const roomName = record.room_name || record.tipe_kamar || 'Kamar Faktura';
    const roomNum = record.room_number || '-';

    container.setAttribute('aria-busy', 'false');
    container.innerHTML = `
      <div class="text-center">
        <span class="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-ivory px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-forest">
          Simulasi Frontend — Bukan Konfirmasi Resmi
        </span>
        <h1 class="editorial-heading mt-5 text-3xl sm:text-4xl">Ringkasan Simulasi Menginap</h1>
        <p class="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-charcoal/70">
          Berikut adalah draf simulasi yang Anda susun pada browser ini. Proyek Faktura Hotel bersifat fiktif dan tidak melakukan pemesanan atau pembayaran nyata.
        </p>
      </div>

      <div class="mt-8 rounded-2xl border border-dashed border-gold/60 bg-ivory p-5 text-center">
        <span class="block text-[11px] uppercase tracking-[0.18em] text-olive">Kode Referensi Simulasi</span>
        <strong id="sim-code-output" class="mt-1 block font-serif text-2xl tracking-wider text-forest"></strong>
      </div>

      <div id="sim-details-list" class="mt-6 border-t border-charcoal/10"></div>

      <div class="no-print mt-8 flex flex-wrap items-center justify-center gap-3">
        <a href="index.html" class="btn-primary">Kembali ke Beranda</a>
        <a href="kontak.html#formulir-reservasi" class="btn-outline">Ubah Simulasi</a>
        <button id="print-simulation-btn" type="button" class="btn-outline">Cetak Ringkasan</button>
      </div>
    `;

    container.querySelector('#sim-code-output').textContent = code;
    const details = container.querySelector('#sim-details-list');
    details.append(
      createDetailRow('Nama Pemesan', record.nama),
      createDetailRow('Email', record.email || '-'),
      createDetailRow('Pilihan Ruang', `${roomName} — Unit ${roomNum}`),
      createDetailRow('Check-in', formatDateId(record.checkin)),
      createDetailRow('Check-out', formatDateId(record.checkout)),
      createDetailRow('Durasi Menginap', `${record.nights} malam`),
      createDetailRow('Jumlah Tamu', `${record.guest_count} tamu`),
      createDetailRow('Estimasi Tarif Ilustratif', formatRupiah(record.total_price), true),
      createDetailRow('Status Sistem', 'Simulasi Frontend (Tersimpan Lokal)')
    );

    if (record.notes) {
      details.append(createDetailRow('Catatan Tambahan', record.notes));
    }

    container.querySelector('#print-simulation-btn')?.addEventListener('click', () => {
      window.print();
    });
  } catch (error) {
    renderEmpty(container, 'Ringkasan simulasi tidak dapat dibaca dari penyimpanan browser.');
  }
}

function renderEmpty(container, message) {
  container.setAttribute('aria-busy', 'false');
  container.innerHTML = '';

  const title = document.createElement('h1');
  title.className = 'editorial-heading text-center text-3xl';
  title.textContent = 'Ringkasan Simulasi Tidak Ditemukan';

  const copy = document.createElement('p');
  copy.className = 'mt-4 text-center text-sm leading-relaxed text-charcoal/70';
  copy.textContent = message;

  const actions = document.createElement('div');
  actions.className = 'mt-7 flex flex-wrap justify-center gap-3';
  actions.innerHTML = `
    <a href="kontak.html#formulir-reservasi" class="btn-primary">Buat Simulasi Baru</a>
    <a href="index.html" class="btn-outline">Kembali ke Beranda</a>
  `;

  container.append(title, copy, actions);
}
