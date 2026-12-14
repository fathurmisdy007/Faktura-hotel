const state = document.querySelector('#confirmation-state');
const bookingCode = new URLSearchParams(window.location.search).get('booking');
const storageKey = 'fakturaHotelReservations';

function formatDate(value) {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
  }).format(new Date(`${value}T00:00:00Z`));
}

function formatCurrency(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR', maximumFractionDigits: 0
  }).format(value);
}

function addDetail(label, value, extraClass = '') {
  const row = document.createElement('div');
  row.className = 'detail-row';
  const labelNode = document.createElement('span');
  labelNode.className = 'detail-label';
  labelNode.textContent = label;
  const valueNode = document.createElement('span');
  valueNode.className = `detail-value ${extraClass}`.trim();
  valueNode.textContent = value;
  row.append(labelNode, valueNode);
  return row;
}

function showError(message) {
  state.setAttribute('aria-busy', 'false');
  state.innerHTML = '';
  const title = document.createElement('h1');
  title.className = 'error-title';
  title.textContent = 'Detail pemesanan tidak ditemukan';
  const copy = document.createElement('p');
  copy.className = 'error-message';
  copy.textContent = message;
  const home = document.createElement('a');
  home.className = 'action action-primary';
  home.href = 'index.html#beranda';
  home.textContent = 'Kembali ke Beranda';
  state.append(title, copy, home);
}

function loadConfirmation() {
  if (!bookingCode) {
    showError('Halaman konfirmasi hanya dapat dibuka setelah pemesanan berhasil disimpan.');
    return;
  }
  try {
    const reservations = JSON.parse(localStorage.getItem(storageKey) || '[]');
    const reservation = reservations.find((item) => item.booking_code === bookingCode);
    if (!reservation) throw new Error('Data pemesanan tidak ditemukan di penyimpanan browser ini.');

    state.setAttribute('aria-busy', 'false');
    state.innerHTML = `
      <header class="success-header">
        <span class="success-icon" aria-hidden="true">✓</span>
        <h1>Anda Telah Berhasil Memesan Kamar!</h1>
        <p class="success-copy">Pemesanan kamar Anda telah berhasil dibuat. Terima kasih telah memilih hotel kami.</p>
      </header>
      <p class="booking-code"><span>Kode Booking</span><strong></strong></p>
      <div class="details" aria-label="Detail pemesanan"></div>
      <div class="actions">
        <a class="action action-primary" href="index.html#beranda">Kembali ke Beranda</a>
        <a class="action" href="#rincian">Lihat Detail Pemesanan</a>
        <button class="action" id="print-booking" type="button">Cetak Bukti Pemesanan</button>
      </div>`;

    state.querySelector('.booking-code strong').textContent = reservation.booking_code;
    const details = state.querySelector('.details');
    details.id = 'rincian';
    details.append(
      addDetail('Nama pemesan', reservation.nama),
      addDetail('Nama kamar', `${reservation.room_name} — Kamar ${reservation.room_number}`),
      addDetail('Check-in', formatDate(reservation.checkin)),
      addDetail('Check-out', formatDate(reservation.checkout)),
      addDetail('Jumlah tamu', `${reservation.guest_count} tamu`),
      addDetail('Total harga kamar', formatCurrency(reservation.total_price), 'detail-total'),
      addDetail('Status pemesanan', 'Berhasil Dipesan')
    );
    state.querySelector('#print-booking').addEventListener('click', () => window.print());
  } catch (error) {
    showError(error.message || 'Data pemesanan tidak dapat dibaca dari browser ini.');
  }
}

loadConfirmation();
