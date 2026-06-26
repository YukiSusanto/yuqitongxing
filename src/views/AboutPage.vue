<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, Target, TrendingUp, Heart } from 'lucide-vue-next'

const router = useRouter()

let observer: IntersectionObserver | null = null
let drawObserver: IntersectionObserver | null = null
const cardCleanups: (() => void)[] = []
onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer?.unobserve(e.target) } })
  }, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' })
  document.querySelectorAll('.reveal').forEach(el => observer!.observe(el))

  // 王牌卡片：鼠标聚光灯 + 3D倾斜
  document.querySelectorAll('.ace-card').forEach(el => {
    const card = el as HTMLElement
    const onMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const pctX = (x / rect.width) * 100
      const pctY = (y / rect.height) * 100
      const cx = rect.width / 2
      const cy = rect.height / 2
      const rotateX = ((y - cy) / cy * -8).toFixed(2)
      const rotateY = ((x - cx) / cx * 8).toFixed(2)
      card.style.setProperty('--x', x + 'px')
      card.style.setProperty('--y', y + 'px')
      card.style.setProperty('--pct-x', pctX + '%')
      card.style.setProperty('--pct-y', pctY + '%')
      card.style.setProperty('--rx', rotateX + 'deg')
      card.style.setProperty('--ry', rotateY + 'deg')
      const icon = card.querySelector('.icon-wrapper') as HTMLElement | null
      if (icon) { icon.style.transform = 'translate(' + ((x-cx)/cx*6).toFixed(1) + 'px,' + ((y-cy)/cy*6).toFixed(1) + 'px)' }
    }
    const onLeave = () => {
      card.style.setProperty('--rx', '0deg')
      card.style.setProperty('--ry', '0deg')
      card.style.setProperty('--x', '-100px')
      card.style.setProperty('--y', '-100px')
      const icon = card.querySelector('.icon-wrapper') as HTMLElement | null
      if (icon) icon.style.transform = 'translate(0,0)'
    }
    card.addEventListener('mousemove', onMove)
    card.addEventListener('mouseleave', onLeave)
    cardCleanups.push(() => {
      card.removeEventListener('mousemove', onMove)
      card.removeEventListener('mouseleave', onLeave)
    })
  })

  // 触发SVG绘制动画
  drawObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('draw')
        drawObserver?.unobserve(e.target)
      }
    })
  }, { threshold: 0.3 })
  document.querySelectorAll('.ace-card').forEach(card => drawObserver!.observe(card))
})
onUnmounted(() => {
  observer?.disconnect()
  drawObserver?.disconnect()
  cardCleanups.forEach(cleanup => cleanup())
})

const trustBadges = [
  { title: '企明星', desc: '企业服务平台战略合作', value: '10000+', label: '平台企业资源' },
  { title: '企飞', desc: 'HR智能平台数据互通', value: '500万+', label: '员工数据洞察' },
  { title: '亿米华商', desc: '硅谷技术团队后盾', value: '200+', label: 'AI专利技术' },
]

const culture = [
  { title: '使命', desc: '打通AI技术与企业应用的最后一公里', icon: Target, color: 'accent' },
  { title: '愿景', desc: '陪中国企业家在AI时代打胜仗', icon: TrendingUp, color: 'accent' },
  { title: '价值观', desc: '不玩AI，只玩【赚】AI', icon: Heart, color: 'accent' },
]

const techTeam = [
  { name: 'Rebecca Ye', title: 'CEO & 创始人', bio: '创始成员@Google Cloud及连续创业者，拥有UBC M.A.Sc与MBA双学位。', img: '/team/Rebecca Ye.png' },
  { name: 'Lingkun Chu', title: 'CTO & 创始人', bio: '前Google工程负责人与Ask.com工程副总裁，拥有UCSB计算机科学博士学位。', img: '/team/Lingkun Chu.png' },
  { name: 'Wei Wang', title: '工程副总裁', bio: '曾任EA工程总监9年及Astronomer高级工程总监，拥有Rutgers大学计算机科学博士学位。', img: '/team/WeiWang.jpg' },
  { name: 'Hailing Yu', title: '总经理', bio: '前Oracle首席工程师与全球业务战略合作伙伴，拥有UCSB计算机科学博士学位。', img: '/team/Hailing Yu.png' },
  { name: 'Martin Traverso', title: '技术顾问', bio: 'Starburst Data CTO及Trino软件基金会联合创始人，也是Facebook Presto查询引擎的创建者。', img: '/team/Martin Traverso.png' },
]

