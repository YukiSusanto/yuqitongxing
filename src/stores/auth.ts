import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User } from '@/types'
import { loginApi, logoutApi, getUserInfoApi } from '@/api/auth'

/** localStorage 安全读写 wrapper */
function safeGet(key: string): string | null {
  try { return localStorage.getItem(key) } catch { return null }
}
function safeSet(key: string, value: string): void {
  try { localStorage.setItem(key, value) } catch { /* 隐私模式/配额满时静默降级 */ }
}
function safeRemove(key: string): void {
  try { localStorage.removeItem(key) } catch { /* ignore */ }
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(safeGet('token'))
  const user = ref<User | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const isLoggedIn = computed(() => !!token.value && !!user.value)

  // 初始化时从 localStorage 恢复 user
  const userStr = safeGet('user')
  if (userStr) {
    try { user.value = JSON.parse(userStr) } catch { /* ignore */ }
  }

  async function login(username: string, password: string, rememberMe = false) {
    loading.value = true
    error.value = null

    try {
      const response = await loginApi(username, password, rememberMe)
      token.value = response.data.token
      user.value = response.data.user
      safeSet('token', token.value)
      safeSet('user', JSON.stringify(response.data.user))

      return response
    } catch (err: any) {
      error.value = err.response?.data?.message || '登录失败，请重试'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    try {
      await logoutApi()
    } catch {
      // 即使服务端退出失败，也清除本地状态
    } finally {
      token.value = null
      user.value = null
      safeRemove('token')
      safeRemove('user')
    }
  }

  async function fetchUserInfo() {
    if (!token.value) return

    const response = await getUserInfoApi()
    user.value = response.data
    safeSet('user', JSON.stringify(response.data))
  }

  function setToken(newToken: string) {
    token.value = newToken
    safeSet('token', newToken)
  }

  return {
    token,
    user,
    loading,
    error,
    isLoggedIn,
    login,
    logout,
    fetchUserInfo,
    setToken
  }
})
