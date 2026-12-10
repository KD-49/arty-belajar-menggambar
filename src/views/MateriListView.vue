<template>
  <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
    <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
      <div>
        <p class="text-xs font-bold tracking-widest uppercase text-artyInk/70 mb-2">
          03 / PETA BELAJAR
        </p>
        <h1 class="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-artyInk">
          Belajar Menggambar dari Dasar.
        </h1>
        <p class="mt-3 text-sm sm:text-base text-artyInk/75 max-w-xl">
          Pilih salah satu dari 8 materi di bawah ini untuk membaca panduan dan contoh sketsanya secara lengkap.
        </p>
      </div>

      <!-- Filter Pencarian Materi -->
      <div class="w-full md:w-72">
        <input
          v-model.trim="kataKunci"
          type="text"
          placeholder="Cari materi (misal: Perspective)..."
          class="w-full px-4 py-2.5 rounded-xl border-2 border-artyInk bg-white text-sm focus:outline-none focus:ring-2 focus:ring-artyYellow"
        />
      </div>
    </div>

    <div
      v-if="materiTersaring.length > 0"
      class="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
    >
      <MateriCard
        v-for="materi in materiTersaring"
        :key="materi.slug"
        :materi="materi"
      />
    </div>

    <p v-else class="mt-12 text-center text-sm text-artyInk/60">
      Materi "{{ kataKunci }}" tidak ditemukan. Coba kata kunci lain ya!
    </p>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import MateriCard from '@/components/MateriCard.vue'
import { materiList } from '@/data/materiData'

const kataKunci = ref('')

const materiTersaring = computed(() => {
  if (!kataKunci.value) return materiList
  const q = kataKunci.value.toLowerCase()
  return materiList.filter(
    (m) =>
      m.title.toLowerCase().includes(q) ||
      m.cardTitle.toLowerCase().includes(q) ||
      m.subtitle.toLowerCase().includes(q)
  )
})
</script>