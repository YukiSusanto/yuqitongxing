import request from '@/utils/axios'
import type { UserInfo } from '@/types'

export interface PageResult<T> {
  records: T[]
  total: number
  size: number
  current: number
  pages: number
}

export interface AdminUserCreateRequest {
  username: string
  password: string
  email?: string
  role?: string
}

export interface AdminUserUpdateRequest {
  password?: string
  email?: string
  role?: string
}

export interface ContactVO {
  id: number
  name: string
  company: string
  phone: string
  email: string
  scale: string
  message: string
  createdAt: string
}

export function getUsers(page = 1, size = 20, keyword?: string) {
  const params: Record<string, any> = { page, size }
  if (keyword) params.keyword = keyword
  return request.get<{ success: boolean; data: PageResult<UserInfo> }>('/admin/users', { params })
}

export function createUser(data: AdminUserCreateRequest) {
  return request.post('/admin/users', data)
}

export function updateUser(id: number, data: AdminUserUpdateRequest) {
  return request.put(`/admin/users/${id}`, data)
}

export function deleteUser(id: number | string) {
  return request.delete(`/admin/users/${id}`)
}

export function getContacts(page = 1, size = 20) {
  return request.get<{ success: boolean; data: PageResult<ContactVO> }>('/admin/contacts', { params: { page, size } })
}

export function deleteContact(id: number | string) {
  return request.delete(`/admin/contacts/${id}`)
}
