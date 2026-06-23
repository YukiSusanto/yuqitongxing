<script setup lang="ts">
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import WebsiteLayout from '@/components/website/WebsiteLayout.vue'
import AppLayout from '@/components/layout/AppLayout.vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'

const route = useRoute()

const layout = computed(() => {
  return route.meta?.layout as string || 'default'
})
</script>

<template>
  <div class="min-h-screen bg-ink-900">
    <WebsiteLayout v-if="layout === 'website'">
      <RouterView />
    </WebsiteLayout>
    <AppLayout v-else-if="layout === 'app'">
      <RouterView />
    </AppLayout>
    <AdminLayout v-else-if="layout === 'admin'">
      <RouterView />
    </AdminLayout>
    <RouterView v-else />
  </div>
</template>
