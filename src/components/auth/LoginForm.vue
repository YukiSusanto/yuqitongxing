<script setup lang="ts">
import { ref, computed } from 'vue'
import { User, Lock, Eye, EyeOff } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'

interface Props { loading?: boolean; error?: string }
defineProps<Props>()

const emit = defineEmits<{ login: [username: string, password: string, rememberMe: boolean] }>()

const username = ref('')
const password = ref('')
const rememberMe = ref(false)
const showPassword = ref(false)

const isValid = computed(() => username.value.trim() !== '' && password.value.trim() !== '')

function handleSubmit() {
  if (!isValid.value) return
  emit('login', username.value.trim(), password.value.trim(), rememberMe.value)
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-5">
    <div>
      <label class="block text-[11px] text-slate-500 mb-2 uppercase tracking-[0.1em]">用户名</label>
      <div class="relative">
        <User class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input v-model="username" type="text" placeholder="请输入用户名"
          class="w-full pl-10 pr-4 py-3 bg-white/[0.03] rounded-xl text-base text-white outline-none border border-white/[0.06] focus:border-accent-500/40 focus:bg-white/[0.04] transition-all duration-300 placeholder:text-slate-600" />
      </div>
    </div>

    <div>
      <label class="block text-[11px] text-slate-500 mb-2 uppercase tracking-[0.1em]">密码</label>
      <div class="relative">
        <Lock class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input v-model="password" :type="showPassword ? 'text' : 'password'" placeholder="请输入密码"
          class="w-full pl-10 pr-12 py-3 bg-white/[0.03] rounded-xl text-base text-white outline-none border border-white/[0.06] focus:border-accent-500/40 focus:bg-white/[0.04] transition-all duration-300 placeholder:text-slate-600" />
        <button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors" @click="showPassword = !showPassword">
          <Eye v-if="showPassword" class="w-4 h-4" />
          <EyeOff v-else class="w-4 h-4" />
        </button>
      </div>
    </div>

    <div v-if="error" class="text-[13px] text-red-400 bg-red-500/[0.06] px-4 py-3 rounded-xl">{{ error }}</div>

    <div class="flex items-center justify-between">
      <label class="flex items-center gap-2 cursor-pointer">
        <input v-model="rememberMe" type="checkbox" class="w-4 h-4 rounded accent-accent-500" />
        <span class="text-[13px] text-slate-500">记住我</span>
      </label>
      <button type="button" class="text-[13px] text-accent-400 hover:text-accent-300 transition-colors">忘记密码？</button>
    </div>

    <Button type="submit" variant="primary" size="lg" :loading="loading" :disabled="!isValid" class="w-full !bg-accent-500 !hover:bg-accent-600">
      登录
    </Button>
  </form>
</template>
