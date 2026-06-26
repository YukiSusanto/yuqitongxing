<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const showUserMenu = ref(false)
const userMenuRef = ref<HTMLElement | null>(null)

function closeUserMenu(e: MouseEvent) {
  if (userMenuRef.value && !userMenuRef.value.contains(e.target as Node)) {
    showUserMenu.value = false
  }
}

const navItems = [
  { name: '首页', path: '/home' },
  { name: '控制台', path: '/dashboard' },
  { name: 'AI对话', path: '/chat' },
]

const userInitial = computed(() => authStore.user?.username?.charAt(0).toUpperCase() || 'U')

async function handleLogout() {
  await authStore.logout()
  router.push('/')
}

onMounted(() => { document.addEventListener('click', closeUserMenu) })
onUnmounted(() => { document.removeEventListener('click', closeUserMenu) })
</script>

<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-ink-900/70 backdrop-blur-xl backdrop-saturate-150 border-b border-white/[0.06]">
    <div class="max-w-[1200px] mx-auto px-6 lg:px-10 h-[52px] flex items-center justify-between">
      <!-- Left -->
      <div class="flex items-center gap-8">
        <button @click="router.push('/home')" class="text-base font-semibold text-white tracking-tight">企飞AI</button>
        <div class="hidden md:flex items-center gap-1">
          <button v-for="item in navItems" :key="item.path" @click="router.push(item.path)"
            :class="['px-3 py-1.5 rounded-lg text-[13px] transition-colors duration-200',
              route.path === item.path ? 'text-white bg-white/[0.06]' : 'text-slate-400 hover:text-white hover:bg-white/[0.03]']">
            {{ item.name }}
          </button>
        </div>
      </div>

      <!-- Right -->
      <div ref="userMenuRef" class="relative">
        <button @click="showUserMenu = !showUserMenu" class="flex items-center gap-2 rounded-full transition-opacity hover:opacity-80">
          <div class="w-[28px] h-[28px] rounded-full bg-accent-500/20 flex items-center justify-center text-white text-xs font-medium ring-1 ring-accent-500/20">
            {{ userInitial }}
          </div>
        </button>

        <div v-show="showUserMenu"
          class="absolute right-0 mt-2 w-48 glass rounded-xl shadow-lg border border-white/[0.06] py-1 z-50">
          <button v-if="authStore.user?.role === 'admin'" @click="router.push('/admin/users'); showUserMenu = false"
            class="w-full text-left px-4 py-2 text-[13px] text-amber-400 hover:text-amber-300 hover:bg-white/[0.04] transition-colors">管理后台</button>
          <button @click="router.push('/profile'); showUserMenu = false"
            class="w-full text-left px-4 py-2 text-[13px] text-slate-300 hover:text-white hover:bg-white/[0.04] transition-colors">个人资料</button>
          <button @click="router.push('/settings'); showUserMenu = false"
            class="w-full text-left px-4 py-2 text-[13px] text-slate-300 hover:text-white hover:bg-white/[0.04] transition-colors">设置</button>
          <div class="border-t border-white/[0.04] my-1" />
          <button @click="handleLogout"
            class="w-full text-left px-4 py-2 text-[13px] text-red-400 hover:text-red-300 hover:bg-white/[0.04] transition-colors">退出登录</button>
        </div>
      </div>
    </div>
  </nav>
</template>
