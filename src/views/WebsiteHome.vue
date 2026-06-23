<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Bot, Shield, Users, Sparkles, Zap, TrendingUp, FileText, BarChart3, Target, Check, Award, Users as UsersIcon, Handshake, Coins, Building, Briefcase, Star } from 'lucide-vue-next'
import LogoAnimation from '@/components/LogoAnimation.vue'

const router = useRouter()

// 开屏动画
const splashVisible = ref(true)
onMounted(() => {

  setTimeout(() => { splashVisible.value = false }, 1950)
  setTimeout(() => { splashVisible.value = false }, 1950)
})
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
  <!-- 开屏动画 -->
  <Transition name="splash-fade">
    <div v-if="splashVisible" class="fixed inset-0 z-[9999] bg-black flex items-center justify-center">
      <LogoAnimation />
    </div>
  </Transition>
  <div class="bg-ink-900">
    <!-- ══════ Hero ══════ -->
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <!-- 光晕装饰 -->
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[700px] bg-accent-500/8 rounded-full blur-[180px] animate-glow-pulse" />
      <div class="absolute bottom-20 right-0 w-[500px] h-[500px] bg-accent-500/10 rounded-full blur-[150px]" />

      <div class="max-w-[1280px] mx-auto px-6 lg:px-10 relative z-10 text-center py-32">


        <!-- 主标题 -->
        <h1 class="max-w-5xl mx-auto text-[64px] md:text-[80px] font-bold leading-[1.08] tracking-[-0.03em] text-white mb-8 reveal" style="transition-delay: 0.05s">
          从"<span class="text-accent-400">招</span>"人到"<span class="text-accent-400">造</span>"人
        </h1>
        <p class="text-2xl md:text-3xl text-slate-400 max-w-2xl mx-auto mb-12 reveal" style="transition-delay: 0.05s">
          少招9个，多干10倍
        </p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 reveal" style="transition-delay: 0.12s">
          <button @click="goTo('/agents')"
            class="group inline-flex items-center gap-2.5 px-10 py-5 bg-accent-500 hover:bg-accent-600 text-white rounded-xl text-[18px] font-semibold shadow-button transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_8px_36px_rgba(59,130,246,0.4)]">
            立即体验智能体
            <ArrowRight class="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      <!-- 底部渐变过渡 -->
      <div class="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent to-ink-900" />
    </section>

    <!-- ══════ 企业简介 + 三方创设 ══════ -->
    <section class="relative py-24">
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div class="grid lg:grid-cols-5 gap-12 items-center">
          <div class="lg:col-span-3 reveal">
            <h2 class="text-h2 text-white mb-6">与企同行·AI实战学院</h2>
            <p class="text-base text-slate-400 leading-relaxed mb-4">
              致力于打通AI技术与企业应用的最后一公里，由<span class="text-white font-medium">企飞智能</span>、<span class="text-white font-medium">企明星咨询</span>和<span class="text-white font-medium">亿米华商</span>三方联合创设，坐落于AI前沿之都杭州，2000方的学院实战基地，构建起"学AI、用AI、链接AI"的企业AI化全产业链平台。
            </p>
            <p class="text-base text-slate-400 leading-relaxed mb-6">
              不做AI技术的说教者，只做AI应用的引路人。从招人到造人，用1/10的成本创造10倍率的提效。重塑企业组织系统和人员架构，开启数字员工与真人员工双人协同的企业轻式用工法则，让AI从技术算法，真正落地为企业的利润增长。
            </p>
            <div class="flex flex-wrap items-center gap-4 text-sm">
              <span class="text-accent-400 font-semibold">硅谷顶尖技术</span>
              <span class="text-slate-600">·</span>
              <span class="text-accent-400 font-semibold">3000+本土知识库</span>
              <span class="text-slate-600">·</span>
              <span class="text-accent-400 font-semibold">本地部署安全体系</span>
            </div>
          </div>
          <div class="lg:col-span-2 reveal flex items-center justify-center">
            <div class="relative w-56 h-56">
              <div class="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-sm font-bold text-slate-300">企明星</div>
              <div class="absolute bottom-0 left-0 w-16 h-16 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-sm font-bold text-slate-300">企飞</div>
              <div class="absolute bottom-0 right-0 w-16 h-16 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-sm font-bold text-slate-300">亿米华商</div>
            </div>
          </div>
        </div>
      </div>
    </section>




    <!-- ══════ 三位一体 ══════ -->
    <section class="relative w-full max-w-[1280px] mx-auto px-6 lg:px-10 py-16 bg-slate-950/40 border border-slate-900 rounded-3xl overflow-hidden">
      <!-- 标题区 -->
      <div class="text-center mb-12"><h2 class="text-3xl md:text-5xl font-bold text-white mb-6 tracking-wide">三位一体 · 核心方法论</h2><p class="text-sm md:text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto">我们通过科学合理的递进逻辑，将抽象的AI实战知识，沉淀为精准契合企业的克隆版数字员工，最终共筑长青的创客生态。</p></div>
      <!-- 金字塔 + 卡片左右布局 -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative">
        <svg id="svg-connectors" class="absolute inset-0 w-full h-full pointer-events-none hidden lg:block z-10"><path id="line-0" class="connector-line" d=""/><path id="line-1" class="connector-line" d=""/><path id="line-2" class="connector-line" d=""/></svg>
        <div class="col-span-1 lg:col-span-5 flex items-center justify-center">
          <div class="pyramid-wrapper">
            <div class="pyramid-layer-wrapper pyramid-layer-top" data-index="0"><div class="pyramid-layer-bg"></div><div class="pyramid-layer-content"><span class="text-xs font-bold text-white">AI创客生态</span></div><span class="absolute hidden lg:block" style="left:58.33%;top:50%;width:1px;height:1px" data-anchor="pyramid-0"></span></div>
            <div class="pyramid-layer-wrapper pyramid-layer-mid" data-index="1"><div class="pyramid-layer-bg"></div><div class="pyramid-layer-content"><span class="text-xs font-bold text-white">AI智能体定制</span></div><span class="absolute hidden lg:block" style="left:75%;top:50%;width:1px;height:1px" data-anchor="pyramid-1"></span></div>
            <div class="pyramid-layer-wrapper pyramid-layer-bot" data-index="2"><div class="pyramid-layer-bg"></div><div class="pyramid-layer-content"><span class="text-xs font-bold text-white">AI实战培训</span></div><span class="absolute hidden lg:block" style="left:91.67%;top:50%;width:1px;height:1px" data-anchor="pyramid-2"></span></div>
          </div>
        </div>
        <div class="col-span-1 lg:col-span-6 space-y-6">
          <div class="methodology-text-card p-4 rounded-2xl bg-white/5 border border-white/5 cursor-pointer relative" data-index="0"><span class="absolute hidden lg:block" style="left:0;top:50%;width:1px;height:1px" data-anchor="card-0"></span><div class="flex items-start gap-4"><div class="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 flex-shrink-0">🌐</div><div><h3 class="text-lg font-semibold text-white">AI 创客生态</h3><p class="text-sm text-slate-400 mt-2">链接项目 · 链接资源 · 链接同路人。作为体系的终极形态，凝聚生态红利。</p></div></div></div>
          <div class="methodology-text-card p-4 rounded-2xl bg-white/5 border border-white/5 cursor-pointer relative" data-index="1"><span class="absolute hidden lg:block" style="left:0;top:50%;width:1px;height:1px" data-anchor="card-1"></span><div class="flex items-start gap-4"><div class="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 flex-shrink-0">🤖</div><div><h3 class="text-lg font-semibold text-white">AI 智能体定制</h3><p class="text-sm text-slate-400 mt-2">开箱即用的克隆版数字员工。专为中国市场组织结构深度打造。</p></div></div></div>
          <div class="methodology-text-card p-4 rounded-2xl bg-white/5 border border-white/5 cursor-pointer relative" data-index="2"><span class="absolute hidden lg:block" style="left:0;top:50%;width:1px;height:1px" data-anchor="card-2"></span><div class="flex items-start gap-4"><div class="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 flex-shrink-0">🧠</div><div><h3 class="text-lg font-semibold text-white">AI 实战培训</h3><p class="text-sm text-slate-400 mt-2">团队从"听不懂"到"玩得转"。通过20年实战管理沉淀，深度伴随式培训。</p></div></div></div>
        </div>
      </div>
    </section>

    <!-- ══════ 双翼闭环 ══════ -->
    <section class="relative py-24">
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div class="text-center mb-16 reveal">
          <h2 class="text-h2 text-white mb-6">双翼闭环 · 价值全景图</h2>
          <p class="text-body-lg text-slate-400 max-w-xl mx-auto">产品矩阵与生态网络，双翼驱动企业AI化的完整闭环</p>
        </div>
          <!-- 左翼圆区 -->
        <div class="main-flow flex items-center justify-center max-w-[1100px] mx-auto w-full relative z-10 reveal">

          <!-- 左翼：产品矩阵 -->
          <div class="orbit-container left-orbit">
            <div class="orbit-track-outer"></div>
            <div class="orbit-track-inner"></div>
            <div class="text-center mb-6 z-10">
              <h3 class="text-lg font-semibold text-cyan-400 tracking-wider">产品矩阵</h3>
            </div>
            <div class="flex flex-col items-center w-full">
              <div class="feature-card">
                <div class="icon-box text-[#22d3ee]"><svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg></div>
                <div class="flex flex-col"><span class="text-sm font-semibold text-white">AI 实战培训</span><span class="text-[10px] text-slate-400/80">团队从"听不懂"到"玩得转"</span></div>
              </div>
              <div class="feature-card">
                <div class="icon-box text-[#22d3ee]"><svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"/></svg></div>
                <div class="flex flex-col"><span class="text-sm font-semibold text-white">AI 智能体定制</span><span class="text-[10px] text-slate-400/80">开箱即用的克隆版数字员工</span></div>
              </div>
              <div class="feature-card">
                <div class="icon-box text-[#22d3ee]"><svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z"/></svg></div>
                <div class="flex flex-col"><span class="text-sm font-semibold text-white">AI 创客生态</span><span class="text-[10px] text-slate-400/80">链接项目 · 资源 · 同路人</span></div>
              </div>
            </div>
          </div>

          <!-- 中心交汇枢纽 -->
          <div class="exchange-hub">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e2e8f0" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 1l4 4-4 4M3 11V9a4 4 0 014-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 01-4 4H3"/></svg>
          </div>

          <!-- 右翼：生态网络 -->
          <div class="orbit-container right-orbit">
            <div class="orbit-track-outer"></div>
            <div class="orbit-track-inner"></div>
            <div class="text-center mb-6 z-10">
              <h3 class="text-lg font-semibold text-amber-400 tracking-wider">生态网络</h3>
            </div>
            <div class="flex flex-col items-center w-full">
              <div class="feature-card">
                <div class="icon-box text-[#fbbf24]"><svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg></div>
                <div class="flex flex-col"><span class="text-sm font-semibold text-white">行业合伙人</span><span class="text-[10px] text-slate-400/80">联合垂直行业专家深度赋能</span></div>
              </div>
              <div class="feature-card">
                <div class="icon-box text-[#fbbf24]"><svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg></div>
                <div class="flex flex-col"><span class="text-sm font-semibold text-white">区域合伙人</span><span class="text-[10px] text-slate-400/80">开拓地方市场，本地化AI落地</span></div>
              </div>
              <div class="feature-card">
                <div class="icon-box text-[#fbbf24]"><svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg></div>
                <div class="flex flex-col"><span class="text-sm font-semibold text-white">AI 企业家联盟</span><span class="text-[10px] text-slate-400/80">汇聚商业先锋，共享生态红利</span></div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ══════ 三大护航保障 ══════ -->
    <section class="relative py-32 border-y border-slate-900/80">
      <div class="max-w-5xl mx-auto px-6 relative z-10">
        <div class="text-center mb-20 max-w-3xl mx-auto">
          <h2 class="text-3xl md:text-5xl font-bold text-white mb-6 tracking-wide">三张盾牌 · 三大护航者</h2>
          <div class="h-1 w-20 bg-gradient-to-r from-cyan-500 to-amber-500 mx-auto mb-8 rounded-full"></div>
          <p class="text-sm md:text-lg text-slate-400 leading-relaxed"><span class="text-cyan-400 font-semibold">硅谷顶尖技术</span> + <span class="text-blue-400 font-semibold">本土知识库</span> + <span class="text-amber-500 font-semibold">私有化部署</span>，构筑企业智能化转型堡垒。</p>
        </div>
      </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="pillar-card pillar-cyan"><div class="relative h-44 overflow-hidden bg-gradient-to-br from-blue-950/80 to-slate-950 border-b border-white/5"><div class="pillar-num">01</div></div><div class="p-6 text-center"><div class="pillar-badge bg-cyan-950/50 text-cyan-400 border border-cyan-500/30 mb-4"><span class="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping inline-block mr-1.5"></span>Silicon Valley Tech</div><h3 class="text-lg font-bold text-white">硅谷顶尖技术团队</h3><p class="text-xs text-slate-400 mt-2">核心成员来自 Google / Meta / OpenAI</p><div class="space-y-3 mt-5"><div class="flex flex-col items-center gap-1"><div class="pillar-check"><svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3"><path d="M5 13l4 4L19 7"/></svg></div><div><h4 class="text-xs font-semibold text-white">Agentic OS 系统</h4><p class="text-[11px] text-slate-300 mt-1">多Agent协同、自动任务编排与RBAC权限管控。</p></div></div><div class="flex flex-col items-center gap-1"><div class="pillar-check"><svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3"><path d="M5 13l4 4L19 7"/></svg></div><div><h4 class="text-xs font-semibold text-white">智能算力路由引擎</h4><p class="text-[11px] text-slate-300 mt-1">自动分配最优模型，节省算力<span class="text-cyan-400 font-semibold">60%+</span>。</p></div></div><div class="flex flex-col items-center gap-1"><div class="pillar-check"><svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3"><path d="M5 13l4 4L19 7"/></svg></div><div><h4 class="text-xs font-semibold text-white">本地安全沙盒</h4><p class="text-[11px] text-slate-300 mt-1">全流程数据本地加密存储，标准API与MCP接口。</p></div></div></div></div></div>
          <div class="pillar-card pillar-blue"><div class="relative h-44 overflow-hidden bg-gradient-to-br from-indigo-950/80 to-slate-950 border-b border-white/5"><div class="pillar-num">02</div></div><div class="p-6 text-center"><div class="pillar-badge bg-blue-950/50 text-blue-400 border border-blue-500/30 mb-4"><span class="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping inline-block mr-1.5"></span>Localized Knowledge</div><h3 class="text-lg font-bold text-white">中国本土化3000+知识库</h3><p class="text-xs text-slate-400 mt-2">企明星咨询 100+ 行业专家联袂打造</p><div class="space-y-3 mt-5"><div class="flex flex-col items-center gap-1"><div class="pillar-check pillar-check-blue"><svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3"><path d="M5 13l4 4L19 7"/></svg></div><div><h4 class="text-xs font-semibold text-white">3000+知识库实战验证</h4><p class="text-[11px] text-slate-300 mt-1">20年管理咨询沉淀，已验证行业知识库体系。</p></div></div><div class="flex flex-col items-center gap-1"><div class="pillar-check pillar-check-blue"><svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3"><path d="M5 13l4 4L19 7"/></svg></div><div><h4 class="text-xs font-semibold text-white">三级智能体架构体系</h4><p class="text-[11px] text-slate-300 mt-1">组织→数字员工→Skills商店三级路径。</p></div></div><div class="flex flex-col items-center gap-1"><div class="pillar-check pillar-check-blue"><svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3"><path d="M5 13l4 4L19 7"/></svg></div><div><h4 class="text-xs font-semibold text-white">个性化Skills反馈升级</h4><p class="text-[11px] text-slate-300 mt-1">根据核心业务数据自我迭代，越用越懂。</p></div></div></div></div></div>
          <div class="pillar-card pillar-gold"><div class="relative h-44 overflow-hidden bg-gradient-to-br from-amber-950/50 to-slate-950 border-b border-white/5"><div class="pillar-num">03</div></div><div class="p-6 text-center"><div class="pillar-badge bg-amber-950/50 text-amber-500 border border-amber-500/30 mb-4"><span class="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping inline-block mr-1.5"></span>Secure Deployment</div><h3 class="text-lg font-bold text-white">私有化部署交付体系</h3><p class="text-xs text-slate-400 mt-2">数据全程不出企业安全边界</p><div class="space-y-3 mt-5"><div class="flex flex-col items-center gap-1"><div class="pillar-check pillar-check-gold"><svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3"><path d="M5 13l4 4L19 7"/></svg></div><div><h4 class="text-xs font-semibold text-white">核心数据不出公司</h4><p class="text-[11px] text-slate-300 mt-1">工业级分布式架构，保障安全边界。</p></div></div><div class="flex flex-col items-center gap-1"><div class="pillar-check pillar-check-gold"><svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3"><path d="M5 13l4 4L19 7"/></svg></div><div><h4 class="text-xs font-semibold text-white">工程师上门调试</h4><p class="text-[11px] text-slate-300 mt-1">驻场调试确保当天开通即用。</p></div></div><div class="flex flex-col items-center gap-1"><div class="pillar-check pillar-check-gold"><svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3"><path d="M5 13l4 4L19 7"/></svg></div><div><h4 class="text-xs font-semibold text-white">长期运营陪跑</h4><p class="text-[11px] text-slate-300 mt-1">全程专家伴随式培训，不做面子摆设。</p></div></div></div></div></div>
        </div>
    </section>

    <section class="relative py-36">
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent-500/5 rounded-full blur-[160px]" />

      <div class="max-w-[1280px] mx-auto px-6 lg:px-10 relative z-10">
        <div class="text-center mb-20 reveal">
          <p class="text-h2 text-white mb-6">三层产品体系</p>
          <p class="text-body-lg text-slate-400 max-w-xl mx-auto">从开箱即用到深度定制，总有一款适合你的企业</p>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <div v-for="(item, idx) in [
            { title: 'L1 即食', sub: '开箱即用', desc: '标准AI智能体，即选即用，零配置上手', icon: Zap, color: 'accent', highlights: ['5分钟完成配置', '标准场景覆盖', '按次/订阅灵活付费'] },
            { title: 'L2 预制', sub: '简单配置即可', desc: '行业方案智能体，简单配置即可适配你的业务', icon: Bot, color: 'accent', featured: true, highlights: ['行业专属模板', '低代码自定义', '1-3天快速上线'] },
            { title: 'L3 私宴', sub: '深度专属定制', desc: '完全按你需求量身打造，专属AI员工团队', icon: Shield, color: 'emerald', highlights: ['专属需求分析', '定制开发交付', '全程陪跑上线'] },
          ]" :key="idx"
            class="group glass rounded-2xl p-8 hover:glass-hover transition-all duration-700 hover:-translate-y-1 reveal cursor-pointer"
            :style="{ transitionDelay: (idx * 0.08) + 's' }">
            <div v-if="item.featured" class="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent-500 text-white text-xs font-bold rounded-full z-10">推荐</div>
            <div class="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110"
              :class="item.color === 'accent' ? 'bg-accent-500/10 text-accent-400' : item.color === 'amber' ? 'bg-amber-500/10 text-amber-400' : 'bg-emerald-500/10 text-emerald-400'">
              <component :is="item.icon" class="w-6 h-6" />
            </div>
            <h3 class="text-xl font-bold text-white mb-1">{{ item.title }}</h3>
            <p class="text-sm text-[#0071e3] font-medium mb-4">{{ item.sub }}</p>
            <p class="text-base text-slate-400 leading-relaxed mb-6">{{ item.desc }}</p>
            <ul class="space-y-2">
              <li v-for="(h, j) in item.highlights" :key="j" class="text-base text-slate-400 flex items-start gap-2">
                <Check class="w-4 h-4 text-[#0071e3] flex-shrink-0 mt-0.5" />{{ h }}
              </li>
            </ul>
        </div>
      </div>
      </div>
    </section>

    <!-- ══════ 热门智能体 ══════ -->
    <section class="relative py-36">
      <div class="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent-500/10 rounded-full blur-[140px]" />
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10 relative z-10">
        <div class="text-center mb-16 reveal">
            <h2 class="text-h2 text-white mb-6">热门数字员工</h2>
            <p class="text-body-lg text-slate-400 max-w-xl mx-auto">热门智能体</p>
          </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div v-for="(agent, idx) in [
            { name: '智能合同审核', desc: '毫秒级识别合同风险条款，自动生成修改建议', icon: FileText, color: 'accent' },
            { name: '财务报表分析', desc: '自动生成三张表，多维度数据钻取对比', icon: BarChart3, color: 'emerald' },
            { name: '智能招聘官', desc: '简历筛选与初面自动化，缩短周期70%', icon: Users, color: 'purple' },
            { name: '营销文案大师', desc: '多平台内容一键生成，SEO自动优化', icon: Target, color: 'purple' },
          ]" :key="idx"
            class="group glass rounded-2xl p-7 hover:glass-hover transition-all duration-700 hover:-translate-y-1.5 reveal cursor-pointer"
            :style="{ transitionDelay: (idx * 0.06) + 's' }"
            @click="goTo('/agents')">
            <div class="w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-transform duration-500 group-hover:scale-110"
              :class="agent.color === 'accent' ? 'bg-accent-500/10 text-accent-400' :
                agent.color === 'amber' ? 'bg-amber-500/10 text-amber-400' :
                agent.color === 'emerald' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-purple-500/10 text-purple-400'">
              <component :is="agent.icon" class="w-5 h-5" />
            </div>
            <h3 class="text-base font-semibold text-white mb-2">{{ agent.name }}</h3>
            <p class="text-base text-slate-400 leading-relaxed">{{ agent.desc }}</p>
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

    <!-- ══════ 核心团队 ══════ -->
    <section class="relative py-32">
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div class="text-center mb-16 reveal">
          <h2 class="text-h2 text-white mb-6">认识我们的团队</h2>
          <p class="text-body-lg text-slate-400 max-w-xl mx-auto">来自硅谷与本土的顶尖AI人才，让技术真正落地</p>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div class="glass rounded-2xl p-8 text-center hover:glass-hover transition-all duration-700 hover:-translate-y-1 reveal">
            <div class="w-20 h-20 rounded-full bg-accent-500/10 flex items-center justify-center mx-auto mb-5 text-4xl">👨💼</div>
            <h3 class="text-lg font-bold text-white mb-1">刘易白</h3>
            <p class="text-sm font-semibold text-accent-300 mb-3">创始人 &amp; CEO</p>
            <p class="text-base text-slate-400 leading-relaxed mb-4">20年企业服务经验，连续创业者。深谙企业数字化痛点与机会。</p>
            <span class="inline-block text-xs px-3 py-1 rounded-full bg-white/[0.03] text-slate-500">战略 &amp; 业务</span>
          </div>
          <div class="glass rounded-2xl p-8 text-center hover:glass-hover transition-all duration-700 hover:-translate-y-1 reveal">
            <div class="w-20 h-20 rounded-full bg-accent-500/10 flex items-center justify-center mx-auto mb-5 text-4xl">👨🔬</div>
            <h3 class="text-lg font-bold text-white mb-1">张博士</h3>
            <p class="text-sm font-semibold text-accent-300 mb-3">首席技术官</p>
            <p class="text-base text-slate-400 leading-relaxed mb-4">硅谷回国AI专家，斯坦福博士。在大模型与NLP领域有深厚积累。</p>
            <span class="inline-block text-xs px-3 py-1 rounded-full bg-white/[0.03] text-slate-500">技术 &amp; 研发</span>
          </div>
          <div class="glass rounded-2xl p-8 text-center hover:glass-hover transition-all duration-700 hover:-translate-y-1 reveal">
            <div class="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-5 text-4xl">👨💻</div>
            <h3 class="text-lg font-bold text-white mb-1">王总监</h3>
            <p class="text-sm font-semibold text-accent-300 mb-3">产品副总裁</p>
            <p class="text-base text-slate-400 leading-relaxed mb-4">10年B端产品经验，擅长将复杂业务转化为简洁产品体验。</p>
            <span class="inline-block text-xs px-3 py-1 rounded-full bg-white/[0.03] text-slate-500">产品设计</span>
          </div>
          <div class="glass rounded-2xl p-8 text-center hover:glass-hover transition-all duration-700 hover:-translate-y-1 reveal">
            <div class="w-20 h-20 rounded-full bg-purple-500/10 flex items-center justify-center mx-auto mb-5 text-4xl">👩🏫</div>
            <h3 class="text-lg font-bold text-white mb-1">李老师</h3>
            <p class="text-sm font-semibold text-accent-300 mb-3">首席行业顾问</p>
            <p class="text-base text-slate-400 leading-relaxed mb-4">前四大合伙人，为500+企业提供过数字化转型咨询服务。</p>
            <span class="inline-block text-xs px-3 py-1 rounded-full bg-white/[0.03] text-slate-500">行业洞察</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 联合创始人 ══════ -->
    <section class="relative py-32">
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div class="text-center mb-16 reveal">
          <h2 class="text-h2 text-white mb-6">联合创始人</h2>
          <p class="text-body-lg text-slate-400 max-w-xl mx-auto">汇聚行业顶尖力量，共建AI应用生态</p>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 reveal">
          <div class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1 cursor-default group">
            <div class="w-12 h-12 rounded-xl bg-white/[0.04] flex items-center justify-center mx-auto mb-3 text-lg font-bold text-slate-300 group-hover:text-accent-400 transition-colors">后</div>
            <p class="text-sm text-slate-300 font-medium">后浪科技</p>
          </div>
          <div class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1 cursor-default group">
            <div class="w-12 h-12 rounded-xl bg-white/[0.04] flex items-center justify-center mx-auto mb-3 text-lg font-bold text-slate-300 group-hover:text-accent-400 transition-colors">企</div>
            <p class="text-sm text-slate-300 font-medium">企飞智能</p>
          </div>
          <div class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1 cursor-default group">
            <div class="w-12 h-12 rounded-xl bg-white/[0.04] flex items-center justify-center mx-auto mb-3 text-lg font-bold text-slate-300 group-hover:text-accent-400 transition-colors">亿</div>
            <p class="text-sm text-slate-300 font-medium">亿米华商</p>
          </div>
          <div class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1 cursor-default group">
            <div class="w-12 h-12 rounded-xl bg-white/[0.04] flex items-center justify-center mx-auto mb-3 text-lg font-bold text-slate-300 group-hover:text-accent-400 transition-colors">企星</div>
            <p class="text-sm text-slate-300 font-medium">企明星咨询事务所</p>
          </div>
          <div class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1 cursor-default group">
            <div class="w-12 h-12 rounded-xl bg-white/[0.04] flex items-center justify-center mx-auto mb-3 text-lg font-bold text-slate-300 group-hover:text-accent-400 transition-colors">龙</div>
            <p class="text-sm text-slate-300 font-medium">小龙人科技</p>
          </div>
          <div class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1 cursor-default group">
            <div class="w-12 h-12 rounded-xl bg-white/[0.04] flex items-center justify-center mx-auto mb-3 text-lg font-bold text-slate-300 group-hover:text-accent-400 transition-colors">元</div>
            <p class="text-sm text-slate-300 font-medium">元芳智能</p>
          </div>
          <div class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1 cursor-default group">
            <div class="w-12 h-12 rounded-xl bg-white/[0.04] flex items-center justify-center mx-auto mb-3 text-lg font-bold text-slate-300 group-hover:text-accent-400 transition-colors">三</div>
            <p class="text-sm text-slate-300 font-medium">三人行科技</p>
          </div>
          <div class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1 cursor-default group">
            <div class="w-12 h-12 rounded-xl bg-white/[0.04] flex items-center justify-center mx-auto mb-3 text-lg font-bold text-slate-300 group-hover:text-accent-400 transition-colors">号</div>
            <p class="text-sm text-slate-300 font-medium">号外传媒</p>
          </div>
          <div class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1 cursor-default group">
            <div class="w-12 h-12 rounded-xl bg-white/[0.04] flex items-center justify-center mx-auto mb-3 text-lg font-bold text-slate-300 group-hover:text-accent-400 transition-colors">壹</div>
            <p class="text-sm text-slate-300 font-medium">壹公里科技</p>
          </div>
          <div class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1 cursor-default group">
            <div class="w-12 h-12 rounded-xl bg-white/[0.04] flex items-center justify-center mx-auto mb-3 text-lg font-bold text-slate-300 group-hover:text-accent-400 transition-colors">浙</div>
            <p class="text-sm text-slate-300 font-medium">浙江大学校友会</p>
          </div>
          <div class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1 cursor-default group">
            <div class="w-12 h-12 rounded-xl bg-white/[0.04] flex items-center justify-center mx-auto mb-3 text-lg font-bold text-slate-300 group-hover:text-accent-400 transition-colors">北</div>
            <p class="text-sm text-slate-300 font-medium">北京大学校友会</p>
          </div>
          <div class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1 cursor-default group">
            <div class="w-12 h-12 rounded-xl bg-white/[0.04] flex items-center justify-center mx-auto mb-3 text-lg font-bold text-slate-300 group-hover:text-accent-400 transition-colors">长</div>
            <p class="text-sm text-slate-300 font-medium">长增商学院</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 企业合伙人 ══════ -->
    <section class="relative py-32">
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div class="text-center mb-16 reveal">
          <h2 class="text-h2 text-white mb-6">三大合作模式</h2>
          <p class="text-body-lg text-slate-400 max-w-xl mx-auto">加入与企同行，共享AI数字员工的万亿市场红利</p>
        </div>
        <div class="flex items-center justify-center gap-8 mb-6 reveal">
          <div class="text-center w-32">
            <div class="w-16 h-16 rounded-full bg-accent-500/10 flex items-center justify-center mx-auto mb-3 text-2xl font-bold text-accent-300">L1</div>
            <h3 class="text-sm font-bold text-white mb-1">区域合伙人</h3>
            <p class="text-sm text-slate-500">城市代理·分成70%</p>
          </div>
          <div class="text-center w-32">
            <div class="w-16 h-16 rounded-full bg-accent-500/10 flex items-center justify-center mx-auto mb-3 text-2xl font-bold text-accent-300">L2</div>
            <h3 class="text-sm font-bold text-white mb-1">行业合伙人</h3>
            <p class="text-sm text-slate-500">行业合作·分成80%</p>
          </div>
          <div class="text-center w-32">
            <div class="w-16 h-16 rounded-full bg-accent-500/10 flex items-center justify-center mx-auto mb-3 text-2xl font-bold text-accent-300">L3</div>
            <h3 class="text-sm font-bold text-white mb-1">企业合伙人</h3>
            <p class="text-sm text-slate-500">战略合作·分成90%</p>
          </div>
        </div>
        <div class="text-center reveal">
          <button @click="goTo('/partners')"
            class="inline-flex items-center gap-2 px-8 py-4 bg-accent-500 hover:bg-accent-600 text-white rounded-xl text-[16px] font-semibold shadow-button transition-all duration-500 hover:-translate-y-0.5">
            了解更多 <ArrowRight class="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>

  </div>
