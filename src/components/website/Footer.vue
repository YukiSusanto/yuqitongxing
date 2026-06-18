<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
function goTo(path: string) { router.push(path) }
</script>

<template>
  <footer class="bg-ink-900 border-t border-white/[0.04] py-16">
    <div class="max-w-[1280px] mx-auto px-6 lg:px-10">
      <div class="flex flex-col md:flex-row items-center justify-between gap-6">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-lg bg-gradient-to-br from-accent-500 to-accent-700 flex items-center justify-center">
            <span class="text-white text-base font-bold">企</span>
          </div>
          <span class="text-sm text-slate-400">企飞AI · AI数字员工大市场</span>
        </div>

        <div class="flex items-center gap-8">
          <button @click="goTo('/about')" class="text-sm text-slate-500 hover:text-slate-300 transition-colors">关于我们</button>
          <button @click="goTo('/partners')" class="text-sm text-slate-500 hover:text-slate-300 transition-colors">合伙人</button>
          <button @click="goTo('/enterprise')" class="text-sm text-slate-500 hover:text-slate-300 transition-colors">企业定制</button>
        </div>

        <p class="text-xs text-slate-600">© {{ new Date().getFullYear() }} 企飞AI</p>
      </div>
    </div>
  </footer>
</template>
