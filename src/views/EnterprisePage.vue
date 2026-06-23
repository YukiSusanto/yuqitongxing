<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, Check, Sparkles, Lightbulb, Code, Rocket, Shield, Cpu, Settings, Globe, Building2, Star, Zap, Target } from 'lucide-vue-next'
import { submitContact } from '@/api/contact'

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

const steps = [
  { num: '01', title: '需求沟通', desc: '深度了解业务场景与痛点，共同梳理AI应用机会点', icon: Lightbulb, color: 'accent', details: ['1v1 产品顾问对接', '业务场景深度调研', '输出需求建议书'] },
  { num: '02', title: '方案设计', desc: '基于需求设计定制化AI方案，包含技术选型与实施路径', icon: Code, color: 'emerald', details: ['技术方案设计', '智能体原型设计', '投资回报分析'] },
  { num: '03', title: '开发交付', desc: '敏捷开发快速迭代，按阶段交付可运行版本', icon: Settings, color: 'amber', details: ['敏捷迭代开发', '严格质量测试', '文档与培训交付'] },
  { num: '04', title: '陪跑上线', desc: '专属团队持续陪跑，数据驱动优化', icon: Rocket, color: 'purple', details: ['专属技术团队', '持续效果优化', '定期复盘会议'] },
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

const formData = ref({ name: '', company: '', phone: '', email: '', scale: '100-500', message: '' })
const submitStatus = ref<'idle' | 'success' | 'error'>('idle')
async function submitForm() {
  if (formData.value.name && formData.value.company && formData.value.phone) {
    try {
      await submitContact(formData.value)
      submitStatus.value = 'success'
      setTimeout(() => { submitStatus.value = 'idle' }, 3000)
    } catch {
      submitStatus.value = 'error'
    }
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
              <Sparkles class="w-4 h-4 text-accent-400" />
              <span class="text-[13px] text-slate-300">企业定制</span>
            </span>
            <h1 class="text-[40px] md:text-[56px] font-bold text-white mb-6 tracking-tight reveal" style="transition-delay: 0.1s">
              为你的业务<br/><span class="text-amber-400">打造专属AI员工</span>
            </h1>
            <p class="text-lg text-slate-400 max-w-xl mb-8 reveal" style="transition-delay: 0.2s">
              为不同规模企业提供深度定制化AI解决方案。从需求调研到持续陪跑，为您的业务量身打造最适合的AI员工。
            </p>
            <div class="flex flex-col sm:flex-row gap-4 reveal" style="transition-delay: 0.3s">
              <a href="#contact-form"
                class="inline-flex items-center gap-2 px-8 py-4 bg-accent-500 hover:bg-accent-600 text-white rounded-full font-bold text-[16px] shadow-button transition-all duration-500 hover:-translate-y-0.5">
                提交需求 <ArrowRight class="w-5 h-5" />
              </a>
              <a href="#cases"
                class="inline-flex items-center gap-2 px-8 py-4 glass hover:bg-white/[0.08] text-white rounded-full font-semibold text-[16px] transition-all duration-500">
                查看案例
              </a>
            </div>
          </div>
          <div class="glass rounded-2xl p-8 reveal" style="transition-delay: 0.4s">
            <div class="space-y-4">
              <div v-for="(item, idx) in [
                { label: '已服务企业', value: '3000+', icon: Building2 },
                { label: '定制智能体', value: '200+', icon: Cpu },
                { label: '平均项目周期', value: '4-8周', icon: Star },
                { label: '客户满意度', value: '98.5%', icon: Target },
              ]" :key="idx" class="flex items-center justify-between bg-white/[0.03] rounded-xl p-5">
                <div class="flex items-center gap-4">
                  <div :class="['w-10 h-10 rounded-lg flex items-center justify-center', iconBg(idx % 2 === 0 ? 'amber' : 'accent')]">
                    <component :is="item.icon" class="w-5 h-5" />
                  </div>
                  <span class="text-sm text-slate-300">{{ item.label }}</span>
                </div>
                <span class="text-xl font-bold text-white">{{ item.value }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 四步流程 ══════ -->
    <section class="py-32">
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div class="text-center mb-16 reveal">
          <span class="inline-block px-3 py-1 bg-accent-500/10 text-accent-300 text-xs font-medium rounded-full mb-4">四步流程</span>
          <h2 class="text-h3 text-white mb-4">我们如何为您打造专属AI员工？</h2>
        </div>
        <div class="space-y-5">
          <div v-for="step in steps" :key="step.num"
            class="glass rounded-2xl p-8 hover:glass-hover transition-all duration-700 reveal">
            <div class="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10">
              <div class="flex items-center gap-5 lg:w-[240px] flex-shrink-0">
                <div class="text-4xl font-bold text-accent-500/20">{{ step.num }}</div>
                <div :class="['w-12 h-12 rounded-xl flex items-center justify-center', iconBg(step.color)]">
                  <component :is="step.icon" class="w-6 h-6" />
                </div>
              </div>
              <div>
                <h3 class="text-xl font-bold text-white mb-2">{{ step.title }}</h3>
                <p class="text-sm text-slate-400 mb-4">{{ step.desc }}</p>
                <div class="flex flex-wrap gap-2">
                  <span v-for="d in step.details" :key="d" class="text-[12px] text-slate-400 bg-white/[0.03] px-3 py-1.5 rounded-lg">
                    <Check class="w-3 h-3 text-emerald-400 inline mr-1.5" />{{ d }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 核心优势 ══════ -->
    <section class="py-32">
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div class="text-center mb-16 reveal">
          <span class="inline-block px-3 py-1 bg-amber-500/10 text-amber-300 text-xs font-medium rounded-full mb-4">核心优势</span>
          <h2 class="text-h3 text-white mb-4">企业定制四大核心特点</h2>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div v-for="f in features" :key="f.title"
            class="glass rounded-2xl p-8 hover:glass-hover transition-all duration-700 group hover:-translate-y-1 reveal">
            <div :class="['w-14 h-14 rounded-xl flex items-center justify-center mb-6', iconBg(f.color)]">
              <component :is="f.icon" class="w-7 h-7" />
            </div>
            <h3 class="text-lg font-bold text-white mb-3">{{ f.title }}</h3>
            <p class="text-sm text-slate-400 leading-relaxed">{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 案例展示 ══════ -->
    <section id="cases" class="py-24">
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div class="text-center mb-16 reveal">
          <span class="inline-block px-3 py-1 bg-emerald-500/10 text-emerald-300 text-xs font-medium rounded-full mb-4">成功案例</span>
          <h2 class="text-h3 text-white mb-4">典型行业应用案例</h2>
        </div>
        <div class="grid md:grid-cols-2 gap-5">
          <div v-for="c in cases" :key="c.title"
            class="glass rounded-2xl p-8 hover:glass-hover transition-all duration-700 hover:-translate-y-1 reveal">
            <div class="flex items-start gap-5 mb-6">
              <div :class="['w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0', iconBg(c.color)]">
                <component :is="c.icon" class="w-7 h-7" />
              </div>
              <div>
                <div class="text-[11px] font-semibold text-slate-500 mb-1">{{ c.industry }}</div>
                <h3 class="text-lg font-bold text-white">{{ c.title }}</h3>
              </div>
            </div>
            <p class="text-sm text-slate-400 leading-relaxed mb-6">{{ c.desc }}</p>
            <div class="pt-6 border-t border-white/[0.04]">
              <div class="text-emerald-400 font-bold text-xl">{{ c.result }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 企业规模套餐 ══════ -->
    <section class="py-24 relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-r from-accent-500/5 via-amber-500/5 to-purple-500/5" />
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10 relative z-10">
        <div class="text-center mb-16 reveal">
          <span class="inline-block px-3 py-1 bg-white/[0.04] text-accent-300 text-xs font-medium rounded-full mb-4">规模适配</span>
          <h2 class="text-h3 text-white mb-4">无论规模大小，都有适合您的方案</h2>
        </div>
        <div class="grid md:grid-cols-3 gap-5">
          <div v-for="(scale, idx) in [
            { range: '100-500人', title: '中型企业方案', desc: '标准化+轻定制，快速部署', price: '¥20-100万', items: ['2-3个智能体', '基础数据集成', '在线支持'] },
            { range: '500-5000人', title: '大型企业方案', desc: '深度业务定制，核心系统集成', price: '¥100-500万', items: ['5-10个智能体', 'ERP/CRM集成', '7x24技术支持'], featured: true },
            { range: '5000人+', title: '集团战略合作', desc: '战略级合作，全栈AI能力建设', price: '¥500万+', items: ['不限智能体', '私有化部署', '联合研发团队'] },
          ]" :key="idx" class="relative">
            <div v-if="scale.featured" class="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent-500 text-white text-xs font-bold rounded-full z-10">热门推荐</div>
            <div :class="['glass rounded-2xl p-8 transition-all duration-700 reveal',
              scale.featured ? 'ring-1 ring-accent-500/20 lg:scale-105 shadow-glow' : 'hover:glass-hover']">
              <div class="text-sm font-semibold text-accent-300 mb-2">{{ scale.range }}</div>
              <h3 class="text-xl font-bold text-white mb-2">{{ scale.title }}</h3>
              <p class="text-xs text-slate-400 mb-6">{{ scale.desc }}</p>
              <div class="text-xs text-slate-500 mb-1">参考预算</div>
              <div class="text-2xl font-bold text-amber-400 mb-6">{{ scale.price }}</div>
              <ul class="space-y-3 mb-8">
                <li v-for="item in scale.items" :key="item" class="flex items-center gap-3 text-[13px] text-slate-400">
                  <Check class="w-4 h-4 text-emerald-400 flex-shrink-0" />{{ item }}
                </li>
              </ul>
              <a href="#contact-form"
                class="block w-full text-center py-3 rounded-full text-sm font-semibold border border-white/[0.1] text-white hover:bg-white/[0.04] transition-all">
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
          <span class="inline-block px-3 py-1 bg-amber-500/10 text-amber-300 text-xs font-medium rounded-full mb-4">立即行动</span>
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
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">姓名 <span class="text-amber-400">*</span></label>
              <input v-model="formData.name" type="text" placeholder="请输入姓名"
                class="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.06] rounded-xl text-white text-sm outline-none focus:border-accent-500/30 placeholder:text-slate-600 transition-all duration-300" required />
            </div>
            <div>
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">公司 <span class="text-amber-400">*</span></label>
              <input v-model="formData.company" type="text" placeholder="请输入公司名称"
                class="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.06] rounded-xl text-white text-sm outline-none focus:border-accent-500/30 placeholder:text-slate-600 transition-all duration-300" required />
            </div>
            <div>
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">手机 <span class="text-amber-400">*</span></label>
              <input v-model="formData.phone" type="tel" placeholder="请输入手机号"
                class="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.06] rounded-xl text-white text-sm outline-none focus:border-accent-500/30 placeholder:text-slate-600 transition-all duration-300" required />
            </div>
            <div>
              <label class="block text-xs text-slate-500 mb-2 uppercase tracking-wider">邮箱</label>
              <input v-model="formData.email" type="email" placeholder="请输入公司邮箱"
                class="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.06] rounded-xl text-white text-sm outline-none focus:border-accent-500/30 placeholder:text-slate-600 transition-all duration-300" />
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
