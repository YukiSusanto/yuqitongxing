<script setup lang="ts">
import Card from '@/components/ui/Card.vue'

const items = [
  { label: '今日活跃', value: '—' },
  { label: '待处理事项', value: '—' },
  { label: '系统状态', value: '—' },
]
</script>

<template>
  <div class="max-w-[1200px] mx-auto px-6 lg:px-10 py-20">
    <div class="mb-16">
      <h1 class="text-[36px] font-bold text-white tracking-tight">控制台</h1>
      <p class="text-base text-slate-400 mt-3">实时数据概览即将上线</p>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
      <Card v-for="item in items" :key="item.label"
        class="!border-0 !bg-ink-800/40 rounded-2xl p-8 hover:!bg-ink-700/40 transition-all duration-500 hover:-translate-y-1">
        <p class="text-xs text-slate-500 font-medium uppercase tracking-wider">{{ item.label }}</p>
        <p class="text-[32px] font-bold text-white mt-3 tracking-tight">{{ item.value }}</p>
      </Card>
    </div>

    <div class="glass rounded-2xl p-20 text-center">
      <p class="text-[40px] tracking-tight">🚧</p>
      <p class="mt-6 text-xl font-semibold text-white">数据连接中</p>
      <p class="mt-2 text-sm text-slate-400 max-w-md mx-auto">接入真实数据源后，图表和指标将在此展示</p>
    </div>
  </div>
</template>
