<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import Card from '@/components/ui/Card.vue'
import Button from '@/components/ui/Button.vue'

const authStore = useAuthStore()

const isEditing = ref(false)
const formData = ref({
  username: authStore.user?.username || '',
  email: authStore.user?.email || ''
})

function toggleEdit() { isEditing.value = !isEditing.value }
function saveChanges() { isEditing.value = false }
</script>

<template>
  <div class="max-w-[800px] mx-auto px-6 lg:px-10 py-20">
    <div class="mb-16">
      <h1 class="text-[36px] font-bold text-white tracking-tight">个人资料</h1>
    </div>

    <!-- Avatar -->
    <div class="flex items-center gap-6 mb-16">
      <div class="w-[80px] h-[80px] rounded-full bg-accent-500/20 flex items-center justify-center text-white text-2xl font-medium ring-2 ring-accent-500/20">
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

    <!-- Edit form -->
    <Card class="!border-0 !bg-ink-800/40 rounded-2xl p-10">
      <div class="flex items-center justify-between mb-10">
        <h2 class="text-xl font-semibold text-white">基本信息</h2>
        <button v-if="!isEditing" @click="toggleEdit" class="text-sm text-accent-400 hover:text-accent-300 transition-colors">编辑</button>
      </div>

      <div class="space-y-8">
        <div>
          <label class="block text-[11px] text-slate-500 mb-2 uppercase tracking-[0.1em]">用户名</label>
          <input v-model="formData.username" :disabled="!isEditing"
            class="w-full bg-transparent text-base text-white py-2 border-b border-white/[0.08] outline-none focus:border-accent-500 transition-colors disabled:text-slate-500 disabled:cursor-not-allowed" />
        </div>

        <div>
          <label class="block text-[11px] text-slate-500 mb-2 uppercase tracking-[0.1em]">邮箱</label>
          <input v-model="formData.email" type="email" :disabled="!isEditing"
            class="w-full bg-transparent text-base text-white py-2 border-b border-white/[0.08] outline-none focus:border-accent-500 transition-colors disabled:text-slate-500 disabled:cursor-not-allowed" />
        </div>

        <div>
          <label class="block text-[11px] text-slate-500 mb-2 uppercase tracking-[0.1em]">创建于</label>
          <p class="text-base text-slate-500 py-2">{{ new Date(authStore.user?.createdAt || '').toLocaleDateString('zh-CN') }}</p>
        </div>

        <div v-if="isEditing" class="flex justify-end gap-3 pt-6">
          <Button variant="secondary" @click="toggleEdit" class="!rounded-full !px-6">取消</Button>
          <Button variant="primary" @click="saveChanges" class="!rounded-full !px-6">保存</Button>
        </div>
      </div>
    </Card>
  </div>
</template>
