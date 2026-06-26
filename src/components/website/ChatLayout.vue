<script setup lang="ts">
import TopNav from './TopNav.vue'
</script>

<template>
  <div class="h-screen bg-ink-900 flex flex-col overflow-hidden">
    <TopNav />
    <main class="flex-1 min-h-0 pt-14">
      <slot />
    </main>
  </div>
</template>
