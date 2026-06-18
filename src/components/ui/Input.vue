<script setup lang="ts">
import { computed } from 'vue'
import type { Component } from 'vue'

interface Props {
  modelValue: string | number
  type?: 'text' | 'password' | 'email' | 'number'
  placeholder?: string
  icon?: Component
  error?: string
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  placeholder: '',
  disabled: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const inputClass = computed(() => [
  'flex-1 w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg',
  'text-gray-700 placeholder-gray-400 text-sm',
  'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
  'disabled:opacity-50 disabled:cursor-not-allowed',
  props.error ? 'border-red-500 focus:ring-red-500' : ''
])

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <div class="relative">
    <div class="flex items-center">
      <component 
        v-if="icon" 
        :is="icon" 
        class="absolute left-3 w-5 h-5 text-gray-400" 
      />
      <input
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :class="inputClass"
        :style="icon ? { paddingLeft: '2.5rem' } : {}"
        @input="handleInput"
      />
    </div>
    <p v-if="error" class="mt-1 text-sm text-red-500">{{ error }}</p>
  </div>
</template>
