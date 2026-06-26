<script setup lang="ts">
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, Bot, Search, X, Loader2 } from 'lucide-vue-next'

import { useAuthStore } from '@/stores/auth'
import { listAgents, type AgentItem } from '@/api/agents'

const router = useRouter()
const authStore = useAuthStore()
function goTo(path: string) { router.push(path); window.scrollTo({ top: 0 }) }

const supportedChannels = ['dashscope', 'coze']

function isSupported(agent: AgentItem) {
  if (!agent.channel || !supportedChannels.includes(agent.channel)) return false
  if (agent.channel === 'coze' && !agent.cozeBotId) return false
  return true
}

function openAgent(agent: AgentItem) {
  if (!authStore.isLoggedIn) {
    router.push('/login')
    return
  }
  selectedAgent.value = agent
}

function startChat(agent: AgentItem) {
  if (!authStore.isLoggedIn) {
    router.push('/login')
    return
  }
  if (!isSupported(agent)) return
  selectedAgent.value = null
  router.push(`/chat?agentId=${agent.id}`)
}

function startTrial(agent: AgentItem) {
  if (!isSupported(agent)) return
  selectedAgent.value = null
  router.push(`/chat?agentId=${agent.id}&trial=1`)
}

// Scroll reveal
let observer: IntersectionObserver | null = null
onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer?.unobserve(e.target) } })
  }, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' })
  fetchAgents()
})
onUnmounted(() => observer?.disconnect())

const categories = [
  { id: 'all', name: '全部' },
  { id: 'legal', name: '法务' },
  { id: 'finance', name: '财务' },
  { id: 'hr', name: '人事' },
  { id: 'marketing', name: '营销' },
  { id: 'sales', name: '销售' },
  { id: 'ops', name: '运营' },
]

const agents = ref<AgentItem[]>([])
const loading = ref(false)
const activeCategory = ref('all')
const searchQuery = ref('')
const selectedAgent = ref<AgentItem | null>(null)

const filteredAgents = computed(() => {
  let list = agents.value
  if (activeCategory.value !== 'all') {
    list = list.filter(a => a.category === activeCategory.value)
  }
  if (searchQuery.value) {
    const q = searchQuery.value
    list = list.filter(a => a.name.includes(q) || a.description.includes(q) || (catNameMap[a.category] || '').includes(q))
  }
  return list
})

const catNameMap: Record<string, string> = { legal: '法务', finance: '财务', hr: '人事', marketing: '营销', sales: '销售', ops: '运营' }

function iconBg(c: string) {
  return c === 'amber' ? 'bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/20' : c === 'emerald' ? 'bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/20' : c === 'purple' ? 'bg-purple-500/15 text-purple-400 ring-1 ring-purple-500/20' : 'bg-sky-500/15 text-sky-400 ring-1 ring-sky-500/20'
}
function badgeBg(c: string) {
  return c === 'amber' ? 'bg-amber-500/10 text-amber-300' : c === 'emerald' ? 'bg-emerald-500/10 text-emerald-300' : c === 'purple' ? 'bg-purple-500/10 text-purple-300' : 'bg-sky-500/10 text-sky-300'
}

