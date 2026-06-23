export interface User {
  id: number
  username: string
  email: string
  role: 'admin' | 'user'
  avatar?: string
  createdAt: string
  updatedAt?: string
}

export type UserInfo = User

export interface LoginRequest {
  username: string
  password: string
  rememberMe?: boolean
}

export interface LoginResponse {
  success: boolean
  message: string
  data: {
    token: string
    user: User
  }
}

export interface UserInfoResponse {
  success: boolean
  data: User
}

export interface LogoutResponse {
  success: boolean
  message: string
}
