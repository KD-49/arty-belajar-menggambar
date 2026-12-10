<template>
  <RouterLink
    :to="`/materi/${materi.slug}`"
    class="group block bg-white rounded-2xl border-2 border-artyInk p-4 transition duration-200 hover:-translate-y-1 hover:shadow-[5px_5px_0px_#1A1A1A]"
  >
    <div class="rounded-xl overflow-hidden mb-4">
      <img
        :src="materi.cardSvg"
        :alt="materi.cardTitle"
        class="w-full aspect-square object-contain transition-transform duration-200 group-hover:scale-105"
      />
    </div>

    <div class="flex items-center justify-between px-1">
      <h3 class="font-display font-bold text-base sm:text-lg text-artyInk">
        {{ materi.cardTitle }}
      </h3>
      <span class="font-bold text-artyOrange text-lg transition-transform group-hover:translate-x-1">
        &gt;
      </span>
    </div>
  </RouterLink>
</template>

<script setup>
/* global defineProps */
defineProps({
  materi: {
    type: Object,
    required: true
  }
})
</script>