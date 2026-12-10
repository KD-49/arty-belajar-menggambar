<template>
  <div class="bg-white rounded-2xl border-2 border-artyInk p-5 sm:p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5 shadow-[3px_3px_0px_#1A1A1A]">
    <div class="w-28 sm:w-32 shrink-0 flex items-center justify-center bg-cream rounded-xl p-3">
      <img
        :src="step.image"
        :alt="step.title"
        class="w-full h-28 object-contain"
      />
    </div>

    <div class="flex-1 text-center sm:text-left">
      <div class="flex items-center justify-center sm:justify-start gap-2.5 mb-2">
        <span class="w-7 h-7 rounded-full bg-artyYellow border border-artyInk font-display font-bold text-sm flex items-center justify-center shrink-0">
          {{ step.number }}
        </span>
        <h3 class="font-display font-bold text-lg text-artyInk">
          {{ step.title }}
        </h3>
      </div>
      <p class="text-sm text-artyInk/75 leading-relaxed">
        {{ step.description }}
      </p>
    </div>
  </div>
</template>

<script setup>
/* global defineProps */
defineProps({
  step: {
    type: Object,
    required: true
  }
})
</script>