</template>

<style>
.splash-fade-leave-active { transition: opacity 0.4s ease-out; }
.splash-fade-leave-to { opacity: 0; }
.splash-fade-leave-active { transition: opacity 0.4s ease-out; }
.splash-fade-leave-to { opacity: 0; }


/* 三位一体金字塔 */
.pyramid-wrapper {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  perspective: 1000px;
  width: 320px;
}
.pyramid-layer-wrapper {
  position: relative;
  height: 100px;
  width: 100%;
  filter: drop-shadow(0 -1px 2px rgba(0,195,255,0.35)) drop-shadow(0 10px 20px rgba(0,0,0,0.6));
  transition: filter 0.4s ease, transform 0.4s cubic-bezier(0.175,0.885,0.32,1.275);
  cursor: pointer;
}
.pyramid-layer-bg {
  position: absolute; inset: 0;
  background: linear-gradient(180deg, rgba(0,163,255,0.15) 0%, rgba(10,20,40,0.85) 100%);
  backdrop-filter: blur(12px);
  transition: all 0.4s ease;
}
.pyramid-layer-top .pyramid-layer-bg { clip-path: polygon(50% 0%, 66.67% 100%, 33.33% 100%); }
.pyramid-layer-mid .pyramid-layer-bg { clip-path: polygon(33.33% 0%, 66.67% 0%, 83.33% 100%, 16.67% 100%); }
.pyramid-layer-bot .pyramid-layer-bg { clip-path: polygon(16.67% 0%, 83.33% 0%, 100% 100%, 0% 100%); }
.pyramid-layer-wrapper:hover .pyramid-layer-bg,
.pyramid-layer-wrapper.active .pyramid-layer-bg {
  background: linear-gradient(180deg, rgba(0,195,255,0.4) 0%, rgba(0,119,255,0.3) 100%);
}
.pyramid-layer-wrapper:hover, .pyramid-layer-wrapper.active {
  filter: drop-shadow(0 -2px 8px rgba(0,195,255,0.75)) drop-shadow(0 0 30px rgba(0,119,255,0.4));
  transform: translateY(-2px) scale(1.02);
}
.pyramid-layer-content {
  position: absolute; inset: 0;
  display: flex; justify-content: center; align-items: center;
  z-index: 2; pointer-events: none;
}
.pyramid-layer-top .pyramid-layer-content { padding-top: 25px; }
.connector-line {
  stroke: rgba(255,255,255,0.06); stroke-width: 1.5; fill: none;
  transition: all 0.4s ease;
}
.connector-line.active {
  stroke: #22d3ee; stroke-width: 2;
  filter: drop-shadow(0 0 4px #06b6d4);
  stroke-dasharray: 8,4;
  animation: flow-dash 1.5s infinite linear;
}
@keyframes flow-dash { to { stroke-dashoffset: -12; } }
.methodology-text-card {
  transition: all 0.3s cubic-bezier(0.25,0.8,0.25,1);
}
.methodology-text-card:hover, .methodology-text-card.active {
  background: rgba(255,255,255,0.03);
  border-color: rgba(6,182,212,0.4);
  transform: translateX(4px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.4);
}
/* 双翼闭环 */
.bg-glow-blue {
  position: absolute;
  width: 380px; height: 500px;
  background: radial-gradient(circle, rgba(0,200,240,0.08) 0%, rgba(3,7,18,0) 70%);
  top: 50%; left: 25%;
  transform: translate(-50%, -50%);
  pointer-events: none;
}
.bg-glow-gold {
  position: absolute;
  width: 380px; height: 500px;
  background: radial-gradient(circle, rgba(240,180,60,0.06) 0%, rgba(3,7,18,0) 70%);
  top: 50%; left: 75%;
  transform: translate(-50%, -50%);
  pointer-events: none;
}
.orbit-container {
  position: relative;
  width: 340px; height: 340px;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 30px;
  flex-shrink: 0;
}
.orbit-track-outer {
  position: absolute; inset: -8px;
  border-radius: 50%;
  border: 3px dashed rgba(255,255,255,0.06);
  pointer-events: none;
}
.left-orbit .orbit-track-outer { border-color: rgba(6,182,212,0.24); }
.left-orbit .orbit-track-outer {
  border-color: rgba(6,182,212,0.4);
  animation: spin-clockwise 15s linear infinite;
}
.right-orbit .orbit-track-outer { border-color: rgba(240,180,60,0.24); }
.right-orbit .orbit-track-outer {
  border-color: rgba(240,180,60,0.35);
  animation: spin-counter 15s linear infinite;
}
.orbit-track-inner {
  position: absolute; inset: 0;
  border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.04);
  background: radial-gradient(circle, rgba(255,255,255,0.01) 0%, rgba(255,255,255,0.02) 100%);
  backdrop-filter: blur(12px);
  pointer-events: none;
}
.left-orbit:hover .orbit-track-inner {
  border-color: rgba(6,182,212,0.3);
  box-shadow: inset 0 0 30px rgba(6,182,212,0.08), 0 0 30px rgba(6,182,212,0.08);
}
.right-orbit:hover .orbit-track-inner {
  border-color: rgba(240,180,60,0.3);
  box-shadow: inset 0 0 30px rgba(240,180,60,0.06), 0 0 30px rgba(240,180,60,0.06);
}
.feature-card {
  width: 240px;
  background: rgba(255,255,255,0.02);
  border: 1px solid rgba(255,255,255,0.05);
  border-radius: 12px;
  padding: 10px 16px;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 10;
  cursor: pointer;
  transition: all 0.3s ease;
}
.feature-card:last-child { margin-bottom: 0; }
.left-orbit .feature-card:hover {
  background: linear-gradient(90deg, rgba(6,182,212,0.12) 0%, rgba(6,182,212,0.02) 100%);
  border-color: rgba(6,182,212,0.35);
  transform: translateX(-6px);
}
.right-orbit .feature-card:hover {
  background: linear-gradient(270deg, rgba(240,180,60,0.12) 0%, rgba(240,180,60,0.02) 100%);
  border-color: rgba(240,180,60,0.35);
  transform: translateX(6px);
}
.icon-box {
  width: 32px; height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.01));
  border: 1.5px solid rgba(255,255,255,0.2);
  flex-shrink: 0;
}
.left-orbit .feature-card:hover .icon-box {
  background: linear-gradient(135deg, rgba(6,182,212,0.2), rgba(6,182,212,0.05));
  border-color: rgba(6,182,212,0.5);
}
.right-orbit .feature-card:hover .icon-box {
  background: linear-gradient(135deg, rgba(240,180,60,0.2), rgba(240,180,60,0.05));
  border-color: rgba(240,180,60,0.5);
}
.exchange-hub {
  width: 64px; height: 64px;
  border-radius: 50%;
  background: #0b0f19;
  border: 1px solid rgba(255,255,255,0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 30;
  margin: 0 -32px;
  flex-shrink: 0;
  box-shadow: 0 0 25px rgba(0,0,0,0.8);
  position: relative;
}
.exchange-hub::after {
  content: "";
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.06);
  animation: hub-pulse 2s infinite ease-out;
  pointer-events: none;
}
.exchange-hub:hover {
  border-color: #fff;
  box-shadow: 0 0 25px rgba(255,255,255,0.2);
}
@keyframes spin-clockwise {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
@keyframes spin-counter {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(-360deg); }
}
@keyframes hub-pulse {
  0% { transform: scale(1); opacity: 0.7; }
  100% { transform: scale(1.25); opacity: 0; }
}
@media (max-width: 768px) {
  .main-flow { flex-direction: column; gap: 30px; }
  .exchange-hub { margin: -20px 0; transform: rotate(90deg); }
  .exchange-hub:hover { transform: rotate(90deg) scale(1.08); }
}
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }

