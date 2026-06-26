<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, Check, Coins, Sparkles, Shield, Award, Landmark, Eye, BarChart3 } from 'lucide-vue-next'
import axios from '@/utils/axios'

const router = useRouter()
function goTo(path: string) { router.push(path); window.scrollTo({ top: 0, behavior: 'smooth' }) }

// 校验工具
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^1[3-9]\d{9}$/
const formErrors = ref<Record<string, string>>({})

function validateForm(): boolean {
  const errs: Record<string, string> = {}
  if (!formData.value.name.trim()) errs.name = '请填写姓名'
  if (!formData.value.phone.trim()) errs.phone = '请填写手机号'
  else if (!PHONE_RE.test(formData.value.phone.trim())) errs.phone = '手机号格式不正确'
  if (formData.value.email && !EMAIL_RE.test(formData.value.email.trim())) errs.email = '邮箱格式不正确'
  formErrors.value = errs
  return Object.keys(errs).length === 0
}

let observer: IntersectionObserver | null = null
const cardCleanups: (() => void)[] = []
onMounted(() => {
  // 核心滚动可见性监听
  observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer?.unobserve(e.target) } })
  }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' })
  document.querySelectorAll('.reveal').forEach(el => observer!.observe(el))

  // 卡片鼠标跟随聚光灯效果 (安全防冲突写法)
  document.querySelectorAll('.partner-type-card, .advantage-wide-card').forEach(card => {
    let rafPending = false
    const onMove = (e: MouseEvent) => {
      if (rafPending) return
      rafPending = true
      requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        ;(card as HTMLElement).style.setProperty('--x', `${x}px`)
        ;(card as HTMLElement).style.setProperty('--y', `${y}px`)
        rafPending = false
      })
    }
    ;(card as HTMLElement).addEventListener('mousemove', onMove)
    cardCleanups.push(() => (card as HTMLElement).removeEventListener('mousemove', onMove))
  })
})
onUnmounted(() => {
  observer?.disconnect()
  cardCleanups.forEach(cleanup => cleanup())
})

function iconBg(c: string) {
  // 已确认模板中未引用此函数，保留以备后续使用
  return c === 'amber' ? 'bg-amber-500/10 text-amber-400' : c === 'emerald' ? 'bg-emerald-500/10 text-emerald-400' : c === 'purple' ? 'bg-purple-500/10 text-purple-400' : 'bg-cyan-500/10 text-cyan-400'
}

// 初始化所有要求的合伙人字段 (姓名、手机、邮箱、公司、城市、意向、补充说明)
const formData = ref({ 
  name: '', 
  phone: '', 
  email: '',      
  company: '',    
  city: '',       
  type: 'L2',     
  message: ''     
})

const submitStatus = ref<'idle' | 'loading' | 'success' | 'error'>('idle')

async function submitForm() {
  if (!validateForm()) return
  submitStatus.value = 'loading'
  try {
    await axios.post('/partners/apply', formData.value)
    submitStatus.value = 'success'
    formErrors.value = {}
    setTimeout(() => { submitStatus.value = 'idle' }, 10000)
  } catch {
    submitStatus.value = 'error'
  }
}
</script>

