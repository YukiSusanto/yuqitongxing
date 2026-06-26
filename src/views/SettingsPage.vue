<script setup lang="ts">
import { ref } from 'vue'
import Card from '@/components/ui/Card.vue'
import Button from '@/components/ui/Button.vue'
import ToggleSwitch from '@/components/ui/ToggleSwitch.vue'

const settings = ref({
  notifications: { email: true, push: false },
})
const saved = ref(false)

function resetToDefault() { settings.value = { notifications: { email: true, push: false } }; saved.value = false }
function saveSettings() {
  // TODO: API — 当前仅保存到本地状态
  saved.value = true
  setTimeout(() => { saved.value = false }, 2500)
}
</script>

<template>
  <div class="max-w-[800px] mx-auto px-6 lg:px-10 py-20">
    <div class="mb-16">
      <h1 class="text-[36px] font-bold text-white tracking-tight">设置</h1>
      <p class="text-base text-slate-400 mt-3">管理账户偏好</p>
    </div>

    <div class="space-y-4">
      <!-- 通知 -->
      <Card class="!border-0 !bg-ink-800/40 rounded-2xl p-10">
        <h2 class="text-xl font-semibold text-white mb-10">通知</h2>
        <div class="divide-y divide-white/[0.04]">
          <div class="flex items-center justify-between py-5 first:pt-0 last:pb-0 gap-4">
            <div>
              <p class="text-base text-white">邮件通知</p>
              <p class="text-sm text-slate-500 mt-1">接收重要更新和消息</p>
            </div>
            <ToggleSwitch v-model="settings.notifications.email" />
          </div>
          <div class="flex items-center justify-between py-5 first:pt-0 last:pb-0 gap-4">
            <div>
              <p class="text-base text-white">推送通知</p>
              <p class="text-sm text-slate-500 mt-1">浏览器推送即时通知</p>
            </div>
            <ToggleSwitch v-model="settings.notifications.push" />
          </div>
        </div>
      </Card>

      <!-- 账户 -->
      <Card class="!border-0 !bg-ink-800/40 rounded-2xl p-10">
        <h2 class="text-xl font-semibold text-white mb-10">账户</h2>
        <div class="divide-y divide-white/[0.04]">
          <button class="w-full flex items-center justify-between py-5 first:pt-0 text-left hover:opacity-80 transition-opacity">
            <div>
              <p class="text-base text-white">修改密码</p>
              <p class="text-sm text-slate-500 mt-1">定期更新密码以保护账户安全</p>
            </div>
            <span class="text-sm text-accent-400">修改</span>
          </button>
          <button class="w-full flex items-center justify-between py-5 last:pb-0 text-left hover:opacity-80 transition-opacity">
            <div>
              <p class="text-base text-white">双重认证</p>
              <p class="text-sm text-slate-500 mt-1">增强账户安全性</p>
            </div>
            <span class="text-sm text-accent-400">启用</span>
          </button>
        </div>
      </Card>

      <div class="flex justify-end gap-3 pt-6">
        <Button variant="secondary" @click="resetToDefault" class="!rounded-full !px-6">重置</Button>
        <Button variant="primary" @click="saveSettings" class="!rounded-full !px-6" :loading="saved">{{ saved ? '已保存' : '保存' }}</Button>
      </div>
    </div>
  </div>
</template>
