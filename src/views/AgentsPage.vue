<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, Check, Bot, FileText, BarChart3, Users, Megaphone, Calculator, Shield, Target, Search, X, Sparkles } from 'lucide-vue-next'

import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()
function goTo(path: string) { router.push(path); window.scrollTo({ top: 0 }) }

function openAgent(agent: typeof agents[0]) {
  if (!authStore.isLoggedIn) {
    router.push('/login')
    return
  }
  selectedAgent.value = agent
}

// Scroll reveal
let observer: IntersectionObserver | null = null
onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer?.unobserve(e.target) } })
  }, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' })
  document.querySelectorAll('.reveal').forEach(el => observer!.observe(el))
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

const agents = [
  { id: 1, name: '智能合同审核员', category: 'legal', desc: '毫秒级识别合同风险条款，自动生成修改建议，覆盖200+常见合同类型', price: { payPerUse: '¥29/次', subscription: '¥999/月' }, usage: '8.5万次', accuracy: '98.3%', features: ['风险条款识别', '自动修改建议', '合同分类归档', '批量审核能力'], hot: true, icon: FileText, color: 'accent' },
  { id: 2, name: '财务报表分析师', category: 'finance', desc: '自动读取并分析财务数据，生成专业可视化报表，支持多维度数据钻取', price: { payPerUse: '¥39/次', subscription: '¥1,999/月' }, usage: '6.2万次', accuracy: '99.1%', features: ['三表自动生成', '多公司对比分析', '异常数据预警', '合规性检查'], hot: true, icon: BarChart3, color: 'emerald' },
  { id: 3, name: '智能招聘官', category: 'hr', desc: '自动筛选简历、智能初面、候选人匹配推荐，缩短招聘周期70%', price: { payPerUse: '¥19/次', subscription: '¥799/月' }, usage: '12万次', accuracy: '97.5%', features: ['批量简历筛选', '智能视频初面', '人才画像匹配', '面试自动记录'], hot: false, icon: Users, color: 'amber' },
  { id: 4, name: '营销文案大师', category: 'marketing', desc: '一键生成多平台营销文案，自动优化标题与配图建议，提升转化率30%', price: { payPerUse: '¥9.9/次', subscription: '¥299/月' }, usage: '25万次', accuracy: '96.8%', features: ['多平台文案', 'SEO自动优化', '配图智能建议', 'A/B测试能力'], hot: false, icon: Megaphone, color: 'purple' },
  { id: 5, name: '薪酬计算专家', category: 'hr', desc: '自动处理薪资、社保、公积金、个税计算，生成完整薪酬报告与发放明细', price: { payPerUse: '¥49/次', subscription: '¥1,499/月' }, usage: '5.8万次', accuracy: '99.5%', features: ['多城市社保', '专项附加扣除', '年终奖优化', '薪酬报告'], hot: true, icon: Calculator, color: 'emerald' },
  { id: 6, name: '销售话术助手', category: 'sales', desc: '基于客户画像与产品特性，实时生成个性化销售话术与应对策略', price: { payPerUse: '¥19/次', subscription: '¥599/月' }, usage: '9.3万次', accuracy: '97.2%', features: ['客户画像分析', '话术模板生成', '异议处理建议', '对话复盘分析'], hot: false, icon: Target, color: 'accent' },
  { id: 7, name: '运营数据分析师', category: 'ops', desc: '自动采集运营数据，生成周报/月报，识别增长机会与异常预警', price: { payPerUse: '¥29/次', subscription: '¥899/月' }, usage: '7.1万次', accuracy: '98.6%', features: ['多平台数据采集', '可视化报告', 'KPI自动追踪', '趋势预测'], hot: false, icon: BarChart3, color: 'purple' },
  { id: 8, name: '知识产权顾问', category: 'legal', desc: '商标/专利检索分析，知识产权风险评估，侵权案件初步处理建议', price: { payPerUse: '¥59/次', subscription: '¥1,999/月' }, usage: '3.2万次', accuracy: '96.5%', features: ['商标近似检索', '专利分析报告', '侵权风险评估', '维权建议'], hot: false, icon: Shield, color: 'accent' },
]

const activeCategory = ref('all')
const searchQuery = ref('')
const selectedAgent = ref<typeof agents[0] | null>(null)

const filteredAgents = computed(() => agents.filter(a => {
  const mCat = activeCategory.value === 'all' || a.category === activeCategory.value
  const mSearch = !searchQuery.value || a.name.includes(searchQuery.value) || a.desc.includes(searchQuery.value)
  return mCat && mSearch
}))

const catNameMap: Record<string, string> = { legal: '法务', finance: '财务', hr: '人事', marketing: '营销', sales: '销售', ops: '运营' }