<template>
  <div class="bg-[#030712] min-h-screen text-slate-300 overflow-x-hidden font-sans antialiased">
    
    <!-- ══════ Section 1: Hero 头图 ══════ -->
    <section class="partner-hero-container">
      <img src="/partner-hero.png" alt="" class="partner-hero-img" />
      <div class="partner-hero-overlay"></div>
      <div class="hero-grid-bg"></div>
      <div class="partner-hero-glow"></div>

      <div class="partner-hero-content">
        <div class="partner-badge reveal">Partner Plan · 合伙人计划</div>
        <h1 class="partner-title reveal">
          抢占<span class="gold-gradient-text">窗口期</span>，做 <span class="cyan-gradient-text">AI 卖铲人</span>
        </h1>
        <div class="partner-subtitle reveal">
          <span>共创 AI 商业新版图</span>
          <span class="sub-divider">//</span>
          <span>入局算力分润新生意</span>
        </div>
        <div class="partner-action-cta reveal">
          <a href="#apply-form" class="cta-glow-btn">
            <span>立即抢占合伙名额</span>
            <ArrowRight class="w-4 h-4" />
          </a>
        </div>
      </div>

      <!-- 右下角悬浮二维码组件 -->
      <div class="partner-qr-floating reveal">
        <div class="qr-pulse-line"></div>
        <div class="qr-border-corner border-tl"></div>
        <div class="qr-border-corner border-tr"></div>
        <div class="qr-border-corner border-bl"></div>
        <div class="qr-border-corner border-br"></div>
        <div class="partner-qr-box">
          <img src="/team/张磊.png" alt="招募二维码" class="opacity-40" />
        </div>
        <p>扫码锁定席位</p>
      </div>
    </section>

    <!-- ══════ Section 2: 四大优势 (现代全宽大数字线框流) ══════ -->
    <section class="py-32 border-t border-white/[0.02]">
      <div class="max-w-[1240px] mx-auto px-6 lg:px-10">
        <div class="text-center mb-20 reveal">
          <span class="inline-block px-3 py-1 bg-cyan-500/10 text-cyan-400 text-xs font-semibold rounded-full mb-4 tracking-wider">WHY PARTNER</span>
          <h2 class="text-4xl font-bold text-white mb-4">为什么选择与企同行？</h2>
          <p class="text-slate-500 text-sm">打破传统代理红海，用技术矩阵与顶尖回馈重塑商业版图</p>
        </div>

        <div class="advantage-wide-grid">
          <div v-for="(b, idx) in [
            { num: '01', title: '高比例分成', desc: '最高 90% 的顶级销售分成体系，提供远超行业平均水准的丰厚回馈，让每一份商业落地实至名归。', icon: Coins, stroke: '#F59E0B' },
            { num: '02', title: '产品矩阵丰富', desc: '内置 50+ 饱经商战锤炼的深度智能体产品，全面覆盖 6 大核心高频应用生意场景。', icon: Sparkles, stroke: '#00F0FF' },
            { num: '03', title: '技术支持全面', desc: '硅谷顶尖技术后盾加持，专业研发级导师团队提供 7x24 小时全生命周期的全天候响应。', icon: Shield, stroke: '#00FFA3' },
            { num: '04', title: '品牌背书强大', desc: '沉淀 3000+ 本土化真实商业实战案例，企飞智能等三方头部机构强强联合，名正言顺开拓市场。', icon: Award, stroke: '#A855F7' },
          ]" :key="idx" class="advantage-wide-card reveal">
            <div class="card-num-back">{{ b.num }}</div>
            <div class="card-left-header">
              <div class="icon-box-minimal" :style="{ color: b.stroke }">
                <component :is="b.icon" class="w-6 h-6" />
              </div>
              <h3 class="text-xl font-bold text-white">{{ b.title }}</h3>
            </div>
            <p class="card-right-desc">{{ b.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ Section 3: 三种模式 (C位聚焦落差网格) ══════ -->
    <section class="partner-types-section border-t border-white/[0.02]">
      <div class="types-container">
        <div class="types-header reveal">
          <span class="types-sub-badge">Partner Ecosystem</span>
          <h2>三种合作模式，总有一款适合您</h2>
        </div>

        <div class="types-cards-flex reveal">
          <!-- L1: 区域合伙人 -->
          <div class="partner-type-card side-card tech-theme">
            <div class="card-glow"></div>
            <div class="type-content">
              <div class="type-level">LEVEL 01</div>
              <h3>区域合伙人</h3>
              <p class="type-slogan">抢占城市首发 · 独享区域保护</p>
              <div class="type-line"></div>
              <p class="type-detail">面向具备本地强推力、拥有本地化团队的企业或个人。独享整个城市的资源倾斜、商务包干落地保护与城市首发红利。</p>
              <div class="mt-auto w-full pt-6 border-t border-white/[0.04]">
                <div class="text-xs text-slate-500 mb-1">合作门槛 // 销售分成</div>
                <div class="text-lg font-bold text-cyan-400">¥30,000 起 // 70% 分成</div>
              </div>
            </div>
          </div>

          <!-- L2: 行业合伙人 (C位核心推荐) -->
          <div class="partner-type-card center-highlight-card gold-theme">
            <div class="border-beam-gold"></div>
            <div class="type-content">
              <div class="type-level highlight-level">RECOMMEND // 热门推荐</div>
              <h3>行业合伙人</h3>
              <p class="type-slogan highlight-slogan">深度行业整合 · 做垂直生态王者</p>
              <div class="type-line highlight-line"></div>
              <p class="type-detail highlight-detail">面向深耕垂直赛道（如零售、大健康、智能制造、品牌连锁等）的行业老老炮。深度整合行业 Know-How，定制专属行业智能体，赋能垂直客群。</p>
              <div class="mt-auto w-full pt-6 border-t border-white/[0.04]">
                <div class="text-xs text-slate-500 mb-1">合作门槛 // 销售分成</div>
                <div class="text-2xl font-bold text-amber-500">¥100,000 起 // 80% 分成</div>
              </div>
            </div>
          </div>

          <!-- L3: 企业合伙人 -->
          <div class="partner-type-card side-card tech-theme">
            <div class="card-glow"></div>
            <div class="type-content">
              <div class="type-level">LEVEL 03</div>
              <h3>企业合伙人</h3>
              <p class="type-slogan">项目AI化改造 · 全周期保姆式陪跑</p>
              <div class="type-line"></div>
              <p class="type-detail">面向手头有明确 B 端企业落地项目、全国高校客群或特定战略级渠道资源的深度合作方。提供一站式联合研发与董事会级资源对接。</p>
              <div class="mt-auto w-full pt-6 border-t border-white/[0.04]">
                <div class="text-xs text-slate-500 mb-1">合作门槛 // 销售分成</div>
                <div class="text-lg font-bold text-cyan-400">面议 // 最高 90% 分成</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ Section 4: 合伙人要求 (等轴卡片墙 + 认知反差金句) ══════ -->
    <section class="partner-req-section border-t border-white/[0.02]">
      <div class="max-w-[1240px] mx-auto px-6 lg:px-10">
        <div class="text-center mb-16 reveal">
          <span class="inline-block px-3 py-1 bg-amber-500/10 text-amber-400 text-xs font-semibold rounded-full mb-4 tracking-widest">QUALIFICATION PROFILE</span>
          <h2 class="text-3xl md:text-4xl font-bold text-white mb-6">合伙人资格画像：懂行业、懂企业、有资源</h2>
          
          <!-- 一要一不要高亮 Banner -->
          <div class="quote-contrast-banner">
            <span class="text-slate-500">一要一不要：</span>
            <span class="text-slate-400 line-through mr-3">不要懂代码的极客</span>
            <span class="text-cyan-400 font-bold font-mono tracking-wide bg-cyan-500/5 px-3 py-1.5 rounded border border-cyan-500/20 shadow-[0_0_20px_rgba(0,240,255,0.1)]">只要懂商业的生意人</span>
          </div>
        </div>

        <div class="isometric-requirement-grid">
          <div v-for="(req, idx) in [
            { num: '01', title: '深耕本地/行业', tag: 'Deepen local development', sub: '拥有本地/本行业B端资源', desc: '你是企服行业老兵、商协会会长、代账公司老板或拥有成熟的销售团队。手里掌握着大量中小企业老板的微信，能够快速触达并建立信任。', icon: Landmark, color: '#00F0FF' },
            { num: '02', title: '商业思维', tag: 'Business thinking', sub: '懂老板的真实痛点', desc: '不需要懂复杂的 AI 底层逻辑，但必须懂企业的业务流。能用大白话跟老板讲清楚“80分实习生”能帮他省多少钱、赚多少钱，直击商业本质。', icon: Eye, color: '#F59E0B' },
            { num: '03', title: '长期主义', tag: 'Long-termism', sub: '做引领者也做同行者', desc: '这是一门20年的厚雪坡生意，企业的AI化改造不是风口热点，而是一个黄金时代。抢占先机只是开端，终身陪跑才是终局。', icon: BarChart3, color: '#00FFA3' }
          ]" :key="idx" class="iso-req-card reveal active">
            <!-- 3D等轴测图标底座 -->
            <div class="iso-icon-platform">
              <div class="iso-base-plate"></div>
              <component :is="req.icon" class="iso-3d-icon" :style="{ color: req.color }" />
            </div>
            
            <div class="iso-card-head">
              <div class="iso-big-number">{{ req.num }}</div>
              <div>
                <h3 class="text-xl font-bold text-white tracking-wide">{{ req.title }}</h3>
                <span class="iso-english-tag">{{ req.tag }}</span>
              </div>
            </div>
            
            <div class="iso-sub-badge" :style="{ color: req.color, borderColor: req.color + '33', background: req.color + '0a' }">
              {{ req.sub }}
            </div>
            
            <p class="iso-card-body-text">{{ req.desc }}</p>
            <div class="iso-arrow-corner">→</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ Section 5: 收益预估 (修复专属 z-index，防GPU硬件层模糊污染) ══════ -->
    <section class="income-prediction-section border-t border-white/[0.02]">
      <div class="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-amber-500/5 to-purple-500/5 pointer-events-none" />
      <div class="max-w-[1240px] mx-auto px-6 relative z-10">
        <div class="text-center mb-16 reveal">
          <span class="inline-block px-3 py-1 bg-white/[0.04] text-cyan-400 text-xs font-medium rounded-full mb-4">收益预估</span>
          <h2 class="text-3xl font-bold text-white mb-4">您的收益潜力有多大？</h2>
        </div>
        <div class="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div v-for="(r, idx) in [
            { label: '保守估计', range: '¥30-100万', desc: '第一年基础业务模型闭环与客群积累期' },
            { label: '稳健发展', range: '¥100-300万', desc: '稳定复购复开生态群 + 持续算力分润' },
            { label: '爆发增长', range: '¥300万+', desc: '深度产业链定制改造 + 区域矩阵扩张' },
          ]" :key="idx" class="bg-white/[0.01] border border-white/[0.04] rounded-2xl p-8 text-center hover:bg-white/[0.03] transition-all duration-500 reveal">
            <div class="text-xs font-semibold text-cyan-400 mb-3 tracking-wider">{{ r.label }}</div>
            <div class="text-3xl font-bold text-white mb-3 font-mono">{{ r.range }}</div>
            <div class="text-xs text-slate-500 leading-relaxed">{{ r.desc }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ Section 6: 申请表单 (已全量补齐所需关键字段) ══════ -->
    <section id="apply-form" class="py-24 border-t border-white/[0.02]">
      <div class="max-w-2xl mx-auto px-6">
        <div class="text-center mb-12 reveal">
          <span class="inline-block px-3 py-1 bg-emerald-500/10 text-emerald-300 text-xs font-medium rounded-full mb-4">立即行动</span>
          <h2 class="text-3xl font-bold text-white mb-4">申请成为合伙人</h2>
          <p class="text-slate-400">填写以下信息，我们的生态合作顾问将在 24 小时内与您取得联系</p>
        </div>
        <div class="bg-white/[0.01] border border-white/[0.05] rounded-2xl p-8 md:p-10">
          <div v-if="submitStatus === 'success'" class="text-center py-12">
            <div class="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check class="w-8 h-8 text-emerald-400" />
            </div>
            <h3 class="text-xl font-bold text-white mb-2">申请已成功提交！</h3>
            <p class="text-sm text-slate-500">席位名额已锁定，专属生态合作顾问正在接入中。</p>
          </div>

          <div v-else-if="submitStatus === 'error'" class="text-center py-12">
            <div class="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <span class="text-2xl">!</span>
            </div>
            <h3 class="text-xl font-bold text-white mb-2">提交失败</h3>
            <p class="text-sm text-slate-500 mb-6">请检查网络后重试，或直接联系生态顾问</p>
            <button @click="submitStatus = 'idle'"
              class="px-6 py-2 text-sm text-cyan-400 border border-cyan-500/30 rounded-full hover:bg-cyan-500/10 transition-all">
              返回修改
            </button>
          </div>

          <form v-else class="grid md:grid-cols-2 gap-5" @submit.prevent="submitForm">
            <!-- 1. 姓名 (必填) -->
            <div>
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">姓名 <span class="text-amber-400">*</span></label>
              <input v-model="formData.name" type="text" placeholder="请输入您的姓名"
                :class="['w-full px-4 py-3 border rounded-xl text-white text-sm outline-none focus:border-cyan-500/40 placeholder:text-slate-700 transition-all duration-300',
                  formErrors.name ? 'bg-red-500/5 border-red-500/40' : 'bg-white/[0.02] border-white/[0.06]']" required />
              <p v-if="formErrors.name" class="mt-1 text-xs text-red-400">{{ formErrors.name }}</p>
            </div>

            <!-- 2. 手机 (必填) -->
            <div>
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">手机 <span class="text-amber-400">*</span></label>
              <input v-model="formData.phone" type="tel" placeholder="请输入您的手机号"
                :class="['w-full px-4 py-3 border rounded-xl text-white text-sm outline-none focus:border-cyan-500/40 placeholder:text-slate-700 transition-all duration-300',
                  formErrors.phone ? 'bg-red-500/5 border-red-500/40' : 'bg-white/[0.02] border-white/[0.06]']" required />
              <p v-if="formErrors.phone" class="mt-1 text-xs text-red-400">{{ formErrors.phone }}</p>
            </div>

            <!-- 3. 电子邮箱 (非必填) -->
            <div>
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">电子邮箱</label>
              <input v-model="formData.email" type="email" placeholder="请输入您的电子邮箱"
                :class="['w-full px-4 py-3 border rounded-xl text-white text-sm outline-none focus:border-cyan-500/40 placeholder:text-slate-700 transition-all duration-300',
                  formErrors.email ? 'bg-red-500/5 border-red-500/40' : 'bg-white/[0.02] border-white/[0.06]']" />
              <p v-if="formErrors.email" class="mt-1 text-xs text-red-400">{{ formErrors.email }}</p>
            </div>

            <!-- 4. 公司名称 (非必填) -->
            <div>
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">公司名称</label>
              <input v-model="formData.company" type="text" placeholder="请输入您的企业/公司全称"
                class="w-full px-4 py-3 bg-white/[0.02] border border-white/[0.06] rounded-xl text-white text-sm outline-none focus:border-cyan-500/40 placeholder:text-slate-700 transition-all duration-300" />
            </div>

            <!-- 5. 所在城市 (非必填) -->
            <div class="md:col-span-2">
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">所在城市</label>
              <input v-model="formData.city" type="text" placeholder="请输入您计划拓展的业务主要城市"
                class="w-full px-4 py-3 bg-white/[0.02] border border-white/[0.06] rounded-xl text-white text-sm outline-none focus:border-cyan-500/40 placeholder:text-slate-700 transition-all duration-300" />
            </div>

            <!-- 6. 合作意向 (非必填) -->
            <div class="md:col-span-2">
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">意向合作类型</label>
              <select v-model="formData.type"
                class="w-full px-4 py-3 bg-white/[0.02] border border-white/[0.06] rounded-xl text-white text-sm outline-none focus:border-cyan-500/40 transition-all duration-300 [&>option]:text-white [&>option]:bg-slate-900">
                <option value="L1">L1 区域合伙人 (城市保护代理)</option>
                <option value="L2">L2 行业合伙人 (垂直赛道王者)</option>
                <option value="L3">L3 企业合伙人 (战略联合研发)</option>
              </select>
            </div>

            <!-- 7. 补充说明 (非必填) -->
            <div class="md:col-span-2">
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">补充说明 / 资源介绍</label>
              <textarea v-model="formData.message" rows="3" placeholder="请简要介绍您的商业背景、手头资源或特定合作诉求..."
                class="w-full px-4 py-3 bg-white/[0.02] border border-white/[0.06] rounded-xl text-white placeholder:text-slate-700 text-sm outline-none focus:border-cyan-500/40 resize-none transition-all duration-300"></textarea>
            </div>

            <!-- 提交按钮 -->
            <div class="md:col-span-2">
              <button type="submit"
                :disabled="submitStatus === 'loading'"
                class="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-600 font-bold text-[#020617] text-[16px] rounded-full transition-all duration-500 hover:opacity-95 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex items-center justify-center gap-2">
                <span v-if="submitStatus === 'loading'">提交中...</span>
                <span v-else>提交申请并锁定席位</span>
                <ArrowRight class="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ══════ 核心可见性控制 ══════ */
