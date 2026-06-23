<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { Loader2 } from 'lucide-vue-next'
import { getContacts, deleteContact, type ContactVO } from '@/api/admin'

const contacts = ref<ContactVO[]>([])
const total = ref(0)
const page = ref(1)
const loading = ref(false)

const pages = computed(() => Math.ceil(total.value / 20))

async function fetchContacts() {
  loading.value = true
  try {
    const res = await getContacts(page.value, 20)
    contacts.value = res.data.data.records
    total.value = res.data.data.total
  } finally {
    loading.value = false
  }
}

async function remove(id: number) {
  if (!confirm('确定删除此咨询记录？')) return
  try {
    await deleteContact(id)
    fetchContacts()
  } catch {}
}

onMounted(fetchContacts)
</script>

<template>
  <div class="max-w-[1200px] mx-auto px-6 lg:px-10 py-10">
    <h1 class="text-2xl font-bold text-white tracking-tight mb-8">咨询管理</h1>

    <div v-if="loading" class="flex items-center justify-center py-20">
      <Loader2 class="w-6 h-6 animate-spin text-slate-400" />
    </div>
    <div v-else class="overflow-x-auto rounded-xl border border-white/[0.04]">
      <table class="w-full text-sm">
        <thead>
          <tr class="bg-white/[0.02] border-b border-white/[0.04]">
            <th class="text-left px-5 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider">联系人</th>
            <th class="text-left px-5 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider">公司</th>
            <th class="text-left px-5 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider">手机</th>
            <th class="text-left px-5 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider">邮箱</th>
            <th class="text-left px-5 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider">规模</th>
            <th class="text-left px-5 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider">需求</th>
            <th class="text-left px-5 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider">时间</th>
            <th class="text-right px-5 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in contacts" :key="c.id" class="border-b border-white/[0.02] hover:bg-white/[0.01] transition-colors">
            <td class="px-5 py-4 font-medium text-white">{{ c.name }}</td>
            <td class="px-5 py-4 text-slate-400">{{ c.company || '-' }}</td>
            <td class="px-5 py-4 text-slate-400">{{ c.phone || '-' }}</td>
            <td class="px-5 py-4 text-slate-400">{{ c.email || '-' }}</td>
            <td class="px-5 py-4 text-slate-400">{{ c.scale || '-' }}</td>
            <td class="px-5 py-4 text-slate-400 max-w-[200px] truncate">{{ c.message || '-' }}</td>
            <td class="px-5 py-4 text-slate-400 whitespace-nowrap">{{ c.createdAt?.slice(0, 19).replace('T', ' ') }}</td>
            <td class="px-5 py-4 text-right">
              <button @click="remove(c.id)" class="text-[13px] text-red-400 hover:text-red-300 transition-colors">删除</button>
            </td>
          </tr>
          <tr v-if="contacts.length === 0">
            <td colspan="8" class="px-5 py-20 text-center text-slate-500">暂无咨询记录</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="pages > 1" class="flex items-center justify-center gap-2 mt-8">
      <button v-for="p in pages" :key="p" @click="page = p; fetchContacts()"
        :class="['px-3 py-1.5 rounded-lg text-[13px] transition-colors', page === p ? 'bg-accent-500 text-white' : 'text-slate-400 hover:text-white hover:bg-white/[0.04]']">
        {{ p }}
      </button>
    </div>
  </div>
</template>
