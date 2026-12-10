<template>
  <div
    v-if="show"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
    @click.self="$emit('close')"
  >
    <div class="relative max-w-3xl w-full bg-white rounded-2xl border-2 border-artyInk shadow-[6px_6px_0px_#FFD426] p-4 sm:p-6">
      <div class="flex items-center justify-between gap-4 mb-4">
        <h3 class="font-display font-bold text-lg text-artyInk">
          {{ caption || 'Pratinjau Gambar' }}
        </h3>
        <button
          type="button"
          class="w-9 h-9 rounded-full border-2 border-artyInk bg-artyYellow font-bold text-artyInk hover:bg-artyOrange transition flex items-center justify-center"
          aria-label="Tutup modal"
          @click="$emit('close')"
        >
          ✕
        </button>
      </div>

      <div class="flex items-center justify-center bg-cream rounded-xl p-2 max-h-[75vh] overflow-auto">
        <img
          :src="imageSrc"
          :alt="caption"
          class="max-h-[68vh] w-auto object-contain rounded-lg"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
/* global defineProps, defineEmits */
import { onMounted, onUnmounted } from 'vue'

defineProps({
  show: { type: Boolean, default: false },
  imageSrc: { type: String, default: '' },
  caption: { type: String, default: '' }
})

const emit = defineEmits(['close'])

const handleKeydown = (e) => {
  if (e.key === 'Escape') emit('close')
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>