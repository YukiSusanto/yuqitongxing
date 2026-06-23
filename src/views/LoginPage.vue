<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import Card from '@/components/ui/Card.vue'
import LoginForm from '@/components/auth/LoginForm.vue'
import { ArrowLeft } from 'lucide-vue-next'

const router = useRouter()
const authStore = useAuthStore()

async function handleLogin(username: string, password: string, rememberMe: boolean) {
  try {
    await authStore.login(username, password, rememberMe)
    router.push('/')
  } catch { /* handled by store */ }
}
function goHome() { router.push('/') }
</script>

<template>
  <div class="min-h-screen bg-ink-900 flex items-center justify-center px-6 relative">
    <button @click="goHome" class="absolute top-6 left-6 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
      <ArrowLeft class="w-4 h-4" /> 返回首页
    </button>
    <div class="w-full max-w-[400px]">
      <div class="text-center mb-12">
        <p class="text-[28px] font-bold text-white tracking-tight">登录</p>
        <p class="text-sm text-slate-400 mt-3">欢迎回到企飞AI</p>
      </div>

      <Card class="!border-0 !bg-ink-800/40 rounded-2xl p-8">
        <LoginForm :loading="authStore.loading" :error="authStore.error ?? undefined" @login="handleLogin" />
      </Card>
    </div>
  </div>
</template>
