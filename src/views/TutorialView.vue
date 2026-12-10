<template>
  <section class="bg-artyYellow min-h-[80vh] py-12 sm:py-16">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header & Kartu Durasi -->
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-12">
        <div>
          <p class="text-xs font-bold tracking-widest uppercase text-artyInk/75 mb-2">
            08 / COBA BARENG ARTY
          </p>
          <h1 class="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-artyInk">
            Satu botol, empat langkah.
          </h1>
          <p class="mt-3 text-sm sm:text-base text-artyInk/80 max-w-xl">
            Gabungkan bentuk geometris, pengamatan, dan gelap terang dalam satu latihan sederhana.
          </p>
        </div>

        <div class="bg-white border-2 border-artyInk rounded-2xl p-5 shadow-[4px_4px_0px_#1A1A1A] lg:rotate-2 max-w-xs">
          <p class="font-hand font-bold text-2xl text-artyInk mb-1">
            ± 20–30 menit
          </p>
          <p class="text-xs sm:text-sm text-artyInk/75">
            Siapkan botol, pensil HB/2B, kertas, dan penghapus.
          </p>
        </div>
      </div>

      <!-- 4 Kartu Langkah -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TutorialCard
          v-for="step in tutorialSteps"
          :key="step.number"
          :step="step"
        />
      </div>

      <!-- Kalimat Penutup -->
      <p class="mt-12 text-center font-hand font-bold text-2xl sm:text-3xl text-artyInk">
        Sudah selesai? Coba gambar botol yang sama, tapi dari sudut pandang berbeda. Lihat apa yang berubah!
      </p>
    </div>
  </section>
</template>

<script setup>
import TutorialCard from '@/components/TutorialCard.vue'

const tutorialSteps = [
  {
    number: 1,
    title: 'Cari bentuk dasarnya',
    description: 'Amati botol dari satu posisi. Buat bentuk tabung untuk badan botol dan tambahkan bentuk kecil untuk leher botol. Perhatikan perbandingan tinggi dan lebarnya supaya bentuknya tetap sesuai.',
    image: require('@/assets/svg/tutorial/Step 1.svg')
  },
  {
    number: 2,
    title: 'Bentuk Botolnya',
    description: 'Tarik garis tengah sebagai panduan. Bentuk bahu dan leher botol, lalu rapikan kontur kanan-kiri sesuai objek yang kamu lihat.',
    image: require('@/assets/svg/tutorial/Step 2.svg')
  },
  {
    number: 3,
    title: 'Tentukan arah cahaya',
    description: 'Letakkan cahaya dari kiri atas. Arsir sisi kanan secara bertahap. Ikuti bentuk botol dan pertahankan area yang paling terang.',
    image: require('@/assets/svg/tutorial/Step 3.svg')
  },
  {
    number: 4,
    title: 'Perkuat & rapikan',
    description: 'Setelah bentuknya sudah sesuai, tambahkan bagian yang lebih gelap dan bayangan yang jatuh di sekitar botol, lalu cek kembali proporsi, kontur, dan perbedaan gelap-terangnya apakah sudah sesuai.',
    image: require('@/assets/svg/tutorial/Step 4.svg')
  }
]
</script>