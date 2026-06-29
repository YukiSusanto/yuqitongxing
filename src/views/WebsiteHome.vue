<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, Bot, Shield, Zap, Check, Award } from 'lucide-vue-next'
import LogoAnimation from '@/components/LogoAnimation.vue'

const router = useRouter()

// 开屏动画
const splashVisible = ref(false)

onMounted(() => {
  if (!sessionStorage.getItem('splash-played')) {
    splashVisible.value = true
    setTimeout(() => {
      splashVisible.value = false
      sessionStorage.setItem('splash-played', '1')
    }, 2350)
  }
})

function skipSplash() {
  if (splashVisible.value) {
    splashVisible.value = false
    sessionStorage.setItem('splash-played', '1')
  }
}
function goTo(path: string) { router.push(path) }

// scroll reveal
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
let orgObserver: IntersectionObserver | null = null
onMounted(() => {
  observer = observeReveal()

  // 组织架构树：滚入激活常亮
  const orgEl = document.querySelector('.org-chart')
  if (orgEl) {
    orgObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('active')
          e.target.querySelectorAll('.org-card').forEach(c => c.classList.add('active'))
          orgObserver?.unobserve(e.target)
        }
      })
    }, { threshold: 0.25 })
    orgObserver.observe(orgEl)
  }
})
onUnmounted(() => {
  observer?.disconnect()
  orgObserver?.disconnect()
  destroyParticleNetwork()
})

// ═══════════════════════════════════════════
// 深空星场 - Canvas 粒子背景 (轻量双图层)
// ═══════════════════════════════════════════
let pnCanvas: HTMLCanvasElement | null = null
let pnCtx: CanvasRenderingContext2D | null = null
let pnAnimId = 0
let pnMouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 }

interface Star {
  x: number; y: number; vx: number; vy: number
  r: number; baseAlpha: number; twinkle: number; layer: 0 | 1
}

let pnStars: Star[] = []

const PN = {
  STAR_COUNT: 160,          // 总粒子数
  DEEP_MAX_DIST: 110,       // 深层连线距离
  NEAR_MAX_DIST: 80,        // 浅层连线距离
  MOUSE_R: 180,             // 鼠标影响半径
  MOUSE_FORCE: 0.04,        // 鼠标引力强度
  MOUSE_EASE: 0.06,         // 鼠标平滑跟随
  BASE_SPEED: 0.15,         // 基础漂移速度
  COLORS: ['140,180,240', '180,200,255'], // 浅层 / 深层色调
}

function initParticleNetwork() {
  const wrapper = document.querySelector('.particle-bg-wrapper') as HTMLElement | null
  if (!wrapper) return
  pnCanvas = document.createElement('canvas')
  pnCanvas.classList.add('particle-canvas')
  wrapper.insertBefore(pnCanvas, wrapper.firstChild)
  pnCtx = pnCanvas.getContext('2d')!
  resizeParticleCanvas()
  window.addEventListener('resize', resizeParticleCanvas)

  const { width, height } = pnCanvas.getBoundingClientRect()
  pnStars = Array.from({ length: PN.STAR_COUNT }, (_, i) => {
    const layer = (i < 100 ? 0 : 1) as 0 | 1
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * PN.BASE_SPEED,
      vy: (Math.random() - 0.5) * PN.BASE_SPEED,
      r: layer === 0 ? Math.random() * 1.2 + 0.5 : Math.random() * 2.0 + 1.0,
      baseAlpha: layer === 0 ? Math.random() * 0.35 + 0.35 : Math.random() * 0.25 + 0.4,
      twinkle: Math.random() * Math.PI * 2,
      layer,
    }
  })

  wrapper.addEventListener('mousemove', (e) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
    pnMouse.tx = e.clientX - r.left
    pnMouse.ty = e.clientY - r.top
  })
  wrapper.addEventListener('mouseleave', () => {
    pnMouse.tx = -9999; pnMouse.ty = -9999
  })

  pnAnimId = requestAnimationFrame(drawParticleFrame)
}

function resizeParticleCanvas() {
  if (!pnCanvas) return
  const wrapper = pnCanvas.parentElement
  if (!wrapper) return
  const rect = wrapper.getBoundingClientRect()
  pnCanvas.width = rect.width
  pnCanvas.height = rect.height
  pnCanvas.style.width = rect.width + 'px'
  pnCanvas.style.height = rect.height + 'px'
}

