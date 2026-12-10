<template>
  <div v-if="materi" class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
    <!-- Baris Breadcrumb & Counter -->
    <div class="flex items-center justify-between text-xs sm:text-sm mb-6">
      <div class="flex items-center gap-2 text-artyInk/60">
        <RouterLink to="/materi" class="hover:text-artyInk transition">
          ← Peta Belajar
        </RouterLink>
        <span>/</span>
        <span class="font-bold text-artyOrange">Materi</span>
      </div>
      <span class="font-display font-bold text-artyOrange">
        {{ materi.number }}
      </span>
    </div>

    <!-- 8 Pill Switcher Materi -->
    <div class="flex flex-wrap gap-2.5 mb-10">
      <RouterLink
        v-for="item in materiList"
        :key="item.slug"
        :to="`/materi/${item.slug}`"
        class="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition border"
        :class="
          item.slug === materi.slug
            ? 'bg-artyYellow border-artyInk text-artyInk shadow-[2px_2px_0px_#1A1A1A]'
            : 'bg-white border-artyOrange/70 text-artyInk hover:bg-artyYellow/30'
        "
      >
        {{ item.cardTitle }}
      </RouterLink>
    </div>

    <!-- Dekorasi Garis Kuning & Judul Besar -->
    <img
      src="@/assets/svg/ui/doodle panjang kuning.svg"
      alt=""
      aria-hidden="true"
      class="w-36 h-auto mb-4"
    />

    <h1 class="font-display font-bold text-4xl sm:text-5xl text-artyInk">
      {{ materi.title }}
    </h1>
    <img
      src="@/assets/svg/ui/Satu garis.svg"
      alt=""
      aria-hidden="true"
      class="w-44 sm:w-56 h-auto mt-1 mb-6"
    />

    <!-- Bagian Pembuka (2 Kolom: Teks Kiri, Gambar Kanan) -->
    <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-12">
      <div class="md:col-span-7 space-y-4">
        <h2 class="font-display font-bold text-lg sm:text-xl text-artyOrange">
          {{ materi.subtitle }}
        </h2>
        <p
          v-for="(paragraf, idx) in materi.introParagraphs"
          :key="idx"
          class="text-sm sm:text-base text-artyInk/85 leading-relaxed"
        >
          {{ paragraf }}
        </p>
      </div>

      <div class="md:col-span-5 flex flex-col items-center">
        <button
          type="button"
          class="group w-full bg-white rounded-2xl border border-artyInk/15 p-3 shadow-sm hover:border-artyInk transition cursor-zoom-in"
          @click="bukaModal(materi.introImage, materi.title)"
        >
          <img
            :src="materi.introImage"
            :alt="materi.title"
            class="w-full h-auto max-h-72 object-contain rounded-lg"
          />
          <span class="block mt-2 text-[11px] text-artyInk/50 group-hover:text-artyOrange">
            Klik gambar untuk memperbesar
          </span>
        </button>
      </div>
    </div>

    <!-- Dekorasi Pemisah -->
    <div class="flex items-center justify-between my-10 opacity-90">
      <img src="@/assets/svg/ui/doodle biru.svg" alt="" aria-hidden="true" class="w-20 sm:w-28 h-auto" />
      <img src="@/assets/svg/ui/doodle merah.svg" alt="" aria-hidden="true" class="w-20 sm:w-28 h-auto" />
      <img src="@/assets/svg/ui/doodle kuning.svg" alt="" aria-hidden="true" class="hidden sm:block w-24 h-auto" />
    </div>

    <!-- Daftar Sub-Materi Bernomor -->
    <div class="space-y-14">
      <article
        v-for="(bagian, index) in materi.sections"
        :key="bagian.title"
        class="grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
      >
        <div class="md:col-span-7 space-y-3.5">
          <h3 class="font-display font-bold text-lg sm:text-xl text-artyOrange">
            {{ bagian.title }}
          </h3>
          <p
            v-for="(p, pIdx) in bagian.paragraphs"
            :key="pIdx"
            class="text-sm sm:text-base text-artyInk/85 leading-relaxed"
          >
            {{ p }}
          </p>
        </div>

        <div class="md:col-span-5 flex flex-col items-center">
          <button
            type="button"
            class="group w-full bg-white rounded-2xl border border-artyInk/15 p-3 shadow-sm hover:border-artyInk transition cursor-zoom-in"
            @click="bukaModal(bagian.image, bagian.title)"
          >
            <img
              :src="bagian.image"
              :alt="bagian.title"
              class="w-full h-auto max-h-72 object-contain rounded-lg"
            />
            <span class="block mt-2 text-[11px] text-artyInk/50 group-hover:text-artyOrange">
              Klik gambar untuk memperbesar
            </span>
          </button>
        </div>

        <!-- Doodle kecil di antara sub-materi -->
        <div
          v-if="index < materi.sections.length - 1"
          class="md:col-span-12 pt-4 flex justify-between items-center"
        >
          <img
            src="@/assets/svg/ui/doodle panjang kuning.svg"
            alt=""
            aria-hidden="true"
            class="w-28 sm:w-36 h-auto"
          />
          <img
            v-if="index % 2 === 0"
            src="@/assets/svg/ui/doodle merah.svg"
            alt=""
            aria-hidden="true"
            class="w-20 sm:w-24 h-auto"
          />
          <img
            v-else
            src="@/assets/svg/ui/doodle biru.svg"
            alt=""
            aria-hidden="true"
            class="w-20 sm:w-24 h-auto"
          />
        </div>
      </article>
    </div>

    <!-- Navigasi Bawah: Kembali & Baca Berikutnya -->
    <div class="mt-16 pt-8 border-t border-artyInk/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
      <div>
        <p class="text-[11px] uppercase tracking-wider text-artyInk/55 mb-1">
          KEMBALI KE
        </p>
        <RouterLink
          :to="prevMateri ? `/materi/${prevMateri.slug}` : '/materi'"
          class="font-display font-bold text-base text-artyInk hover:text-artyOrange transition"
        >
          ← {{ prevMateri ? prevMateri.cardTitle : 'Peta Belajar' }}
        </RouterLink>
      </div>

      <div v-if="nextMateri" class="flex items-center gap-4 self-end sm:self-auto">
        <div class="text-right">
          <p class="text-[11px] uppercase tracking-wider text-artyInk/55">
            MATERI BERIKUTNYA
          </p>
          <p class="font-display font-bold text-base text-artyInk">
            {{ nextMateri.cardTitle }}
          </p>
        </div>
        <RouterLink
          :to="`/materi/${nextMateri.slug}`"
          class="px-5 py-2.5 rounded-full bg-artyYellow border-2 border-artyInk font-semibold text-sm text-artyInk shadow-[3px_3px_0px_#1A1A1A] hover:bg-artyOrange transition"
        >
          Baca berikutnya →
        </RouterLink>
      </div>

      <div v-else class="self-end sm:self-auto">
        <RouterLink
          to="/tutorial"
          class="inline-block px-5 py-2.5 rounded-full bg-artyYellow border-2 border-artyInk font-semibold text-sm text-artyInk shadow-[3px_3px_0px_#1A1A1A] hover:bg-artyOrange transition"
        >
          Lanjut ke Tutorial Botol →
        </RouterLink>
      </div>
    </div>

    <!-- Modal Zoom Gambar -->
    <ImageModal
      :show="modalTerbuka"
      :image-src="modalGambar"
      :caption="modalCaption"
      @close="modalTerbuka = false"
    />
  </div>

  <!-- Jika slug tidak ditemukan -->
  <div v-else class="max-w-xl mx-auto px-4 py-20 text-center">
    <h1 class="font-display font-bold text-3xl text-artyInk mb-3">
      Materi tidak ditemukan
    </h1>
    <p class="text-sm text-artyInk/70 mb-6">
      Yuk kembali ke Peta Belajar untuk memilih salah satu dari 8 materi Arty.
    </p>
    <RouterLink
      to="/materi"
      class="inline-block px-6 py-3 rounded-xl bg-artyYellow border-2 border-artyInk font-semibold text-sm text-artyInk shadow-[4px_4px_0px_#1A1A1A]"
    >
      Kembali ke Peta Belajar
    </RouterLink>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { materiList } from '@/data/materiData'
import ImageModal from '@/components/ImageModal.vue'

const route = useRoute()

const currentIndex = computed(() =>
  materiList.findIndex((item) => item.slug === route.params.slug)
)

const materi = computed(() =>
  currentIndex.value !== -1 ? materiList[currentIndex.value] : null
)

const prevMateri = computed(() =>
  currentIndex.value > 0 ? materiList[currentIndex.value - 1] : null
)

const nextMateri = computed(() =>
  currentIndex.value !== -1 && currentIndex.value < materiList.length - 1
    ? materiList[currentIndex.value + 1]
    : null
)

// State Modal Zoom
const modalTerbuka = ref(false)
const modalGambar = ref('')
const modalCaption = ref('')

const bukaModal = (src, caption) => {
  modalGambar.value = src
  modalCaption.value = caption
  modalTerbuka.value = true
}

// Otomatis scroll ke atas saat pindah materi
watch(
  () => route.params.slug,
  () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
)
</script>