<script setup lang="ts">
import TopNav from './TopNav.vue'
import SiteFooter from './Footer.vue'
</script>

<template>
  <div class="min-h-screen bg-ink-900 flex flex-col">
    <TopNav />
    <main class="flex-1">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
