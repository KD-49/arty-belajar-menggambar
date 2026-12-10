<template>
  <section class="relative bg-artyYellow lg:bg-cream py-16 sm:py-20 overflow-hidden">
    <!-- Latar Kuning Bergelombang (Latar alat.svg) -->
    <img
      src="@/assets/svg/ui/Latar alat.svg"
      alt=""
      aria-hidden="true"
      class="hidden lg:block absolute inset-0 w-full h-full object-cover object-left pointer-events-none select-none"
    />

    <!-- Segitiga Biru pojok kanan atas -->
    <img
      src="@/assets/svg/ui/segitiga biru.svg"
      alt=""
      aria-hidden="true"
      class="hidden sm:block absolute top-5 right-6 lg:right-10 w-12 lg:w-14 h-auto pointer-events-none z-10"
    />

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <p class="text-xs font-bold tracking-widest uppercase text-artyInk/75 mb-2">
        02 / SIAPKAN MEJA KECILMU
      </p>
      <h2 class="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-artyInk">
        Alat sederhana. Ide tak terbatas.
      </h2>
      <p class="mt-3 text-sm sm:text-base text-artyInk/80 max-w-xl">
        Nggak harus serba baru atau mahal, mulai aja dengan yang sudah kamu punya.
      </p>

      <div class="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <!-- Kiri: Bunga Merah + Foto Peralatan -->
        <div class="lg:col-span-5 relative flex justify-center">
          <img
            src="@/assets/svg/ui/Bunga merah.svg"
            alt=""
            aria-hidden="true"
            class="absolute -left-2 sm:-left-4 top-6 w-14 sm:w-20 h-auto pointer-events-none z-10"
          />
          <img
            src="@/assets/png/alat/Peralatan.png"
            alt="Sketchbook, pensil, penghapus, dan rautan"
            class="w-full max-w-sm lg:max-w-md h-auto drop-shadow-md relative z-0"
          />
        </div>

        <!-- Kanan: Teks, Sparks Gede, Kotak Pink & Doodle Biru -->
        <div class="lg:col-span-7 space-y-5 lg:pl-6">
          <div class="flex items-start justify-between gap-3">
            <h3 class="font-hand font-bold text-3xl sm:text-4xl text-artyInk leading-snug">
              Nggak perlu alat mahal untuk mulai berkarya!
            </h3>
            <img
              src="@/assets/svg/ui/Sparks gede.svg"
              alt=""
              aria-hidden="true"
              class="w-10 sm:w-12 h-auto shrink-0 -mt-1"
            />
          </div>

          <p class="text-sm sm:text-base text-artyInk/85 leading-relaxed max-w-lg">
            Siapkan pensil, kertas, dan beberapa alat sederhana lainnya. Yang paling penting bukan alatnya, tapi bagaimana kamu menggunakannya untuk menuangkan ide.
          </p>

          <div class="bg-artyPink border-2 border-artyInk rounded-2xl shadow-[4px_4px_0px_#1A1A1A] p-5 sm:p-6 text-center">
            <p class="font-hand text-xl sm:text-2xl text-artyInk leading-snug">
              Psst... penggaris memang membantu, tapi biarkan tanganmu berlatih untuk membuat garis sendiri.
            </p>
          </div>

          <div class="flex justify-end pt-1">
            <img
              src="@/assets/svg/ui/doodle biru.svg"
              alt=""
              aria-hidden="true"
              class="w-24 sm:w-28 h-auto"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>