function drawParticleFrame() {
  if (!pnCtx || !pnCanvas) return
  const ctx = pnCtx
  const w = pnCanvas.width
  const h = pnCanvas.height
  ctx.clearRect(0, 0, w, h)

  // 鼠标平滑跟随
  pnMouse.x += (pnMouse.tx - pnMouse.x) * PN.MOUSE_EASE
  pnMouse.y += (pnMouse.ty - pnMouse.y) * PN.MOUSE_EASE
  const mx = pnMouse.x
  const my = pnMouse.y

  const time = performance.now() * 0.001

  // ---- 更新 + 边界 ----
  for (const s of pnStars) {
    s.x += s.vx
    s.y += s.vy
    if (s.x < -20) s.x = w + 20
    if (s.x > w + 20) s.x = -20
    if (s.y < -20) s.y = h + 20
    if (s.y > h + 20) s.y = -20

    // 鼠标温和吸引
    const dx = mx - s.x, dy = my - s.y
    const dm = Math.sqrt(dx * dx + dy * dy)
    if (dm < PN.MOUSE_R && dm > 0.5) {
      const f = (1 - dm / PN.MOUSE_R) * PN.MOUSE_FORCE
      s.vx += (dx / dm) * f
      s.vy += (dy / dm) * f
    }
    // 速度柔和限制
    const spd = Math.sqrt(s.vx * s.vx + s.vy * s.vy)
    const max = PN.BASE_SPEED * 2.5
    if (spd > max) { s.vx *= 0.94; s.vy *= 0.94 }
  }

  // ---- 连线 (同层 + 相邻) ----
  for (let i = 0; i < pnStars.length; i++) {
    const a = pnStars[i]
    for (let j = i + 1; j < pnStars.length; j++) {
      const b = pnStars[j]
      if (a.layer !== b.layer) continue // 同层连线 → 空间层次感
      const maxDist = a.layer === 0 ? PN.DEEP_MAX_DIST : PN.NEAR_MAX_DIST
      const dx = a.x - b.x, dy = a.y - b.y
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist < maxDist && dist > 0) {
        const alpha = (1 - dist / maxDist) * (a.layer === 0 ? 0.28 : 0.18)
        const color = PN.COLORS[a.layer]
        ctx.strokeStyle = `rgba(${color},${alpha.toFixed(3)})`
        ctx.lineWidth = a.layer === 0 ? 0.4 : 0.6
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
      }
    }
  }

  // ---- 渲染粒子 (带闪烁) ----
  for (const s of pnStars) {
    const flicker = 1 + Math.sin(time * 1.8 + s.twinkle) * 0.25 + Math.sin(time * 4.3 + s.twinkle * 2) * 0.15
    const alpha = Math.min(1, s.baseAlpha * flicker)
    const color = PN.COLORS[s.layer]

    // 光晕
    if (s.layer === 1) {
      const grd = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 3.5)
      grd.addColorStop(0, `rgba(${color},${(alpha * 0.55).toFixed(3)})`)
      grd.addColorStop(0.5, `rgba(${color},${(alpha * 0.12).toFixed(3)})`)
      grd.addColorStop(1, `rgba(${color},0)`)
      ctx.fillStyle = grd
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r * 3.5, 0, Math.PI * 2); ctx.fill()
    }

    // 中心亮点
    ctx.fillStyle = `rgba(${color},${alpha.toFixed(3)})`
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill()

    // 亮星加十字光芒
    if (s.layer === 1 && s.r > 1.8 && flicker > 1.05) {
      ctx.strokeStyle = `rgba(${color},${(alpha * 0.3).toFixed(3)})`
      ctx.lineWidth = 0.3
      const l = s.r * 4
      ctx.beginPath(); ctx.moveTo(s.x - l, s.y); ctx.lineTo(s.x + l, s.y); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(s.x, s.y - l); ctx.lineTo(s.x, s.y + l); ctx.stroke()
    }
  }

  pnAnimId = requestAnimationFrame(drawParticleFrame)
}

function destroyParticleNetwork() {
  cancelAnimationFrame(pnAnimId)
  window.removeEventListener('resize', resizeParticleCanvas)
  pnCanvas?.remove()
  pnCanvas = null
  pnCtx = null
  pnStars = []
}

onMounted(() => {
  // 延迟创建，等 DOM 渲染完
  setTimeout(() => initParticleNetwork(), 200)
})
</script>

