<template>
  <div
    v-if="quote"
    class="absolute bg-parchment/95 border-2 border-gold p-3 rounded-lg shadow-lg max-w-xs z-[1500] pointer-events-auto"
    :style="{ top: `${position.y}px`, left: `${position.x}px` }"
  >
    <button
      @click="$emit('close')"
      class="absolute top-1 right-1 text-ink/50 hover:text-ink text-sm"
    >
      ×
    </button>
    <div class="pr-4">
      <p class="text-xs italic text-ink/90 mb-2 font-spectral">
        "{{ quote.quote[currentLanguage] }}"
      </p>
      <p class="text-[10px] text-ink/60">
        — {{ quote.context[currentLanguage] }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useMapStore } from '@/stores/mapStore'
import type { DibyopadeshQuote } from '@/data/dibyopadesh'

interface Props {
  quote: DibyopadeshQuote | null
  position: { x: number; y: number }
}

defineProps<Props>()
defineEmits<{
  close: []
}>()

const store = useMapStore()
const currentLanguage = computed(() => store.currentLanguage as 'ne' | 'en')
</script>
