import type { User, LoginResponse, UserInfoResponse, LogoutResponse } from '@/types'

const mockUsers: Record<string, User> = {
  admin: {
    id: 1,
    username: 'admin',
    email: 'admin@yuqitongxing.com',
    role: 'admin',
    createdAt: '2024-01-01T00:00:00Z'
  },
  user: {
    id: 2,
    username: 'user',
    email: 'user@yuqitongxing.com',
    role: 'user',
    createdAt: '2024-02-01T00:00:00Z'
  },
  nxy100: {
    id: 3,
    username: 'nxy100',
    email: 'nxy100@qifei.ai',
    role: 'admin',
    createdAt: '2025-01-01T00:00:00Z'
  }
}

const mockPasswords: Record<string, string> = {
  admin: 'admin123',
  user: 'user123',
  nxy100: 'nxy100'
}

export function mockLogin(username: string, password: string): LoginResponse {
  if (mockUsers[username] && mockPasswords[username] === password) {
    return {
      success: true,
      message: '登录成功',
      data: {
        token: `mock-token-${username}-${Date.now()}`,
        user: mockUsers[username]
      }
    }
  }

  throw {
    response: {
      data: {
        message: '用户名或密码错误'
      }
    }
  }
}

export function mockGetUserInfo(token: string): UserInfoResponse {
  if (token.includes('nxy100')) return { success: true, data: mockUsers.nxy100 }
  const username = token.includes('admin') ? 'admin' : 'user'
  return {
    success: true,
    data: mockUsers[username]
  }
}

export function mockLogout(): LogoutResponse {
  return {
    success: true,
    message: '退出成功'
  }
}
