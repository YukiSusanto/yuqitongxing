<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { Search, Plus, Loader2, X } from 'lucide-vue-next'
import { getUsers, createUser, updateUser, deleteUser, type AdminUserCreateRequest, type AdminUserUpdateRequest } from '@/api/admin'
import type { UserInfo } from '@/types'

const users = ref<UserInfo[]>([])
const total = ref(0)
const page = ref(1)
const keyword = ref('')
const loading = ref(false)

// 弹窗
const showDialog = ref(false)
const dialogTitle = ref('')
const editingId = ref<number | null>(null)
const form = ref<AdminUserCreateRequest & AdminUserUpdateRequest>({ username: '', password: '', email: '', role: 'user' })
const saving = ref(false)

const pages = computed(() => Math.ceil(total.value / 20))

async function fetchUsers() {
  loading.value = true
  try {
    const res = await getUsers(page.value, 20, keyword.value || undefined)
    users.value = res.data.data.records
    total.value = res.data.data.total
  } finally {
    loading.value = false
  }
}

function search() {
  page.value = 1
  fetchUsers()
}

function openCreate() {
  dialogTitle.value = '新建用户'
  editingId.value = null
  form.value = { username: '', password: '', email: '', role: 'user' }
  showDialog.value = true
}

function openEdit(user: UserInfo) {
  dialogTitle.value = '编辑用户'
  editingId.value = user.id
  form.value = { username: user.username, password: '', email: user.email || '', role: user.role || 'user' }
  showDialog.value = true
}

async function save() {
  saving.value = true
  try {
    if (editingId.value) {
      const data: AdminUserUpdateRequest = { email: form.value.email, role: form.value.role }
      if (form.value.password) data.password = form.value.password
      await updateUser(editingId.value, data)
    } else {
      await createUser(form.value as AdminUserCreateRequest)
    }
    showDialog.value = false
    fetchUsers()
  } finally {
    saving.value = false
  }
}

async function remove(id: number) {
  if (!confirm('确定删除此用户？')) return
  try {
    await deleteUser(id)
    fetchUsers()
  } catch {}
}

onMounted(fetchUsers)
</script>