async function fetchAgents() {
  loading.value = true
  try {
    const res = await listAgents()
    agents.value = res.data.data
    loading.value = false
    await nextTick()
    document.querySelectorAll('.reveal').forEach(el => observer!.observe(el))
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="bg-ink-900">
    <!-- ══════ Hero ══════ -->
    <section class="relative pt-44 pb-32 overflow-hidden min-h-[600px] flex items-center">
      <!-- 视频背景 -->
      <video autoplay loop muted playsinline class="absolute inset-0 w-full h-full object-cover">
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>
      <!-- 暗色遮罩 -->
      <div class="absolute inset-0 bg-gradient-to-b from-ink-900/50 via-ink-900/40 to-ink-900/75" />
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10 relative z-10 text-center w-full">
        <h1 class="text-[48px] md:text-[56px] font-bold text-white mb-6 tracking-tight reveal" style="transition-delay: 0.1s">AI<span class="text-accent-400">智能体</span>超市</h1>
        <p class="text-lg text-slate-400 max-w-2xl mx-auto mb-12 reveal" style="transition-delay: 0.2s">50+ 精选AI数字员工，覆盖财务、法务、人事、营销、销售、运营等核心岗位 · 按次付费或订阅使用</p>

        <!-- 搜索 -->
        <div class="max-w-lg mx-auto relative mb-16 reveal" style="transition-delay: 0.3s">
          <Search class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input v-model="searchQuery" type="text" placeholder="搜索智能体，如：合同、财务、招聘..."
            class="w-full pl-11 pr-4 py-3.5 bg-white/[0.03] border border-white/[0.06] rounded-xl text-base text-white placeholder:text-slate-500 outline-none focus:border-accent-500/30 focus:bg-white/[0.04] transition-all duration-300" />
        </div>

        <!-- 统计 -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto reveal" style="transition-delay: 0.4s">
          <div v-for="(s, i) in [{ v: '50+', l: '可用智能体' }, { v: '85万+', l: '累计调用次数' }, { v: '98%', l: '平均准确率' }, { v: '3000+', l: '企业用户' }]" :key="i" class="text-center">
            <div class="text-2xl md:text-3xl font-bold text-accent-400">{{ s.v }}</div>
            <div class="text-xs text-slate-400 mt-2">{{ s.l }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 分类筛选 ══════ -->
    <section class="sticky top-[64px] z-40 bg-ink-900/80 backdrop-blur-xl border-b border-white/[0.04] py-5">
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10 flex flex-wrap items-center justify-center gap-2">
        <button v-for="cat in categories" :key="cat.id" @click="activeCategory = cat.id"
          :class="['px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-300',
            activeCategory === cat.id ? 'bg-accent-500 text-white shadow-glow' : 'text-slate-400 hover:text-white hover:bg-white/[0.04]']">
          {{ cat.name }}
        </button>
      </div>
    </section>

    <!-- ══════ 卡片网格 ══════ -->
    <section class="py-32">
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div v-if="loading" class="flex items-center justify-center py-28">
          <Loader2 class="w-8 h-8 animate-spin text-slate-400" />
        </div>
        <div v-else class="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          <div v-for="agent in filteredAgents" :key="agent.id" @click="openAgent(agent)"
            :class="['group glass rounded-2xl p-6 hover:glass-hover transition-all duration-700 cursor-pointer reveal',
              isSupported(agent) ? 'hover:-translate-y-1.5' : 'opacity-60']">
            <div class="flex items-start justify-between mb-4">
              <div class="relative">
                <img v-if="agent.avatarUrl" :src="agent.avatarUrl" :alt="agent.name" class="w-12 h-12 rounded-xl object-cover bg-white/[0.03]" />
                <div v-else :class="['w-12 h-12 rounded-xl flex items-center justify-center', iconBg(agent.colorScheme)]">
                  <Bot class="w-6 h-6" />
                </div>
                <div v-if="agent.hot" class="absolute -top-2 -right-2 bg-amber-500 text-ink-900 text-[10px] font-bold px-1.5 py-0.5 rounded">HOT</div>
              </div>
              <div class="flex items-center gap-1.5">
                <span :class="['text-[11px] font-medium px-2 py-1 rounded-full', badgeBg(agent.colorScheme)]">{{ catNameMap[agent.category] }}</span>
                <span v-if="!isSupported(agent)" class="text-[11px] text-slate-500 bg-white/[0.04] px-2 py-1 rounded-full">暂不支持</span>
              </div>
            </div>
            <h3 class="text-base font-semibold text-white mb-2">{{ agent.name }}</h3>
            <p class="text-[13px] text-slate-400 leading-relaxed mb-4 line-clamp-2 min-h-[40px]">{{ agent.description }}</p>
            <div class="flex items-center justify-between pt-4 border-t border-white/[0.04]">
              <div>
                <div class="text-sm font-bold text-accent-400">{{ agent.payPerUseLabel }}</div>
                <div class="text-[11px] text-slate-600">或 {{ agent.subscriptionLabel }}</div>
              </div>
              <span class="text-[13px] font-medium text-accent-400 group-hover:gap-3 transition-all flex items-center gap-1">详情 <ArrowRight class="w-3 h-3" /></span>
            </div>
          </div>
        </div>
        <div v-if="!loading && filteredAgents.length === 0" class="text-center py-28">
          <Bot class="w-12 h-12 text-slate-600 mx-auto mb-4" />
          <p class="text-lg text-slate-400">暂无匹配的智能体</p>
          <p class="text-sm text-slate-600 mt-2">请尝试其他分类或搜索关键词</p>
        </div>
      </div>
    </section>

    <!-- ══════ 底部CTA ══════ -->
    <section class="py-32 relative overflow-hidden">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-accent-500/5 rounded-full blur-[140px]" />
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10 text-center relative z-10">
        <h2 class="text-h3 text-white mb-6 reveal">还没找到合适的智能体？</h2>
        <p class="text-body-lg text-slate-400 max-w-lg mx-auto mb-10 reveal">我们支持企业定制开发，根据您的业务需求打造专属AI数字员工</p>
        <button @click="goTo('/enterprise')"
          class="inline-flex items-center gap-2 px-8 py-4 bg-amber-500 hover:bg-amber-600 text-ink-900 rounded-full text-[16px] font-bold shadow-button-amber transition-all duration-500 hover:-translate-y-0.5 reveal">
          申请企业定制 <ArrowRight class="w-5 h-5" />
        </button>
      </div>
    </section>

    <!-- ══════ 详情弹窗 ══════ -->
    <div v-if="selectedAgent" class="fixed inset-0 z-[100] flex items-center justify-center p-4" @click.self="selectedAgent = null">
      <div class="absolute inset-0 bg-ink-900/80 backdrop-blur-sm" />
      <div class="relative bg-ink-800 border border-white/[0.06] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <button @click="selectedAgent = null" class="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/[0.04] hover:bg-white/[0.08] flex items-center justify-center text-slate-400 hover:text-white transition-colors z-10">
          <X class="w-5 h-5" />
        </button>
        <div class="p-8 md:p-10">
          <div class="flex items-start gap-5 mb-8">
            <div class="relative">
              <img v-if="selectedAgent.avatarUrl" :src="selectedAgent.avatarUrl" :alt="selectedAgent.name" class="w-16 h-16 rounded-xl object-cover bg-white/[0.03]" />
              <div v-else :class="['w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0', iconBg(selectedAgent.colorScheme)]">
                <Bot class="w-8 h-8" />
              </div>
            </div>
            <div>
              <span :class="['inline-block text-[11px] font-medium px-2 py-1 rounded-full mb-3', badgeBg(selectedAgent.colorScheme)]">{{ catNameMap[selectedAgent.category] }}</span>
              <h2 class="text-2xl font-bold text-white mb-2">{{ selectedAgent.name }}</h2>
              <p class="text-sm text-slate-400 leading-relaxed">{{ selectedAgent.description }}</p>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4 mb-8">
            <div class="bg-ink-900/50 rounded-xl p-5">
              <div class="text-[11px] text-slate-500 mb-1">累计使用</div>
              <div class="text-xl font-bold text-white">{{ selectedAgent.usageText }}</div>
            </div>
            <div class="bg-ink-900/50 rounded-xl p-5">
              <div class="text-[11px] text-slate-500 mb-1">准确率</div>
              <div class="text-xl font-bold text-emerald-400">{{ selectedAgent.accuracy }}</div>
            </div>
          </div>
          <div class="bg-ink-900/50 rounded-xl p-6 mb-8">
            <h3 class="text-base font-bold text-white mb-4">定价方案</h3>
            <div class="grid grid-cols-2 gap-4">
              <div class="bg-ink-800/50 rounded-xl p-5 border border-white/[0.04]">
                <div class="text-xs text-slate-500 mb-1">按次付费</div>
                <div class="text-xl font-bold text-accent-400 mb-2">{{ selectedAgent.payPerUseLabel }}</div>
                <div class="text-[11px] text-slate-500">适合偶尔使用</div>
              </div>
              <div class="bg-ink-800/50 rounded-xl p-5 border border-accent-500/30 relative">
                <div class="absolute -top-2 right-4 bg-accent-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">推荐</div>
                <div class="text-xs text-slate-500 mb-1">包月订阅</div>
                <div class="text-xl font-bold text-accent-400 mb-2">{{ selectedAgent.subscriptionLabel }}</div>
                <div class="text-[11px] text-slate-500">不限次数使用</div>
              </div>
            </div>
          </div>
          <div v-if="isSupported(selectedAgent)" class="flex gap-4">
            <button @click="startChat(selectedAgent)" class="flex-1 py-3.5 bg-accent-500 hover:bg-accent-600 text-white rounded-full font-semibold text-[15px] transition-colors">立即体验</button>
            <button @click="startTrial(selectedAgent)" class="flex-1 py-3.5 border border-white/[0.1] hover:bg-white/[0.04] text-white rounded-full font-semibold text-[15px] transition-colors">免费试用</button>
          </div>
          <div v-else class="text-center py-4">
            <span class="text-sm text-slate-500 bg-white/[0.04] px-4 py-2 rounded-full">该智能体暂不支持，敬请期待</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
