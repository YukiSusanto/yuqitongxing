<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, Check, Handshake, Users, Building, Briefcase, TrendingUp, Phone, Mail, MapPin, Shield, Award, Coins, Sparkles, Star } from 'lucide-vue-next'

const router = useRouter()
function goTo(path: string) { router.push(path); window.scrollTo({ top: 0 }) }

let observer: IntersectionObserver | null = null
onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer?.unobserve(e.target) } })
  }, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' })
  document.querySelectorAll('.reveal').forEach(el => observer!.observe(el))
})
onUnmounted(() => observer?.disconnect())

function iconBg(c: string) {
  return c === 'accent' ? 'bg-accent-500/10 text-accent-400' : c === 'amber' ? 'bg-amber-500/10 text-amber-400' : c === 'emerald' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-purple-500/10 text-purple-400'
}

const formData = ref({ name: '', phone: '', email: '', company: '', city: '', type: 'L1', message: '' })
const submitStatus = ref<'idle' | 'success'>('idle')
function submitForm() {
  if (formData.value.name && formData.value.phone) {
    submitStatus.value = 'success'
    setTimeout(() => { submitStatus.value = 'idle' }, 3000)
  }
}
</script>

<template>
  <div class="bg-ink-900">
    <!-- ══════ Hero ══════ -->
    <section class="relative pt-44 pb-32 overflow-hidden">
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-accent-500/5 rounded-full blur-[160px]" />
      <div class="absolute bottom-0 right-0 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[120px]" />
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10 relative z-10">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span class="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.03] border border-white/[0.06] rounded-full mb-8 reveal">
              <Handshake class="w-4 h-4 text-amber-400" />
              <span class="text-[13px] text-slate-300">合伙人计划</span>
            </span>
            <h1 class="text-[40px] md:text-[56px] font-bold text-white mb-6 tracking-tight reveal" style="transition-delay: 0.1s">
              与企同行<br/><span class="text-amber-400">共创AI时代</span>
            </h1>
            <p class="text-lg text-slate-400 max-w-xl mb-8 reveal" style="transition-delay: 0.2s">
              加入合伙人计划，共享AI数字员工的万亿市场红利。我们提供产品、技术、品牌、市场全方位支持。
            </p>
            <div class="flex flex-col sm:flex-row gap-4 reveal" style="transition-delay: 0.3s">
              <a href="#apply-form"
                class="inline-flex items-center gap-2 px-8 py-4 bg-amber-500 hover:bg-amber-600 text-ink-900 rounded-full font-bold text-[16px] shadow-button-amber transition-all duration-500 hover:-translate-y-0.5">
                立即申请 <ArrowRight class="w-5 h-5" />
              </a>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4 reveal" style="transition-delay: 0.4s">
            <div v-for="(s, i) in [{ v: '3000+', l: '企业客户' }, { v: '50+', l: '智能体产品' }, { v: '90%', l: '最高分成' }, { v: '100+', l: '合伙人城市' }]" :key="i"
              class="glass rounded-xl p-6">
              <div class="text-2xl md:text-3xl font-bold text-amber-400 mb-1">{{ s.v }}</div>
              <div class="text-xs text-slate-400">{{ s.l }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 四大优势 ══════ -->
    <section class="py-32">
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div class="text-center mb-16 reveal">
          <span class="inline-block px-3 py-1 bg-accent-500/10 text-accent-300 text-xs font-medium rounded-full mb-4">四大优势</span>
          <h2 class="text-h3 text-white mb-4">为什么选择与企同行？</h2>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div v-for="(b, idx) in [
            { title: '高比例分成', desc: '最高90%的销售分成，行业领先的回报体系', icon: Coins, color: 'amber' },
            { title: '产品矩阵丰富', desc: '50+智能体产品，覆盖6大核心业务场景', icon: Sparkles, color: 'accent' },
            { title: '技术支持全面', desc: '硅谷技术团队后盾，7x24小时技术响应', icon: Shield, color: 'emerald' },
            { title: '品牌背书强大', desc: '3000+企业案例，三方联合创设背书', icon: Award, color: 'purple' },
          ]" :key="idx"
            class="glass rounded-2xl p-8 hover:glass-hover transition-all duration-700 hover:-translate-y-1 reveal">
            <div :class="['w-14 h-14 rounded-xl flex items-center justify-center mb-6', iconBg(b.color)]">
              <component :is="b.icon" class="w-7 h-7" />
            </div>
            <h3 class="text-lg font-bold text-white mb-3">{{ b.title }}</h3>
            <p class="text-sm text-slate-400 leading-relaxed">{{ b.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 三种模式 ══════ -->
    <section class="py-32">
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div class="text-center mb-16 reveal">
          <span class="inline-block px-3 py-1 bg-amber-500/10 text-amber-300 text-xs font-medium rounded-full mb-4">合作模式</span>
          <h2 class="text-h3 text-white mb-4">三种合作模式，总有一款适合您</h2>
        </div>

        <div class="grid lg:grid-cols-3 gap-6">
          <div v-for="(pt, idx) in [
            { level: 'L1', title: '区域合伙人', desc: '城市/区域代理', price: '¥30,000 起', features: ['区域独家代理权', '销售分成70%', '品牌与市场支持', '专属客户经理'], commission: '70%', color: 'accent' },
            { level: 'L2', title: '行业合伙人', desc: '垂直行业深度合作', price: '¥100,000 起', features: ['行业独家代理权', '销售分成80%', '定制行业智能体', '联合品牌营销', '优先产品体验'], commission: '80%', color: 'amber', featured: true },
            { level: 'L3', title: '企业合伙人', desc: '战略级深度合作', price: '面议', features: ['全国/全球战略合作', '销售分成最高90%', '联合研发智能体', '董事会级资源对接'], commission: '90%', color: 'purple' },
          ]" :key="pt.level"
            class="relative"
          >
            <div v-if="pt.featured" class="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent-500 text-white text-xs font-bold rounded-full z-10">热门推荐</div>
            <div :class="['glass rounded-2xl p-8 transition-all duration-700 hover:-translate-y-1 reveal',
              pt.featured ? 'ring-1 ring-accent-500/20 lg:scale-105 shadow-glow' : 'hover:glass-hover']">
              <div class="flex items-start justify-between mb-6">
                <div :class="['w-12 h-12 rounded-xl flex items-center justify-center', iconBg(pt.color)]">
                  <component :is="pt.level === 'L1' ? MapPin : pt.level === 'L2' ? Building : Briefcase" class="w-6 h-6" />
                </div>
                <span class="text-xs font-bold px-3 py-1 rounded-full glass text-accent-400">{{ pt.level }}</span>
              </div>
              <h3 class="text-2xl font-bold text-white mb-1">{{ pt.title }}</h3>
              <p class="text-xs text-slate-500 mb-6">{{ pt.desc }}</p>
              <div class="mb-6 pb-6 border-b border-white/[0.04]">
                <div class="text-xs text-slate-500 mb-1">合作门槛</div>
                <div class="text-2xl font-bold text-amber-400">{{ pt.price }}</div>
              </div>
              <div class="mb-6 pb-6 border-b border-white/[0.04]">
                <div class="text-xs text-slate-500 mb-1">销售分成</div>
                <div class="text-xl font-bold text-accent-400">{{ pt.commission }} 分成</div>
              </div>
              <ul class="space-y-3 mb-8">
                <li v-for="f in pt.features" :key="f" class="flex items-start gap-3 text-[13px] text-slate-400">
                  <Check class="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />{{ f }}
                </li>
              </ul>
              <a href="#apply-form"
                :class="['block w-full text-center py-3 rounded-full text-sm font-bold transition-all',
                  pt.featured ? 'bg-accent-500 hover:bg-accent-600 text-white shadow-button' : 'border border-white/[0.1] text-white hover:bg-white/[0.04]']">
                立即申请
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 收益预估 ══════ -->
    <section class="py-24 relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-r from-accent-500/5 via-amber-500/5 to-purple-500/5" />
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10 relative z-10">
        <div class="text-center mb-16 reveal">
          <span class="inline-block px-3 py-1 bg-white/[0.04] text-accent-300 text-xs font-medium rounded-full mb-4">收益预估</span>
          <h2 class="text-h3 text-white mb-4">您的收益潜力有多大？</h2>
        </div>
        <div class="grid md:grid-cols-3 gap-5">
          <div v-for="(r, idx) in [
            { label: '保守估计', range: '¥30-100万', desc: '第一年基础客户积累期' },
            { label: '稳健发展', range: '¥100-300万', desc: '稳定客户群+持续复购' },
            { label: '爆发增长', range: '¥300万+', desc: '深度合作+区域扩张' },
          ]" :key="idx" class="glass rounded-2xl p-8 text-center hover:glass-hover transition-all duration-700 reveal">
            <div class="text-xs font-semibold text-accent-400 mb-3">{{ r.label }}</div>
            <div class="text-3xl font-bold text-white mb-3">{{ r.range }}</div>
            <div class="text-xs text-slate-400">{{ r.desc }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 申请表单 ══════ -->
    <section id="apply-form" class="py-24">
      <div class="max-w-2xl mx-auto px-6 lg:px-10">
        <div class="text-center mb-12 reveal">
          <span class="inline-block px-3 py-1 bg-emerald-500/10 text-emerald-300 text-xs font-medium rounded-full mb-4">立即行动</span>
          <h2 class="text-h3 text-white mb-4">申请成为合伙人</h2>
          <p class="text-slate-400">填写以下信息，我们的合作顾问将在24小时内与您联系</p>
        </div>
        <div class="glass rounded-2xl p-8 md:p-10">
          <div v-if="submitStatus === 'success'" class="text-center py-12">
            <div class="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check class="w-8 h-8 text-emerald-400" />
            </div>
            <h3 class="text-xl font-bold text-white mb-2">申请已提交！</h3>
            <p class="text-sm text-slate-400">我们的顾问将在24小时内与您联系。</p>
          </div>
          <form v-else class="grid md:grid-cols-2 gap-5" @submit.prevent="submitForm">
            <div>
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">姓名 <span class="text-amber-400">*</span></label>
              <input v-model="formData.name" type="text" placeholder="请输入姓名"
                class="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.06] rounded-xl text-white text-sm outline-none focus:border-accent-500/30 placeholder:text-slate-600 transition-all duration-300" required />
            </div>
            <div>
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">手机 <span class="text-amber-400">*</span></label>
              <input v-model="formData.phone" type="tel" placeholder="请输入手机号"
                class="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.06] rounded-xl text-white text-sm outline-none focus:border-accent-500/30 placeholder:text-slate-600 transition-all duration-300" required />
            </div>
            <div>
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">邮箱</label>
              <input v-model="formData.email" type="email" placeholder="请输入邮箱"
                class="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.06] rounded-xl text-white text-sm outline-none focus:border-accent-500/30 placeholder:text-slate-600 transition-all duration-300" />
            </div>
            <div>
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">公司名称</label>
              <input v-model="formData.company" type="text" placeholder="请输入公司名称"
                class="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.06] rounded-xl text-white text-sm outline-none focus:border-accent-500/30 placeholder:text-slate-600 transition-all duration-300" />
            </div>
            <div>
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">所在城市</label>
              <input v-model="formData.city" type="text" placeholder="请输入所在城市"
                class="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.06] rounded-xl text-white text-sm outline-none focus:border-accent-500/30 placeholder:text-slate-600 transition-all duration-300" />
            </div>
            <div>
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">合作类型</label>
              <select v-model="formData.type"
                class="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.06] rounded-xl text-white text-sm outline-none focus:border-accent-500/30 transition-all duration-300 [&>option]:text-white [&>option]:bg-ink-800">
                <option value="L1">L1 区域合伙人</option>
                <option value="L2">L2 行业合伙人</option>
                <option value="L3">L3 企业合伙人</option>
              </select>
            </div>
            <div class="md:col-span-2">
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">补充说明</label>
              <textarea v-model="formData.message" rows="3" placeholder="请简要介绍您的背景、资源或合作意向..."
                class="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.06] rounded-xl text-white placeholder:text-slate-600 text-sm outline-none focus:border-accent-500/30 resize-none transition-all duration-300"></textarea>
            </div>
            <div class="md:col-span-2">
              <button type="submit"
                class="w-full py-4 bg-amber-500 hover:bg-amber-600 text-ink-900 rounded-full font-bold text-[16px] shadow-button-amber transition-all duration-500 hover:-translate-y-0.5">
                提交申请 <ArrowRight class="w-5 h-5 inline ml-2" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>
