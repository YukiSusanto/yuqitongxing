import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User } from '@/types'
import { loginApi, logoutApi, getUserInfoApi } from '@/api/auth'

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('token'))
  const user = ref<User | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const isLoggedIn = computed(() => !!token.value && !!user.value)

  // 初始化时从 localStorage 恢复 user
  const userStr = localStorage.getItem('user')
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
      localStorage.setItem('token', token.value)
      localStorage.setItem('user', JSON.stringify(response.data.user))
      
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
    } finally {
      token.value = null
      user.value = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
  }

  async function fetchUserInfo() {
    if (!token.value) return
    
    try {
      const response = await getUserInfoApi()
      user.value = response.data
      localStorage.setItem('user', JSON.stringify(response.data))
    } catch {
      token.value = null
      localStorage.removeItem('token')
    }
  }

  function setToken(newToken: string) {
    token.value = newToken
    localStorage.setItem('token', newToken)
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
