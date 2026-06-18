export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface SendMessageRequest {
  message: string
  sessionId?: string
}

/**
 * 流式发送消息，回调 onChunk 接收每个 SSE 文本片段。
 * 返回 { close, sessionId }，sessionId 在流结束时更新。
 */
export function streamChat(
  request: SendMessageRequest,
  onChunk: (text: string) => void,
  onDone: () => void,
  onError: (err: Error) => void,
): { close: () => void } {
  const token = localStorage.getItem('token') || ''
  const params = new URLSearchParams({ message: request.message })
  if (request.sessionId) params.set('sessionId', request.sessionId)

  const url = `${import.meta.env.VITE_API_BASE_URL || '/api'}/dashscope/chat/stream?${params.toString()}`

  let aborted = false
  const controller = new AbortController()

  fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Accept': 'text/event-stream',
    },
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
            if (text) onChunk(text)
          }
        }
      }
      onDone()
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
