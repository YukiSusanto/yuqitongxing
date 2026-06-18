<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import Card from '@/components/ui/Card.vue'

const authStore = useAuthStore()
const router = useRouter()

const quickLinks = [
  { name: '控制台', path: '/dashboard' },
  { name: '个人资料', path: '/profile' },
  { name: '设置', path: '/settings' },
]
</script>

<template>
  <div class="max-w-[1200px] mx-auto px-6 lg:px-10 py-20">
    <!-- 欢迎语 -->
    <div class="mb-16">
      <h1 class="text-[36px] font-bold text-white tracking-tight">
        欢迎回来，{{ authStore.user?.username }}
      </h1>
      <p class="text-base text-slate-400 mt-3">今天有什么需要处理的？</p>
    </div>

    <!-- 快捷入口 -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
      <button
        v-for="link in quickLinks"
        :key="link.name"
        @click="router.push(link.path)"
        class="group glass rounded-2xl p-8 text-left hover:glass-hover transition-all duration-500 hover:-translate-y-1"
      >
        <p class="text-base font-medium text-white">{{ link.name }}</p>
        <div class="mt-4 w-8 h-[2px] bg-slate-600 group-hover:w-12 group-hover:bg-accent-400 transition-all duration-500" />
      </button>
    </div>

    <!-- 用户信息 -->
    <Card class="!border-0 !shadow-none !bg-transparent !p-0">
      <div class="flex items-center gap-6">
        <div class="w-[72px] h-[72px] rounded-full bg-accent-500/20 flex items-center justify-center text-white text-2xl font-medium ring-2 ring-accent-500/20">
          {{ authStore.user?.username?.charAt(0).toUpperCase() }}
        </div>
        <div>
          <p class="text-xl font-semibold text-white">{{ authStore.user?.username }}</p>
          <p class="text-sm text-slate-400 mt-1">{{ authStore.user?.email }}</p>
          <span class="inline-block mt-3 text-[11px] text-accent-400 bg-accent-500/10 px-3 py-1 rounded-full">
            {{ authStore.user?.role === 'admin' ? '管理员' : '普通用户' }}
          </span>
        </div>
      </div>
    </Card>
  </div>
</template>