const consultantTeam = [
  { name: '张磊', title: '企明星咨询创始人', bio: '拥有20年企业战略咨询经验，深耕战略定位与盈利模式设计，主导超120个企业增长项目，平均助力客户实现营收翻倍。', img: '/team/张磊.png' },
  { name: '李曼', title: '企明星咨询联合创始人', bio: '工信部认证优秀管理咨询专家，精通品牌定位与新媒体矩阵运营，深谙消费者心智，成功打造出多个细分赛道头部品牌。', img: '/team/李曼.png' },
  { name: '刘一白', title: '企明星咨询联合创始人', bio: '具备18年财务战略与盈利设计经验，被誉为"利润架构师"，擅长通过盈利模式创新与成本重构，曾助力制造企业净利润率从8%提升至22%。', img: '/team/刘一白.jpg' },
  { name: '吴子方', title: '组织系统首席专家', bio: '专注于战略导向的组织架构设计及BPR流程再造，曾深度参与华为IPD与LTC等核心流程变革，致力于为企业打造自适应进化的组织操作系统。', img: '/team/吴子方.png' },
  { name: '王哲', title: '组织变革专家', bio: '国际注册管理咨询师（CMC），核心专注薪酬绩效与股权激励体系设计，秉持"人效决定增长"理念，帮助众多企业搭建高战斗力团队。', img: '/team/王 哲.png' },
  { name: '赵立峰', title: '品牌连锁首席顾问', bio: '前头部连锁品牌运营总监，拥有17年连锁行业实战经验，专注连锁标准化体系与加盟管控，凭借被多个连锁品牌采用的运营手册，曾助力茶饮品牌从20家门店扩张至100家。', img: '/team/赵立峰.png' },
  { name: '陈曦', title: '数字化运营顾问', bio: '14年科技企业咨询经验及数字化落地实战专家，专长于数字化转型与科技企业商业化路径设计，曾助AI创业公司1年内实现从0到3000万营收突破。', img: '/team/陈 曦.png' },
  { name: '孙航', title: '资本战略首席顾问', bio: '14年科技企业咨询经验与股权设计专家，精通企业融资规划、资本路径设计及投融资对接与估值管理。', img: '/team/孙 航.png' },
  { name: '李紫杉', title: '组织绩效首席顾问', bio: '核心专注私董会运营、高管教练及团队业绩增长训练，致力于持续提升组织核心战斗力。', img: '/team/李紫杉.png' },
  { name: '虎棋明', title: '流程化搭建专家', bio: '深耕企业数字化转型规划与运营流程优化，擅长从0到1搭建数据驱动的科学决策体系。', img: '/team/虎祺明.png' },
]
</script>

