<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, Bot, Shield, Users, Sparkles, Zap, TrendingUp, FileText, BarChart3, Target } from 'lucide-vue-next'

const router = useRouter()
function goTo(path: string) { router.push(path) }

// scroll reveal
const revealSections = ref<HTMLElement[]>([])
function observeReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible')
        observer.unobserve(e.target)
      }
    })
  }, { threshold: 0.15, rootMargin: '0px 0px -48px 0px' })
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
  return observer
}

let observer: IntersectionObserver | null = null
onMounted(() => { observer = observeReveal() })
onUnmounted(() => { observer?.disconnect() })
</script>

<template>
  <div class="bg-ink-900">
    <!-- ══════ Hero ══════ -->
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <!-- 光晕装饰 -->
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[700px] bg-accent-500/8 rounded-full blur-[180px] animate-glow-pulse" />
      <div class="absolute bottom-20 right-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[150px]" />

      <div class="max-w-[1280px] mx-auto px-6 lg:px-10 relative z-10 text-center py-32">
        <!-- 徽章 -->
        <div class="inline-flex items-center gap-2 px-5 py-2.5 bg-white/[0.03] border border-white/[0.06] rounded-full mb-10 backdrop-blur-sm reveal">
          <Sparkles class="w-4 h-4 text-accent-400" />
          <span class="text-[13px] text-slate-300 font-medium">AI数字员工大市场</span>
        </div>

        <!-- 主标题 -->
        <h1 class="max-w-5xl mx-auto text-[56px] md:text-[72px] font-bold leading-[1.08] tracking-[-0.03em] text-white mb-8 reveal" style="transition-delay: 0.1s">
          从<span class="text-accent-400">招人</span>到<span class="text-amber-400">造人</span>
        </h1>
        <p class="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-6 reveal" style="transition-delay: 0.2s">
          少招9个，多干10倍
        </p>
        <p class="text-base text-slate-500 max-w-xl mx-auto mb-14 reveal" style="transition-delay: 0.25s">
          为每个岗位配备专属AI数字员工，打通AI技术与企业应用的最后一公里
        </p>

        <!-- CTA -->
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 reveal" style="transition-delay: 0.35s">
          <button @click="goTo('/agents')"
            class="group inline-flex items-center gap-2.5 px-8 py-4 bg-accent-500 hover:bg-accent-600 text-white rounded-full text-[16px] font-semibold shadow-button transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_8px_36px_rgba(59,130,246,0.4)]">
            立即体验智能体
            <ArrowRight class="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" />
          </button>
          <button @click="goTo('/partners')"
            class="inline-flex items-center gap-2.5 px-8 py-4 bg-white/[0.03] hover:bg-white/[0.06] text-white rounded-full text-[16px] font-medium border border-white/[0.08] hover:border-white/[0.12] transition-all duration-500 backdrop-blur-sm">
            成为合伙人
          </button>
        </div>
      </div>

      <!-- 底部渐变过渡 -->
      <div class="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent to-ink-900" />
    </section>

    <!-- ══════ 信任背书 ══════ -->
    <section class="relative py-24">
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/[0.03] rounded-2xl overflow-hidden reveal">
          <div v-for="(s, i) in [
            { v: '3000+', l: '服务企业' }, { v: '50+', l: '智能体产品' },
            { v: '98%', l: '平均准确率' }, { v: '10x', l: '效率提升' }
          ]" :key="i"
            class="bg-ink-800/50 backdrop-blur-sm p-10 text-center hover:bg-ink-700/50 transition-all duration-500 group">
            <div class="text-[40px] font-bold text-white mb-2 tracking-tight group-hover:scale-105 transition-transform duration-500">{{ s.v }}</div>
            <div class="text-sm text-slate-400">{{ s.l }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 平台介绍 ══════ -->
    <section class="relative py-28">
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent-500/5 rounded-full blur-[160px]" />

      <div class="max-w-[1280px] mx-auto px-6 lg:px-10 relative z-10">
        <div class="text-center mb-20 reveal">
          <p class="text-[13px] font-semibold text-accent-400 uppercase tracking-[0.15em] mb-5">平台定位</p>
          <h2 class="text-h2 text-white mb-6">三类产品，<span class="text-accent-400">匹配不同阶段</span></h2>
          <p class="text-body-lg text-slate-400 max-w-xl mx-auto">从开箱即用到深度定制，总有一款适合你的企业</p>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <div v-for="(item, idx) in [
            { title: 'L1 即食版', sub: '开箱即用', desc: '标准智能体，即开即用，按次付费或订阅，适合快速上手体验。', icon: Zap, color: 'accent' },
            { title: 'L2 预制版', sub: '模块化组合', desc: '预制行业智能体，可灵活组合配置，满足中型企业常见场景。', icon: Bot, color: 'amber' },
            { title: 'L3 私宴版', sub: '深度定制', desc: '专属AI员工团队，深度业务定制，核心系统集成，私有化部署可选。', icon: Shield, color: 'emerald' },
          ]" :key="idx"
            class="group glass rounded-2xl p-8 hover:glass-hover transition-all duration-700 hover:-translate-y-1 reveal cursor-pointer"
            :style="{ transitionDelay: (idx * 0.15) + 's' }">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110"
              :class="item.color === 'accent' ? 'bg-accent-500/10 text-accent-400' : item.color === 'amber' ? 'bg-amber-500/10 text-amber-400' : 'bg-emerald-500/10 text-emerald-400'">
              <component :is="item.icon" class="w-6 h-6" />
            </div>
            <h3 class="text-xl font-bold text-white mb-1">{{ item.title }}</h3>
            <p class="text-xs text-slate-500 mb-4">{{ item.sub }}</p>
            <p class="text-sm text-slate-400 leading-relaxed">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 热门智能体 ══════ -->
    <section class="relative py-28">
      <div class="absolute bottom-0 right-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[140px]" />

      <div class="max-w-[1280px] mx-auto px-6 lg:px-10 relative z-10">
        <div class="flex items-end justify-between mb-16 reveal">
          <div>
            <p class="text-[13px] font-semibold text-accent-400 uppercase tracking-[0.15em] mb-5">热门智能体</p>
            <h2 class="text-h2 text-white">精选<span class="text-accent-400">AI数字员工</span></h2>
          </div>
          <button @click="goTo('/agents')"
            class="hidden md:inline-flex items-center gap-2 text-sm text-slate-400 hover:text-accent-400 transition-colors duration-300">
            查看全部 <ArrowRight class="w-4 h-4" />
          </button>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div v-for="(agent, idx) in [
            { name: '智能合同审核', desc: '毫秒级识别合同风险条款，自动生成修改建议', icon: FileText, color: 'accent' },
            { name: '财务报表分析', desc: '自动生成三张表，多维度数据钻取对比', icon: BarChart3, color: 'emerald' },
            { name: '智能招聘官', desc: '简历筛选与初面自动化，缩短周期70%', icon: Users, color: 'amber' },
            { name: '营销文案大师', desc: '多平台内容一键生成，SEO自动优化', icon: Target, color: 'purple' },
          ]" :key="idx"
            class="group glass rounded-2xl p-7 hover:glass-hover transition-all duration-700 hover:-translate-y-1.5 reveal cursor-pointer"
            :style="{ transitionDelay: (idx * 0.1) + 's' }"
            @click="goTo('/agents')">
            <div class="w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-transform duration-500 group-hover:scale-110"
              :class="agent.color === 'accent' ? 'bg-accent-500/10 text-accent-400' :
                agent.color === 'amber' ? 'bg-amber-500/10 text-amber-400' :
                agent.color === 'emerald' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-purple-500/10 text-purple-400'">
              <component :is="agent.icon" class="w-5 h-5" />
            </div>
            <h3 class="text-base font-semibold text-white mb-2">{{ agent.name }}</h3>
            <p class="text-[13px] text-slate-400 leading-relaxed">{{ agent.desc }}</p>
          </div>
        </div>

        <div class="text-center mt-12 md:hidden reveal">
          <button @click="goTo('/agents')"
            class="inline-flex items-center gap-2 text-sm text-accent-400 hover:text-accent-300 transition-colors">
            查看全部智能体 <ArrowRight class="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>

    <!-- ══════ CTA ══════ -->
    <section class="relative py-32 overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-b from-ink-900 via-ink-800/50 to-ink-900" />
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-accent-500/5 rounded-full blur-[180px]" />

      <div class="max-w-[1280px] mx-auto px-6 lg:px-10 relative z-10 text-center reveal">
        <h2 class="text-h2 text-white mb-6">准备让团队<span class="text-accent-400">10倍提效</span>了吗？</h2>
        <p class="text-body-lg text-slate-400 max-w-xl mx-auto mb-12">
          现在开始，免费体验所有智能体，立刻感受AI数字员工的价值
        </p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button @click="goTo('/agents')"
            class="inline-flex items-center gap-2.5 px-8 py-4 bg-accent-500 hover:bg-accent-600 text-white rounded-full text-[16px] font-semibold shadow-button transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_8px_36px_rgba(59,130,246,0.4)]">
            免费体验 <ArrowRight class="w-4 h-4" />
          </button>
          <button @click="goTo('/enterprise')"
            class="inline-flex items-center gap-2.5 px-8 py-4 bg-white/[0.03] hover:bg-white/[0.06] text-white rounded-full text-[16px] font-medium border border-white/[0.08] hover:border-white/[0.12] transition-all duration-500">
            企业定制咨询
          </button>
        </div>
      </div>
    </section>
  </div>
</template>
