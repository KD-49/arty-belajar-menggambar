<template>
  <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
      <!-- Kolom Kiri: Teks & Tombol -->
      <div>
        <h1 class="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight text-artyInk">
          Dari coretan,<br />
          <span class="inline-block bg-artyYellow px-3 py-1 mt-1 -rotate-1">
            jadi karya.
          </span>
        </h1>

        <p class="mt-6 text-base sm:text-lg text-artyInk/75 max-w-lg leading-relaxed">
          Belajar menggambar mulai dari garis pertama. Kenali bentuk, amati dunia, dan temukan gaya kamu bersama Arty.
        </p>

        <div class="mt-8 flex flex-wrap items-center gap-5">
          <RouterLink
            to="/materi/basic-drawing"
            class="px-6 py-3 rounded-xl bg-artyYellow border-2 border-artyInk font-semibold text-sm sm:text-base text-artyInk shadow-[4px_4px_0px_#1A1A1A] hover:bg-artyOrange active:translate-y-0.5 transition"
          >
            Mulai dari dasar
          </RouterLink>

          <RouterLink
            to="/materi"
            class="font-semibold text-sm sm:text-base text-artyInk underline underline-offset-4 hover:text-artyOrange transition"
          >
            Intip 8 materi ↓
          </RouterLink>
        </div>

        <p class="mt-6 flex items-center gap-2 text-xs sm:text-sm text-artyInk/65">
          <span>♡</span>
          <span>Untuk pemula. Tanpa harus "berbakat" dulu.</span>
        </p>
      </div>

      <!-- Kolom Kanan: Ilustrasi Sketchbook -->
      <div class="flex justify-center lg:justify-end">
        <img
          src="@/assets/svg/ui/Sketchbook kreatif.svg"
          alt="Ilustrasi Sketchbook Kreatif Arty"
          class="w-full max-w-md lg:max-w-lg h-auto"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
</script>