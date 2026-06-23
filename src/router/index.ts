import { createRouter, createWebHashHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/WebsiteHome.vue'),
    meta: { requiresAuth: false, layout: 'website', title: '与企同行 - AI数字员工大市场' }
  },
  {
    path: '/agents',
    name: 'Agents',
    component: () => import('@/views/AgentsPage.vue'),
    meta: { requiresAuth: false, layout: 'website', title: 'AI智能体超市 - 与企同行' }
  },
  {
    path: '/partners',
    name: 'Partners',
    component: () => import('@/views/PartnersPage.vue'),
    meta: { requiresAuth: false, layout: 'website', title: '合伙人计划 - 与企同行' }
  },
  {
    path: '/enterprise',
    name: 'Enterprise',
    component: () => import('@/views/EnterprisePage.vue'),
    meta: { requiresAuth: false, layout: 'website', title: '企业定制 - 与企同行' }
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('@/views/AboutPage.vue'),
    meta: { requiresAuth: false, layout: 'website', title: '关于我们 - 与企同行' }
  },
  {
    path: '/home',
    name: 'HomeApp',
    component: () => import('@/views/HomePage.vue'),
    meta: { requiresAuth: true, layout: 'app', title: '首页 - 与企同行' }
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/LoginPage.vue'),
    meta: { requiresAuth: false, layout: 'auth', title: '登录 - 与企同行' }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('@/views/DashboardPage.vue'),
    meta: { requiresAuth: true, layout: 'app', title: '控制台 - 与企同行' }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('@/views/ProfilePage.vue'),
    meta: { requiresAuth: true, layout: 'app', title: '个人中心 - 与企同行' }
  },
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('@/views/SettingsPage.vue'),
    meta: { requiresAuth: true, layout: 'app', title: '设置 - 与企同行' }
  },
  {
    path: '/chat',
    name: 'Chat',
    component: () => import('@/views/ChatPage.vue'),
    meta: { requiresAuth: true, layout: 'app', title: 'AI对话 - 与企同行' }
  },
  {
    path: '/admin/users',
    name: 'AdminUsers',
    component: () => import('@/views/AdminUsersPage.vue'),
    meta: { requiresAuth: true, requiresAdmin: true, layout: 'admin', title: '用户管理 - 企飞AI' }
  },
  {
    path: '/admin/contacts',
    name: 'AdminContacts',
    component: () => import('@/views/AdminContactsPage.vue'),
    meta: { requiresAuth: true, requiresAdmin: true, layout: 'admin', title: '咨询管理 - 企飞AI' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFoundPage.vue'),
    meta: { title: '页面未找到 - 与企同行' }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else if (to.hash && to.hash.startsWith('#') && to.hash.length > 1) {
      return new Promise((resolve) => {
        setTimeout(() => {
          const el = document.querySelector(to.hash)
          if (el) {
            resolve({ top: (el as HTMLElement).offsetTop - 80, behavior: 'smooth' })
          } else {
            resolve({ top: 0, behavior: 'smooth' })
          }
        }, 100)
      })
    } else {
      return { top: 0 }
    }
  }
})

router.beforeEach((to, from, next) => {
  if (to.meta?.title) {
    document.title = to.meta.title as string
  }

  // 路由鉴卫：需要登录但无 token 时跳转登录页
  if (to.meta?.requiresAuth) {
    const token = localStorage.getItem('token')
    if (!token) {
      next({ name: 'Login', replace: true })
      return
    }
    // 需要管理员角色
    if (to.meta?.requiresAdmin) {
      const userStr = localStorage.getItem('user')
      if (userStr) {
        try {
          const user = JSON.parse(userStr)
          if (user.role !== 'admin') {
            next({ path: '/', replace: true })
            return
          }
        } catch { /* ignore */ }
      }
    }
  }

  // 已登录用户访问登录页，重定向到首页
  if (to.name === 'Login') {
    const token = localStorage.getItem('token')
    if (token) {
      next({ path: '/', replace: true })
      return
    }
  }

  next()
})

export default router
