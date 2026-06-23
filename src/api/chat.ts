/**
 * Chat API — 调用 /api/chat/* 接口。
 * 使用已有的 axios 实例，字段名全部为 snake_case。
 */
import axios from '@/utils/axios'
import type {
  ConversationListResponse,
  ConversationDetailResponse,
  CreateConversationRequest,
  RenameConversationRequest,
  SendMessageRequest,
  MessageListResponse,
  FileUploadResponse,
  SuccessResponse,
} from '@/types'

// ═══════════════════════════════════════════════════
// 用户
// ═══════════════════════════════════════════════════

export function fetchMe(): Promise<{ id: string; username: string; email: string; avatar: string | null }> {
  return axios.get('/chat/me').then(r => r.data)
}

// ═══════════════════════════════════════════════════
// 会话 CRUD
// ═══════════════════════════════════════════════════

export function fetchConversations(): Promise<ConversationListResponse> {
  return axios.get('/chat/conversations').then(r => r.data)
}

export function createConversation(body: CreateConversationRequest): Promise<ConversationDetailResponse> {
  return axios.post('/chat/conversations', body).then(r => r.data)
}

export function deleteConversation(id: number): Promise<SuccessResponse> {
  return axios.delete(`/chat/conversations/${id}`).then(r => r.data)
}

export function renameConversation(id: number, body: RenameConversationRequest): Promise<ConversationDetailResponse> {
  return axios.put(`/chat/conversations/${id}`, body).then(r => r.data)
}

// ═══════════════════════════════════════════════════
// 消息
// ═══════════════════════════════════════════════════

export function fetchMessages(conversationId: number): Promise<MessageListResponse> {
  return axios.get(`/chat/conversations/${conversationId}/messages`).then(r => r.data)
}

/**
 * 流式发送消息 (SSE)。
 * 返回 { close } 用于中断。
 */
export function streamChat(
  conversationId: number,
  body: SendMessageRequest,
  onChunk: (text: string) => void,
  onDone: (conversationId: string) => void,
  onError: (err: Error) => void,
): { close: () => void } {
  const token = localStorage.getItem('token') || ''

  // SSE 使用 fetch，不走 axios（axios 不支持流式）
  const params = new URLSearchParams()
  // conversation_id 已在路径中，body 通过 POST body 传
  const url = `${import.meta.env.VITE_API_BASE_URL || '/api'}/chat/conversations/${conversationId}/messages`

  let aborted = false
  const controller = new AbortController()

  fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      'Accept': 'text/event-stream',
    },
    body: JSON.stringify(body),
    signal: controller.signal,
  })
    .then(async (response) => {
      if (!response.ok) {
        const text = await response.text().catch(() => '')
        throw new Error(`请求失败 (${response.status}): ${text}`)
      }
      const reader = response.body?.getReader()
      if (!reader) throw new Error('浏览器不支持流式读取')

      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() || ''

        for (const line of lines) {
          if (line.startsWith('data:') && !aborted) {
            const text = line.slice(5).trim()
            if (!text) continue

            if (text.startsWith('[CONVERSATION_ID]:')) {
              const convId = text.slice(19).trim()
              onDone(convId)
              return
            }
            if (text === '[DONE]') {
              onDone('')
              return
            }
            if (text.startsWith('[ERROR]:')) {
              onError(new Error(text.slice(8).trim()))
              return
            }
            onChunk(text)
          }
        }
      }
      onDone('')
    })
    .catch((err) => {
      if (err.name === 'AbortError') return
      onError(err)
    })

  return {
    close: () => {
      aborted = true
      controller.abort()
    },
  }
}

// ═══════════════════════════════════════════════════
// 文件上传
// ═══════════════════════════════════════════════════

export function uploadFile(formData: FormData): Promise<FileUploadResponse> {
  return axios.post('/chat/files/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }).then(r => r.data)
}
