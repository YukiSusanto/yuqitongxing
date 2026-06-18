<script setup lang="ts">
const model = defineModel<boolean>({ required: true })
</script>

<template>
  <button type="button" role="switch" :aria-checked="model" @click="model = !model"
    :class="['relative w-[46px] h-[28px] rounded-full transition-all duration-400 ease-out focus:outline-none focus:ring-2 focus:ring-accent-500/40',
      model ? 'bg-accent-500' : 'bg-white/[0.1]']">
    <span :class="['absolute top-[3px] w-[22px] h-[22px] bg-white rounded-full shadow-md transition-all duration-400 ease-out',
      model ? 'translate-x-[21px]' : 'translate-x-[3px]']" />
  </button>
</template>
