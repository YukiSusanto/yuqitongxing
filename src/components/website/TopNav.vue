<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Menu, X, LogIn, LayoutDashboard } from 'lucide-vue-next'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const isScrolled = ref(false)
const isMobileOpen = ref(false)
const showUserMenu = ref(false)
const userMenuRef = ref<HTMLElement | null>(null)

function closeUserMenu(e: MouseEvent) {
  if (userMenuRef.value && !userMenuRef.value.contains(e.target as Node)) {
    showUserMenu.value = false
  }
}

const isLoggedIn = computed(() => authStore.isLoggedIn)

const userInitial = computed(() => authStore.user?.username?.charAt(0).toUpperCase() || 'U')

async function handleLogout() {
  await authStore.logout()
  router.push('/')
}

const navItems = [
  { name: '首页', path: '/' },
  { name: 'AI智能体', path: '/agents' },
  { name: '合伙人', path: '/partners' },
  { name: '企业定制', path: '/enterprise' },
  { name: '关于我们', path: '/about' },
]

function handleScroll() { isScrolled.value = window.scrollY > 20 }

function navigate(path: string) {
  isMobileOpen.value = false
  router.push(path)
}

watch(() => route.path, () => { isMobileOpen.value = false })

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  document.addEventListener('click', closeUserMenu)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.removeEventListener('click', closeUserMenu)
})
</script>

<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out',
      isScrolled
        ? 'bg-ink-900/70 backdrop-blur-xl backdrop-saturate-150 border-b border-white/[0.06] py-3'
        : 'bg-transparent py-5'
    ]"
  >
    <div class="max-w-[1280px] mx-auto px-6 lg:px-10 flex items-center justify-between">
      <!-- Logo -->
      <button @click="navigate('/')" class="flex items-center gap-2.5 group">
        <img
          src="/logo.svg"
          alt="企飞AI"
          class="w-9 h-9 rounded-lg object-contain transition-transform duration-500 group-hover:scale-105"
        />
        <span class="text-[17px] font-semibold text-white tracking-tight">企飞AI</span>
      </button>

      <!-- Desktop Nav -->
      <nav class="hidden md:flex items-center gap-1">
        <button
          v-for="item in navItems"
          :key="item.name"
          @click="navigate(item.path)"
          :class="[
            'relative px-4 py-2 rounded-lg text-[14px] font-medium transition-all duration-300',
            route.path === item.path
              ? 'text-white'
              : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
          ]"
        >
          {{ item.name }}
          <span
            v-if="route.path === item.path"
            class="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-[2px] bg-accent-500 rounded-full"
          />
        </button>
      </nav>

      <!-- CTA -->
      <div class="hidden md:flex items-center gap-3">
        <template v-if="isLoggedIn">
          <div ref="userMenuRef" class="relative">
            <button @click.stop="showUserMenu = !showUserMenu" class="flex items-center gap-2 rounded-full transition-opacity hover:opacity-80">
              <div class="w-[30px] h-[30px] rounded-full bg-accent-500/20 flex items-center justify-center text-white text-xs font-medium ring-1 ring-accent-500/20">
                {{ userInitial }}
              </div>
            </button>

            <div v-show="showUserMenu" @click.stop
              class="absolute right-0 mt-2 w-44 glass rounded-xl shadow-lg border border-white/[0.06] py-1 z-50">
              <button v-if="authStore.user?.role === 'admin'" @click="navigate('/admin/users'); showUserMenu = false"
                class="w-full text-left px-4 py-2 text-[13px] text-amber-400 hover:text-amber-300 hover:bg-white/[0.04] transition-colors">管理后台</button>
              <button @click="navigate('/profile'); showUserMenu = false"
                class="w-full text-left px-4 py-2 text-[13px] text-slate-300 hover:text-white hover:bg-white/[0.04] transition-colors">个人资料</button>
              <button @click="navigate('/settings'); showUserMenu = false"
                class="w-full text-left px-4 py-2 text-[13px] text-slate-300 hover:text-white hover:bg-white/[0.04] transition-colors">设置</button>
              <div class="border-t border-white/[0.04] my-1" />
              <button @click="handleLogout"
                class="w-full text-left px-4 py-2 text-[13px] text-red-400 hover:text-red-300 hover:bg-white/[0.04] transition-colors">退出登录</button>
            </div>
          </div>
        </template>

        <template v-else>
          <button
            @click="navigate('/agents')"
            class="px-5 py-2.5 bg-accent-500 hover:bg-accent-600 text-white text-[13px] font-semibold rounded-full shadow-button transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_28px_rgba(59,130,246,0.35)]"
          >
            开始使用
          </button>
          <button
            @click="navigate('/login')"
            class="inline-flex items-center gap-2 px-5 py-2.5 text-slate-300 hover:text-white text-[13px] font-medium rounded-full border border-white/[0.08] hover:border-white/[0.14] bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-300"
          >
            <LogIn class="w-4 h-4" />
            登录
          </button>
        </template>
      </div>

      <!-- Mobile Toggle -->
      <button @click="isMobileOpen = !isMobileOpen" class="md:hidden p-2 text-slate-300 hover:text-white transition-colors">
        <Menu v-if="!isMobileOpen" class="w-5 h-5" />
        <X v-else class="w-5 h-5" />
      </button>
    </div>

    <!-- Mobile Menu -->
    <transition
      enter-active-class="transition-all duration-400 ease-out"
      enter-from-class="opacity-0 -translate-y-3"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-300 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-3"
    >
      <div v-if="isMobileOpen" class="md:hidden absolute top-full left-0 right-0 bg-ink-900/95 backdrop-blur-xl border-b border-white/[0.06]">
        <nav class="px-6 py-4 space-y-1">
          <button v-for="item in navItems" :key="item.name" @click="navigate(item.path)"
            :class="['block w-full text-left px-4 py-3 rounded-lg text-[14px] font-medium transition-colors',
              route.path === item.path ? 'text-white bg-white/[0.06]' : 'text-slate-400 hover:text-white hover:bg-white/[0.03]']">
            {{ item.name }}
          </button>
          <button
            v-if="isLoggedIn"
            @click="navigate('/home')"
            class="w-full mt-3 px-4 py-3 bg-accent-500 hover:bg-accent-600 text-white rounded-full text-[14px] font-semibold transition-colors inline-flex items-center justify-center gap-2"
          >
            <LayoutDashboard class="w-4 h-4" />
            进入工作台
          </button>
          <template v-else>
            <button @click="navigate('/agents')"
              class="w-full mt-3 px-4 py-3 bg-accent-500 hover:bg-accent-600 text-white rounded-full text-[14px] font-semibold transition-colors">
              开始使用
            </button>
            <button @click="navigate('/login')"
              class="w-full mt-3 px-4 py-3 text-slate-300 hover:text-white rounded-full text-[14px] font-medium transition-colors border border-white/[0.08] inline-flex items-center justify-center gap-2">
              <LogIn class="w-4 h-4" />
              登录
            </button>
          </template>
        </nav>
      </div>
    </transition>
  </header>
</template>
