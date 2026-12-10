<template>
  <div class="bg-white rounded-2xl border-2 border-artyInk shadow-[5px_5px_0px_#1A1A1A] p-6 sm:p-8">
    <h3 class="font-display font-bold text-xl sm:text-2xl text-artyInk mb-2">
      Catatan Latihan Sketsamu
    </h3>
    <p class="text-sm text-artyInk/70 mb-6">
      Tulis target latihan atau hal yang ingin kamu perbaiki hari ini. Catatan tersimpan otomatis di browsermu.
    </p>

    <!-- Form Input -->
    <form class="flex flex-col gap-4" @submit.prevent="tambahCatatan">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div class="relative">
          <select
            v-model="topikDipilih"
            class="w-full appearance-none pl-4 pr-10 py-2.5 rounded-xl border-2 border-artyInk bg-cream text-sm font-medium focus:outline-none focus:ring-2 focus:ring-artyYellow cursor-pointer"
          >
            <option v-for="topik in daftarTopik" :key="topik" :value="topik">
              {{ topik }}
            </option>
          </select>
          <svg
            class="w-4 h-4 text-artyInk absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        <input
          v-model.trim="isiCatatan"
          type="text"
          placeholder="Contoh: Latihan garis lurus 10 menit tanpa penggaris..."
          class="sm:col-span-2 px-4 py-2.5 rounded-xl border-2 border-artyInk bg-cream text-sm focus:outline-none focus:ring-2 focus:ring-artyYellow"
        />
      </div>

      <div class="flex items-center justify-between gap-4">
        <p v-if="pesanError" class="text-xs font-medium text-artyPink">
          {{ pesanError }}
        </p>
        <span v-else class="text-xs text-artyInk/60">
          Total catatan: {{ catatanList.length }}
        </span>

        <button
          type="submit"
          class="px-6 py-2.5 rounded-full border-2 border-artyInk bg-artyYellow font-semibold text-sm text-artyInk shadow-[3px_3px_0px_#1A1A1A] hover:bg-artyOrange active:translate-y-0.5 transition"
        >
          + Simpan Catatan
        </button>
      </div>
    </form>

    <!-- Daftar Catatan -->
    <div v-if="catatanList.length > 0" class="mt-6 pt-6 border-t border-artyInk/10 flex flex-col gap-3">
      <div
        v-for="item in catatanList"
        :key="item.id"
        class="flex items-start justify-between gap-3 p-3.5 rounded-xl border border-artyInk/20 bg-cream/70"
      >
        <label class="flex items-start gap-3 cursor-pointer flex-1">
          <input
            v-model="item.selesai"
            type="checkbox"
            class="mt-1 w-4 h-4 accent-artyOrange"
          />
          <div>
            <span class="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-artyYellow/60 text-artyInk mb-1">
              {{ item.topik }}
            </span>
            <p
              class="text-sm text-artyInk"
              :class="{ 'line-through text-artyInk/40': item.selesai }"
            >
              {{ item.teks }}
            </p>
          </div>
        </label>

        <button
          type="button"
          class="text-xs font-semibold text-artyPink hover:underline px-2 py-1"
          @click="hapusCatatan(item.id)"
        >
          Hapus
        </button>
      </div>
    </div>

    <p v-else class="mt-6 pt-6 border-t border-artyInk/10 text-center text-sm text-artyInk/50">
      Belum ada catatan latihan. Yuk mulai tulis target kecil pertamamu!
    </p>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'

const STORAGE_KEY = 'arty_catatan_latihan'

const daftarTopik = [
  'Basic Drawing',
  'Geometric Shapes',
  'Perspective',
  'Composition',
  'Light & Shadow',
  'Objects',
  'Animals',
  'Human Figure'
]

const topikDipilih = ref(daftarTopik[0])
const isiCatatan = ref('')
const pesanError = ref('')
const catatanList = ref([])

onMounted(() => {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved) {
    try {
      catatanList.value = JSON.parse(saved)
    } catch {
      catatanList.value = []
    }
  }
})

watch(
  catatanList,
  (val) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
  },
  { deep: true }
)

const tambahCatatan = () => {
  if (!isiCatatan.value) {
    pesanError.value = 'Tulis dulu catatan latihannya ya!'
    return
  }
  pesanError.value = ''
  catatanList.value.unshift({
    id: Date.now(),
    topik: topikDipilih.value,
    teks: isiCatatan.value,
    selesai: false
  })
  isiCatatan.value = ''
}

const hapusCatatan = (id) => {
  catatanList.value = catatanList.value.filter((item) => item.id !== id)
}
</script>