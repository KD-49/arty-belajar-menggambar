<template>
  <footer class="bg-cream border-t border-artyInk/10 mt-16">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Baris Atas: Logo + Tagline & Menu -->
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-8 pb-8 border-b border-artyInk/10">
        <div>
          <RouterLink to="/" class="inline-block">
            <img
              src="@/assets/svg/ui/Logo Arty.svg"
              alt="Logo Arty"
              class="h-10 w-auto mb-2"
            />
          </RouterLink>
          <p class="text-sm text-artyInk/70">
            Ruang untuk belajar. Ruang untuk berkarya.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-artyInk">
          <RouterLink to="/" class="hover:text-artyOrange transition">Beranda</RouterLink>
          <RouterLink to="/tentang" class="hover:text-artyOrange transition">Tentang Arty</RouterLink>
          <RouterLink to="/materi" class="hover:text-artyOrange transition">Materi</RouterLink>
          <RouterLink to="/tutorial" class="hover:text-artyOrange transition">Tutorial</RouterLink>
          <RouterLink to="/tips" class="hover:text-artyOrange transition">Tips Latihan</RouterLink>
        </div>
      </div>

      <!-- Baris Bawah: Copyright & Kembali ke Atas -->
      <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-artyInk/70">
        <p>© 2026 Arty. Dibuat untuk tangan yang ingin mencoba.</p>
        <button
          type="button"
          class="font-semibold text-artyInk hover:text-artyOrange transition cursor-pointer"
          @click="scrollToTop"
        >
          Kembali ke atas ↑
        </button>
      </div>
    </div>
  </footer>
</template>

<script setup>
const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>