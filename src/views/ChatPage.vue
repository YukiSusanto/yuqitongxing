<script setup lang="ts">
import { ref, computed, nextTick, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Send, Bot, User, Loader2, PlusCircle, Trash2, MessageSquare, ArrowLeft, Pencil, Check, X, Square } from 'lucide-vue-next'
import { getConversations, getMessages, deleteConversation, renameConversation, type ConversationItem, type MessageItem } from '@/api/agentChat'
import { getAgentDetail } from '@/api/agents'
import MarkdownIt from 'markdown-it'
import markdownItFootnote from 'markdown-it-footnote'

const md = new MarkdownIt({ breaks: true, linkify: true, html: false, typographer: true })
  .use(markdownItFootnote)

const route = useRoute()
const router = useRouter()

const agentId = computed(() => {
  const id = route.query.agentId
  return id ? Number(id) : null
})

const conversations = ref<ConversationItem[]>([])
const agentName = ref('')
const currentConvId = ref<string | null>(null)
const messagesMap = ref<Record<string, MessageItem[]>>({})
const inputMessage = ref('')
const isLoading = ref(false)
const chatContainer = ref<HTMLElement | null>(null)
const editingCid = ref<string | null>(null)
const editingTitle = ref('')
let closeStream: { close: () => void } | null = null
let resizeObserver: ResizeObserver | null = null

const currentMessages = computed(() => {
  if (!currentConvId.value) return []
  return messagesMap.value[currentConvId.value] || []
})

onBeforeUnmount(() => {
  closeStream?.close()
  resizeObserver?.disconnect()
})

async function fetchConversations() {
  try {
    const res = await getConversations(agentId.value)
    conversations.value = res.data.data
    if (conversations.value.length > 0 && !currentConvId.value) {
      currentConvId.value = conversations.value[0].id
      loadMessages(currentConvId.value)
    }
  } catch { /* ignore */ }
}

async function loadMessages(convId: string) {
  if (messagesMap.value[convId]) return
  try {
    const res = await getMessages(convId)
    messagesMap.value[convId] = res.data.data
  } catch { /* ignore */ }
}

async function newChat() {
  closeStream?.close()
  currentConvId.value = null
  inputMessage.value = ''
}

async function switchConv(id: string) {
  closeStream?.close()
  isLoading.value = false
  currentConvId.value = id
  if (!messagesMap.value[id]) {
    await loadMessages(id)
  }
  await nextTick()
  scrollToBottom()
}

function deleteConv(id: string) {
  deleteConversation(id)
  const idx = conversations.value.findIndex(c => c.id === id)
  if (idx !== -1) conversations.value.splice(idx, 1)
  if (currentConvId.value === id) {
    currentConvId.value = conversations.value[0]?.id ?? null
    if (currentConvId.value) loadMessages(currentConvId.value)
  }
}

function startRename(conv: ConversationItem) {
  editingCid.value = conv.id
  editingTitle.value = conv.title
}

function cancelRename() {
  editingCid.value = null
  editingTitle.value = ''
}

async function confirmRename() {
  const title = editingTitle.value.trim()
  const cid = editingCid.value
  if (!cid || !title) { cancelRename(); return }
  try {
    await renameConversation(cid, title)
    const conv = conversations.value.find(c => c.id === cid)
    if (conv) conv.title = title
    cancelRename()
  } catch { /* ignore */ }
}

function onRenameKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter') { e.preventDefault(); confirmRename() }
  if (e.key === 'Escape') { e.preventDefault(); cancelRename() }
}

function stopGeneration() {
  closeStream?.close()
  closeStream = null
  isLoading.value = false
  const cid = currentConvId.value
  if (cid) messagesMap.value[cid] = [...messagesMap.value[cid]]
}

