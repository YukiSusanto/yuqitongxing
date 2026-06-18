/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 墨蓝色主色系
        ink: {
          900: '#060913',
          800: '#0a0f1d',
          700: '#0f1627',
          600: '#151d31',
          500: '#1a2540',
          400: '#2a3a5c',
          300: '#3d5078',
          200: '#556b94',
          100: '#7a8db0',
          50: '#a5b4cc',
        },
        // 科技蓝强调色
        accent: {
          DEFAULT: '#3b82f6',
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        // 暖色 CTA
        amber: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
        // 成功绿
        success: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
        },
        // 文字色系
        text: {
          primary: '#f1f5f9',
          secondary: '#94a3b8',
          tertiary: '#64748b',
        },
        // 边框
        border: {
          DEFAULT: 'rgba(255,255,255,0.06)',
          light: 'rgba(255,255,255,0.04)',
          glow: 'rgba(59,130,246,0.15)',
        },
        // 表面/卡片
        surface: {
          DEFAULT: '#0f1627',
          elevated: '#151d31',
          hover: '#1a2540',
        },
      },
      fontSize: {
        'h1': ['56px', { lineHeight: '1.1', letterSpacing: '-0.025em', fontWeight: '700' }],
        'h2': ['40px', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '700' }],
        'h3': ['28px', { lineHeight: '1.3', letterSpacing: '-0.015em', fontWeight: '600' }],
        'h4': ['22px', { lineHeight: '1.35', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '1.6', fontWeight: '400' }],
        'body': ['16px', { lineHeight: '1.6', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '1.55', fontWeight: '400' }],
        'caption': ['12px', { lineHeight: '1.5', fontWeight: '400' }],
      },
      borderRadius: {
        'card': '16px',
        'button': '12px',
        'button-lg': '9999px',
        'modal': '24px',
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.3), 0 1px 2px rgba(0,0,0,0.2)',
        'card-hover': '0 4px 24px rgba(59,130,246,0.08), 0 2px 8px rgba(0,0,0,0.3)',
        'glow': '0 0 40px rgba(59,130,246,0.15)',
        'glow-amber': '0 0 40px rgba(245,158,11,0.15)',
        'button': '0 4px 20px rgba(59,130,246,0.25)',
        'button-amber': '0 4px 20px rgba(245,158,11,0.3)',
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '24px',
          lg: '48px',
          xl: '64px',
        },
      },
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', 'PingFang SC', 'Source Han Sans CN', 'Microsoft YaHei', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'glow-pulse': 'glowPulse 4s ease-in-out infinite',
        'float': 'float 20s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(32px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        float: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(20px, -20px) scale(1.05)' },
          '66%': { transform: 'translate(-10px, 10px) scale(0.95)' },
        },
      },
    },
  },
  plugins: [],
}
