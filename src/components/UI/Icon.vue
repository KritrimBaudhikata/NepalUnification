<template>
  <component :is="iconComponent" :class="iconClass" :style="iconStyle" />
</template>

<script setup lang="ts">
import { computed, h } from 'vue'
import { MapPinIcon } from '@heroicons/vue/24/outline'

interface Props {
  name: string
  type?: 'landmark' | 'type' | 'ui'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  library?: 'heroicons'
  libraryIcon?: string
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  type: 'ui',
  size: 'md',
  class: ''
})

const iconClass = computed(() => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12'
  }
  return `${sizeClasses[props.size]} ${props.class}`
})

const iconStyle = computed(() => {
  return {}
})

// Try to load custom SVG/image, fallback to library or placeholder
const iconComponent = computed(() => {
  // If library icon is specified, use it
  if (props.libraryIcon && props.library === 'heroicons') {
    // For now, use MapPinIcon as default
    // In production, you'd dynamically import based on libraryIcon name
    return MapPinIcon
  }

  // Try to load custom icon
  // In a real implementation, you'd use dynamic import
  // For now, return placeholder
  return createPlaceholderIcon()
})

function createPlaceholderIcon() {
  return h('div', {
    class: 'icon-container bg-parchment border-2 border-ink rounded',
    innerHTML: '📍'
  })
}
</script>

<style scoped>
.icon-container {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
</style>