async function sendMessage() {
  const text = inputMessage.value.trim()
  if (!text || isLoading.value) return

  if (!currentConvId.value) currentConvId.value = '__pending__'
  if (!messagesMap.value[currentConvId.value]) messagesMap.value[currentConvId.value] = []

  const localMsg: MessageItem = { id: '', role: 'user', content: text, createdAt: '' }
  const assistantMsg: MessageItem = { id: '', role: 'assistant', content: '', createdAt: '' }
  messagesMap.value[currentConvId.value].push(localMsg, assistantMsg)
  messagesMap.value[currentConvId.value] = [...messagesMap.value[currentConvId.value]]

  inputMessage.value = ''
  isLoading.value = true
  await nextTick()
  scrollToBottom()

  const body: any = { message: text }
  if (currentConvId.value !== '__pending__') body.conversationId = currentConvId.value
  if (agentId.value) body.agentId = agentId.value

  const controller = new AbortController()
  closeStream = { close: () => controller.abort() }
  const token = localStorage.getItem('token') || ''
  const url = `${import.meta.env.VITE_API_BASE_URL || '/api'}/chat/send`

  let content = ''
  let convId: string | undefined

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', Accept: 'text/event-stream' },
      body: JSON.stringify(body),
      signal: controller.signal,
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)

    const reader = res.body!.getReader()
    const dec = new TextDecoder()
    let buf = ''

    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      buf += dec.decode(value, { stream: true })
      const parts = buf.split('\n\n')
      buf = parts.pop() || ''
      for (const p of parts) {
        let firstData = true
        for (const line of p.split('\n')) {
          if (!line.startsWith('data:')) continue
          const payload = line.slice(5).trim()
          if (!payload) continue
          if (payload.startsWith('{')) {
            try { const obj = JSON.parse(payload); if (obj.type === 'meta' && obj.convId) convId = obj.convId } catch {}
          } else {
            if (!firstData) content += '\n'
            content += payload
            firstData = false
          }
        }
        if (!isLoading.value) return
        const msgs = messagesMap.value[currentConvId.value!]
        const last = msgs[msgs.length - 1]
        if (last && last.role === 'assistant') last.content = content
        messagesMap.value[currentConvId.value!] = [...msgs]
      }
      nextTick(() => scrollToBottom())
    }

    isLoading.value = false
    closeStream = null
    if (convId || currentConvId.value !== '__pending__') {
      const cid = convId || currentConvId.value!
      delete messagesMap.value[cid]
      await loadMessages(cid)
      currentConvId.value = cid
    }
    fetchConversations()
  } catch (e: any) {
    if (e.name === 'AbortError') { isLoading.value = false; closeStream = null; return }
    console.error('SSE error:', e)
    const msgs = messagesMap.value[currentConvId.value!]
    if (msgs) {
      const last = msgs[msgs.length - 1]
      if (last && last.role === 'assistant') {
        last.content = content || `Error: ${e.message || e}`
        messagesMap.value[currentConvId.value!] = [...msgs]
      }
    }
  } finally {
    isLoading.value = false
    closeStream = null
  }
}

function scrollToBottom() {
  nextTick(() => {
    const el = chatContainer.value
    if (el) el.scrollTop = el.scrollHeight
  })
}

watch(currentMessages, () => {
  if (!isLoading.value) scrollToBottom()
}, { flush: 'post' })

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter' && !e.shiftKey && !isLoading.value) { e.preventDefault(); sendMessage() }
}

function renderMsg(msg: MessageItem, idx: number): string {
  if (!msg.content) return ''
  const msgs = currentMessages.value
  const isLast = idx === msgs.length - 1
  if (isLast && isLoading.value && msg.role === 'assistant') {
    return msg.content
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\n/g, '<br>')
  }
  return md.render(msg.content)
}

onMounted(() => {
  loadAgentName()
  fetchConversations()
  nextTick(() => {
    if (chatContainer.value) {
      resizeObserver = new ResizeObserver(() => { if (!isLoading.value) scrollToBottom() })
      resizeObserver.observe(chatContainer.value)
    }
  })
})

async function loadAgentName() {
  if (!agentId.value) return
  try { const r = await getAgentDetail(agentId.value); agentName.value = r.data.data.name } catch {}
}
</script>

