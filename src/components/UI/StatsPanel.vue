<template>
  <div class="bg-[rgba(43,31,28,0.95)] border-2 border-gold p-4 rounded-lg shadow-lg">
    <div class="flex items-center justify-between mb-3">
      <h3 class="text-sm font-bold text-gold uppercase tracking-wider font-cinzel">
        {{ i18nData.statsTitle || 'Statistics' }}
      </h3>
      <button
        @click="isExpanded = !isExpanded"
        class="text-gold hover:text-gold/80 transition-colors"
        :aria-label="isExpanded ? 'Collapse' : 'Expand'"
      >
        <ChevronDownIcon v-if="isExpanded" class="w-4 h-4" />
        <ChevronRightIcon v-else class="w-4 h-4" />
      </button>
    </div>
    
    <div v-show="isExpanded" class="space-y-3">
      <div>
        <div class="flex justify-between text-xs text-parchment mb-1">
          <span>{{ i18nData.totalLandmarks || 'Total Landmarks' }}</span>
          <span class="font-bold text-gold">{{ totalLandmarks }}</span>
        </div>
      </div>

      <div>
        <div class="flex justify-between text-xs text-parchment mb-1">
          <span>{{ i18nData.conquered || 'Conquered' }}</span>
          <span class="font-bold text-gold">{{ conqueredCount }}</span>
        </div>
        <div class="w-full bg-[#5d4a3e] rounded-full h-2">
          <div
            class="bg-gold h-2 rounded-full transition-all duration-300"
            :style="{ width: `${conquestPercentage}%` }"
          ></div>
        </div>
      </div>

      <div>
        <div class="text-xs text-parchment mb-2">
          {{ i18nData.byType || 'By Type' }}
        </div>
        <div class="space-y-1">
          <div
            v-for="(count, type) in landmarksByType"
            :key="type"
            class="flex justify-between text-[10px] text-parchment/80"
          >
            <span>{{ getLandmarkTypeLabel(type) }}</span>
            <span>{{ count }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { ChevronDownIcon, ChevronRightIcon } from '@heroicons/vue/24/outline'
import { useMapStore } from '@/stores/mapStore'
import { useLandmarks } from '@/composables/useLandmarks'
import { i18n } from '@/data/i18n'
import type { Landmark } from '@/types'

const isExpanded = ref(true)

const store = useMapStore()
const currentLanguage = computed(() => store.currentLanguage as 'ne' | 'en')
const activeTimelineYear = computed(() => store.activeTimelineYear)
const i18nData = computed(() => i18n[currentLanguage.value])

const { landmarks, getVisibleLandmarks } = useLandmarks()

const totalLandmarks = computed(() => landmarks.length)

const conqueredCount = computed(() => {
  // Timeline year is in BS, conversion happens in getVisibleLandmarks
  return getVisibleLandmarks(activeTimelineYear.value).length
})

const conquestPercentage = computed(() => {
  return Math.round((conqueredCount.value / totalLandmarks.value) * 100)
})

const landmarksByType = computed(() => {
  const visible = getVisibleLandmarks(activeTimelineYear.value)
  const counts: Record<string, number> = {}
  
  visible.forEach((landmark: Landmark) => {
    counts[landmark.type] = (counts[landmark.type] || 0) + 1
  })
  
  return counts
})

function getLandmarkTypeLabel(type: string): string {
  return i18nData.value.landmarkTypes[type as keyof typeof i18nData.value.landmarkTypes] || type
}
</script>