function iconBg(c: string) {
  return c === 'accent' ? 'bg-accent-500/10 text-accent-400' : c === 'amber' ? 'bg-amber-500/10 text-amber-400' : c === 'emerald' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-purple-500/10 text-purple-400'
}
function badgeBg(c: string) {
  return c === 'accent' ? 'bg-accent-500/10 text-accent-300' : c === 'amber' ? 'bg-amber-500/10 text-amber-300' : c === 'emerald' ? 'bg-emerald-500/10 text-emerald-300' : 'bg-purple-500/10 text-purple-300'
}
</script>

<template>
  <div class="bg-ink-900">
    <!-- ══════ Hero ══════ -->
    <section class="relative pt-44 pb-32 overflow-hidden">
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-accent-500/5 rounded-full blur-[160px]" />
      <div class="absolute bottom-0 right-0 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[120px]" />
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10 relative z-10 text-center">
        <span class="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.03] border border-white/[0.06] rounded-full mb-8 backdrop-blur-sm reveal">
          <Sparkles class="w-4 h-4 text-accent-400" />
          <span class="text-[13px] text-slate-300">AI数字员工 · 即开即用</span>
        </span>
        <h1 class="text-[48px] md:text-[56px] font-bold text-white mb-6 tracking-tight reveal" style="transition-delay: 0.1s">AI<span class="text-amber-400">智能体</span>超市</h1>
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
            <div class="text-2xl md:text-3xl font-bold text-amber-400">{{ s.v }}</div>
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
        <div class="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          <div v-for="agent in filteredAgents" :key="agent.id" @click="openAgent(agent)"
            class="group glass rounded-2xl p-6 hover:glass-hover transition-all duration-700 hover:-translate-y-1.5 cursor-pointer reveal">
            <div class="flex items-start justify-between mb-4">
              <div :class="['relative w-12 h-12 rounded-xl flex items-center justify-center', iconBg(agent.color)]">
                <component :is="agent.icon" class="w-6 h-6" />
                <div v-if="agent.hot" class="absolute -top-2 -right-2 bg-amber-500 text-ink-900 text-[10px] font-bold px-1.5 py-0.5 rounded">HOT</div>
              </div>
              <span :class="['text-[11px] font-medium px-2 py-1 rounded-full', badgeBg(agent.color)]">{{ catNameMap[agent.category] }}</span>
            </div>
            <h3 class="text-base font-semibold text-white mb-2">{{ agent.name }}</h3>
            <p class="text-[13px] text-slate-400 leading-relaxed mb-4 line-clamp-2 min-h-[40px]">{{ agent.desc }}</p>
            <div class="flex items-center justify-between pt-4 border-t border-white/[0.04]">
              <div>
                <div class="text-sm font-bold text-amber-400">{{ agent.price.payPerUse }}</div>
                <div class="text-[11px] text-slate-600">或 {{ agent.price.subscription }}</div>
              </div>
              <span class="text-[13px] font-medium text-accent-400 group-hover:gap-3 transition-all flex items-center gap-1">详情 <ArrowRight class="w-3 h-3" /></span>
            </div>
          </div>
        </div>
        <div v-if="filteredAgents.length === 0" class="text-center py-28">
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
            <div :class="['w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0', iconBg(selectedAgent.color)]">
              <component :is="selectedAgent.icon" class="w-8 h-8" />
            </div>
            <div>
              <span :class="['inline-block text-[11px] font-medium px-2 py-1 rounded-full mb-3', badgeBg(selectedAgent.color)]">{{ catNameMap[selectedAgent.category] }}</span>
              <h2 class="text-2xl font-bold text-white mb-2">{{ selectedAgent.name }}</h2>
              <p class="text-sm text-slate-400 leading-relaxed">{{ selectedAgent.desc }}</p>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4 mb-8">
            <div class="bg-ink-900/50 rounded-xl p-5">
              <div class="text-[11px] text-slate-500 mb-1">累计使用</div>
              <div class="text-xl font-bold text-white">{{ selectedAgent.usage }}</div>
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
                <div class="text-xl font-bold text-amber-400 mb-2">{{ selectedAgent.price.payPerUse }}</div>
                <div class="text-[11px] text-slate-500">适合偶尔使用</div>
              </div>
              <div class="bg-ink-800/50 rounded-xl p-5 border border-accent-500/30 relative">
                <div class="absolute -top-2 right-4 bg-accent-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">推荐</div>
                <div class="text-xs text-slate-500 mb-1">包月订阅</div>
                <div class="text-xl font-bold text-accent-400 mb-2">{{ selectedAgent.price.subscription }}</div>
                <div class="text-[11px] text-slate-500">不限次数使用</div>
              </div>
            </div>
          </div>
          <div class="flex gap-4">
            <button class="flex-1 py-3.5 bg-accent-500 hover:bg-accent-600 text-white rounded-full font-semibold text-[15px] transition-colors">立即体验</button>
            <button class="flex-1 py-3.5 border border-white/[0.1] hover:bg-white/[0.04] text-white rounded-full font-semibold text-[15px] transition-colors">免费试用</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
