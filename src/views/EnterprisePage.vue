<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, Check, Shield, Cpu, Settings, Globe, Building2, Zap, Target } from 'lucide-vue-next'
import { submitContact } from '@/api/contact'

const router = useRouter()
function goTo(path: string) { router.push(path); window.scrollTo({ top: 0 }) }

// 表单校验
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^1[3-9]\d{9}$/
const formErrors = ref<Record<string, string>>({})

function validateForm(): boolean {
  const errs: Record<string, string> = {}
  if (!formData.value.name.trim()) errs.name = '请填写姓名'
  if (!formData.value.company.trim()) errs.company = '请填写公司名称'
  if (!formData.value.phone.trim()) errs.phone = '请填写手机号'
  else if (!PHONE_RE.test(formData.value.phone.trim())) errs.phone = '手机号格式不正确'
  if (formData.value.email && !EMAIL_RE.test(formData.value.email.trim())) errs.email = '邮箱格式不正确'
  formErrors.value = errs
  return Object.keys(errs).length === 0
}

let observer: IntersectionObserver | null = null
let rackObserver: IntersectionObserver | null = null
let tlObserver: IntersectionObserver | null = null
const nodeCleanups: (() => void)[] = []
onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer?.unobserve(e.target) } })
  }, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' })
  document.querySelectorAll('.reveal').forEach(el => observer!.observe(el))

  // 机架面板：滚入即激活常亮
  rackObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('active')
        rackObserver?.unobserve(e.target)
      }
    })
  }, { threshold: 0.2 })
  document.querySelectorAll('.rack-panel').forEach(el => rackObserver!.observe(el))

  // 时间线：滚入触发光点动画 + 光点流过逐行点亮
  const tlEl = document.querySelector('.tl')
  if (tlEl) {
    tlObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('tl-live')
          tlObserver?.unobserve(e.target)

          const rows = document.querySelectorAll('.tl-row')
          const tlH = (tlEl as HTMLElement).offsetHeight
          rows.forEach((row) => {
            const top = (row as HTMLElement).offsetTop
            const h = (row as HTMLElement).offsetHeight
            const pct = (top + h * 0.4) / tlH
            const delay = Math.max(80, pct * 4000)
            setTimeout(() => row.classList.add('active'), delay)
          })
        }
      })
    }, { threshold: 0.15 })
    tlObserver.observe(tlEl)
  }

  // 节点聚光灯跟随
  document.querySelectorAll('.rack-node').forEach(node => {
    let rafPending = false
    const onMove = (e: MouseEvent) => {
      if (rafPending) return
      rafPending = true
      requestAnimationFrame(() => {
        const rect = node.getBoundingClientRect()
        const x = ((e.clientX - rect.left) / rect.width) * 100
        const y = ((e.clientY - rect.top) / rect.height) * 100
        ;(node as HTMLElement).style.setProperty('--sx', `${x}%`)
        ;(node as HTMLElement).style.setProperty('--sy', `${y}%`)
        rafPending = false
      })
    }
    ;(node as HTMLElement).addEventListener('mousemove', onMove)
    nodeCleanups.push(() => (node as HTMLElement).removeEventListener('mousemove', onMove))
  })
})
onUnmounted(() => {
  observer?.disconnect()
  rackObserver?.disconnect()
  tlObserver?.disconnect()
  nodeCleanups.forEach(cleanup => cleanup())
})

function iconBg(c: string) {
  return c === 'accent' ? 'bg-accent-500/10 text-accent-400' : c === 'amber' ? 'bg-amber-500/10 text-amber-400' : c === 'emerald' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-purple-500/10 text-purple-400'
}

const steps = [
  { num: '01', title: '需求沟通', desc: '深度了解业务场景与痛点，共同梳理AI应用机会点', details: ['1v1 产品顾问对接', '业务场景深度调研', '输出需求建议书'] },
  { num: '02', title: '方案定制', desc: '基于需求设计专属AI方案，技术选型与实施路径规划', details: ['技术架构设计', '智能体原型搭建', '投资回报分析'] },
  { num: '03', title: '算法训练', desc: '基于企业私有数据训练专属模型，持续迭代优化', details: ['专属数据标注', '模型训练调优', '效果验证评估'] },
  { num: '04', title: '上线部署', desc: '私有化部署 + 系统集成 + 团队陪跑，确保平稳落地', details: ['私有化部署交付', '核心系统集成', '全程陪跑上线'] },
]