<template>
  <div class="bg-ink-900">
            <!-- ══════ Hero ══════ -->
    <section class="hero-container">
      <img src="/about-hero-bg.png" alt="" class="hero-video" />
      <div class="hero-video-overlay"></div>
      <!-- 核心中央背景微光 -->
      <div class="hero-bg-glow"></div>

      <!-- CSS 粒子 -->
      <div class="absolute inset-0 pointer-events-none overflow-hidden">
        <span class="particle" style="left:81%; top:14%; animation-delay:0.1s;"></span>
      </div>

      <!-- 主体内容 -->
      <div class="hero-content">
        <div class="hero-badge reveal" style="transition-delay: 0.05s">ABOUT US · 企业简介</div>

        <h1 class="hero-title reveal" style="transition-delay: 0.1s">
          陪中国企业家在 <span class="highlight-text">AI 时代</span> 打胜仗
        </h1>

        <div class="hero-subtitle reveal" style="transition-delay: 0.15s">
          <span>企业AI化实战培训</span>
          <span class="divider"></span>
          <span>企业智能体定制开发</span>
          <span class="divider"></span>
          <span>AI企业家生态联盟</span>
        </div>
      </div>

      <!-- 二维码悬浮组件 -->
      <div class="qr-floating-card reveal" style="transition-delay: 0.4s">
        <div class="qr-scan-line"></div>
        <div class="qr-box">
          <img src="/team/张磊.png" alt="二维码占位" class="opacity-30" />
        </div>
        <p>立即扫码<br/>加入生态联盟</p>
      </div>

    </section>

        <!-- ══════ 企业简介 + 三方背书 ══════ -->
    <section class="intro-section">
      <div class="intro-container">

        <!-- 左栏：品牌故事 -->
        <div class="intro-left-content reveal">
          <div class="section-sub-badge">Enterprise Profile</div>
          <h2 class="intro-main-title">
            打通 AI 技术与企业应用的<span class="gradient-cyan">最后一公里</span>
          </h2>
          <p class="intro-paragraph">
            与企同行 · AI实战学院致力于打破技术壁垒，由<span class="text-white">企飞智能、企明星咨询和亿米华商</span>三方联合创设。我们构建起"学AI、用AI、链接AI"的企业AI化全产业链平台，帮助企业将技术算法真正转化为生动的利润增长。
          </p>
          <div class="intro-tags">
            <span>杭州 · AI前沿之都</span>
            <span>2000方 学院实战基地</span>
          </div>
        </div>

        <!-- 右栏：错落数据背书 -->
        <div class="intro-right-stats reveal">
          <div class="stat-item item-1">
            <div class="stat-number">10,000+</div>
            <div class="stat-label">企飞智能 · 企业数字化赋能基数</div>
          </div>
          <div class="stat-item item-2">
            <div class="stat-number">5,000,000+</div>
            <div class="stat-label">企明星 · 本土化实战案例支撑</div>
          </div>
          <div class="stat-item item-3">
            <div class="stat-number">200+</div>
            <div class="stat-label">亿米华商 · 头部企业生态资源</div>
          </div>
        </div>

      </div>
    </section>

    <!-- ══════ 双王牌卡片 ══════ -->
    <section>
      <div style="max-width:1000px;margin:0 auto;text-align:center;" class="reveal">
        <p style="font-size:22px;font-style:italic;color:#CBD5E1;line-height:1.8;margin-bottom:16px;">
          企业AI应用，是技术与业务的双向奔赴&mdash;&mdash;既要懂算法，更要懂生意。为此，我们集齐了两张王牌，真正打通企业AI应用的任督二脉。
        </p>
        <div style="width:200px;height:1px;background:linear-gradient(90deg,transparent,#00F0FF,transparent);margin:0 auto 48px;"></div>
      </div>
      <div style="display:flex;gap:32px;justify-content:center;max-width:900px;margin:0 auto;flex-wrap:wrap;">
        <div class="ace-card tech-card">
          <div class="card-glow"></div>
          <div class="card-content">
            <div class="icon-wrapper">
              <svg viewBox="0 0 64 64" class="tech-icon"><defs><linearGradient id="tg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00F0FF"/><stop offset="1" stop-color="#0066FF"/></linearGradient></defs><circle cx="32" cy="32" r="30" stroke="#00F0FF" stroke-width="0.5" fill="none" stroke-opacity="0.15"/><circle cx="32" cy="32" r="26" stroke="#00F0FF" stroke-width="0.5" fill="none" stroke-opacity="0.1" stroke-dasharray="3 6"/><polygon points="32,14 50,26 50,38 32,50 14,38 14,26" stroke="#00F0FF" stroke-width="1" fill="none" stroke-opacity="0.2"/><circle cx="32" cy="32" r="28" stroke="url(#tg)" stroke-width="1.5" fill="none" stroke-dasharray="4 4" stroke-opacity="0.8"/><polygon points="32,16 48,24 48,40 32,48 16,40 16,24" stroke="#00F0FF" stroke-width="2.5" fill="none"/><path d="M32,24 L32,40 M24,32 L40,32" stroke="#00F0FF" stroke-width="2"/><circle cx="32" cy="32" r="3" fill="#00F0FF" opacity="0.9"/></svg>
            </div>
            <h3>技术王牌</h3>
            <p>硅谷顶尖 AI 技术 &middot; 守牢企业数据安全</p>
          </div>
        </div>
        <div class="ace-card knowledge-card">
          <div class="card-glow"></div>
          <div class="card-content">
            <div class="icon-wrapper">
              <svg viewBox="0 0 64 64" class="knowledge-icon"><defs><linearGradient id="kg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00D2FF"/><stop offset="1" stop-color="#00FFA3"/></linearGradient></defs><rect x="6" y="6" width="52" height="52" rx="6" stroke="#00D2FF" stroke-width="0.5" fill="none" stroke-opacity="0.12"/><rect x="10" y="10" width="44" height="44" rx="3" stroke="#00FFA3" stroke-width="0.5" fill="none" stroke-opacity="0.08" stroke-dasharray="4 5"/><path d="M16,24 L48,24 M16,36 L48,36 M16,48 L36,48" stroke="#00D2FF" stroke-width="1" stroke-linecap="round" stroke-opacity="0.25"/><path d="M16,20 L48,20 M16,32 L48,32 M16,44 L36,44" stroke="#00D2FF" stroke-width="2.5" stroke-linecap="round"/><rect x="8" y="8" width="48" height="48" rx="4" stroke="url(#kg)" stroke-width="1.5" fill="none"/><circle cx="44" cy="44" r="4" fill="#00FFA3" opacity="0.9"/><circle cx="44" cy="44" r="6" fill="#00FFA3" opacity="0.2"/></svg>
            </div>
            <h3>知识库王牌</h3>
            <p>企明星 3000+ 本土化实战案例库 &middot; 确保知识深度</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 企业文化 ══════ -->
    <section>
      <div style="max-width:900px;margin:0 auto;">
        <div style="text-align:center;margin-bottom:64px;" class="reveal">
          <span style="display:inline-block;padding:4px 14px;font-size:11px;color:#00F0FF;letter-spacing:2px;background:rgba(0,240,255,0.05);border:1px solid rgba(0,240,255,0.15);border-radius:99px;margin-bottom:20px;">CULTURE &middot; 企业文化</span>
          <h2 style="font-size:32px;font-weight:700;color:#FFF;margin-bottom:12px;">不玩AI，只玩&ldquo;赚&rdquo;AI</h2>
          <p style="font-size:15px;color:#64748B;">让每家企业在AI时代找到自己的增长引擎</p>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:40px;" class="reveal">
          <div v-for="item in culture" :key="item.title" class="culture-col">
            <div class="culture-line"></div>
            <span style="display:block;font-size:13px;color:#00F0FF;letter-spacing:3px;margin-bottom:12px;">{{ item.title }}</span>
            <p style="font-size:18px;color:#E2E8F0;line-height:1.7;margin:0;">{{ item.desc }}</p>
            <div style="width:4px;height:4px;border-radius:50%;background:rgba(0,240,255,0.4);margin:20px auto 0;"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════ 核心团队 ══════ -->
    <section>
      <div class="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div class="text-center mb-16 reveal">
          <span style="display:inline-block;padding:4px 14px;font-size:11px;color:#00F0FF;letter-spacing:2px;background:rgba(0,240,255,0.05);border:1px solid rgba(0,240,255,0.15);border-radius:99px;margin-bottom:20px;">EXPERT TEAM &middot; 核心团队</span>
          <h2 style="font-size:32px;font-weight:700;color:#FFF;margin-bottom:12px;">认识我们的团队</h2>
          <p style="font-size:15px;color:#64748B;">来自硅谷与本土的顶尖AI人才，让技术真正落地</p>
        </div>

        <!-- 硅谷技术代表团 -->
        <div class="mb-14 reveal">
          <h3 class="text-xl font-bold text-accent-400 mb-8 text-center">硅谷技术代表团</h3>
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <div v-for="m in techTeam" :key="m.name"
              class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1">
              <img :src="m.img" :alt="m.name" class="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-2 border-white/10" />
              <h3 class="text-base font-bold text-white mb-1">{{ m.name }}</h3>
              <p class="text-xs font-semibold text-accent-400 mb-3">{{ m.title }}</p>
              <p class="text-xs text-slate-400 leading-relaxed">{{ m.bio }}</p>
            </div>
          </div>
        </div>

        <!-- 企明星知识库团队 -->
        <div class="reveal">
          <h3 class="text-xl font-bold text-accent-400 mb-8 text-center">企明星知识库团队</h3>
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <div v-for="m in consultantTeam" :key="m.name"
              class="glass rounded-2xl p-6 text-center hover:glass-hover transition-all duration-500 hover:-translate-y-1">
              <img :src="m.img" :alt="m.name" class="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-2 border-white/10" />
              <h3 class="text-base font-bold text-white mb-1">{{ m.name }}</h3>
              <p class="text-xs font-semibold text-accent-400 mb-3">{{ m.title }}</p>
              <p class="text-xs text-slate-400 leading-relaxed">{{ m.bio }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>

</template>

<style scoped>
/* ══════ 核心动画：控制 reveal 板块显示隐藏 (必须补上) ══════ */
.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.8s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* ══════ 王牌卡片 ══════ */
.ace-card {
  position: relative;
  width: 100%;
  max-width: 340px;
  aspect-ratio: 3 / 4;
  border-radius: 20px;
  background: rgba(8, 18, 38, 0.75);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(0, 153, 255, 0.25);
  overflow: hidden;
  cursor: pointer;
  perspective: 800px;
  transition: transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1), border-color 0.5s ease;
  animation: borderGlow 4s infinite ease-in-out;
}

