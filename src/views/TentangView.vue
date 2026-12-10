<template>
  <div>
    <TentangSection />
    <AlatSection />

    <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
      <h2 class="font-display font-bold text-2xl sm:text-3xl text-artyInk">
        Sudah siap mulai coretan pertamamu?
      </h2>
      <p class="mt-3 text-sm sm:text-base text-artyInk/75">
        Mulai dari materi paling dasar atau pilih topik yang paling ingin kamu latih sekarang.
      </p>
      <div class="mt-6 flex flex-wrap justify-center gap-4">
        <RouterLink
          to="/materi/basic-drawing"
          class="px-6 py-3 rounded-xl bg-artyYellow border-2 border-artyInk font-semibold text-sm text-artyInk shadow-[4px_4px_0px_#1A1A1A] hover:bg-artyOrange transition"
        >
          Mulai Basic Drawing
        </RouterLink>
        <RouterLink
          to="/materi"
          class="px-6 py-3 rounded-xl bg-white border-2 border-artyInk font-semibold text-sm text-artyInk shadow-[4px_4px_0px_#1A1A1A] hover:bg-cream transition"
        >
          Lihat Semua Materi
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup>
import TentangSection from '@/components/TentangSection.vue'
import AlatSection from '@/components/AlatSection.vue'
</script>