const cases = [
  { industry: '金融行业', title: '智能合规审查系统', desc: '为某证券公司定制的合规审查AI，将人工审查时间从7天缩短至2小时', result: '效率提升 880%', icon: Building2, color: 'accent' },
  { industry: '制造业', title: '供应链预测智能体', desc: '为某大型制造集团打造的供应链预测系统，大幅降低库存成本', result: '成本降低 35%', icon: Settings, color: 'emerald' },
  { industry: '零售行业', title: '客户画像与营销AI', desc: '为连锁零售品牌构建的客户智能分析系统，精准触达目标客户', result: '转化率提升 120%', icon: Target, color: 'amber' },
  { industry: '医疗行业', title: '病历智能分析助手', desc: '协助医生快速处理与分析大量病历数据，释放医疗专业时间', result: '医生效率提升 60%', icon: Zap, color: 'purple' },
]

const features = [
  { title: '企业数据私有化', desc: '本地化或私有云部署，确保商业机密安全', icon: Shield, color: 'accent' },
  { title: '核心系统集成', desc: '与ERP、CRM、OA等核心业务系统无缝对接', icon: Settings, color: 'emerald' },
  { title: '专属模型训练', desc: '基于您的业务数据训练专属AI模型', icon: Cpu, color: 'amber' },
  { title: '全球化多语言', desc: '支持中英日韩等多语言，适合跨国企业', icon: Globe, color: 'purple' },
]

const departments = [
  {
    num: '01',
    name: '营销开拓中心',
    tagline: '不放过任何一个线索，从流量到转化的无人值守',
    agents: [
      { name: '客服智能体', badge: '24h 毫秒级全渠道响应' },
      { name: '销售智能体', badge: '自动公关线索与跟进转化' },
      { name: '新媒体运营智能体', badge: '图文矩阵文案全自动化批量产出' },
    ]
  },
  {
    num: '02',
    name: '中台支持中心',
    tagline: '让专业高薪人才专注决策，繁杂产出交给数字劳动力',
    agents: [
      { name: '财务智能体', badge: '发票合规风控与流转全自动防错' },
      { name: '设计智能体', badge: '高频电商/海报物料智能生成裂变' },
    ]
  },
  {
    num: '03',
    name: '协同管理中心',
    tagline: '重构传统的企业考勤与算薪流程，精准自进化',
    agents: [
      { name: '人事招聘智能体', badge: '简历筛选→面试安排→录用审批全托管' },
      { name: '绩效考核智能体', badge: '多维度指标自动归集 · 自进化评估模型' },
      { name: '培训智能体', badge: '新人入职路径规划 · 技能短板自动识别补课' },
    ]
  },
]

const formData = ref({ name: '', company: '', phone: '', email: '', scale: '100-500', message: '' })
const submitStatus = ref<'idle' | 'success' | 'error'>('idle')
async function submitForm() {
  if (!validateForm()) return
  try {
    await submitContact(formData.value)
    submitStatus.value = 'success'
    formErrors.value = {}
    setTimeout(() => { submitStatus.value = 'idle' }, 3000)
  } catch {
    submitStatus.value = 'error'
  }
}
</script>

