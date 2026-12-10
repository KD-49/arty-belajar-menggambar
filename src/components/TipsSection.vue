<template>
  <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
    <!-- Header & Doodle Fail Fast (tengah & responsif di HP, kanan di desktop) -->
    <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-12">
      <div>
        <p class="text-xs font-bold tracking-widest uppercase text-artyInk/70 mb-2">
          09 / KEBIASAAN KECIL, KEMAJUAN NYATA
        </p>
        <h2 class="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-artyInk">
          Biar gambar makin bagus.
        </h2>
        <p class="mt-3 text-sm sm:text-base text-artyInk/75 max-w-2xl">
          Nggak ada trik instan untuk langsung jago menggambar. Coba biasakan hal-hal kecil ini setiap kali kamu menggambar.
        </p>
      </div>

      <img
        src="@/assets/svg/ui/fail fast.svg"
        alt="Fail fast doodle"
        class="w-36 sm:w-44 md:w-40 h-auto shrink-0 mx-auto md:mx-0"
      />
    </div>

    <!-- Konten Utama: Kartu Pink Kiri + 6 Tips Kanan -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <!-- Kartu Pink 15 Menit -->
      <div class="lg:col-span-4 relative bg-artyPink border-2 border-artyInk rounded-3xl shadow-[6px_6px_0px_#1A1A1A] p-7 pb-10 text-artyInk">
        <!-- Bunga Biru pojok kanan atas -->
        <img
          src="@/assets/svg/ui/Bunga biru.svg"
          alt=""
          aria-hidden="true"
          class="absolute -top-6 -right-4 w-16 sm:w-20 h-auto pointer-events-none"
        />

        <!-- Ikon Jam (Doodle time.svg) -->
        <img
          src="@/assets/svg/ui/Doodle time.svg"
          alt="Ikon waktu latihan"
          class="w-14 h-auto mb-5"
        />

        <h3 class="font-display font-bold text-2xl sm:text-3xl leading-snug mb-6">
          15 menit latihan untuk tanganmu.
        </h3>

        <ul class="space-y-2.5 text-sm sm:text-base font-medium mb-8">
          <li>3 menit — garis &amp; bentuk</li>
          <li>10 menit — satu objek sederhana</li>
          <li>2 menit — amati hasil &amp; catat</li>
        </ul>

        <!-- Spark Biru di sisi kanan kartu -->
        <img
          src="@/assets/svg/ui/Spark biru.svg"
          alt=""
          aria-hidden="true"
          class="absolute right-5 bottom-24 w-6 h-auto pointer-events-none"
        />

        <p class="font-hand text-2xl leading-snug pr-4">
          Sedikit demi sedikit tapi rutin lebih baik daripada menunggu mood!
        </p>

        <!-- Doodle Kuning di pinggir bawah kartu -->
        <img
          src="@/assets/svg/ui/doodle kuning.svg"
          alt=""
          aria-hidden="true"
          class="absolute -bottom-5 right-4 w-28 h-auto pointer-events-none"
        />
      </div>

      <!-- 6 Tips Bernomor + Aset UI Dekorasi -->
      <div class="lg:col-span-8 relative">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
          <!-- Tip 1 -->
          <div class="relative">
            <h3 class="font-display font-bold text-lg text-artyInk mb-2">
              1. Amati sebelum menggambar
            </h3>
            <p class="text-sm text-artyInk/75 leading-relaxed">
              Lihat bentuk, arah, dan ukuran objeknya terlebih dahulu. Jangan buru-buru masuk ke detail sebelum bentuk besarnya terlihat.
            </p>
            <img
              src="@/assets/svg/ui/Spark kuning.svg"
              alt=""
              aria-hidden="true"
              class="hidden sm:block absolute -bottom-6 right-4 w-6 h-auto pointer-events-none"
            />
          </div>

          <!-- Tip 2 -->
          <div>
            <h3 class="font-display font-bold text-lg text-artyInk mb-2">
              2. Mulai dengan garis yang tipis
            </h3>
            <p class="text-sm text-artyInk/75 leading-relaxed">
              Gunakan tekanan ringan saat membuat sketsa awal. Kalau bentuknya sudah terasa pas, baru pertegas bagian yang diperlukan.
            </p>
          </div>

          <!-- Tip 3 -->
          <div>
            <h3 class="font-display font-bold text-lg text-artyInk mb-2">
              3. Bentuk besar dulu, kecil kemudian
            </h3>
            <p class="text-sm text-artyInk/75 leading-relaxed">
              Bangun struktur dan bentuk dasar terlebih dahulu. Setelah itu, tambahkan detail seperti tekstur, daun, bulu, atau bagian wajah.
            </p>
          </div>

          <!-- Tip 4 -->
          <div class="relative">
            <h3 class="font-display font-bold text-lg text-artyInk mb-2">
              4. Tentukan arah cahaya
            </h3>
            <p class="text-sm text-artyInk/75 leading-relaxed">
              Pilih satu arah datangnya cahaya supaya arsiran tetap konsisten. Bedakan bagian yang terkena cahaya dengan bagian yang lebih gelap.
            </p>
            <img
              src="@/assets/svg/ui/doodle biru.svg"
              alt=""
              aria-hidden="true"
              class="hidden sm:block ml-auto mt-2 w-24 h-auto pointer-events-none"
            />
          </div>

          <!-- Tip 5 -->
          <div class="relative">
            <h3 class="font-display font-bold text-lg text-artyInk mb-2">
              5. Sesekali lihat dari jauh
            </h3>
            <p class="text-sm text-artyInk/75 leading-relaxed">
              Jangan terus melihat gambar dari dekat. Mundur sebentar dan perhatikan keseluruhannya untuk mengecek proporsi, komposisi, dan ruang kosong.
            </p>
            <img
              src="@/assets/svg/ui/Spark. merah.svg"
              alt=""
              aria-hidden="true"
              class="hidden sm:block absolute -bottom-6 right-2 w-6 h-auto pointer-events-none"
            />
          </div>

          <!-- Tip 6 -->
          <div class="relative">
            <h3 class="font-display font-bold text-lg text-artyInk mb-2">
              6. Simpan setiap prosesnya
            </h3>
            <p class="text-sm text-artyInk/75 leading-relaxed">
              Beri tanggal pada sketsa yang kamu buat dan simpan dengan baik. Dari situ, kamu bisa melihat perkembangan gambarmu dari waktu ke waktu.
            </p>
            <img
              src="@/assets/svg/ui/bintang.svg"
              alt=""
              aria-hidden="true"
              class="ml-auto mt-3 w-10 h-auto pointer-events-none"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>