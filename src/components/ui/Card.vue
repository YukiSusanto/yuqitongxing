<script setup lang="ts">
interface Props {
  hover?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  hover: false,
  padding: 'md'
})

const paddingClass: Record<string, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}
</script>

<template>
  <div
    :class="[
      'bg-ink-800/40 rounded-2xl border border-white/[0.04] transition-all duration-500 ease-out',
      paddingClass[padding],
      hover ? 'hover:bg-ink-700/40 hover:border-white/[0.08] hover:-translate-y-1' : ''
    ]"
  >
    <slot />
  </div>
</template>
