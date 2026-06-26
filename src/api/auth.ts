import request from '@/utils/axios'
import type { LoginResponse, UserInfoResponse, LogoutResponse } from '@/types'

export async function loginApi(
  username: string,
  password: string,
  rememberMe?: boolean
): Promise<LoginResponse> {
  const res = await request.post<LoginResponse>('/auth/login', { username, password, rememberMe })
  return res.data
}

export async function getUserInfoApi(): Promise<UserInfoResponse> {
  const res = await request.get<UserInfoResponse>('/auth/userinfo')
  return res.data
}

export async function logoutApi(): Promise<LogoutResponse> {
  const res = await request.post<LogoutResponse>('/auth/logout')
  return res.data
}
