<script setup lang="ts">
import { computed } from 'vue'
import { Loader2 } from 'lucide-vue-next'

interface Props {
  variant?: 'primary' | 'secondary'
  size?: 'md' | 'lg'
  loading?: boolean
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  loading: false,
  disabled: false
})

const buttonClass = computed(() => {
  const variants = {
    primary: 'bg-accent-500 hover:bg-accent-600 text-white shadow-lg shadow-accent-500/20 hover:shadow-accent-500/30',
    secondary: 'bg-white/[0.04] hover:bg-white/[0.08] text-slate-300',
  }

  const sizes = {
    md: 'px-4 py-2 text-[13px]',
    lg: 'px-6 py-2.5 text-[15px]',
  }

  return [
    'inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 ease-out',
    'disabled:opacity-40 disabled:cursor-not-allowed',
    variants[props.variant],
    sizes[props.size]
  ]
})
</script>

<template>
  <button :class="buttonClass" :disabled="disabled || loading">
    <Loader2 v-if="loading" class="w-4 h-4 mr-2 animate-spin" />
    <slot />
  </button>
</template>
