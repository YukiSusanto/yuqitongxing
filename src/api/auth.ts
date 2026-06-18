import type { LoginResponse, UserInfoResponse, LogoutResponse } from '@/types'
import { mockLogin, mockGetUserInfo, mockLogout } from '@/utils/mockData'

export async function loginApi(
  username: string,
  password: string,
  _rememberMe?: boolean
): Promise<LoginResponse> {
  await new Promise(resolve => setTimeout(resolve, 500))
  return mockLogin(username, password)
}

export async function getUserInfoApi(): Promise<UserInfoResponse> {
  await new Promise(resolve => setTimeout(resolve, 300))
  const token = localStorage.getItem('token') || ''
  return mockGetUserInfo(token)
}

export async function logoutApi(): Promise<LogoutResponse> {
  await new Promise(resolve => setTimeout(resolve, 200))
  return mockLogout()
}