<template>
  <div class="bg-ink-900">
    <!-- ══════ Hero ══════ -->
    <section class="enterprise-hero">
      <img src="/enterprise-hero-bg.png" alt="" class="enterprise-hero-img" />
      <div class="enterprise-hero-bg"></div>
      <div class="enterprise-hero-overlay"></div>
      <div class="enterprise-hero-content">
        <div class="hero-micro-badge reveal">SCENARIO CUSTOMIZATION</div>
        <h1 class="hero-main-title reveal">
          从<span class="char-hire">招</span>人到<span class="char-build">造</span>人
        </h1>
        <p class="hero-main-sub reveal">少招9个人，多干10倍事</p>
        <div class="hero-glows reveal">
          <span class="glow-badge">不交社保</span>
          <span class="glow-badge">永不离职</span>
          <span class="glow-badge">24小时在线</span>
        </div>
        <div class="hero-section-title reveal">
          <h2>全场景 AI 数字员工，进驻企业核心部门</h2>
          <p>将重复性、低效能流程全盘托管，释放组织核心战斗力</p>
        </div>
        <div class="hero-cta-row reveal">
          <a href="#contact-form" class="enterprise-cta">立即定制专属方案 <ArrowRight class="w-4 h-4 inline ml-1" /></a>
          <a href="#cases" class="enterprise-ghost">查看成功案例</a>
        </div>
      </div>
    </section>
    <!-- ══════ 三大核心部门 ══════ -->
    <section class="py-24">
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div class="text-center mb-16 reveal">
          <span class="inline-block px-3 py-1 bg-accent-500/10 text-accent-300 text-xs font-medium rounded-full mb-4">核心部门</span>
          <h2 class="text-h3 text-white mb-4">全场景 AI 数字员工，进驻企业核心部门</h2>
          <p class="text-slate-400">将重复性、低效能流程全盘托管，释放组织核心战斗力</p>
        </div>

        <div class="space-y-6">
          <div v-for="dept in departments" :key="dept.num"
            class="rack-panel group reveal">
            <div class="rack-connector"></div>
            <div class="rack-left">
              <div class="rack-num">{{ dept.num }}</div>
              <div class="rack-left-text">
                <h3 class="rack-title">{{ dept.name }}</h3>
                <p class="rack-tagline">{{ dept.tagline }}</p>
              </div>
            </div>
            <div class="rack-right">
              <div v-for="agent in dept.agents" :key="agent.name" class="rack-node">
                <div class="node-header">
                  <div class="node-diamond"></div>
                  <span class="node-name">{{ agent.name }}</span>
                </div>
                <div class="node-badge">
                  <span class="status-dot"></span>
                  {{ agent.badge }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 四步流程 — 中心时间轴线 ══════ -->
    <section class="py-24">
      <div class="max-w-[1000px] mx-auto px-6 lg:px-10">
        <div class="text-center mb-20 reveal">
          <span class="inline-block px-3 py-1 bg-accent-500/10 text-accent-300 text-xs font-medium rounded-full mb-4">四步流程</span>
          <h2 class="text-h3 text-white mb-4">我们如何为您打造专属AI员工？</h2>
        </div>

        <div class="tl">
          <div class="tl-line">
            <div class="tl-dot tl-d1"></div>
          </div>

          <div v-for="(step, idx) in steps" :key="step.num"
            :class="['tl-row reveal', idx % 2 === 0 ? 'tl-l' : 'tl-r']">
            <div class="tl-node">
              <span class="tl-num">{{ step.num }}</span>
            </div>
            <div class="tl-card">
              <h3 class="tl-title">{{ step.title }}</h3>
              <p class="tl-desc">{{ step.desc }}</p>
              <div class="tl-tags">
                <span v-for="d in step.details" :key="d">{{ d }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 核心优势 — 左文右网 ══════ -->
    <section class="py-24">
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div class="grid grid-cols-1 lg:grid-cols-3">
          <div class="lg:col-span-1 flex flex-col justify-center reveal mb-10 lg:mb-0">
            <span class="inline-block px-3 py-1 bg-accent-500/10 text-accent-300 text-xs font-medium rounded-full mb-6 w-fit">核心优势</span>
            <h2 class="text-h3 text-white mb-6">企业定制<br>四大核心特点</h2>
            <p class="text-[24px] font-bold text-slate-500 leading-snug">少招 9 个人<br>多干 10 倍事</p>
          </div>
          <div class="lg:col-span-2">
            <div class="grid grid-cols-2">
              <div v-for="(f, idx) in features" :key="f.title"
                :class="['ft-cell reveal', idx < 2 ? 'border-b border-white/5' : '', idx % 2 === 0 ? 'border-r border-white/5' : '']">
                <div class="ft-icon" :class="f.color">
                  <component :is="f.icon" class="w-5 h-5" />
                </div>
                <h3 class="ft-title">{{ f.title }}</h3>
                <p class="ft-desc">{{ f.desc }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 规模适配 — 阶梯立体方案 ══════ -->
    <section class="py-24 relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-r from-accent-500/5 via-amber-500/5 to-purple-500/5" />
      <div class="max-w-[1100px] mx-auto px-6 lg:px-10 relative z-10">
        <div class="text-center mb-16 reveal">
          <span class="inline-block px-3 py-1 bg-white/[0.04] text-accent-300 text-xs font-medium rounded-full mb-4">规模适配</span>
          <h2 class="text-h3 text-white mb-4">无论规模大小，都有适合您的方案</h2>
        </div>

        <div class="plan-tier">
          <div v-for="(plan, idx) in [
            { title: '体验版', sub: '中小企业方案', desc: '标准化AI智能体，开箱即用', price: '¥20-100万', items: ['2-3个智能体', '基础数据集成', '在线支持'] },
            { title: '旗舰版', sub: '大客群深度定制', desc: '全栈AI能力建设，深度业务定制', price: '¥100-500万', items: ['不限智能体数量', 'ERP/CRM深度集成', '专属模型训练', '7×24专属技术团队', '私有化部署交付'], featured: true },
            { title: '战略版', sub: '集团级战略合作', desc: '董事会级资源对接，联合研发', price: '面议', items: ['战略级联合研发', '全栈AI中台搭建', '全球多语言支持', '董事会级资源对接'] },
          ]" :key="idx"
            :class="['plan-card reveal', plan.featured ? 'plan-pro' : 'plan-side']">
            <div class="plan-body">
              <div>
                <h3 class="plan-title">{{ plan.title }}</h3>
                <p class="plan-sub">{{ plan.sub }}</p>
                <p class="plan-desc">{{ plan.desc }}</p>
              </div>
              <div class="plan-price">{{ plan.price }}</div>
              <ul class="plan-items">
                <li v-for="item in plan.items" :key="item">
                  <Check class="w-4 h-4 flex-shrink-0" :class="plan.featured ? 'text-amber-400' : 'text-emerald-400'" />
                  <span :class="plan.featured ? 'text-slate-200' : 'text-slate-400'">{{ item }}</span>
                </li>
              </ul>
              <a href="#contact-form"
                :class="['plan-btn', plan.featured ? 'plan-btn-gold' : 'plan-btn-ghost']">
                获取方案
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 需求提交 ══════ -->
    <section id="contact-form" class="py-24">
      <div class="max-w-2xl mx-auto px-6 lg:px-10">
        <div class="text-center mb-12 reveal">
          <span class="inline-block px-3 py-1 bg-accent-500/10 text-accent-300 text-xs font-medium rounded-full mb-4">立即行动</span>
          <h2 class="text-h3 text-white mb-4">告诉我们您的需求</h2>
          <p class="text-slate-400">我们的企业顾问将在24小时内与您沟通</p>
        </div>
        <div class="glass rounded-2xl p-8 md:p-10">
          <div v-if="submitStatus === 'success'" class="text-center py-12">
            <div class="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check class="w-8 h-8 text-emerald-400" />
            </div>
            <h3 class="text-xl font-bold text-white mb-2">需求已提交！</h3>
            <p class="text-sm text-slate-400">我们的顾问将在24小时内与您联系。</p>
          </div>
          <form v-else class="grid md:grid-cols-2 gap-5" @submit.prevent="submitForm">
            <div>
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">姓名 <span class="text-accent-400">*</span></label>
              <input v-model="formData.name" type="text" placeholder="请输入姓名"
                :class="['w-full px-4 py-3 rounded-xl text-white text-sm outline-none placeholder:text-slate-600 transition-all duration-300',
                  formErrors.name ? 'bg-red-500/5 border border-red-500/40 focus:border-red-400' : 'bg-white/[0.03] border border-white/[0.06] focus:border-accent-500/30']" required />
              <p v-if="formErrors.name" class="mt-1 text-xs text-red-400">{{ formErrors.name }}</p>
            </div>
            <div>
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">公司 <span class="text-accent-400">*</span></label>
              <input v-model="formData.company" type="text" placeholder="请输入公司名称"
                :class="['w-full px-4 py-3 rounded-xl text-white text-sm outline-none placeholder:text-slate-600 transition-all duration-300',
                  formErrors.company ? 'bg-red-500/5 border border-red-500/40 focus:border-red-400' : 'bg-white/[0.03] border border-white/[0.06] focus:border-accent-500/30']" required />
              <p v-if="formErrors.company" class="mt-1 text-xs text-red-400">{{ formErrors.company }}</p>
            </div>
            <div>
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">手机 <span class="text-accent-400">*</span></label>
              <input v-model="formData.phone" type="tel" placeholder="请输入手机号"
                :class="['w-full px-4 py-3 rounded-xl text-white text-sm outline-none placeholder:text-slate-600 transition-all duration-300',
                  formErrors.phone ? 'bg-red-500/5 border border-red-500/40 focus:border-red-400' : 'bg-white/[0.03] border border-white/[0.06] focus:border-accent-500/30']" required />
              <p v-if="formErrors.phone" class="mt-1 text-xs text-red-400">{{ formErrors.phone }}</p>
            </div>
            <div>
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">邮箱</label>
              <input v-model="formData.email" type="email" placeholder="请输入公司邮箱"
                :class="['w-full px-4 py-3 rounded-xl text-white text-sm outline-none placeholder:text-slate-600 transition-all duration-300',
                  formErrors.email ? 'bg-red-500/5 border border-red-500/40 focus:border-red-400' : 'bg-white/[0.03] border border-white/[0.06] focus:border-accent-500/30']" />
              <p v-if="formErrors.email" class="mt-1 text-xs text-red-400">{{ formErrors.email }}</p>
            </div>
            <div class="md:col-span-2">
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">公司规模</label>
              <select v-model="formData.scale"
                class="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.06] rounded-xl text-white text-sm outline-none focus:border-accent-500/30 transition-all duration-300 [&>option]:text-white [&>option]:bg-ink-800">
                <option value="100">100人以下</option>
                <option value="100-500">100-500人</option>
                <option value="500-5000">500-5000人</option>
                <option value="5000+">5000人以上</option>
              </select>
            </div>
            <div class="md:col-span-2">
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">需求描述</label>
              <textarea v-model="formData.message" rows="4" placeholder="请简要描述您希望解决的业务问题、AI应用场景或具体需求..."
                class="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.06] rounded-xl text-white placeholder:text-slate-600 text-sm outline-none focus:border-accent-500/30 resize-none transition-all duration-300"></textarea>
            </div>
            <div class="md:col-span-2">
              <button type="submit"
                class="w-full py-4 bg-accent-500 hover:bg-accent-600 text-white rounded-full font-bold text-[16px] shadow-button transition-all duration-500 hover:-translate-y-0.5">
                提交需求 <ArrowRight class="w-5 h-5 inline ml-2" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.enterprise-hero{position:relative;width:100%;min-height:85vh;background:#020617;display:flex;justify-content:center;align-items:center;overflow:hidden;padding:80px 24px}
.enterprise-hero-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0;opacity:0.75;mask-image:linear-gradient(to right,black 0%,black 25%,transparent 48%,transparent 52%,black 75%,black 100%);-webkit-mask-image:linear-gradient(to right,black 0%,black 25%,transparent 48%,transparent 52%,black 75%,black 100%)}
.enterprise-hero-bg{position:absolute;inset:0;background:radial-gradient(ellipse at 30% 30%,rgba(0,240,255,0.06) 0%,transparent 60%),radial-gradient(ellipse at 70% 70%,rgba(245,158,11,0.05) 0%,transparent 60%)}
.enterprise-hero-overlay{position:absolute;inset:0;background:#030712;opacity:0.3}
.enterprise-hero-content{position:relative;z-index:10;text-align:center;max-width:900px}
.hero-micro-badge{display:inline-block;padding:5px 16px;font-size:12px;color:#00F0FF;letter-spacing:3px;text-transform:uppercase;border:1px solid rgba(0,240,255,0.2);border-radius:999px;margin-bottom:28px}
.hero-main-title{font-size:72px;font-weight:800;color:#FFF;line-height:1.15;margin-bottom:12px;letter-spacing:-2px}
.char-hire{color:#00F0FF;background:linear-gradient(180deg,#00F0FF,#0099FF);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-weight:900}
.char-build{color:#FF6B00;background:linear-gradient(180deg,#FF8C00,#DC2626);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-weight:900}
.hero-main-sub{font-size:34px;color:#E2E8F0;font-weight:500;margin-bottom:28px}
.hero-glows{display:flex;gap:12px;justify-content:center;margin-bottom:48px;flex-wrap:wrap}
.glow-badge{padding:8px 22px;border-radius:999px;font-size:14px;font-weight:700;color:#FF8C00;background:rgba(220,38,38,0.08);border:1px solid rgba(239,68,68,0.3);box-shadow:0 0 20px rgba(239,68,68,0.15)}
.glow-badge::before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;background:#FF8C00;margin-right:8px;vertical-align:middle;animation:blink 2s ease-in-out infinite;box-shadow:0 0 6px #FF8C00}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0.3}}
.hero-section-title h2{font-size:36px;font-weight:700;color:#FFF;margin-bottom:10px}
.hero-section-title p{font-size:15px;color:#64748B;margin-bottom:40px}
.hero-cta-row{display:flex;gap:16px;justify-content:center;flex-wrap:wrap}
.enterprise-cta{display:inline-flex;align-items:center;padding:14px 36px;background:linear-gradient(135deg,#00F0FF,#0099FF);color:#020617;font-weight:700;border-radius:999px;text-decoration:none;transition:all 0.3s}
.enterprise-cta:hover{transform:translateY(-2px);box-shadow:0 8px 30px rgba(0,240,255,0.25)}
.enterprise-ghost{display:inline-flex;align-items:center;padding:14px 28px;border:1px solid rgba(255,255,255,0.12);color:#94A3B8;border-radius:999px;text-decoration:none;transition:all 0.3s}
.enterprise-ghost:hover{border-color:rgba(255,255,255,0.3);color:#FFF}
@media(max-width:768px){.hero-main-title{font-size:40px}.hero-main-sub{font-size:20px}.glow-badge{font-size:13px}.hero-section-title h2{font-size:26px}}

/* ══════ 三大核心部门 — 数字服务器机架 ══════ */
.rack-panel{position:relative;display:grid;grid-template-columns:1fr 3fr;gap:0;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.15);border-radius:20px;overflow:hidden;transition:all 1.0s cubic-bezier(0.25,0.8,0.25,1)}
.rack-panel.active{border-color:rgba(0,240,255,0.7);background:rgba(0,240,255,0.035);box-shadow:0 0 30px rgba(0,240,255,0.15),0 0 80px rgba(0,240,255,0.08),inset 0 0 0 1px rgba(0,240,255,0.2)}
.rack-connector{position:absolute;left:25%;top:0;bottom:0;width:1px;background:linear-gradient(180deg,transparent,rgba(255,255,255,0.12),transparent);opacity:1;transition:all 1.0s ease;pointer-events:none}
.rack-panel.active .rack-connector{width:1.5px;background:linear-gradient(180deg,transparent,rgba(0,240,255,0.6),transparent);box-shadow:0 0 15px rgba(0,240,255,0.4)}
.rack-left{position:relative;padding:40px 36px 40px 40px;display:flex;flex-direction:column;justify-content:center;gap:16px;border-right:1px solid rgba(255,255,255,0.12);transition:all 1.0s ease;z-index:1}
.rack-panel.active .rack-left{border-color:rgba(0,240,255,0.45)}
.rack-num{font-size:72px;font-weight:900;font-family:'Arial Black','Impact',sans-serif;color:rgba(255,255,255,0.1);line-height:1;transition:all 1.0s ease}
.rack-panel.active .rack-num{color:rgba(0,240,255,0.5);text-shadow:0 0 50px rgba(0,240,255,0.35),0 0 100px rgba(0,240,255,0.15)}
.rack-left-text{display:flex;flex-direction:column;gap:8px}
.rack-title{font-size:22px;font-weight:700;color:#E2E8F0;transition:color 1.0s ease}
.rack-panel.active .rack-title{color:#00F0FF;text-shadow:0 0 25px rgba(0,240,255,0.35)}
.rack-tagline{font-size:13px;color:#94A3B8;line-height:1.6;transition:color 1.0s ease;max-width:240px}
.rack-panel.active .rack-tagline{color:#CBD5E1}
.rack-right{padding:32px 36px;display:flex;align-items:center;gap:32px;position:relative;z-index:1;background:linear-gradient(90deg,rgba(255,255,255,0.01) 0%,transparent 100%)}
.rack-node{flex:1;display:flex;flex-direction:column;align-items:center;text-align:center;gap:12px;padding:24px 16px;border-radius:16px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.1);transition:all 0.4s cubic-bezier(0.25,0.8,0.25,1);position:relative}
.rack-panel.active .rack-node{background:rgba(0,240,255,0.03);border-color:rgba(0,240,255,0.18);box-shadow:0 0 20px rgba(0,240,255,0.04)}
.rack-node::before{content:'';position:absolute;top:-1px;left:20%;right:20%;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.1),transparent);opacity:1;transition:all 1.0s ease}
.rack-panel.active .rack-node::before{height:1.5px;background:linear-gradient(90deg,transparent,rgba(0,240,255,0.6),transparent);box-shadow:0 0 10px rgba(0,240,255,0.35)}
.rack-node::after{content:'';position:absolute;inset:0;border-radius:16px;pointer-events:none;opacity:0;transition:opacity 0.35s ease;background:radial-gradient(circle 180px at var(--sx,50%) var(--sy,50%),rgba(0,240,255,0.1) 0%,transparent 70%);z-index:0}
.rack-node:hover::after{opacity:1}
.rack-node:hover{background:rgba(0,240,255,0.06);border-color:rgba(0,240,255,0.4);transform:translateY(-4px);box-shadow:0 12px 40px rgba(0,240,255,0.25),inset 0 0 0 1px rgba(0,240,255,0.12)}
.node-header{display:flex;flex-direction:column;align-items:center;gap:10px;position:relative;z-index:1}
.node-diamond{width:10px;height:10px;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.2);transform:rotate(45deg);transition:all 1.0s ease}
.rack-panel.active .node-diamond{background:#00F0FF;box-shadow:0 0 20px rgba(0,240,255,0.9)}
.rack-node:hover .node-diamond{box-shadow:0 0 30px rgba(0,240,255,1)}
.node-name{font-size:15px;font-weight:600;color:#CBD5E1;transition:color 1.0s ease;position:relative;z-index:1}
.rack-panel.active .node-name{color:#FFF}
.rack-node:hover .node-name{color:#00F0FF}
.node-badge{display:inline-flex;align-items:center;gap:6px;font-size:11px;color:#94A3B8;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.1);transition:all 1.0s ease;max-width:220px;white-space:nowrap;position:relative;z-index:1}
.rack-panel.active .node-badge{color:#22D3EE;border-color:rgba(0,240,255,0.35);background:rgba(0,240,255,0.1)}
.rack-node:hover .node-badge{color:#00F0FF;border-color:rgba(0,240,255,0.5)}
.status-dot{display:inline-block;width:5px;height:5px;border-radius:50%;background:#64748B;box-shadow:0 0 3px rgba(100,116,139,0.3);transition:all 1.0s ease;flex-shrink:0}
.rack-panel.active .status-dot{background:#00F0FF;box-shadow:0 0 12px #00F0FF;animation:blink 2s ease-in-out infinite}
.rack-node:hover .status-dot{box-shadow:0 0 18px #00F0FF,0 0 30px rgba(0,240,255,0.7)}

/* ══════ 四步流程 — 中心时间轴线 ══════ */
.tl{position:relative;padding:60px 0}
.tl-line{position:absolute;left:50%;top:0;bottom:0;width:1px;transform:translateX(-50%);background:repeating-linear-gradient(to bottom,rgba(0,240,255,0.1) 0px,rgba(0,240,255,0.1) 3px,transparent 3px,transparent 10px)}
.tl-dot{position:absolute;width:12px;height:12px;border-radius:50%;background:#00F0FF;box-shadow:0 0 14px #00F0FF,0 0 36px rgba(0,240,255,0.5);left:50%;transform:translateX(-50%);pointer-events:none;opacity:0}
.tl-live .tl-d1{animation:tlFlow 4s ease-in-out forwards}
@keyframes tlFlow{0%{top:0;opacity:0}15%{opacity:1}85%{opacity:0}100%{top:100%;opacity:0}}
.tl-row{position:relative;display:flex;align-items:center;margin-bottom:64px;min-height:120px}
.tl-l{flex-direction:row}.tl-r{flex-direction:row-reverse}
.tl-node{position:absolute;left:50%;transform:translateX(-50%);z-index:5;transition:all 0.5s ease}
.tl-num{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:#0b1120;border:1.5px solid rgba(0,240,255,0.25);color:rgba(0,240,255,0.5);font-weight:700;font-size:13px;transition:all 0.8s ease}
.tl-row.active .tl-node{transform:translateX(-50%) scale(1.1)}
.tl-row.active .tl-num{border-color:#00F0FF;color:#00F0FF;box-shadow:0 0 24px rgba(0,240,255,0.5),inset 0 0 12px rgba(0,240,255,0.1);background:#0d1528}
.tl-card{width:42%;transition:transform 0.8s ease}
.tl-l .tl-card{text-align:right;padding-right:60px}
.tl-r .tl-card{text-align:left;padding-left:60px}
.tl-row.active .tl-card{transform:scale(1.02)}
.tl-title{font-size:22px;font-weight:700;color:#E2E8F0;margin-bottom:8px;transition:color 0.8s ease}
.tl-row.active .tl-title{color:#00F0FF}
.tl-desc{font-size:14px;color:#94A3B8;line-height:1.7;margin-bottom:12px;transition:color 0.8s ease}
.tl-row.active .tl-desc{color:#CBD5E1}
.tl-tags{display:flex;flex-wrap:wrap;gap:8px}
.tl-l .tl-tags{justify-content:flex-end}
.tl-tags span{font-size:11px;color:#64748B;padding:3px 10px;border-radius:999px;border:1px solid rgba(255,255,255,0.06);transition:all 0.8s ease}
.tl-row.active .tl-tags span{border-color:rgba(0,240,255,0.2);color:#22D3EE}
.tl-row::after{content:'';position:absolute;top:50%;height:1px;opacity:0;transition:all 0.8s ease;pointer-events:none;z-index:4}
.tl-l::after{right:calc(50% + 22px);width:56px}
.tl-r::after{left:calc(50% + 22px);width:56px}
.tl-row.active::after{opacity:1;background:#00F0FF;box-shadow:0 0 10px rgba(0,240,255,0.5)}

/* ══════ 核心优势 — 2×2 线框网格 ══════ */
.ft-cell{padding:36px 32px;transition:all 0.5s ease;position:relative}
.ft-cell:hover{background:rgba(0,240,255,0.02)}
.ft-icon{margin-bottom:16px;filter:drop-shadow(0 0 6px currentColor)}
.ft-icon.accent{color:#0099FF}
.ft-icon.emerald{color:#10b981}
.ft-icon.amber{color:#f59e0b}
.ft-icon.purple{color:#a855f7}
.ft-title{font-size:16px;font-weight:700;color:#E2E8F0;margin-bottom:6px;transition:color 0.5s ease}
.ft-cell:hover .ft-title{color:#00F0FF}
.ft-desc{font-size:13px;color:#64748B;line-height:1.6;transition:color 0.5s ease}
.ft-cell:hover .ft-desc{color:#94A3B8}

/* ══════ 规模适配 — 阶梯立体方案 ══════ */
.plan-tier{display:flex;align-items:flex-end;gap:20px;justify-content:center}
.plan-card{position:relative;border-radius:24px;overflow:hidden;transition:all 0.5s ease;display:flex;flex-direction:column}
.plan-side{flex:1;max-width:320px;min-height:380px;background:rgba(255,255,255,0.015);border:1px solid rgba(255,255,255,0.05);opacity:0.75}
.plan-side:hover{opacity:1;border-color:rgba(255,255,255,0.12)}
.plan-pro{flex:1.1;max-width:380px;min-height:440px;background:rgba(10,24,48,0.4);border:1px solid rgba(245,158,11,0.25);transform:scale(1.05);z-index:5;box-shadow:0 25px 60px rgba(245,158,11,0.12),0 0 80px rgba(245,158,11,0.04)}
.plan-pro:hover{transform:scale(1.08);border-color:rgba(245,158,11,0.4);box-shadow:0 30px 80px rgba(245,158,11,0.2),0 0 100px rgba(245,158,11,0.06)}
.plan-body{position:relative;z-index:1;padding:48px 32px 36px;display:flex;flex-direction:column;height:100%;gap:20px}
.plan-title{font-size:22px;font-weight:700;color:#FFF;margin-bottom:4px}
.plan-pro .plan-title{font-size:26px;color:#F59E0B}
.plan-sub{font-size:12px;color:#64748B;margin-bottom:4px}
.plan-pro .plan-sub{color:#94A3B8}
.plan-desc{font-size:13px;color:#64748B;line-height:1.5}
.plan-pro .plan-desc{color:#94A3B8}
.plan-price{font-size:28px;font-weight:800;color:#E2E8F0;font-family:monospace}
.plan-pro .plan-price{font-size:34px;color:#F59E0B}
.plan-items{display:flex;flex-direction:column;gap:10px;flex:1}
.plan-items li{display:flex;align-items:center;gap:10px;font-size:13px}
.plan-btn{display:block;width:100%;text-align:center;padding:12px 0;border-radius:999px;font-size:14px;font-weight:600;transition:all 0.3s ease}
.plan-btn-ghost{border:1px solid rgba(255,255,255,0.1);color:#94A3B8}
.plan-btn-ghost:hover{border-color:rgba(255,255,255,0.25);color:#FFF}
.plan-btn-gold{background:linear-gradient(135deg,#F59E0B,#D97706);color:#020617}
.plan-btn-gold:hover{box-shadow:0 8px 28px rgba(245,158,11,0.35);transform:translateY(-1px)}

@media(max-width:768px){
.rack-panel{grid-template-columns:1fr}
.rack-left{border-right:none;border-bottom:1px solid rgba(255,255,255,0.08);padding:32px 28px;text-align:center}
.rack-right{flex-direction:column;padding:24px;gap:16px}
.rack-node{width:100%}
.rack-connector{display:none}
.rack-tagline{max-width:100%}
.tl-line{left:24px}
.tl-dot{left:24px}
.tl-node{left:24px}
.tl-row,.tl-r{flex-direction:row}
.tl-card{width:auto;flex:1;text-align:left!important;padding-left:52px!important;padding-right:0!important}
.tl-l .tl-tags{justify-content:flex-start}
.tl-row::after{display:none}
.plan-tier{flex-direction:column;align-items:stretch}
.plan-side,.plan-pro{max-width:100%;min-height:auto;opacity:1;transform:none}
.plan-pro:hover{transform:none}
.plan-pro .plan-body{padding-top:48px}
}
</style>
