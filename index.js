const menuToggle = document.querySelector('#menu-toggle');
const mobileMenu = document.querySelector('#menu-mobile');
const roomButtons = document.querySelectorAll('.room-number');
const roomInput = document.querySelector('#nomor-kamar');
const roomFeedback = document.querySelector('#room-feedback');
const roomTypeSelect = document.querySelector('#tipe-kamar');
const roomRange = document.querySelector('#room-range');
const roomRanges = {
  deluxe: { first: 1, last: 20, label: 'Deluxe Room' },
  suite: { first: 21, last: 30, label: 'Suite Room' },
  family: { first: 31, last: 40, label: 'Family Room' }
};

roomTypeSelect?.addEventListener('change', () => {
  const range = roomRanges[roomTypeSelect.value];
  roomInput.value = '';
  roomButtons.forEach((button) => {
    const number = Number(button.dataset.room);
    const available = range && number >= range.first && number <= range.last;
    button.hidden = !available;
    button.setAttribute('aria-pressed', 'false');
  });
  roomRange.textContent = range ? `(kamar ${range.first}–${range.last})` : '(1–40)';
  roomFeedback.textContent = range
    ? `Pilih nomor kamar untuk ${range.label}.`
    : 'Pilih tipe kamar untuk melihat nomor kamar yang tersedia.';
});

roomButtons.forEach((button) => {
  button.setAttribute('aria-pressed', 'false');
  button.hidden = !roomTypeSelect?.value;
  button.addEventListener('click', () => {
    roomButtons.forEach((roomButton) => roomButton.setAttribute('aria-pressed', String(roomButton === button)));
    roomInput.value = button.dataset.room;
    roomFeedback.textContent = `Kamar ${button.dataset.room} dipilih. Ketersediaan akan diperiksa saat pemesanan.`;
  });
});

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Buka menu navigasi' : 'Tutup menu navigasi');
  mobileMenu.hidden = isOpen;
});

mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Buka menu navigasi');
  });
});

document.querySelector('#contact-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const room = data.get('nomor_kamar');
  const checkin = data.get('checkin');
  const checkout = data.get('checkout');
  const feedback = document.querySelector('#form-feedback');
  const submitButton = form.querySelector('[type="submit"]');

  if (!room) {
    roomFeedback.textContent = 'Silakan pilih salah satu nomor kamar 1–40.';
    document.querySelector('.room-picker').scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  if (checkout <= checkin) {
    feedback.textContent = 'Tanggal check-out harus setelah tanggal check-in.';
    document.querySelector('#checkout').focus();
    return;
  }

  const today = new Date();
  const todayString = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-');
  if (checkin < todayString) {
    feedback.textContent = 'Tanggal check-in tidak boleh sebelum hari ini.';
    document.querySelector('#checkin').focus();
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = 'Menyimpan pemesanan...';
  feedback.textContent = 'Sedang memeriksa ketersediaan dan menyimpan pemesanan.';

  try {
    const storageKey = 'fakturaHotelReservations';
    const reservations = JSON.parse(localStorage.getItem(storageKey) || '[]');
    const roomNumber = Number(room);
    const occupied = reservations.some((reservation) =>
      Number(reservation.room_number) === roomNumber &&
      reservation.status === 'Berhasil Dipesan' &&
      reservation.checkin < checkout && reservation.checkout > checkin
    );
    if (occupied) throw new Error('Kamar tersebut sudah dipesan pada tanggal yang dipilih. Silakan pilih kamar atau tanggal lain.');

    const roomType = {
      deluxe: { name: 'Deluxe Room', rate: 800000, maxGuests: 2, first: 1, last: 20 },
      suite: { name: 'Suite Room', rate: 1200000, maxGuests: 3, first: 21, last: 30 },
      family: { name: 'Family Room', rate: 1500000, maxGuests: 5, first: 31, last: 40 }
    }[data.get('tipe_kamar')];
    if (!roomType || roomNumber < roomType.first || roomNumber > roomType.last) {
      throw new Error('Silakan pilih tipe kamar dan nomor kamar yang sesuai.');
    }
    const guestCount = Number(String(data.get('tamu')).split(' ')[0]);
    if (guestCount > roomType.maxGuests) {
      throw new Error(`${roomType.name} menampung maksimal ${roomType.maxGuests} tamu. Silakan pilih tipe kamar lain.`);
    }
    const nights = (Date.parse(`${checkout}T00:00:00Z`) - Date.parse(`${checkin}T00:00:00Z`)) / 86400000;
    const randomBytes = new Uint8Array(4);
    crypto.getRandomValues(randomBytes);
    const randomCode = Array.from(randomBytes, (byte) => byte.toString(16).padStart(2, '0')).join('').toUpperCase();
    const dateCode = todayString.replaceAll('-', '');
    let bookingCode = `FK-${dateCode}-${randomCode}`;
    while (reservations.some((reservation) => reservation.booking_code === bookingCode)) {
      crypto.getRandomValues(randomBytes);
      bookingCode = `FK-${dateCode}-${Array.from(randomBytes, (byte) => byte.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
    }

    const reservation = {
      ...Object.fromEntries(data),
      booking_code: bookingCode,
      room_number: roomNumber,
      tipe_kamar: roomType.name,
      room_name: roomType.name,
      guest_count: guestCount,
      rate_per_night: roomType.rate,
      nights,
      total_price: roomType.rate * nights,
      status: 'Berhasil Dipesan',
      created_at: new Date().toISOString()
    };
    localStorage.setItem(storageKey, JSON.stringify([...reservations, reservation]));
    window.location.assign(`confirmation.html?booking=${encodeURIComponent(bookingCode)}`);
  } catch (error) {
    feedback.textContent = error.message || 'Pemesanan tidak dapat disimpan di browser ini.';
    submitButton.disabled = false;
    submitButton.textContent = 'Pesan Kamar';
  }
});
