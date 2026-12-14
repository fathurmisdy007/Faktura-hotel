# Faktura Hotel

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GSAP](https://img.shields.io/badge/GSAP_ScrollTrigger-88CE02?style=for-the-badge&logo=greensock&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

## Tentang Proyek

**Faktura Hotel** adalah website profil hotel fiktif bergaya *Tropical Contemporary* dan *Modern Indonesian Hospitality* yang dikembangkan untuk tugas kelompok mata kuliah **Literasi Digital**.

Website ini sepenuhnya statis (tanpa backend, database, autentikasi, maupun sistem pembayaran nyata) dan dirancang untuk berjalan lancar di **GitHub Pages** (termasuk subdirektori repositori) maupun **Vercel**.

> **Catatan:** Seluruh nama properti Faktura Hotel, lokasi di Ubud, tarif kamar, dan proses simulasi reservasi bersifat fiktif/ilustratif untuk keperluan tugas akademik.

---

## Fitur Utama

- **Enam Halaman Terpisah + Ringkasan Simulasi:** Beranda (`index.html`), Tentang Kami (`tentang.html`), Kamar & Suite (`kamar.html`), Fasilitas (`fasilitas.html`), Galeri (`galeri.html`), Kontak & Reservasi (`kontak.html`), serta Ringkasan Simulasi (`confirmation.html`).
- **Animasi Scroll Modular (GSAP + ScrollTrigger):**
  - *Multi-layer parallax scrolling* terukur (5 lapisan pada Hero, 4 lapisan pada section imersif, dan parallax latar pada halaman pendukung) dengan overscan matematis dan sinkronisasi `scrub: true`.
  - *Pinned horizontal scroll* pada bagian pengenalan hotel di desktop (`min-width: 900px` dan `min-height: 620px`) serta *CSS scroll-snap carousel* sinkron dengan counter pada tablet/mobile atau viewport pendek.
  - *Scroll pinning* pada bagian pengalaman imersif (`#immersive-experience` dengan stacked crossfade) dan panduan halaman fasilitas (`fasilitas.html`) dengan containment media terisolasi.
  - Dukungan penuh `gsap.matchMedia()`, `prefers-reduced-motion: reduce`, serta mode inspeksi animasi eksplisit (`?motion=full` / pill kontrol gerak).
- **Interaktivitas Frontend:**
  - *Sticky navbar* transparan-ke-ivory dan *mobile drawer* aksesibel.
  - Modal detail kamar (`Lihat Detail`) untuk keenam pilihan kamar/vila.
  - *Numbered accordion* fasilitas dengan pergantian foto otomatis.
  - Carousel galeri & *lightbox* foto lengkap dengan kredit sumber.
  - Filter kategori pada halaman Kamar & Galeri.
  - Simulasi reservasi lintas halaman (Beranda -> `kontak.html` dengan parameter URL -> pemilih nomor unit ilustratif -> estimator tarif -> penyimpanan lokal `localStorage` -> `confirmation.html`).

---

## Teknologi yang Digunakan

| Teknologi | Kegunaan |
| --- | --- |
| **HTML5 Semantik** | Struktur halaman aksesibel (`header`, `nav`, `main`, `section`, `article`, `footer`) |
| **Tailwind CSS v3** | Styling utama melalui proses *production build* (`css/tailwind.css`), bukan Play CDN |
| **Custom CSS** | Transisi navbar, layout horizontal scroll, akordeon halus, dan `prefers-reduced-motion` |
| **Vanilla JavaScript (ES6+)** | Modul terpisah untuk data, navigasi, animasi, kamar, galeri, carousel, dan simulasi |
| **GSAP & ScrollTrigger** | Animasi reveal, stagger, parallax, scroll pinning, dan horizontal scroll |
| **Lucide Icons** | Ikon UI garis tipis yang dibundel secara lokal (`js/vendor/lucide.min.js`) |
| **Vite** | Development server dan bundler multi-halaman (`base: './'` untuk subdirektori) |

### Dokumentasi Penggunaan Bantuan AI

Dalam proses perancangan ulang (*redesign*), penyusunan tata letak editorial, refaktor CSS/JavaScript modular, pencarian aset fotografi berlisensi terbuka, dan verifikasi kode, proyek ini memanfaatkan bantuan asisten AI (Antigravity / Gemini) sebagai alat bantu kolaborasi pengembangan. Seluruh perubahan tetap ditinjau oleh kelompok pengembang untuk memastikan kesesuaian dengan materi mata kuliah Literasi Digital dan keterbacaan kode bagi mahasiswa.

---

## Struktur Folder

```text
Faktura-hotel/
├── assets/
│   ├── icons/                # Logo brand (brand-logo.webp), favicon.png & ikon SVG lokal
│   └── images/               # 18 foto destinasi & hotel Nusantara teroptimasi (.webp)
├── css/
│   ├── input.css             # Sumber directive Tailwind CSS & komponen utilitas
│   ├── tailwind.css          # Hasil kompilasi Tailwind CSS untuk produksi
│   └── styles.css            # Custom CSS untuk animasi, akordeon, dan state UI
├── docs/
│   └── ASSET_SOURCES.md      # Dokumentasi lengkap sumber, lokasi, dan lisensi foto
├── foto/                     # Aset foto awal dari kontribusi anggota kelompok sebelumnya
├── js/
│   ├── vendor/               # Bundel lokal GSAP, ScrollTrigger, dan Lucide
│   ├── animations.js         # Modul GSAP + ScrollTrigger & matchMedia()
│   ├── bundle.js             # Hasil bundel IIFE siap pakai (support file:// & GitHub Pages)
│   ├── carousel.js           # Carousel Galeri & kontrol geser mobile
│   ├── confirmation.js       # Halaman ringkasan simulasi reservasi
│   ├── data.js               # Data kamar, fasilitas, dan galeri terpusat
│   ├── gallery.js            # Filter galeri & modal lightbox
│   ├── main.js               # Inisialisasi modul & akordeon
│   ├── navigation.js         # Sticky navbar, mobile drawer, & scroll-to-top
│   ├── reservation.js        # Validasi form & simulasi reservasi lokal
│   └── rooms.js              # Modal detail kamar & filter halaman kamar
├── scripts/
│   ├── build-js.mjs          # Membundel modul ES6+ js/main.js menjadi js/bundle.js
│   └── copy-vendor.mjs       # Menyalin aset vendor GSAP/Lucide dari node_modules
├── index.html                # 1. Beranda
├── tentang.html              # 2. Tentang Kami
├── kamar.html                # 3. Kamar & Suite
├── fasilitas.html            # 4. Fasilitas
├── galeri.html               # 5. Galeri
├── kontak.html               # 6. Kontak & Reservasi
├── confirmation.html         # Ringkasan Simulasi Reservasi
├── package.json
├── tailwind.config.js
├── vercel.json               # Konfigurasi deployment statis multi-halaman Vercel
├── vite.config.js
└── README.md
```

> **Catatan Refaktor:** File lama di root (`index.css`, `index.js`, `confirmation.css`, `confirmation.js`) telah direfaktor secara terstruktur ke dalam folder `css/` dan `js/` agar pembagian modul lebih rapi dan mudah dipelajari.

---

## Pembagian Halaman untuk Kolaborasi Kelompok

Setiap halaman HTML memiliki struktur `<header>` dan `<footer>` yang konsisten serta memuat modul CSS/JS yang sama, sehingga anggota kelompok dapat mengerjakan pembaruan konten per halaman secara terpisah:

- `index.html` — Beranda & pengenalan utama hotel
- `tentang.html` — Filosofi arsitektur, nilai layanan, & transparansi akademik
- `kamar.html` — Katalog 6 tipe kamar/vila, filter, dan tabel perbandingan
- `fasilitas.html` — Rincian 4 fasilitas unggulan & layanan pendukung
- `galeri.html` — Galeri foto terkurasi & modal lightbox
- `kontak.html` & `confirmation.html` — Formulir simulasi reservasi, kontak ilustratif, & FAQ

---

## Cara Menjalankan & Build Proyek

### 1. Instalasi Dependensi

Pastikan [Node.js](https://nodejs.org/) (v18 atau lebih baru) sudah terpasang:

```bash
npm install
```

### 2. Menjalankan Mode Pengembangan (Development)

```bash
npm run dev
```

### 3. Membangun Versi Produksi (Production Build)

Perintah ini akan menyalin vendor lokal, mengompilasi `css/tailwind.css`, dan menghasilkan folder `dist/` siap deploy:

```bash
npm run build
```

Untuk meninjau hasil folder `dist/`:

```bash
npm run preview
```

### 4. Deployment ke GitHub Pages & Vercel

- **GitHub Pages (dari root branch atau folder `dist/`):** Seluruh path aset menggunakan path relatif (`./assets/...`, `./css/...`, `./js/...`) dan `vite.config.js` memakai `base: './'`, sehingga website tetap berfungsi sempurna meski diakses melalui subdirektori seperti `https://username.github.io/Faktura-hotel/`.
- **Vercel:** Proyek sudah dilengkapi [`vercel.json`](vercel.json) dengan konfigurasi:
  - **Framework Preset:** `Vite`
  - **Install Command:** `npm ci`
  - **Build Command:** `npm run build`
  - **Output Directory:** `dist`
  - Seluruh halaman HTML disajikan langsung tanpa SPA catch-all rewrite, dan tidak memerlukan environment variable apa pun.

---

## Kredit Fotografi & Lisensi

Seluruh informasi sumber, fotografer, lokasi asli di Indonesia, dan lisensi setiap aset foto tercatat lengkap pada [`docs/ASSET_SOURCES.md`](docs/ASSET_SOURCES.md).

---

<div align="center">

**FAKTURA HOTEL**

*Dibuat untuk tugas mata kuliah Literasi Digital.*

[Repositori GitHub — Faktura-hotel](https://github.com/fathurmisdy007/Faktura-hotel)

</div>