<template>
  <div class="flex h-full bg-ink-900">
    <aside class="w-[280px] border-r border-white/[0.04] flex flex-col bg-ink-950/50">
      <div class="p-4 space-y-2">
        <div v-if="agentName" class="flex items-center gap-2 px-4 py-2">
          <Bot class="w-4 h-4 text-accent-400" />
          <span class="text-sm font-medium text-white truncate">{{ agentName }}</span>
        </div>
        <button
          @click="router.push('/agents')"
          class="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] text-slate-400 hover:text-white hover:bg-white/[0.04] transition-all duration-200"
        >
          <ArrowLeft class="w-4 h-4" />
          返回智能体列表
        </button>
        <button
          @click="newChat"
          class="w-full flex items-center gap-2 px-4 py-2.5 border border-white/[0.08] hover:border-white/[0.14] rounded-xl text-[13px] text-slate-300 hover:text-white transition-all duration-200"
        >
          <PlusCircle class="w-4 h-4" />
          新建对话
        </button>
      </div>
      <div class="flex-1 overflow-y-auto px-3 space-y-1">
        <button
          v-for="conv in conversations"
          :key="conv.id"
          @click="switchConv(conv.id)"
          :class="[
            'w-full text-left px-3 py-3 rounded-lg text-[13px] transition-colors duration-200 group flex items-start justify-between gap-2',
            conv.id === currentConvId
              ? 'bg-white/[0.06] text-white'
              : 'text-slate-400 hover:text-white hover:bg-white/[0.03]'
          ]"
        >
          <div class="flex-1 min-w-0">
            <template v-if="editingCid === conv.id">
              <div class="flex items-center gap-1">
                <input
                  v-model="editingTitle"
                  @keydown="onRenameKeydown"
                  @click.stop
                  class="w-full bg-white/[0.06] border border-accent-500/30 rounded px-2 py-0.5 text-[13px] text-white outline-none"
                  autofocus
                />
                <button @click.stop="confirmRename" class="p-0.5 text-green-400 hover:text-green-300 flex-shrink-0"><Check class="w-3.5 h-3.5" /></button>
                <button @click.stop="cancelRename" class="p-0.5 text-slate-500 hover:text-slate-300 flex-shrink-0"><X class="w-3.5 h-3.5" /></button>
              </div>
            </template>
            <template v-else>
              <div class="flex items-center gap-2">
                <MessageSquare class="w-3.5 h-3.5 flex-shrink-0" />
                <span class="truncate">{{ conv.title }}</span>
              </div>
              <div class="text-[11px] text-slate-600 mt-1">{{ conv.messageCount }} 条消息</div>
            </template>
          </div>
          <button @click.stop="startRename(conv)" class="opacity-0 group-hover:opacity-100 p-0.5 text-slate-500 hover:text-slate-300 transition-all flex-shrink-0 mt-0.5" title="重命名">
            <Pencil class="w-3.5 h-3.5" />
          </button>
          <button @click.stop="deleteConv(conv.id)" class="opacity-0 group-hover:opacity-100 p-0.5 text-slate-500 hover:text-red-400 transition-all flex-shrink-0 mt-0.5">
            <Trash2 class="w-3.5 h-3.5" />
          </button>
        </button>
        <div v-if="conversations.length === 0" class="text-center py-8 text-slate-600 text-[13px]">暂无历史对话</div>
      </div>
    </aside>

    <div class="flex-1 flex flex-col min-w-0">
      <div ref="chatContainer" class="flex-1 overflow-y-auto px-6 lg:px-10 py-8">
        <div v-if="currentMessages.length > 0" class="max-w-3xl mx-auto space-y-5">
          <div v-for="(msg, idx) in currentMessages" :key="idx"
            :class="['flex gap-3', msg.role === 'user' ? 'justify-end' : 'justify-start']">
            <div v-if="msg.role === 'assistant'"
              class="w-8 h-8 rounded-lg bg-accent-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Bot class="w-4 h-4 text-accent-400" />
            </div>
            <div :class="[
              'max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
              msg.role === 'user'
                ? 'bg-accent-500 text-white rounded-br-md'
                : 'bg-white/[0.03] border border-white/[0.04] text-slate-200 rounded-bl-md'
            ]">
              <template v-if="msg.role === 'assistant' && !msg.content && isLoading">
                <Loader2 class="w-4 h-4 animate-spin text-slate-400" />
              </template>
              <div v-else-if="msg.role === 'user'" class="whitespace-pre-wrap break-words">{{ msg.content }}</div>
              <div v-else class="msg-md" v-html="renderMsg(msg, idx)" />
            </div>
            <div v-if="msg.role === 'user'"
              class="w-8 h-8 rounded-lg bg-white/[0.04] flex items-center justify-center flex-shrink-0 mt-0.5">
              <User class="w-4 h-4 text-slate-400" />
            </div>
          </div>
        </div>
        <div v-else class="flex items-center justify-center h-full">
          <div class="text-center">
            <Bot class="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <p class="text-slate-500 text-sm">点击左侧「新建对话」开始与 AI 交流</p>
          </div>
        </div>
      </div>

      <div class="border-t border-white/[0.04] px-6 lg:px-10 py-4">
        <div class="max-w-3xl mx-auto">
          <div class="relative">
            <textarea
              v-model="inputMessage"
              @keydown="handleKeydown"
              :disabled="isLoading"
              placeholder="输入消息，Enter 发送，Shift+Enter 换行..."
              rows="1"
              class="w-full resize-none pl-5 pr-12 py-3.5 bg-white/[0.02] border border-white/[0.06] rounded-xl text-sm text-white placeholder:text-slate-500 outline-none focus:border-accent-500/30 focus:bg-white/[0.04] transition-all duration-300 disabled:opacity-50"
            />
            <button
              @click="isLoading ? stopGeneration() : sendMessage()"
              :disabled="!isLoading && !inputMessage.trim()"
              class="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-lg bg-accent-500 hover:bg-accent-600 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
              :title="isLoading ? '停止生成' : '发送'"
            >
              <Square v-if="isLoading" class="w-4 h-4" />
              <Send v-else class="w-4 h-4" />
            </button>
          </div>
          <p class="text-[11px] text-slate-600 mt-2 text-center">AI 数字员工提供的信息仅供工作参考</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.msg-md :deep(p) { margin: 0 0 0.5em; }
