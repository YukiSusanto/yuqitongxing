<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, Sparkles, Users, Shield, Award, Lightbulb, Target, Heart, Zap, Building2, TrendingUp, Star, MapPin, Phone, Mail, Check } from 'lucide-vue-next'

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

const values = [
  { title: '以客户为中心', desc: '我们的一切工作都围绕客户价值展开', icon: Heart, color: 'amber' },
  { title: '技术驱动创新', desc: '持续投入前沿AI技术研究，确保产品始终代表行业最高水平', icon: Lightbulb, color: 'accent' },
  { title: '诚信专业可靠', desc: '以专业态度服务每一位客户，用实际行动赢得长期信任', icon: Shield, color: 'emerald' },
  { title: '追求卓越品质', desc: '每个细节都反复打磨，每个产品都力求精品', icon: Target, color: 'purple' },
]

const teamMembers = [
  { name: '刘易白', title: '创始人 & CEO', bio: '20年企业服务经验，连续创业者。深谙企业数字化痛点与机会。', focus: '战略 & 业务', avatar: '👨‍💼', color: 'amber' },
  { name: '张博士', title: '首席技术官', bio: '硅谷回国AI专家，斯坦福博士。在大模型与自然语言处理领域有深厚积累。', focus: '技术 & 研发', avatar: '👨‍🔬', color: 'accent' },
  { name: '王总监', title: '产品副总裁', bio: '10年B端产品经验，擅长将复杂业务转化为简洁产品体验。', focus: '产品设计', avatar: '👨‍💻', color: 'emerald' },
  { name: '李老师', title: '首席行业顾问', bio: '前四大合伙人，为500+企业提供过数字化转型咨询服务。', focus: '行业洞察', avatar: '👩‍🏫', color: 'purple' },
]

const milestones = [
  { year: '2021', title: '公司成立', desc: '在杭州成立，专注于企业AI应用', icon: Building2 },
  { year: '2022', title: '产品首发', desc: '第一代智能体平台发布，签约首批100家企业客户', icon: Zap },
  { year: '2023', title: '快速增长', desc: '完成A轮融资，团队扩张至100+人', icon: TrendingUp },
  { year: '2024', title: '生态共建', desc: '与企明星/企飞/亿米华商三方联合创设', icon: Users },
]

const trustBadges = [
  { title: '企明星', desc: '企业服务平台战略合作', value: '10000+', label: '平台企业资源' },
  { title: '企飞', desc: 'HR智能平台数据互通', value: '500万+', label: '员工数据洞察' },
  { title: '亿米华商', desc: '硅谷技术团队后盾', value: '200+', label: 'AI专利技术' },
]

function iconBg(c: string) {
  return c === 'accent' ? 'bg-accent-500/10 text-accent-400' : c === 'amber' ? 'bg-amber-500/10 text-amber-400' : c === 'emerald' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-purple-500/10 text-purple-400'
}
</script>