<template>
  <!-- 开屏动画 -->
  <Transition name="splash-fade">
    <div v-if="splashVisible" class="fixed inset-0 z-[9999] bg-black flex items-center justify-center cursor-pointer" @click="skipSplash">
      <LogoAnimation />
    </div>
  </Transition>
  <div class="bg-ink-900">
    <!-- ══════ Hero ══════ -->
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <!-- 头图背景 -->
      <img src="/toutu1.png" alt="" class="absolute inset-0 w-full h-full object-cover" />
      <!-- 暗色遮罩 -->
      <div class="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-ink-900/60" />

      <div class="max-w-[1280px] mx-auto px-6 lg:px-10 relative z-10 text-center py-32">

        <!-- 主标题 -->
        <h1 class="max-w-5xl mx-auto text-[64px] md:text-[80px] font-bold leading-[1.08] tracking-[-0.03em] text-white mb-8 reveal" style="transition-delay: 0.05s">
          从"<span class="text-accent-400">招</span>"人到"<span class="text-accent-400">造</span>"人
        </h1>
        <p class="text-2xl md:text-3xl text-slate-200 max-w-2xl mx-auto mb-12 reveal" style="transition-delay: 0.05s">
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
    <section class="relative py-24 overflow-hidden">
      <img src="/toutu3.png" alt="" class="absolute top-0 left-0 w-full h-[55%] object-cover opacity-[0.40] pointer-events-none" style="mask-image: radial-gradient(ellipse 80% 70% at center, black 50%, transparent 100%); -webkit-mask-image: radial-gradient(ellipse 80% 70% at center, black 50%, transparent 100%);" />
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10 relative z-10">
        <div class="reveal mb-16 text-center">
          <h2 class="text-h2 text-white mb-6">与企同行·AI实战学院</h2>
          <p class="text-lg text-slate-200 leading-relaxed mb-4 max-w-3xl mx-auto font-medium">致力于打通AI技术与企业应用的最后一公里，由<span class="text-white font-medium">企飞智能</span>、<span class="text-white font-medium">企明星咨询</span>和<span class="text-white font-medium">亿米华商</span>三方联合创设，坐落于AI前沿之都杭州，2000方的学院实战基地，构建起"学AI、用AI、链接AI"的企业AI化全产业链平台。</p>
          <p class="text-lg text-slate-200 leading-relaxed mb-6 max-w-3xl mx-auto font-medium">不做AI技术的说教者，只做AI应用的引路人。从招人到造人，用1/10的成本创造10倍率的提效。重塑企业组织系统和人员架构，开启数字员工与真人员工双人协同的企业轻式用工法则，让AI从技术算法，真正落地为企业的利润增长。</p>
          <div class="flex flex-wrap items-center justify-center gap-4 text-base">
            <span class="text-accent-400 font-semibold">硅谷顶尖技术</span>
            <span class="text-slate-600">·</span>
            <span class="text-accent-400 font-semibold">3000+本土知识库</span>
            <span class="text-slate-600">·</span>
            <span class="text-accent-400 font-semibold">本地部署安全体系</span>
          </div>
        </div>
        <div class="reveal">
          <div class="flex items-center gap-6 mb-10">
            <div class="flex-1 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            <span class="text-sm text-slate-500 tracking-widest whitespace-nowrap">三方联合创设</span>
            <div class="flex-1 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
          </div>
          <div class="flex items-center justify-center gap-16 md:gap-24 max-w-2xl mx-auto">
            <div class="text-center flex flex-col items-center">
              <div class="w-24 h-24 md:w-28 md:h-28 flex items-center justify-center mb-3">
                <img src="/qimingxing-logo.jfif" alt="企明星" class="max-w-full max-h-full object-contain" />
              </div>
              <p class="text-sm text-slate-500">企明星</p>
            </div>
            <div class="text-center flex flex-col items-center">
              <div class="w-24 h-24 md:w-28 md:h-28 flex items-center justify-center mb-3">
                <img src="/企飞AI_origin.png" alt="企飞" class="max-w-full max-h-full object-contain" />
              </div>
              <p class="text-sm text-slate-500">企飞</p>
            </div>
            <div class="text-center flex flex-col items-center">
              <div class="w-24 h-24 md:w-28 md:h-28 flex items-center justify-center mb-3">
                <img src="/yimi-logo.jfif" alt="亿米华商" class="max-w-full max-h-full object-contain" />
              </div>
              <p class="text-sm text-slate-500">亿米华商</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 粒子背景包裹区域 ══════ -->
    <div class="particle-bg-wrapper relative">

    <!-- ══════ 三位一体 ══════ -->
    <section class="relative w-full max-w-[1280px] mx-auto px-6 lg:px-10 py-16 bg-slate-950/40 border border-slate-900 rounded-3xl overflow-hidden">
      <!-- 标题区 -->
      <div class="text-center mb-12"><h2 class="text-3xl md:text-5xl font-bold text-white mb-6 tracking-wide">三位一体 · 核心方法论</h2><p class="text-sm md:text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto">我们通过科学合理的递进逻辑，将抽象的AI实战知识，沉淀为精准契合企业的克隆版数字员工，最终共筑长青的创客生态。</p></div>
      <!-- 金字塔 + 卡片左右布局 -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative">
        <svg id="svg-connectors" class="absolute inset-0 w-full h-full pointer-events-none hidden lg:block z-10"><path id="line-0" class="connector-line" d=""/><path id="line-1" class="connector-line" d=""/><path id="line-2" class="connector-line" d=""/></svg>
        <div class="col-span-1 lg:col-span-5 flex items-center justify-center">
          <div class="pyramid-wrapper">
            <div class="pyramid-layer-wrapper pyramid-layer-top" data-index="0"><div class="pyramid-layer-bg"></div><div class="pyramid-layer-content"><span class="text-[12px] font-bold text-white">AI创客生态</span></div><span class="absolute hidden lg:block" style="left:58.33%;top:50%;width:1px;height:1px" data-anchor="pyramid-0"></span></div>
            <div class="pyramid-layer-wrapper pyramid-layer-mid" data-index="1"><div class="pyramid-layer-bg"></div><div class="pyramid-layer-content"><span class="text-base font-bold text-white">AI实战培训</span></div><span class="absolute hidden lg:block" style="left:75%;top:50%;width:1px;height:1px" data-anchor="pyramid-1"></span></div>
            <div class="pyramid-layer-wrapper pyramid-layer-bot" data-index="2"><div class="pyramid-layer-bg"></div><div class="pyramid-layer-content"><span class="text-xl font-bold text-white">AI智能体定制</span></div><span class="absolute hidden lg:block" style="left:91.67%;top:50%;width:1px;height:1px" data-anchor="pyramid-2"></span></div>
          </div>
        </div>
        <div class="col-span-1 lg:col-span-6 space-y-6">
          <div class="methodology-text-card p-4 rounded-2xl bg-white/5 border border-white/5 cursor-pointer relative" data-index="0"><span class="absolute hidden lg:block" style="left:0;top:50%;width:1px;height:1px" data-anchor="card-0"></span><div class="flex items-start gap-4"><div class="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 flex-shrink-0">🌐</div><div><h3 class="text-lg font-semibold text-white">AI 创客生态</h3><p class="text-sm text-slate-400 mt-2">链接项目 · 链接资源 · 链接同路人。作为体系的终极形态，凝聚生态红利。</p></div></div></div>
          <div class="methodology-text-card p-4 rounded-2xl bg-white/5 border border-white/5 cursor-pointer relative" data-index="1"><span class="absolute hidden lg:block" style="left:0;top:50%;width:1px;height:1px" data-anchor="card-1"></span><div class="flex items-start gap-4"><div class="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 flex-shrink-0">🤖</div><div><h3 class="text-lg font-semibold text-white">AI 实战培训</h3><p class="text-sm text-slate-400 mt-2">团队从"听不懂"到"玩得转"。通过20年实战管理沉淀，深度伴随式培训。</p></div></div></div>
          <div class="methodology-text-card p-4 rounded-2xl bg-white/5 border border-white/5 cursor-pointer relative" data-index="2"><span class="absolute hidden lg:block" style="left:0;top:50%;width:1px;height:1px" data-anchor="card-2"></span><div class="flex items-start gap-4"><div class="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 flex-shrink-0">🧠</div><div><h3 class="text-lg font-semibold text-white">AI 智能体定制</h3><p class="text-sm text-slate-400 mt-2">开箱即用的克隆版数字员工。专为中国市场组织结构深度打造。</p></div></div></div>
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
      <div class="max-w-4xl mx-auto px-6 relative z-10">
        <div class="text-center mb-20 max-w-3xl mx-auto">
          <h2 class="text-3xl md:text-5xl font-bold text-white mb-6 tracking-wide">三张盾牌 · 三大护航者</h2>
          <div class="h-1 w-20 bg-gradient-to-r from-cyan-500 to-accent-400 mx-auto mb-8 rounded-full"></div>
          <p class="text-sm md:text-lg text-slate-400 leading-relaxed"><span class="text-cyan-400 font-semibold">硅谷顶尖技术</span> + <span class="text-blue-400 font-semibold">本土知识库</span> + <span class="text-accent-400 font-semibold">私有化部署</span>，构筑企业智能化转型堡垒。</p>
        </div>
      </div>
                <div class="flex flex-wrap justify-center gap-3 mx-16">
          <div class="flex flex-col items-center gap-3"><h3 class="text-xl font-bold text-white">硅谷顶尖技术团队</h3><p class="text-base text-slate-200">核心成员来自 Google / Meta / OpenAI</p><div class="pillar-card pillar-img-card"><img src="/pillar-silicon.png" class="pillar-bg-img" /><div class="pillar-card-body text-center"><div class="mb-1.5"><span class="text-accent-400 font-bold text-xl">60%+</span> <span class="text-white text-base">算力节省</span></div><div class="mb-1.5"><span class="text-accent-400 font-bold text-xl">多Agent</span> <span class="text-white text-base">协同编排</span></div><div class="mb-1.5"><span class="text-accent-400 font-bold text-xl">全流程</span> <span class="text-white text-base">本地加密</span></div></div></div></div>
          <div class="flex flex-col items-center gap-3"><h3 class="text-xl font-bold text-white">中国本土化3000+知识库</h3><p class="text-base text-slate-200">企明星咨询 100+ 行业专家联袂打造</p><div class="pillar-card pillar-img-card"><img src="/pillar-knowledge.png" class="pillar-bg-img" /><div class="pillar-card-body text-center"><div class="mb-1.5"><span class="text-accent-400 font-bold text-xl">3000+</span> <span class="text-white text-base">行业知识库</span></div><div class="mb-1.5"><span class="text-accent-400 font-bold text-xl">3 级</span> <span class="text-white text-base">智能体架构</span></div><div class="mb-1.5"><span class="text-accent-400 font-bold text-xl">自进化</span> <span class="text-white text-base">Skills</span></div></div></div></div>
          <div class="flex flex-col items-center gap-3"><h3 class="text-xl font-bold text-white">私有化部署交付体系</h3><p class="text-base text-slate-200">数据全程不出企业安全边界</p><div class="pillar-card pillar-img-card"><img src="/pillar-deploy.png" class="pillar-bg-img" /><div class="pillar-card-body text-center"><div class="mb-1.5"><span class="text-accent-400 font-bold text-xl">数据不出</span> <span class="text-white text-base">公司</span></div><div class="mb-1.5"><span class="text-accent-400 font-bold text-xl">当天开通</span> <span class="text-white text-base">即用</span></div><div class="mb-1.5"><span class="text-accent-400 font-bold text-xl">终身陪跑</span> <span class="text-white text-base">专家伴随</span></div></div></div></div>
        </div>
    </section>

    <section class="relative py-36">
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent-500/5 rounded-full blur-[160px]" />

      <div class="max-w-[1280px] mx-auto px-6 lg:px-10 relative z-10">
        <div class="text-center mb-20 reveal">
          <p class="text-h2 text-white mb-6">三层产品体系</p>
          <p class="text-body-lg text-slate-400 max-w-xl mx-auto">从开箱即用到深度定制，总有一款适合你的企业</p>
        </div>

        <div class="grid md:grid-cols-3 gap-6 items-end">
          <div v-for="(item, idx) in [
            { title: '即食', sub: '开箱即用 · 5分钟上手', desc: '标准AI智能体，即选即用，零配置上手', icon: Zap, bgImg: '/tier-l1.png', highlights: ['5分钟完成配置', '标准场景覆盖', '按次/订阅灵活付费'] },
            { title: '预制', sub: '简单配置 · 1-3天上线', desc: '行业方案智能体，简单配置即可适配你的业务', icon: Bot, featured: true, bgImg: '/tier-l2.png', highlights: ['行业专属模板', '低代码自定义', '1-3天快速上线'] },
            { title: '私宴', sub: '深度定制 · 全程陪跑', desc: '完全按你需求量身打造，专属AI员工团队', icon: Shield, bgImg: '/tier-l3.png', highlights: ['专属需求分析', '定制开发交付', '全程陪跑上线'] },
          ]" :key="idx"
            :class="['group glass rounded-2xl p-8 hover:glass-hover transition-all duration-500 hover:-translate-y-1 reveal cursor-pointer relative overflow-hidden',
              item.featured ? 'ring-1 ring-accent-500/30 lg:scale-105 shadow-[0_0_60px_rgba(0,153,255,0.08)] z-10' : '']">
            <img :src="item.bgImg" class="tier-bg-img" />
            <div v-if="item.featured" class="absolute top-4 right-4 px-3 py-1 bg-amber-500/15 text-amber-400 text-[11px] font-semibold rounded-full border border-amber-500/30 z-10 shadow-[0_0_16px_rgba(245,158,11,0.15)]">推荐</div>
            <h3 class="text-2xl font-bold text-white mb-2">{{ item.title }}</h3>
            <p class="text-sm text-accent-400 font-medium mb-4">{{ item.sub }}</p>
            <p class="text-base text-slate-400 leading-relaxed mb-6">{{ item.desc }}</p>
            <ul class="space-y-2">
              <li v-for="(h, j) in item.highlights" :key="j" class="text-base text-slate-300 flex items-start gap-2">
                <Check class="w-4 h-4 text-accent-400 flex-shrink-0 mt-0.5" />{{ h }}
              </li>
            </ul>
        </div>
      </div>
      </div>
    </section><!-- ══════ 热门数字员工 · 组织架构树 ══════ -->
    <section class="relative py-36">
      <div class="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent-500/10 rounded-full blur-[140px]" />
      <div class="max-w-[1000px] mx-auto px-6 lg:px-10 relative z-10">
        <div class="text-center mb-16 reveal">
            <h2 class="text-h2 text-white mb-6">热门数字员工</h2>
            <p class="text-body-lg text-slate-400 max-w-xl mx-auto">AI 团队已就位，即插即用接管核心岗位</p>
          </div>

        <!-- Org Chart -->
        <div class="org-chart reveal">
          <svg class="org-lines" viewBox="0 0 800 100" preserveAspectRatio="none">
            <line x1="400" y1="0" x2="400" y2="30" class="org-line org-line-main" />
            <line x1="400" y1="30" x2="40" y2="30" class="org-line" />
            <line x1="400" y1="30" x2="760" y2="30" class="org-line" />
            <line x1="110" y1="30" x2="110" y2="60" class="org-line org-br-1" />
            <line x1="300" y1="30" x2="300" y2="60" class="org-line org-br-2" />
            <line x1="500" y1="30" x2="500" y2="60" class="org-line org-br-3" />
            <line x1="690" y1="30" x2="690" y2="60" class="org-line org-br-4" />
            <circle cx="400" cy="0" r="4" class="org-dot org-dot-hub" />
            <circle cx="110" cy="60" r="3" class="org-dot" />
            <circle cx="300" cy="60" r="3" class="org-dot" />
            <circle cx="500" cy="60" r="3" class="org-dot" />
            <circle cx="690" cy="60" r="3" class="org-dot" />
          </svg>

          <div class="org-cards">
            <div v-for="(agent, idx) in [
              { name: 'AI 首席客服', badge: '代劳 80% 基础公关 · 24h 在线', save: '月省 ¥8,000+', details: '替代 2-3 名初级客服' },
              { name: 'AI 销售拓客专家', badge: '自动跟进 200+ 线索/天', save: '月省 ¥12,000+', details: '替代 1-2 名销售助理' },
              { name: 'AI 运营总监', badge: '全平台内容矩阵自动产出', save: '月省 ¥15,000+', details: '替代新媒体运营团队' },
              { name: 'AI 财税合规官', badge: '发票风控 · 三张表自动生成', save: '月省 ¥10,000+', details: '替代初级财务岗位' },
            ]" :key="idx"
              class="org-card group">
              <div class="org-card-inner">
                <div class="org-status-dot"></div>
                <h3 class="org-card-name">{{ agent.name }}</h3>
                <p class="org-card-badge">{{ agent.badge }}</p>
                <div class="org-card-hover">
                  <span class="org-save">{{ agent.save }}</span>
                  <span class="org-detail">{{ agent.details }}</span>
                </div>
              </div>
            </div>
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

        <!-- 第一行：硅谷技术代表团 -->
        <div class="mb-16 reveal">
          <h3 class="text-xl font-bold text-accent-400 mb-8 text-center">硅谷技术代表团</h3>
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            <div class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1">
              <img src="/team/Rebecca Ye.png" alt="Rebecca Ye" class="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-2 border-white/10" />
              <h3 class="text-base font-bold text-white mb-1">Rebecca Ye</h3>
              <p class="text-xs font-semibold text-accent-400 mb-3">CEO &amp; 创始人</p>
              <p class="text-xs text-slate-400 leading-relaxed">创始成员@Google Cloud及连续创业者，拥有UBC M.A.Sc与MBA双学位。</p>
            </div>
            <div class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1">
              <img src="/team/Lingkun Chu.png" alt="Lingkun Chu" class="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-2 border-white/10" />
              <h3 class="text-base font-bold text-white mb-1">Lingkun Chu</h3>
              <p class="text-xs font-semibold text-accent-400 mb-3">CTO &amp; 创始人</p>
              <p class="text-xs text-slate-400 leading-relaxed">前Google工程负责人与Ask.com工程副总裁，拥有UCSB计算机科学博士学位。</p>
            </div>
            <div class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1">
              <img src="/team/WeiWang.jpg" alt="Wei Wang" class="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-2 border-white/10" />
              <h3 class="text-base font-bold text-white mb-1">Wei Wang</h3>
              <p class="text-xs font-semibold text-accent-400 mb-3">工程副总裁</p>
              <p class="text-xs text-slate-400 leading-relaxed">曾任EA工程总监9年及Astronomer高级工程总监，拥有Rutgers大学计算机科学博士学位。</p>
            </div>
            <div class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1">
              <img src="/team/Hailing Yu.png" alt="Hailing Yu" class="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-2 border-white/10" />
              <h3 class="text-base font-bold text-white mb-1">Hailing Yu</h3>
              <p class="text-xs font-semibold text-accent-400 mb-3">总经理</p>
              <p class="text-xs text-slate-400 leading-relaxed">前Oracle首席工程师与全球业务战略合作伙伴，拥有UCSB计算机科学博士学位。</p>
            </div>
            <div class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1">
              <img src="/team/Martin Traverso.png" alt="Martin Traverso" class="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-2 border-white/10" />
              <h3 class="text-base font-bold text-white mb-1">Martin Traverso</h3>
              <p class="text-xs font-semibold text-accent-400 mb-3">技术顾问</p>
              <p class="text-xs text-slate-400 leading-relaxed">Starburst Data CTO及Trino软件基金会联合创始人，也是Facebook Presto查询引擎的创建者。</p>
            </div>
          </div>
        </div>

        <!-- 第二行：企明星知识库团队 -->
        <div class="reveal">
          <h3 class="text-xl font-bold text-accent-400 mb-8 text-center">企明星知识库团队</h3>
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            <div class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1">
              <img src="/team/张磊.png" alt="张磊" class="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-2 border-white/10" />
              <h3 class="text-base font-bold text-white mb-1">张磊</h3>
              <p class="text-xs font-semibold text-accent-400 mb-3">企明星咨询创始人</p>
              <p class="text-xs text-slate-400 leading-relaxed">拥有20年企业战略咨询经验，深耕战略定位与盈利模式设计，主导超120个企业增长项目，平均助力客户实现营收翻倍。</p>
            </div>
            <div class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1">
              <img src="/team/李曼.png" alt="李曼" class="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-2 border-white/10" />
              <h3 class="text-base font-bold text-white mb-1">李曼</h3>
              <p class="text-xs font-semibold text-accent-400 mb-3">企明星咨询联合创始人</p>
              <p class="text-xs text-slate-400 leading-relaxed">工信部认证优秀管理咨询专家，精通品牌定位与新媒体矩阵运营，深谙消费者心智，成功打造出多个细分赛道头部品牌。</p>
            </div>
            <div class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1">
              <img src="/team/刘一白.jpg" alt="刘一白" class="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-2 border-white/10" />
              <h3 class="text-base font-bold text-white mb-1">刘一白</h3>
              <p class="text-xs font-semibold text-accent-400 mb-3">企明星咨询联合创始人</p>
              <p class="text-xs text-slate-400 leading-relaxed">具备18年财务战略与盈利设计经验，被誉为"利润架构师"，擅长通过盈利模式创新与成本重构，曾助力制造企业净利润率从8%提升至22%。</p>
            </div>
            <div class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1">
              <img src="/team/吴子方.png" alt="吴子方" class="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-2 border-white/10" />
              <h3 class="text-base font-bold text-white mb-1">吴子方</h3>
              <p class="text-xs font-semibold text-accent-400 mb-3">组织系统首席专家</p>
              <p class="text-xs text-slate-400 leading-relaxed">专注于战略导向的组织架构设计及BPR流程再造，曾深度参与华为IPD与LTC等核心流程变革，致力于为企业打造自适应进化的组织操作系统。</p>
            </div>
            <div class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1">
              <img src="/team/王 哲.png" alt="王哲" class="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-2 border-white/10" />
              <h3 class="text-base font-bold text-white mb-1">王哲</h3>
              <p class="text-xs font-semibold text-accent-400 mb-3">组织变革专家</p>
              <p class="text-xs text-slate-400 leading-relaxed">国际注册管理咨询师（CMC），核心专注薪酬绩效与股权激励体系设计，秉持"人效决定增长"理念，帮助众多企业搭建高战斗力团队。</p>
            </div>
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

    </div><!-- /particle-bg-wrapper -->

  </div>
