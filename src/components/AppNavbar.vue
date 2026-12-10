<template>
  <header class="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-artyInk/10">
    <nav class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
      <!-- Logo Arty -->
      <RouterLink to="/" class="flex items-center" @click="isMenuOpen = false">
        <img
          src="@/assets/svg/ui/Logo Arty.svg"
          alt="Logo Arty"
          class="h-10 sm:h-11 w-auto"
        />
      </RouterLink>

      <!-- Menu Desktop -->
      <div class="hidden md:flex items-center gap-8 text-sm font-medium text-artyInk">
        <RouterLink
          v-for="item in navLinks"
          :key="item.to"
          :to="item.to"
          class="relative py-1 transition-colors hover:text-artyOrange"
          active-class="font-bold text-artyInk after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-1 after:bg-artyYellow after:rounded-full"
        >
          {{ item.label }}
        </RouterLink>
      </div>

      <!-- Tombol Hamburger (Mobile) -->
      <button
        type="button"
        class="md:hidden p-2 rounded-lg border-2 border-artyInk bg-white shadow-[2px_2px_0px_#1A1A1A] active:translate-y-0.5"
        aria-label="Buka menu navigasi"
        @click="isMenuOpen = !isMenuOpen"
      >
        <svg v-if="!isMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </nav>

    <!-- Dropdown Menu Mobile -->
    <div
      v-if="isMenuOpen"
      class="md:hidden bg-cream border-t border-artyInk/10 px-4 py-4 flex flex-col gap-3 shadow-md"
    >
      <RouterLink
        v-for="item in navLinks"
        :key="item.to"
        :to="item.to"
        class="px-4 py-2.5 rounded-xl font-medium text-artyInk hover:bg-artyYellow/30 transition"
        active-class="bg-artyYellow font-bold border-2 border-artyInk"
        @click="isMenuOpen = false"
      >
        {{ item.label }}
      </RouterLink>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'

const isMenuOpen = ref(false)

const navLinks = [
  { label: 'Beranda', to: '/' },
  { label: 'Tentang Arty', to: '/tentang' },
  { label: 'Materi', to: '/materi' },
  { label: 'Tutorial', to: '/tutorial' },
  { label: 'Tips Latihan', to: '/tips' }
]
</script>