.ace-card:hover {
  transform: perspective(800px) rotateY(-3deg) rotateX(3deg) translateY(-8px);
  border-color: rgba(0, 153, 255, 0.5);
}

.knowledge-card {
  animation-delay: 2s;
}

@keyframes borderGlow {
  0% { border-color: rgba(0, 240, 255, 0.1); }
  50% { border-color: rgba(0, 240, 255, 0.6); }
  100% { border-color: rgba(0, 240, 255, 0.1); }
}

.ace-card::before {
  content: ""; /* 补齐空字符串，防止构建失败 */
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 20px;
  background: radial-gradient(circle 200px at var(--pct-x, 50%) var(--pct-y, 50%), rgba(0,200,255,0.2) 0%, rgba(0,200,255,0.08) 40%, transparent 70%);
  pointer-events: none;
  transition: opacity 0.3s ease;
}

/* 流光边框 */
.card-glow {
  position: absolute;
  inset: -1px;
  border-radius: 20px;
  background: conic-gradient(from 0deg, transparent 0%, transparent 35%, rgba(0, 200, 255, 0.4) 50%, transparent 60%, transparent 100%);
  opacity: 0;
  transition: opacity 0.5s ease;
  animation: glow-spin 4s linear infinite;
  z-index: 0;
  pointer-events: none;
}
.ace-card:hover .card-glow { opacity: 1; }

