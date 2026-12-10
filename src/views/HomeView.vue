<template>
  <div>
    <HeroSection />
    <PitaSemangat />
    <TentangSection />
    <AlatSection />

    <!-- 03 / Peta Belajar (8 Kartu Materi) -->
    <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <p class="text-xs font-bold tracking-widest uppercase text-artyInk/70 mb-2">
        03 / PETA BELAJAR
      </p>
      <h2 class="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-artyInk">
        Belajar Menggambar dari Dasar.
      </h2>
      <p class="mt-3 text-sm sm:text-base text-artyInk/75 max-w-2xl">
        Ikuti dari awal, atau kembali ke materi yang ingin kamu latih. Pelan-pelan juga tetap maju.
      </p>

      <div class="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MateriCard
          v-for="materi in materiList"
          :key="materi.slug"
          :materi="materi"
        />
      </div>
    </section>

    <!-- Cuplikan Tutorial Botol -->
    <section class="bg-artyYellow border-y-2 border-artyInk py-16">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <p class="text-xs font-bold tracking-widest uppercase text-artyInk/75 mb-2">
              08 / COBA BARENG ARTY
            </p>
            <h2 class="font-display font-bold text-3xl sm:text-4xl text-artyInk">
              Satu botol, empat langkah.
            </h2>
            <p class="mt-2 text-sm sm:text-base text-artyInk/80">
              Gabungkan bentuk geometris, pengamatan, dan gelap terang dalam satu latihan sederhana.
            </p>
          </div>

          <RouterLink
            to="/tutorial"
            class="inline-block px-6 py-3 rounded-xl bg-white border-2 border-artyInk font-semibold text-sm text-artyInk shadow-[4px_4px_0px_#1A1A1A] hover:bg-cream transition self-start md:self-auto"
          >
            Lihat Tutorial Lengkap →
          </RouterLink>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TutorialCard
            v-for="step in tutorialSteps"
            :key="step.number"
            :step="step"
          />
        </div>
      </div>
    </section>
    
    <!-- 09 / Tips Latihan -->
    <TipsSection />

    <!-- Catatan Latihan Interaktif -->
    <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <CatatanForm />
    </section>
  </div>
</template>

<script setup>
import HeroSection from '@/components/HeroSection.vue'
import PitaSemangat from '@/components/PitaSemangat.vue'
import TentangSection from '@/components/TentangSection.vue'
import AlatSection from '@/components/AlatSection.vue'
import MateriCard from '@/components/MateriCard.vue'
import TutorialCard from '@/components/TutorialCard.vue'
import TipsSection from '@/components/TipsSection.vue'
import CatatanForm from '@/components/CatatanForm.vue'
import { materiList } from '@/data/materiData'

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