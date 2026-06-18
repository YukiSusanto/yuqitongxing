<script setup lang="ts">
import type { Component } from 'vue'
import type { AgentColor } from '@/utils/colors'
import { gradientStyle, textColor, agentBadgeClass } from '@/utils/colors'

interface Props {
  icon: Component
  color: AgentColor
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showBadge?: boolean
  badgeText?: string
  rounded?: 'card' | 'full'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  showBadge: false,
  badgeText: '',
  rounded: 'card',
})

const sizeMap: Record<string, string> = {
  sm: 'w-10 h-10',
  md: 'w-14 h-14',
  lg: 'w-16 h-16',
  xl: 'w-20 h-20',
}

const iconSizeMap: Record<string, string> = {
  sm: 'w-5 h-5',
  md: 'w-7 h-7',
  lg: 'w-8 h-8',
  xl: 'w-10 h-10',
}
</script>

<template>
  <div
    :class="[sizeMap[size], rounded === 'full' ? 'rounded-full' : 'rounded-card', 'relative flex items-center justify-center flex-shrink-0']"
    :style="gradientStyle(color)"
  >
    <component :is="icon" :class="[iconSizeMap[size], textColor(color)]" />
    <div
      v-if="showBadge"
      class="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-button-sm"
    >
      {{ badgeText }}
    </div>
  </div>
</template>