<template>
  <div class="bg-ink-900">
    <!-- ══════ Hero ══════ -->
    <section class="relative pt-44 pb-32 overflow-hidden">
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-accent-500/5 rounded-full blur-[160px]" />
      <div class="absolute bottom-0 right-0 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[120px]" />
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10 relative z-10 text-center">
        <span class="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.03] border border-white/[0.06] rounded-full mb-8 reveal">
          <Sparkles class="w-4 h-4 text-accent-400" />
          <span class="text-[13px] text-slate-300">关于我们</span>
        </span>
        <h1 class="text-[40px] md:text-[56px] font-bold text-white mb-6 tracking-tight reveal" style="transition-delay: 0.1s">
          打通AI技术与<br/>企业应用的<span class="text-amber-400">最后一公里</span>
        </h1>
        <p class="text-lg text-slate-400 max-w-2xl mx-auto mb-12 reveal" style="transition-delay: 0.2s">
          我们相信，AI应该渗透到企业每一个业务环节，让每一位员工都拥有专属AI助手。
        </p>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto reveal" style="transition-delay: 0.3s">
          <div v-for="(s, i) in [{ v: '3000+', l: '服务企业' }, { v: '50+', l: '智能体产品' }, { v: '100+', l: '核心团队' }, { v: '3年', l: '深耕行业' }]" :key="i"
            class="glass rounded-xl p-6">
            <div class="text-2xl md:text-3xl font-bold text-amber-400 mb-1">{{ s.v }}</div>
            <div class="text-[12px] text-slate-400">{{ s.l }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 核心理念 ══════ -->
    <section class="py-32">
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div class="text-center mb-16 reveal">
          <span class="inline-block px-3 py-1 bg-accent-500/10 text-accent-300 text-xs font-medium rounded-full mb-4">核心理念</span>
          <h2 class="text-h3 text-white mb-4">从招人到造人，少招9个，多干10倍</h2>
          <p class="text-slate-400 max-w-xl mx-auto">用AI数字员工替代重复性工作，让人类专注于创造价值的核心任务</p>
        </div>
        <div class="grid lg:grid-cols-3 gap-5">
          <div v-for="(item, idx) in [
            { title: '少招 9个', desc: 'AI智能体可以替代重复性、规则明确、信息处理类的工作岗位，大幅降低人力成本与管理复杂度', icon: Users, color: 'amber' },
            { title: '多干 10倍', desc: 'AI永不疲倦、7x24小时在线、处理速度百倍于人类，让企业在同等规模下实现数量级业务增长', icon: Zap, color: 'accent', featured: true },
            { title: '价值 聚焦', desc: '让人类员工专注于需要判断、创意、同理心的高价值工作，把机械性工作交给AI', icon: Target, color: 'emerald' },
          ]" :key="idx"
            :class="['glass rounded-2xl p-10 text-center hover:glass-hover transition-all duration-700 hover:-translate-y-1 reveal',
              item.featured ? 'ring-1 ring-accent-500/20 lg:scale-105 shadow-glow' : '']">
            <div :class="['w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6', iconBg(item.color)]">
              <component :is="item.icon" class="w-8 h-8" />
            </div>
            <h3 class="text-xl font-bold text-white mb-3">{{ item.title }}</h3>
            <p class="text-sm text-slate-400 leading-relaxed">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 价值观 ══════ -->
    <section class="py-32">
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div class="text-center mb-16 reveal">
          <span class="inline-block px-3 py-1 bg-amber-500/10 text-amber-300 text-xs font-medium rounded-full mb-4">核心价值观</span>
          <h2 class="text-h3 text-white mb-4">我们的行动准则</h2>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div v-for="v in values" :key="v.title"
            class="glass rounded-2xl p-8 hover:glass-hover transition-all duration-700 group hover:-translate-y-1 reveal">
            <div :class="['w-14 h-14 rounded-xl flex items-center justify-center mb-6', iconBg(v.color)]">
              <component :is="v.icon" class="w-7 h-7" />
            </div>
            <h3 class="text-lg font-bold text-white mb-3">{{ v.title }}</h3>
            <p class="text-sm text-slate-400 leading-relaxed">{{ v.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 三方创设 ══════ -->
    <section class="py-24 relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-r from-accent-500/5 via-amber-500/5 to-purple-500/5" />
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10 relative z-10">
        <div class="text-center mb-16 reveal">
          <span class="inline-block px-3 py-1 bg-white/[0.04] text-accent-300 text-xs font-medium rounded-full mb-4">强大背书</span>
          <h2 class="text-h3 text-white mb-4">三方联合创设，值得信赖</h2>
        </div>
        <div class="grid md:grid-cols-3 gap-5">
          <div v-for="badge in trustBadges" :key="badge.title"
            class="glass rounded-2xl p-8 border-white/[0.08] text-center hover:glass-hover transition-all duration-700 reveal">
            <h3 class="text-xl font-bold text-white mb-1">{{ badge.title }}</h3>
            <p class="text-xs text-slate-400 mb-6">{{ badge.desc }}</p>
            <div class="pt-6 border-t border-white/[0.04]">
              <div class="text-3xl font-bold text-amber-400 mb-1">{{ badge.value }}</div>
              <div class="text-xs text-slate-500">{{ badge.label }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 团队 ══════ -->
    <section class="py-32">
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div class="text-center mb-16 reveal">
          <span class="inline-block px-3 py-1 bg-emerald-500/10 text-emerald-300 text-xs font-medium rounded-full mb-4">核心团队</span>
          <h2 class="text-h3 text-white mb-4">认识我们的团队</h2>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div v-for="member in teamMembers" :key="member.name"
            class="glass rounded-2xl p-8 text-center hover:glass-hover transition-all duration-700 hover:-translate-y-1 reveal">
            <div :class="['w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5 text-4xl', iconBg(member.color)]">{{ member.avatar }}</div>
            <h3 class="text-lg font-bold text-white mb-1">{{ member.name }}</h3>
            <p class="text-xs font-semibold text-accent-300 mb-3">{{ member.title }}</p>
            <p class="text-[13px] text-slate-400 leading-relaxed mb-4">{{ member.bio }}</p>
            <span class="inline-block text-[11px] px-3 py-1 rounded-full bg-white/[0.03] text-slate-500">{{ member.focus }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 发展历程 ══════ -->
    <section class="py-32">
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div class="text-center mb-16 reveal">
          <span class="inline-block px-3 py-1 bg-accent-500/10 text-accent-300 text-xs font-medium rounded-full mb-4">发展历程</span>
          <h2 class="text-h3 text-white mb-4">里程碑时刻</h2>
        </div>
        <div class="relative max-w-3xl mx-auto">
          <div class="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-white/[0.04] md:-translate-x-1/2" />
          <div class="space-y-12">
            <div v-for="(m, idx) in milestones" :key="m.year"
              class="relative md:grid md:grid-cols-2 gap-8 reveal">
              <div class="absolute left-6 md:left-1/2 w-3 h-3 bg-ink-900 border-2 rounded-full -translate-x-1/2 z-10"
                :class="idx % 2 === 0 ? 'border-amber-500' : 'border-accent-500'" />
              <div :class="['pl-16 md:pl-0', idx % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:col-start-2']">
                <div class="glass rounded-xl p-6 inline-block text-left">
                  <div class="text-2xl font-bold text-accent-400 mb-1">{{ m.year }}</div>
                  <h3 class="text-base font-bold text-white mb-1">{{ m.title }}</h3>
                  <p class="text-[13px] text-slate-400">{{ m.desc }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 联系CTA ══════ -->
    <section class="py-24 relative overflow-hidden">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-amber-500/5 rounded-full blur-[140px]" />
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10 text-center relative z-10">
        <h2 class="text-h3 text-white mb-6 reveal">加入我们，一起改变企业运营的未来</h2>
        <p class="text-lg text-slate-400 max-w-xl mx-auto mb-10 reveal">如果你对AI充满热情，欢迎加入与企同行</p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 reveal">
          <button @click="goTo('/agents')"
            class="inline-flex items-center gap-2 px-8 py-4 bg-accent-500 hover:bg-accent-600 text-white rounded-full font-bold text-[16px] shadow-button transition-all duration-500 hover:-translate-y-0.5">
            体验我们的产品 <ArrowRight class="w-5 h-5" />
          </button>
          <button @click="goTo('/partners')"
            class="inline-flex items-center gap-2 px-8 py-4 glass hover:bg-white/[0.08] text-white rounded-full font-semibold text-[16px] transition-all duration-500">
            成为合伙人
          </button>
        </div>
      </div>
    </section>

    <!-- ══════ 联系方式 ══════ -->
    <section class="py-32">
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div class="text-center mb-16 reveal">
          <span class="inline-block px-3 py-1 bg-accent-500/10 text-accent-300 text-xs font-medium rounded-full mb-4">联系我们</span>
          <h2 class="text-h3 text-white mb-4">我们在这里</h2>
        </div>
        <div class="grid md:grid-cols-3 gap-5 max-w-4xl mx-auto">
          <div class="glass rounded-2xl p-10 text-center hover:glass-hover transition-all duration-700 reveal">
            <div class="w-14 h-14 rounded-xl bg-accent-500/10 flex items-center justify-center mx-auto mb-5 text-accent-400"><MapPin class="w-7 h-7" /></div>
            <h3 class="text-base font-bold text-white mb-2">公司地址</h3>
            <p class="text-sm text-slate-400">浙江省杭州市<br/>与企同行AI实战基地</p>
          </div>
          <div class="glass rounded-2xl p-10 text-center hover:glass-hover transition-all duration-700 reveal">
            <div class="w-14 h-14 rounded-xl bg-amber-500/10 flex items-center justify-center mx-auto mb-5 text-amber-400"><Phone class="w-7 h-7" /></div>
            <h3 class="text-base font-bold text-white mb-2">联系电话</h3>
            <p class="text-sm text-slate-400">400-888-8888<br/>周一至周五 9:00-18:00</p>
          </div>
          <div class="glass rounded-2xl p-10 text-center hover:glass-hover transition-all duration-700 reveal">
            <div class="w-14 h-14 rounded-xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-5 text-emerald-400"><Mail class="w-7 h-7" /></div>
            <h3 class="text-base font-bold text-white mb-2">商务邮箱</h3>
            <p class="text-sm text-slate-400">contact@yuqitongxing.com<br/>24小时内回复</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