@keyframes glow-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.card-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 24px;
  text-align: center;
}

.icon-wrapper {
  width: 72px;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  position: relative;
}
.icon-wrapper::before {
  content: ""; /* 补齐双引号，修复打包故障 */
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  background: conic-gradient(from 0deg, transparent, rgba(0,200,255,0.15), transparent);
  animation: glow-spin 3s linear infinite;
}

.tech-icon, .knowledge-icon {
  width: 64px;
  height: 64px;
}

.ace-card h3 {
  font-size: 1.35rem;
  font-weight: 700;
  color: #00D2FF;
  margin-bottom: 8px;
  letter-spacing: 0.05em;
}
.ace-card p {
  font-size: 0.9rem;
  color: rgba(148, 163, 184, 0.8);
  line-height: 1.6;
  max-width: 220px;
}

.ace-card::after {
  content: ""; /* 补齐双引号 */
  position: absolute;
  top: 0; left: 0; right: 0; height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  z-index: 2;
  pointer-events: none;
}

/* ══════ Hero 全新样式 ══════ */
.hero-container {
  position: relative;
  width: 100%;
  height: 90vh;
  background-color: #030712;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}
.hero-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
  opacity: 0.4;
}
.hero-video-overlay {
  position: absolute;
  inset: 0;
  background: rgba(3,7,18,0.10);
  z-index: 1;
}
.hero-bg-glow {
  position: absolute;
  width: 1000px;
  height: 1000px;
  background: radial-gradient(circle, rgba(0, 240, 255, 0.07) 0%, transparent 65%);
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
}
.hero-content {
  text-align: center;
  z-index: 10;
  max-width: 1200px;
  padding: 0 24px;
}
.hero-badge {
  display: inline-block;
  padding: 6px 18px;
  font-size: 13px;
  color: #00F0FF;
  text-transform: uppercase;
  letter-spacing: 2px;
  background: rgba(0, 240, 255, 0.05);
  border: 1px solid rgba(0, 240, 255, 0.2);
  border-radius: 100px;
  margin-bottom: 32px;
  box-shadow: 0 0 15px rgba(0, 240, 255, 0.1);
}
.hero-title {
  font-size: 54px;
  font-weight: 700;
  color: #FFFFFF;
  line-height: 1.3;
  margin-bottom: 24px;
}
.highlight-text {
  background: linear-gradient(90deg, #00F0FF 0%, #00FFA3 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.hero-subtitle {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  font-size: 18px;
  color: #94A3B8;
}
.hero-subtitle .divider {
  width: 4px;
  height: 4px;
  background-color: #00F0FF;
  border-radius: 50%;
}

.qr-floating-card {
  position: absolute;
  bottom: 40px;
  right: 40px;
  background: rgba(15, 23, 42, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  padding: 16px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  z-index: 20;
  transition: all 0.3s ease;
}
.qr-scan-line {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 2px;
  background: linear-gradient(90deg, transparent, rgba(0, 240, 255, 0.6), transparent);
  animation: scanDown 3s ease-in-out infinite;
}
@keyframes scanDown {
  0% { top: 0; opacity: 0; }
  50% { opacity: 1; }
  100% { top: 100%; opacity: 0; }
}
.qr-box { width: 100px; height: 100px; background: #FFF; padding: 4px; border-radius: 6px; }
.qr-box img { width: 100%; height: 100%; object-fit: cover; }
.qr-floating-card p { font-size: 11px; color: #64748B; margin: 0; text-align: center; }

/* ══════ 企业简介双栏布局 ══════ */
.intro-section {
  width: 100%;
  padding: 100px 0;
  background-color: #030712;
  color: #94A3B8;
  overflow: hidden;
}
.intro-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 80px;
  align-items: center;
}
.intro-left-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}
.section-sub-badge {
  font-size: 12px;
  color: #00FFA3;
  letter-spacing: 3px;
  text-transform: uppercase;
  margin-bottom: 16px;
}
.intro-main-title {
  font-size: 38px;
  font-weight: 700;
  color: #FFFFFF;
  line-height: 1.4;
  margin-bottom: 24px;
}
.gradient-cyan {
  background: linear-gradient(90deg, #00F0FF, #00FFA3);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.intro-paragraph {
  font-size: 16px;
  line-height: 1.8;
  color: #CBD5E1;
  margin-bottom: 32px;
}
.text-white { color: #FFFFFF; font-weight: 500; }
.intro-tags { display: flex; gap: 12px; flex-wrap: wrap; }
.intro-tags span {
  padding: 6px 14px; font-size: 13px; border-radius: 6px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: #00F0FF;
}

/* 右栏数据 */
.intro-right-stats {
  display: flex;
  flex-direction: column;
  gap: 32px;
}
.stat-item {
  padding: 20px;
  background: linear-gradient(135deg, rgba(255,255,255,0.02) 0%, transparent 100%);
  border-left: 2px solid rgba(0, 240, 255, 0.2);
  transition: all 0.3s ease;
  text-align: left;
}
.stat-item.item-2 {
  transform: translateX(24px);
  border-left-color: #00FFA3;
}
.stat-item:hover {
  background: rgba(255, 255, 255, 0.04);
  border-left-color: #00F0FF;
  padding-left: 28px;
}
.stat-number {
  font-size: 42px;
  font-weight: 800;
  line-height: 1;
  margin-bottom: 8px;
  letter-spacing: 1px;
}
.item-1 .stat-number, .item-3 .stat-number {
  background: linear-gradient(180deg, #FFFFFF 30%, #00F0FF 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.item-2 .stat-number {
  background: linear-gradient(180deg, #FFFFFF 30%, #00FFA3 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.stat-label { font-size: 13px; color: #64748B; }

/* 企业文化 */
.culture-col { text-align: center; padding: 24px 16px; }
.culture-line { width: 60px; height: 1.5px; margin: 0 auto 20px; background: linear-gradient(90deg, transparent, #00F0FF, transparent); transition: width 0.4s ease; }
.culture-col:hover .culture-line { width: 100px; }

/* 粒子动画 */
.particle {
  position: absolute;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: rgba(0, 200, 255, 0.4);
  animation: float-up 6s ease-in-out infinite;
}
@keyframes float-up {
  0% { transform: translateY(0) translateX(0) scale(1); opacity: 0; }
  20% { opacity: 0.6; }
  50% { transform: translateY(-40px) translateX(15px) scale(1.3); opacity: 0.3; }
  100% { transform: translateY(-80px) translateX(-10px) scale(0.8); opacity: 0; }
}

/* 响应式断点 */
@media (max-width: 968px) {
  .intro-container { grid-template-columns: 1fr; gap: 48px; }
  .stat-item.item-2 { transform: translateX(0); }
}
</style>