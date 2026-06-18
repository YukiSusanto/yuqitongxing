<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="min-h-screen bg-ink-900 flex items-center justify-center">
    <div class="text-center px-8">
      <p class="text-[13px] text-slate-500 font-medium uppercase tracking-wider">404</p>
      <h1 class="text-[36px] font-bold text-white mt-6 tracking-tight">页面未找到</h1>
      <p class="text-base text-slate-400 mt-4 mb-10">抱歉，您访问的页面不存在</p>
      <button @click="router.push('/')"
        class="inline-flex items-center gap-2 bg-white text-ink-900 text-sm font-medium px-6 py-3 rounded-full hover:bg-slate-200 transition-colors">
        返回首页
      </button>
    </div>
  </div>
</template>
