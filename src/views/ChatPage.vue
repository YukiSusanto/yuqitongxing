<script setup lang="ts">
import { ref, computed, nextTick, onBeforeUnmount } from 'vue'
import { Send, Bot, User, Loader2, PlusCircle, Trash2 } from 'lucide-vue-next'
import { streamChat, type ChatMessage } from '@/api/agentChat'
import { snowflakeId } from '@/utils/snowflake'

interface Conversation {
  id: string
  title: string
  messages: ChatMessage[]
}

const conversations = ref<Conversation[]>([])
const currentConvId = ref<string | null>(null)
const inputMessage = ref('')
const isLoading = ref(false)
const chatContainer = ref<HTMLElement | null>(null)
let closeStream: (() => void) | null = null

const currentConv = computed(() => {
  return conversations.value.find(c => c.id === currentConvId.value) ?? null
})

onBeforeUnmount(() => {
  closeStream?.()
})

function newChat() {
  const id = snowflakeId()
  conversations.value.unshift({ id, title: '新对话', messages: [] })
  currentConvId.value = id
  inputMessage.value = ''
}

function switchConv(id: string) {
  currentConvId.value = id
  scrollToBottom()
}

function deleteConv(id: string) {
  const idx = conversations.value.findIndex(c => c.id === id)
  if (idx !== -1) {
    conversations.value.splice(idx, 1)
    if (currentConvId.value === id) {
      currentConvId.value = conversations.value[0]?.id ?? null
    }
  }
}

async function sendMessage() {
  const text = inputMessage.value.trim()
  if (!text || isLoading.value) return

  let conv = currentConv.value
  if (!conv) {
    const id = snowflakeId()
    conversations.value.unshift({ id, title: text.slice(0, 20), messages: [] })
    currentConvId.value = id
    conv = currentConv.value!
  }

  conv.messages.push({ role: 'user', content: text })
  if (conv.messages.length === 1) conv.title = text.slice(0, 20)
  inputMessage.value = ''

  // 占位 assistant 消息
  const assistantMsg: ChatMessage = { role: 'assistant', content: '' }
  conv.messages.push(assistantMsg)

  isLoading.value = true
  await nextTick()
  scrollToBottom()

  closeStream = streamChat(
    { message: text, sessionId: conv.id },
    (chunk) => {
      assistantMsg.content += chunk
      nextTick(() => scrollToBottom())
    },
    () => {
      isLoading.value = false
      closeStream = null
    },
    (err) => {
      assistantMsg.content = assistantMsg.content || `❌ ${err.message}`
      isLoading.value = false
      closeStream = null
    },
  ).close
}

function scrollToBottom() {
  nextTick(() => {
    const el = chatContainer.value
    if (el) el.scrollTop = el.scrollHeight
  })
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    sendMessage()
  }
}

// 初始化：默认打开一个对话
if (conversations.value.length === 0 && !currentConvId.value) {
  newChat()
}
</script>

<template>
  <div class="flex h-[calc(100vh-52px)] bg-ink-900">
    <!-- 左侧会话列表 -->
    <aside class="w-[260px] border-r border-white/[0.04] flex flex-col bg-ink-950/50">
      <div class="p-4">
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
            'w-full text-left px-3 py-2.5 rounded-lg text-[13px] transition-colors duration-200 group flex items-center justify-between',
            conv.id === currentConvId
              ? 'bg-white/[0.06] text-white'
              : 'text-slate-400 hover:text-white hover:bg-white/[0.03]'
          ]"
        >
          <span class="truncate flex-1">{{ conv.title }}</span>
          <button
            @click.stop="deleteConv(conv.id)"
            class="opacity-0 group-hover:opacity-100 p-0.5 text-slate-500 hover:text-red-400 transition-all"
          >
            <Trash2 class="w-3.5 h-3.5" />
          </button>
        </button>
      </div>
    </aside>

    <!-- 右侧消息区 -->
    <div class="flex-1 flex flex-col min-w-0">
      <!-- 消息列表 -->
      <div ref="chatContainer" class="flex-1 overflow-y-auto px-6 lg:px-10 py-8">
        <div v-if="currentConv" class="max-w-3xl mx-auto space-y-5">
          <div v-for="(msg, idx) in currentConv.messages" :key="idx"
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
              <template v-if="msg.role === 'assistant' && msg.content === '' && isLoading">
                <Loader2 class="w-4 h-4 animate-spin text-slate-400" />
              </template>
              <div v-else class="whitespace-pre-wrap">{{ msg.content }}</div>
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

      <!-- 输入框 -->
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
              @click="sendMessage"
              :disabled="!inputMessage.trim() || isLoading"
              class="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-lg bg-accent-500 hover:bg-accent-600 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
            >
              <Loader2 v-if="isLoading" class="w-4 h-4 animate-spin" />
              <Send v-else class="w-4 h-4" />
            </button>
          </div>
          <p class="text-[11px] text-slate-600 mt-2 text-center">AI 数字员工提供的信息仅供工作参考</p>
        </div>
      </div>
    </div>
  </div>
</template>