<template>
  <div class="max-w-[1200px] mx-auto px-6 lg:px-10 py-10">
    <!-- 标题 -->
    <div class="flex items-center justify-between mb-8">
      <h1 class="text-2xl font-bold text-white tracking-tight">用户管理</h1>
      <button @click="openCreate" class="inline-flex items-center gap-2 px-4 py-2 bg-accent-500 hover:bg-accent-600 text-white text-[13px] font-semibold rounded-lg transition-colors">
        <Plus class="w-4 h-4" /> 新建用户
      </button>
    </div>

    <!-- 搜索 -->
    <div class="relative mb-6 max-w-xs">
      <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
      <input v-model="keyword" @keyup.enter="search" type="text" placeholder="搜索用户名..."
        class="w-full pl-10 pr-4 py-2.5 bg-white/[0.03] border border-white/[0.06] rounded-xl text-sm text-white placeholder:text-slate-500 outline-none focus:border-accent-500/30 transition-all" />
    </div>

    <!-- 表格 -->
    <div v-if="loading" class="flex items-center justify-center py-20">
      <Loader2 class="w-6 h-6 animate-spin text-slate-400" />
    </div>
    <div v-else class="overflow-x-auto rounded-xl border border-white/[0.04]">
      <table class="w-full text-sm">
        <thead>
          <tr class="bg-white/[0.02] border-b border-white/[0.04]">
            <th class="text-left px-5 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider">ID</th>
            <th class="text-left px-5 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider">用户名</th>
            <th class="text-left px-5 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider">邮箱</th>
            <th class="text-left px-5 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider">角色</th>
            <th class="text-left px-5 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider">创建时间</th>
            <th class="text-right px-5 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.id" class="border-b border-white/[0.02] hover:bg-white/[0.01] transition-colors">
            <td class="px-5 py-4 text-slate-400">{{ user.id }}</td>
            <td class="px-5 py-4 font-medium text-white">{{ user.username }}</td>
            <td class="px-5 py-4 text-slate-400">{{ user.email || '-' }}</td>
            <td class="px-5 py-4">
              <span :class="['text-xs px-2 py-1 rounded-full', user.role === 'admin' ? 'bg-amber-500/10 text-amber-400' : 'bg-accent-500/10 text-accent-400']">
                {{ user.role === 'admin' ? '管理员' : '普通用户' }}
              </span>
            </td>
            <td class="px-5 py-4 text-slate-400">{{ user.createdAt?.slice(0, 19).replace('T', ' ') }}</td>
            <td class="px-5 py-4 text-right">
              <button @click="openEdit(user)" class="text-[13px] text-accent-400 hover:text-accent-300 transition-colors mr-4">编辑</button>
              <button @click="remove(user.id)" class="text-[13px] text-red-400 hover:text-red-300 transition-colors">删除</button>
            </td>
          </tr>
          <tr v-if="users.length === 0">
            <td colspan="6" class="px-5 py-20 text-center text-slate-500">暂无用户</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 分页 -->
    <div v-if="pages > 1" class="flex items-center justify-center gap-2 mt-8">
      <button v-for="p in pages" :key="p" @click="page = p; fetchUsers()"
        :class="['px-3 py-1.5 rounded-lg text-[13px] transition-colors', page === p ? 'bg-accent-500 text-white' : 'text-slate-400 hover:text-white hover:bg-white/[0.04]']">
        {{ p }}
      </button>
    </div>

    <!-- 弹窗 -->
    <div v-if="showDialog" class="fixed inset-0 z-[100] flex items-center justify-center p-4" @click.self="showDialog = false">
      <div class="absolute inset-0 bg-ink-900/80 backdrop-blur-sm" />
      <div class="relative bg-ink-800 border border-white/[0.06] rounded-2xl max-w-md w-full p-8 shadow-2xl">
        <button @click="showDialog = false" class="absolute top-4 right-4 p-1 text-slate-400 hover:text-white transition-colors"><X class="w-5 h-5" /></button>
        <h2 class="text-lg font-bold text-white mb-6">{{ dialogTitle }}</h2>

        <div class="space-y-4">
          <div v-if="editingId === null">
            <label class="block text-[11px] text-slate-500 mb-2 uppercase tracking-[0.1em]">用户名</label>
            <input v-model="form.username" type="text" class="w-full px-4 py-2.5 bg-white/[0.03] border border-white/[0.06] rounded-xl text-sm text-white outline-none focus:border-accent-500/30 transition-all" />
          </div>
          <div>
            <label class="block text-[11px] text-slate-500 mb-2 uppercase tracking-[0.1em]">密码{{ editingId ? '（留空不修改）' : '' }}</label>
            <input v-model="form.password" type="password" class="w-full px-4 py-2.5 bg-white/[0.03] border border-white/[0.06] rounded-xl text-sm text-white outline-none focus:border-accent-500/30 transition-all" />
          </div>
          <div>
            <label class="block text-[11px] text-slate-500 mb-2 uppercase tracking-[0.1em]">邮箱</label>
            <input v-model="form.email" type="email" class="w-full px-4 py-2.5 bg-white/[0.03] border border-white/[0.06] rounded-xl text-sm text-white outline-none focus:border-accent-500/30 transition-all" />
          </div>
          <div>
            <label class="block text-[11px] text-slate-500 mb-2 uppercase tracking-[0.1em]">角色</label>
            <select v-model="form.role" class="w-full px-4 py-2.5 bg-white/[0.03] border border-white/[0.06] rounded-xl text-sm text-white outline-none focus:border-accent-500/30 transition-all">
              <option value="user">普通用户</option>
              <option value="admin">管理员</option>
            </select>
          </div>
        </div>

        <div class="flex gap-3 mt-8">
          <button @click="showDialog = false" class="flex-1 py-2.5 border border-white/[0.1] text-slate-300 hover:text-white rounded-xl text-[13px] transition-colors">取消</button>
          <button @click="save" :disabled="saving" class="flex-1 py-2.5 bg-accent-500 hover:bg-accent-600 text-white rounded-xl text-[13px] font-semibold transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
            <Loader2 v-if="saving" class="w-4 h-4 animate-spin" />
            保存
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