.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.8s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* ══════ Section 1: Hero ══════ */
.partner-hero-container {
  position: relative; width: 100%; height: 85vh; background-color: #030712;
  display: flex; justify-content: center; align-items: center; overflow: hidden;
}
.partner-hero-img {
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 0;
}
.partner-hero-overlay {
  position: absolute; inset: 0;
  background: rgba(3,7,18,0.1);
  z-index: 1;
}
.hero-grid-bg {
  position: absolute; inset: 0;
  background-image: linear-gradient(rgba(0,240,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.02) 1px, transparent 1px);
  background-size: 60px 60px; transform: perspective(400px) rotateX(60deg) translateY(-40px);
  mask-image: linear-gradient(to bottom, transparent, #000 70%); -webkit-mask-image: linear-gradient(to bottom, transparent, #000 70%);
  z-index: 2;
}
.partner-hero-glow {
  position: absolute; width: 1000px; height: 1000px;
  background: radial-gradient(circle, rgba(245, 158, 11, 0.04) 0%, rgba(0, 240, 255, 0.03) 40%, transparent 75%);
  top: 50%; left: 50%; transform: translate(-50%, -50%); pointer-events: none;
  z-index: 2;
}
.partner-hero-content { text-align: center; z-index: 10; max-width: 1200px; padding: 0 24px; }
.partner-badge {
  display: inline-block; padding: 6px 16px; font-size: 12px; color: #F59E0B; text-transform: uppercase; letter-spacing: 3px;
  background: rgba(245, 158, 11, 0.04); border: 1px solid rgba(245, 158, 11, 0.2); border-radius: 100px; margin-bottom: 32px;
}
.partner-title { font-size: 52px; font-weight: 800; color: #FFFFFF; line-height: 1.3; margin-bottom: 24px; }
.gold-gradient-text { background: linear-gradient(90deg, #F59E0B 0%, #D97706 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
.cyan-gradient-text { background: linear-gradient(90deg, #00F0FF 0%, #00FFA3 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
.partner-subtitle { display: flex; align-items: center; justify-content: center; gap: 20px; font-size: 18px; color: #CBD5E1; }
.sub-divider { color: #F59E0B; font-weight: 600; opacity: 0.5; }
.partner-action-cta { margin-top: 40px; }
.cta-glow-btn {
  display: inline-flex; align-items: center; gap: 8px; padding: 14px 38px; font-size: 16px; font-weight: 700; color: #020617;
  background: linear-gradient(90deg, #00F0FF, #00FFA3); border-radius: 100px; box-shadow: 0 4px 20px rgba(0, 240, 255, 0.3); transition: all 0.3s ease; text-decoration: none;
}
.cta-glow-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 24px rgba(0, 240, 255, 0.5); }

.partner-qr-floating {
  position: absolute; bottom: 40px; right: 40px; z-index: 20; overflow: hidden; padding: 16px; border-radius: 12px;
  background: rgba(15, 23, 42, 0.6); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(0, 240, 255, 0.08); display: flex; flex-direction: column; align-items: center; gap: 10px; transition: all 0.3s;
}
.partner-qr-floating:hover { border-color: rgba(0, 240, 255, 0.25); transform: translateY(-4px); box-shadow: 0 8px 30px rgba(0, 240, 255, 0.1); }
.qr-pulse-line { position: absolute; top: 0; left: 0; width: 100%; height: 2px; background: linear-gradient(90deg, transparent, #F59E0B, transparent); animation: scanDown 3.5s ease-in-out infinite; }
@keyframes scanDown { 0% { top: 0; opacity: 0; } 50% { opacity: 1; } 100% { top: 100%; opacity: 0; } }
.qr-border-corner { position: absolute; width: 10px; height: 10px; border-color: rgba(245, 158, 11, 0.4); border-style: solid; }
.border-tl { top: 6px; left: 6px; border-width: 1.5px 0 0 1.5px; }
.border-tr { top: 6px; right: 6px; border-width: 1.5px 1.5px 0 0; }
.border-bl { bottom: 6px; left: 6px; border-width: 0 0 1.5px 1.5px; }
.border-br { bottom: 6px; right: 6px; border-width: 0 1.5px 1.5px 0; }
.partner-qr-box { width: 90px; height: 90px; background: #FFF; padding: 4px; border-radius: 6px; }
.partner-qr-box img { width: 100%; height: 100%; object-fit: cover; }
.partner-qr-floating p { font-size: 11px; color: #64748B; margin: 0; text-align: center; }

/* ══════ Section 2: 四大优势 (全新2x2通透全宽大数字布局) ══════ */
.advantage-wide-grid {
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; max-width: 1140px; margin: 0 auto;
}
.advantage-wide-card {
  position: relative; background: rgba(255, 255, 255, 0.01); border: 1px solid rgba(255, 255, 255, 0.04);
  border-radius: 20px; padding: 36px 40px; display: flex; flex-direction: column; justify-content: center;
  overflow: hidden; min-height: 180px; transition: all 0.4s ease;
}
.advantage-wide-card:hover {
  background: rgba(255, 255, 255, 0.02); border-color: rgba(255, 255, 255, 0.1); transform: translateY(-4px);
}
.card-num-back {
  position: absolute; right: 20px; bottom: -10px; font-size: 90px; font-weight: 900;
  font-family: 'Arial Black', 'Impact', sans-serif; color: rgba(255, 255, 255, 0.02); pointer-events: none; transition: all 0.4s ease;
}
.advantage-wide-card:hover .card-num-back {
  color: rgba(0, 240, 255, 0.04); transform: scale(1.05) translateY(-5px);
}
.card-left-header {
  display: flex; align-items: center; gap: 16px; margin-bottom: 16px; position: relative; z-index: 2;
}
.icon-box-minimal {
  width: 44px; height: 44px; background: rgba(255, 255, 255, 0.02); border-radius: 12px;
  display: flex; align-items: center; justify-content: center; border: 1px solid rgba(255,255,255,0.04);
}
.card-right-desc {
  font-size: 14px; color: #64748B; line-height: 1.6; text-align: left; max-width: 85%; position: relative; z-index: 2;
}
.advantage-wide-card:hover .card-right-desc { color: #CBD5E1; }

.advantage-wide-card::before {
  content: ""; position: absolute; inset: 0; z-index: 1; pointer-events: none; opacity: 0; transition: opacity 0.3s ease;
  background: radial-gradient(circle 200px at var(--x, 50%) var(--y, 50%), rgba(255,255,255,0.03) 0%, transparent 70%);
}
.advantage-wide-card:hover::before { opacity: 1; }

/* ══════ Section 3: 合作模式阶梯落差 ══════ */
.partner-types-section { width: 100%; padding: 120px 0; background-color: #030712; }
.types-container { max-width: 1240px; margin: 0 auto; padding: 0 24px; }
.types-header { text-align: center; margin-bottom: 80px; }
.types-sub-badge { font-size: 12px; color: #00FFA3; letter-spacing: 3px; text-transform: uppercase; display: inline-block; margin-bottom: 16px; font-weight: 600; }
.types-header h2 { font-size: 36px; font-weight: 700; color: #FFFFFF; }
.types-cards-flex { display: flex; gap: 28px; justify-content: center; align-items: center; width: 100%; }
.partner-type-card { position: relative; background: rgba(255, 255, 255, 0.01); border: 1px solid rgba(255, 255, 255, 0.04); border-radius: 24px; overflow: hidden; transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1); }
.side-card { width: 360px; height: 380px; opacity: 0.75; }
.side-card:hover { opacity: 1; transform: translateY(-4px); border-color: rgba(0, 240, 255, 0.3); }
.center-highlight-card { width: 390px; height: 425px; background: rgba(10, 24, 48, 0.4); border: 1px solid rgba(245, 158, 11, 0.25); z-index: 5; }
.center-highlight-card:hover { transform: translateY(-8px); border-color: #F59E0B; box-shadow: 0 20px 50px rgba(245, 158, 11, 0.15); }
.type-content { padding: 40px 32px; display: flex; flex-direction: column; align-items: flex-start; text-align: left; height: 100%; }
.type-level { font-size: 11px; color: #475569; letter-spacing: 1.5px; margin-bottom: 16px; }
.highlight-level { color: #F59E0B; font-weight: 600; }
.type-content h3 { font-size: 24px; font-weight: 700; color: #FFFFFF; margin-bottom: 8px; }
.type-slogan { font-size: 14px; color: #00F0FF; margin-bottom: 16px; }
.highlight-slogan { color: #F59E0B; }
.type-line { width: 32px; height: 2px; background: #00F0FF; margin-bottom: 20px; }
.highlight-line { background: #F59E0B; width: 48px; }
.type-detail { font-size: 13px; color: #64748B; line-height: 1.6; }
.border-beam-gold {
  position: absolute; inset: -1px; border-radius: 24px; pointer-events: none; z-index: 1;
  background: conic-gradient(from 0deg, transparent 0%, transparent 40%, #F59E0B 50%, transparent 60%, transparent 100%);
  animation: glow-spin 4s linear infinite; opacity: 0.3;
}
.partner-type-card::before {
  content: ""; position: absolute; inset: 0; z-index: 0; border-radius: 24px; pointer-events: none; opacity: 0; transition: opacity 0.3s ease;
  background: radial-gradient(circle 240px at var(--x, 50%) var(--y, 50%), rgba(0,240,255,0.1) 0%, transparent 70%);
}
.partner-type-card:hover::before { opacity: 1; }

/* ══════ Section 4: 合伙人要求 (高还原 3D 等轴测卡片墙) ══════ */
.partner-req-section {
  width: 100%; padding: 120px 0; background-color: #020617; position: relative;
}
.quote-contrast-banner {
  display: inline-flex; align-items: center; justify-content: center; font-size: 15px; margin-top: 8px;
}
.isometric-requirement-grid {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; max-width: 1180px; margin: 60px auto 0;
}
.iso-req-card {
  position: relative; background: #090e1a; border: 1px solid rgba(255, 255, 255, 0.04);
  border-radius: 20px; padding: 40px 32px 36px; text-align: left;
  transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
}
.iso-req-card:hover, .iso-req-card.active {
  background: #0f172a; border-color: rgba(255, 255, 255, 0.08); transform: translateY(-8px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
}
.iso-icon-platform {
  position: relative; width: 64px; height: 64px; margin-bottom: 28px;
  display: flex; align-items: center; justify-content: center;
}
.iso-base-plate {
  position: absolute; width: 48px; height: 24px; background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08); transform: rotateX(60deg) rotateZ(45deg);
  bottom: 4px; transition: all 0.4s ease;
}
.iso-req-card:hover .iso-base-plate, .iso-req-card.active .iso-base-plate {
  background: rgba(0, 240, 255, 0.05); border-color: rgba(0, 240, 255, 0.3);
  transform: rotateX(60deg) rotateZ(45deg) scale(1.1);
}
.iso-3d-icon {
  position: relative; z-index: 2; width: 28px; height: 28px;
  filter: drop-shadow(0 4px 8px rgba(0,0,0,0.5)); transition: all 0.4s ease;
}
.iso-req-card:hover .iso-3d-icon, .iso-req-card.active .iso-3d-icon {
  transform: translateY(-4px) scale(1.1); filter: drop-shadow(0 8px 16px rgba(0,240,255,0.3));
}
.iso-card-head { display: flex; align-items: flex-start; gap: 16px; margin-bottom: 18px; }
.iso-big-number { font-size: 38px; font-weight: 900; font-family: 'Arial Black', 'Impact', sans-serif; color: #FFFFFF; line-height: 1; letter-spacing: -0.5px; }
.iso-english-tag { display: block; font-size: 11px; color: #475569; text-transform: uppercase; letter-spacing: 0.5px; margin-top: 2px; }
.iso-sub-badge { display: inline-block; padding: 4px 12px; font-size: 12px; font-weight: 600; border-radius: 6px; border: 1px solid; margin-bottom: 20px; }
.iso-card-body-text { font-size: 13.5px; color: #64748B; line-height: 1.7; transition: color 0.3s ease; }
.iso-req-card:hover .iso-card-body-text, .iso-req-card.active .iso-card-body-text { color: #94A3B8; }
.iso-arrow-corner { position: absolute; right: 24px; bottom: 20px; font-size: 16px; color: #334155; transition: all 0.3s ease; font-family: monospace; }
.iso-req-card:hover .iso-arrow-corner, .iso-req-card.active .iso-arrow-corner { color: #FFFFFF; transform: translateX(4px); }

/* ══════ Section 5: 收益预估 ══════ */
.income-prediction-section {
  position: relative;
  width: 100%;
  padding: 120px 0;
  background-color: #030712;
  isolation: isolate;
  overflow: hidden;
}

/* ══════ 辅助通用动画 ══════ */
@keyframes glow-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@media (max-width: 1024px) {
  .advantage-wide-grid, .isometric-requirement-grid { grid-template-columns: 1fr; gap: 20px; }
  .types-cards-flex { flex-direction: column; gap: 32px; align-items: center; }
  .side-card, .center-highlight-card { width: 100%; max-width: 480px; height: auto; margin: 0 auto; }
  .center-highlight-card { order: -1; }
  .advantage-wide-card { padding: 32px; }
}
@media (max-width: 768px) {
  .partner-title { font-size: 34px; }
  .partner-subtitle { flex-direction: column; gap: 8px; font-size: 16px; }
  .sub-divider { display: none; }
  .partner-qr-floating { position: relative; bottom: auto; right: auto; margin: 40px auto 0; }
  .quote-contrast-banner { flex-direction: column; gap: 10px; }
}
</style>