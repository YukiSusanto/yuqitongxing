import request from '@/utils/axios'

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface ConversationItem {
  id: string
  title: string
  channel: string
  messageCount: number
  createdAt: string
  updatedAt: string
}

export interface MessageItem {
  id: string
  role: string
  content: string
  createdAt: string
}

export function getConversations(agentId?: number | null) {
  const params = agentId ? { agentId } : {}
  return request.get<{ success: boolean; data: ConversationItem[] }>('/chat/conversations', { params })
}

export function getMessages(convId: string) {
  return request.get<{ success: boolean; data: MessageItem[] }>(`/chat/conversations/${convId}/messages`)
}

export function deleteConversation(convId: string) {
  return request.delete(`/chat/conversations/${convId}`)
}

export function renameConversation(convId: string, title: string) {
  return request.put(`/chat/conversations/${convId}/rename`, { title })
}
