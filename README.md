# Arty — Ruang Belajar Menggambar untuk Pemula

**Arty** adalah aplikasi web Single Page Application (SPA) berbasis **Vue 3** yang dirancang sebagai panduan belajar menggambar dari dasar untuk pemula. Website ini menyajikan 8 materi fundamental menggambar, tutorial praktik langkah demi langkah, tips latihan rutin, serta fitur catatan latihan interaktif.

## Teknologi yang Digunakan

- **Framework:** Vue 3 (Composition API — `<script setup>`)
- **Routing:** Vue Router 4
- **Styling & Layout:** Tailwind CSS (Flexbox & Grid, tanpa `<table>`)
- **Build Tool:** Vue CLI 5

## Fitur Utama

1. **Navigasi Multi-Halaman (6 Routes):**
   - `/` — Beranda (Hero, Pita Semangat, Tentang Arty, Alat Sederhana, Peta Belajar, Cuplikan Tutorial, Tips Latihan, dan Catatan Latihan)
   - `/tentang` — Tentang Arty & Alat Sederhana
   - `/materi` — Peta Belajar (8 kartu materi + fitur pencarian materi)
   - `/materi/:slug` — Halaman detail dinamis untuk 8 topik materi (*Basic Drawing, Geometric Shapes, Perspective, Composition, Light & Shadow, Objects, Animals, Human Figure*)
   - `/tutorial` — Tutorial menggambar botol dalam 4 langkah
   - `/tips` — Tips kebiasaan latihan 15 menit & form catatan latihan
2. **Desain Responsif:** Menyesuaikan tampilan di layar mobile (dengan hamburger menu), tablet, dan desktop.
3. **Fitur Interaktif:**
   - **Modal Zoom Gambar (`ImageModal.vue`):** Klik gambar sketsa pada halaman materi untuk memperbesar tampilan referensi.
   - **Form Catatan Latihan (`CatatanForm.vue`):** Pengguna dapat memilih kategori materi, menambahkan target latihan, menandai selesai, serta menghapus catatan (tersimpan otomatis di `localStorage`).
   - **Pencarian Materi:** Filter real-time pada halaman daftar materi.
   
## Project setup
```
npm install
```

### Compiles and hot-reloads for development
```
npm run serve
```

### Compiles and minifies for production
```
npm run build
```

### Lints and fixes files
```
npm run lint
```

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).
