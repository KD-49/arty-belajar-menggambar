<template>
  <div class="min-h-screen flex flex-col bg-cream font-sans text-artyInk">
    <AppNavbar />
    <main class="flex-1">
      <RouterView />
    </main>
    <FooterSection />
  </div>
</template>

<script setup>
import AppNavbar from '@/components/AppNavbar.vue'
import FooterSection from '@/components/FooterSection.vue'
</script>