</template>

<style>
.splash-fade-leave-active { transition: opacity 0.4s ease-out; }
.splash-fade-leave-to { opacity: 0; }

/* 粒子 Canvas 背景 */
.particle-canvas {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.particle-bg-wrapper > section {
  position: relative;
  z-index: 1;
}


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

/* 三大护航保障 */
.pillar-card {
  width: 300px;
  overflow: hidden;
  position: relative;
  background: rgba(255,255,255,0.015);
  border: 1px solid rgba(255,255,255,0.04);
  border-radius: 20px;
  padding: 32px 28px 36px;
  transition: all 0.5s ease;
  text-align: center;
}
.pillar-bg-img {
  position: absolute; inset: 0; width: 100%; height: 100%;
  object-fit: cover; opacity: 0.6; z-index: 0;
  mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 35%, rgba(0,0,0,0.2) 80%, rgba(0,0,0,0) 100%);
  -webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 35%, rgba(0,0,0,0.2) 80%, rgba(0,0,0,0) 100%);
}
.pillar-img-card { padding: 0; min-height: 480px; height: 480px; }
.pillar-card-body { position: relative; z-index: 1; padding: 334px 28px 36px; }
.pillar-card:hover {
  transform: translateY(-4px);
  border-color: rgba(0,153,255,0.35);
  box-shadow: 0 0 40px rgba(0,153,255,0.08);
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
  background: rgba(0,153,255,0.1);
  border: 1px solid rgba(0,153,255,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #0099FF;
}
.tier-bg-img {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  object-fit: cover;
  object-position: center 16px;
  opacity: 0.75;
  z-index: 0;
  mask-image: linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%);
  -webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%);
}

