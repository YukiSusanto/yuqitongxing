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

// ═══════════════════════════════════════════════════════════
// Chat 模块 — 字段名与后端 JSON (snake_case) 严格对齐
// ═══════════════════════════════════════════════════════════

export interface ConversationItem {
  id: number
  coze_conversation_id: string
  title: string
  bot_id: string
  last_message: string | null
  created_at: string | null
  updated_at: string | null
}

export interface ConversationListResponse {
  success: boolean
  data: ConversationItem[]
}

export interface ConversationDetailResponse {
  success: boolean
  data: ConversationItem
}

export interface CreateConversationRequest {
  bot_id?: string
  name?: string
}

export interface RenameConversationRequest {
  title: string
}

export interface SendMessageRequest {
  content: string
  file_ids?: string[]
}

export interface MessageItem {
  id: number
  role: string          // 'user' | 'assistant'
  content: string
  created_at: string | null
}

export interface MessageListResponse {
  success: boolean
  data: MessageItem[]
}

export interface FileUploadResponse {
  success: boolean
  data: {
    file_id: string
    url: string
    file_name?: string
  }
}

export interface SuccessResponse {
  success: boolean
  message: string
}