/* 三大护航保障 */
.pillar-card {
  
  overflow: hidden;
  position: relative;
  background: rgba(255,255,255,0.015);
  border: 1px solid rgba(255,255,255,0.04);
  border-radius: 20px;
  padding: 48px 32px 40px;
  transition: all 0.5s ease;
  overflow: hidden;
}
.pillar-card:hover {
  transform: translateY(-4px);
}
.pillar-cyan:hover { border-color: rgba(6,182,212,0.35); box-shadow: 0 0 40px rgba(6,182,212,0.08); }
.pillar-blue:hover { border-color: rgba(96,165,250,0.3); box-shadow: 0 0 40px rgba(96,165,250,0.06); }
.pillar-gold:hover { border-color: rgba(240,180,60,0.3); box-shadow: 0 0 40px rgba(240,180,60,0.06); }
.pillar-num {
  position: absolute;
  top: 20px; right: 28px;
  font-size: 3.5rem;
  font-weight: 900;
  opacity: 0.04;
  color: #fff;
  pointer-events: none;
}
.pillar-badge {
  font-size: 10px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 999px;
  letter-spacing: 0.05em;
}
.pillar-check {
  margin-top: 2px;
  flex-shrink: 0;
  width: 18px; height: 18px;
  border-radius: 4px;
  background: rgba(6,182,212,0.1);
  border: 1px solid rgba(6,182,212,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #22d3ee;
}
.pillar-check-blue {
  background: rgba(96,165,250,0.1);
  border-color: rgba(96,165,250,0.3);
  color: #60a5fa;
}
.pillar-check-gold {
  background: rgba(240,180,60,0.1);
  border-color: rgba(240,180,60,0.3);
  color: #fbbf24;
}
</style>
