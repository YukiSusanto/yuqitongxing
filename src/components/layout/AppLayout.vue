<script setup lang="ts">
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import NavBar from './NavBar.vue'

const authStore = useAuthStore()

onMounted(() => {
  if (authStore.token && !authStore.user) {
    authStore.fetchUserInfo()
  }
})
</script>

<template>
  <div class="min-h-screen bg-ink-900">
    <NavBar />
    <main class="pt-[52px]">
      <slot />
    </main>
  </div>
</template>