.msg-md :deep(p:last-child) { margin-bottom: 0; }
.msg-md :deep(ul),
.msg-md :deep(ol) { margin: 0.25em 0; padding-left: 1.25em; }
.msg-md :deep(li) { margin: 0.125em 0; }
.msg-md :deep(h1) { font-size: 1.1em; font-weight: 700; margin: 0.75em 0 0.25em; }
.msg-md :deep(h2) { font-size: 1.05em; font-weight: 700; margin: 0.5em 0 0.25em; }
.msg-md :deep(h3) { font-size: 1em; font-weight: 600; margin: 0.4em 0 0.2em; }
.msg-md :deep(strong) { font-weight: 600; color: #e2e8f0; }
.msg-md :deep(a) { color: #93c5fd; text-decoration: underline; }
.msg-md :deep(blockquote) { border-left: 2px solid #334155; padding-left: 0.75em; color: #94a3b8; }
.msg-md :deep(code) { background: rgba(255,255,255,0.06); padding: 0.1em 0.3em; border-radius: 3px; font-size: 0.9em; }
.msg-md :deep(pre) { background: rgba(0,0,0,0.3); padding: 0.75em; border-radius: 8px; overflow-x: auto; }
.msg-md :deep(pre code) { background: none; padding: 0; }
.msg-md :deep(hr) { border: none; border-top: 1px solid rgba(255,255,255,0.06); }
.msg-md :deep(table) { border-collapse: collapse; width: 100%; }
.msg-md :deep(th),
.msg-md :deep(td) { border: 1px solid rgba(255,255,255,0.08); padding: 0.4em 0.75em; text-align: left; }
.msg-md :deep(th) { background: rgba(255,255,255,0.04); }
.msg-md :deep(img) { max-width: 100%; border-radius: 6px; }
.msg-md :deep(.footnote-ref) { font-size: 0.85em; color: #93c5fd; text-decoration: none; margin: 0 2px; }
.msg-md :deep(.footnote-item):target { background: rgba(147,197,253,0.1); }
.msg-md :deep(section.footnotes) { margin-top: 2em; padding-top: 1em; border-top: 1px solid rgba(255,255,255,0.08); font-size: 0.9em; color: #94a3b8; }
.msg-md :deep(.footnotes hr) { display: none; }
</style>
