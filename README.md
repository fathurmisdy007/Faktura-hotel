
# Faktura Hotel

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/Status-In_Development-orange?style=for-the-badge)

## Tentang Proyek

Faktura Hotel merupakan proyek pengembangan landing page hotel sederhana yang bertujuan untuk memperkenalkan informasi hotel, pilihan kamar, fasilitas, serta layanan yang tersedia kepada calon pengunjung melalui sebuah website.

Website ini dikembangkan menggunakan HTML, CSS, dan JavaScript tanpa menggunakan framework tambahan, dengan mengutamakan desain yang sederhana, modern, responsif, dan mudah digunakan.

## Tujuan Pengembangan

- Membangun website profil hotel yang informatif.
- Mempermudah pengunjung memperoleh informasi mengenai hotel.
- Mengembangkan tampilan website yang menarik dan responsif.
- Menerapkan dasar-dasar pengembangan website.
- Meningkatkan kemampuan kolaborasi menggunakan Git dan GitHub.

## Rencana Fitur

- [ ] Navigation bar
- [ ] Hero section
- [ ] Informasi tentang hotel
- [ ] Daftar pilihan kamar
- [ ] Informasi fasilitas hotel
- [ ] Galeri hotel
- [ ] Informasi kontak dan lokasi
- [ ] Tombol reservasi
- [ ] Footer
- [ ] Responsive design

## Teknologi yang Digunakan

| Teknologi | Kegunaan |
| --- | --- |
| HTML5 | Membangun struktur halaman website |
| CSS3 | Mengatur desain, tata letak, dan responsivitas |
| JavaScript | Menambahkan interaktivitas website |
| Git | Mengelola versi kode program |
| GitHub | Penyimpanan repository dan kolaborasi |

## Struktur Folder

```text
Faktura-hotel/
أ¢â€‌إ“أ¢â€‌â‚¬أ¢â€‌â‚¬ index.html       # Struktur utama halaman
أ¢â€‌إ“أ¢â€‌â‚¬أ¢â€‌â‚¬ index.css        # Styling dan desain website
أ¢â€‌إ“أ¢â€‌â‚¬أ¢â€‌â‚¬ index.js         # Interaktivitas website
أ¢â€‌â€‌أ¢â€‌â‚¬أ¢â€‌â‚¬ README.md        # Dokumentasi proyek
```

## Cara Menjalankan Proyek

### 1. Clone Repository

```bash
git clone https://github.com/fathurmisdy007/Faktura-hotel.git
```

### 2. Masuk ke Direktori Proyek

```bash
cd Faktura-hotel
```

### 3. Jalankan Website

Buka file `index.html` menggunakan browser.

Alternatifnya, gunakan ekstensi Live Server pada Visual Studio Code untuk menjalankan website secara lokal.

## Panduan Kolaborasi

Sebelum melakukan perubahan kode, pastikan repository lokal telah diperbarui.

```bash
git pull origin main
```

Buat branch baru sesuai fitur yang akan dikembangkan.

```bash
git checkout -b feature/nama-fitur
```

Setelah selesai melakukan perubahan, jalankan perintah berikut.

```bash
git add .
git commit -m "Deskripsi perubahan"
git push -u origin feature/nama-fitur
```

Kemudian buat Pull Request melalui GitHub untuk menggabungkan perubahan ke branch `main`.

## Standar Penulisan Commit

Gunakan pesan commit yang singkat, jelas, dan sesuai dengan perubahan yang dilakukan.

| Prefix | Keterangan |
| --- | --- |
| feat | Penambahan fitur baru |
| fix | Perbaikan kesalahan atau bug |
| style | Perubahan tampilan website |
| docs | Perubahan dokumentasi |
| refactor | Penyempurnaan struktur kode |
| chore | Pemeliharaan proyek |

Contoh:

```bash
git commit -m "feat: add navigation bar"
git commit -m "style: improve hero section"
git commit -m "fix: mobile responsive layout"
git commit -m "docs: update README"
```

## Ketentuan Pengembangan

- Gunakan struktur kode yang rapi dan mudah dipahami.
- Pastikan website dapat berjalan pada perangkat desktop dan mobile.
- Hindari perubahan pada kode anggota lain tanpa koordinasi.
- Lakukan pengujian sebelum mengirimkan perubahan.
- Hindari melakukan force push ke branch utama.

## Status Proyek

Proyek ini masih dalam tahap pengembangan. Fitur, desain, dan struktur website dapat mengalami perubahan sesuai dengan kebutuhan pengembangan.

Website ini berfokus pada landing page hotel dan belum mencakup sistem reservasi, pembayaran, database, maupun pengelolaan hotel secara otomatis.

## Repository

[Faktura Hotel - GitHub](https://github.com/fathurmisdy007/Faktura-hotel)

## Menjalankan fitur pemesanan

Jalankan `index.html` melalui Live Server atau server statis lokal, lalu buka website pada browser. Saat formulir berhasil disimpan di penyimpanan browser, pengguna langsung diarahkan ke halaman konfirmasi. Data dan pemeriksaan ketersediaan berlaku pada browser dan perangkat yang sama; fitur ini tidak memakai server atau database bersama.

Tarif contoh per malam diatur pada `index.js`: kamar 1-20 Deluxe Room (Rp800.000), 21-30 Suite Room (Rp1.200.000), dan 31-40 Family Room (Rp1.500.000).
---

<div align="center">

**FAKTURA HOTEL**

*Comfort, Elegance, and Hospitality.*

Developed by Faktura Hotel Development Team.

</div>