/* ══════ 热门数字员工 · 组织架构树 ══════ */
.org-chart { position: relative; width: 100%; }
.org-lines { width: 100%; height: 100px; margin-bottom: 24px; overflow: visible; }
.org-cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.org-line { stroke: rgba(0,240,255,0.3); stroke-width: 1.5; transition: all 0.5s ease; }
.org-line-main { stroke: rgba(0,240,255,0.45); stroke-width: 2; }
.org-dot { fill: rgba(0,240,255,0.5); transition: all 0.5s ease; }
.org-dot-hub { fill: #00F0FF; filter: drop-shadow(0 0 8px #00F0FF); }
.org-chart.active .org-line { stroke: rgba(0,240,255,0.55); stroke-width: 1.5; }
.org-chart.active .org-dot { fill: rgba(0,240,255,0.7); filter: drop-shadow(0 0 4px #00F0FF); }
.org-chart.active .org-dot-hub { fill: #fff; filter: drop-shadow(0 0 12px #00F0FF); }
.org-chart.active .org-line-main { stroke: rgba(0,240,255,0.65); stroke-width: 2; }
.org-card { position: relative; cursor: pointer; }
.org-card-inner {
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 16px; padding: 24px 16px; text-align: center;
  transition: all 0.6s ease; background: rgba(255,255,255,0.025);
}
.org-card.active .org-card-inner {
  border-color: rgba(0,240,255,0.45);
  box-shadow: 0 0 30px rgba(0,240,255,0.1), inset 0 0 20px rgba(0,240,255,0.03);
}
.org-status-dot {
  width: 10px; height: 10px; border-radius: 50%; background: #64748B;
  margin: 0 auto 12px; transition: all 0.6s ease;
  box-shadow: 0 0 6px rgba(100,116,139,0.3);
}
.org-card.active .org-status-dot {
  background: #00F0FF; box-shadow: 0 0 14px #00F0FF;
  animation: blink 2s ease-in-out infinite;
}
.org-card-name { font-size: 16px; font-weight: 700; color: #E2E8F0; margin-bottom: 8px; transition: color 0.6s ease; }
.org-card.active .org-card-name { color: #00F0FF; }
.org-card-badge { font-size: 12px; color: #94A3B8; line-height: 1.5; transition: color 0.6s ease; }
.org-card.active .org-card-badge { color: #CBD5E1; }
.org-card-hover { margin-top: 12px; padding-top: 12px; border-top: 1px solid rgba(255,255,255,0.08); opacity: 0; max-height: 0; overflow: hidden; transition: all 0.5s ease; }
.org-card.active .org-card-hover { opacity: 1; max-height: 60px; }
.org-save { display: block; font-size: 14px; font-weight: 700; color: #F59E0B; margin-bottom: 4px; }
.org-detail { display: block; font-size: 11px; color: #94A3B8; }

@media (max-width: 768px) {
  .org-cards { grid-template-columns: repeat(2, 1fr); }
}
</style>
