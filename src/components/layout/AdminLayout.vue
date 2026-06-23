<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { Users, MessageSquare, ArrowLeft, LogOut } from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const navItems = [
  { name: '用户管理', path: '/admin/users', icon: Users },
  { name: '咨询管理', path: '/admin/contacts', icon: MessageSquare },
]

function navigate(path: string) {
  router.push(path)
}

async function handleLogout() {
  await authStore.logout()
  router.push('/')
}
</script>

<template>
  <div class="min-h-screen bg-ink-900 flex">
    <!-- 侧边栏 -->
    <aside class="w-[220px] flex-shrink-0 bg-ink-950/60 border-r border-white/[0.04] flex flex-col">
      <button @click="router.push('/admin/users')" class="h-[52px] flex items-center gap-2 px-5 border-b border-white/[0.04] text-base font-semibold text-white tracking-tight">
        企飞AI 管理
      </button>

      <nav class="flex-1 py-4 px-3 space-y-1">
        <button
          v-for="item in navItems"
          :key="item.path"
          @click="navigate(item.path)"
          :class="[
            'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] transition-colors duration-200',
            route.path === item.path
              ? 'bg-white/[0.06] text-white'
              : 'text-slate-400 hover:text-white hover:bg-white/[0.03]'
          ]"
        >
          <component :is="item.icon" class="w-4 h-4" />
          {{ item.name }}
        </button>
      </nav>

      <div class="border-t border-white/[0.04] py-3 px-3 space-y-1">
        <button @click="router.push('/')" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] text-slate-400 hover:text-white hover:bg-white/[0.03] transition-colors duration-200">
          <ArrowLeft class="w-4 h-4" />
          返回前台
        </button>
        <button @click="handleLogout" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] text-red-400 hover:text-red-300 hover:bg-white/[0.03] transition-colors duration-200">
          <LogOut class="w-4 h-4" />
          退出登录
        </button>
      </div>
    </aside>

    <!-- 内容区 -->
    <main class="flex-1 overflow-y-auto">
      <slot />
    </main>
  </div>
</template>
